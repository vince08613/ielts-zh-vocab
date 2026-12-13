/* 口语: Part 1 topics, Part 2 cue cards with 1 minute preparation and a 2 minute turn, Part 3
   follow-ups, pronunciation drills, and answer frames. Questions are read by the system voice.
   Answers can be recorded and played back; where the browser supports speech recognition a
   live transcript gives word count, speaking rate and filler words. Recordings stay in memory
   for this visit only; the stats and transcripts are saved. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { esc, icon } = V
  const K = V.kit
  const base = window.SPEAKING_DATA || { part1: [], part2: [], frames: [], phrases: [], pronunciation: [], criteria: [], fillers: [] }

  const seasons = [base,window.SPEAKING_MAY26,window.SPEAKING_AUT26,window.SPEAKING_JAN27].filter(Boolean)
  const S = {...base,part1:seasons.flatMap(s=>s.part1.map(t=>({...t,q:t.q || t.questions.map(x=>x.q)}))),
    part2:seasons.flatMap(s=>s.part2.map(c=>({...c,part3:c.part3.map(q=>typeof q==='string'?{q}:q)})))}
  function selected(part) {
    const season = K.get('spk:season','all')
    return S[part].filter(q=>season==='all' || (q.season || 'base')===season)
  }
  function seasonHtml() {
    const season = K.get('spk:season','all')
    const labels = {all:'全部话题',may26:'2026 年 5–8 月',aut26:'2026 年 9–12 月',jan27:window.SPEAKING_JAN27.label,base:'基础题库'}
    return '<div class="sp-season"><label>题季 <select class="text-input" data-sp-season>'+
      Object.entries(labels).map(([k,v])=>'<option value="'+k+'" '+(k===season?'selected':'')+'>'+v+'</option>').join('')+
      '</select></label><details><summary>题库来源与原文件</summary><p>5–8 月来自你的口语题库。<a href="data/materials/speaking-may-aug-2026.docx" download>下载 Word 原件</a></p>'+
      '<p>2027 年 1–4 月为模拟练习，题型参照 <a href="https://www.cambridgeenglish.org/exams-and-tests/ielts/test-format/">剑桥英语官方说明</a>，范文档位仅供参考。旧季资料仅供个人练习，未核实再发布许可。</p>'+
      '<p>9–12 月收录 23 个回忆话题，英文练习与追问由本站编写。'+
      '<a href="https://ielts.xdf.cn/202609/15384038.html" target="_blank" rel="noopener">新东方话题清单</a> · '+
      '<a href="https://ezielts.app/ielts-speaking-topics" target="_blank" rel="noopener">本季更多回忆题</a></p></details></div>'
  }
  const TABS = [
    { value: 'p1', label: 'Part 1', icon: 'message-square-text' },
    { value: 'p2', label: 'Part 2 · 3', icon: 'mic' },
    { value: 'pron', label: '发音', icon: 'audio-lines' },
    { value: 'kit', label: '框架与评分', icon: 'book-open' },
  ]
  const PREP = 60
  const TALK = 120
  // "like" and "actually" are usually ordinary words, so they are not counted automatically.
  const FILLERS = S.fillers.filter(f => !['like', 'actually'].includes(f))

  let root = null
  let body = null
  let tab = 'p1'
  let flow = null // { part, id, stage, qi, prepAt }
  let rec = null // { handle, key, started, limit, autoStop, stopTick }
  let liveText = ''
  let stopPrep = null
  const takes = new Map()
  const firstTakes = new Map()
  let captureVersion = 0
  let starting = false
  let permissionRequest = null
  let micFailure = null
  const goals = ['把理由说清楚', '补一个具体例子', '改一处停顿或重音']

  const history = () => K.get('spk', [])
  const words = t => (t ? t.split(/\s+/).filter(w => /[a-z0-9]/i.test(w)).length : 0)
  const say = text => V.say(text, { rate: 0.95 })
  const liveMessages = {
    'not-allowed': '浏览器未允许实时语音识别。',
    'service-not-allowed': '浏览器未开放实时识别服务。',
    'audio-capture': '实时识别服务未取得麦克风声音。',
    'network': '实时语音服务连接失败。',
    'language-not-supported': '实时语音服务不支持当前英语口音。',
    'no-speech': '实时识别没有听到语音。',
    'unsupported': '这个浏览器没有实时英文转写。',
    'off': '实时转写已关闭。',
  }
  const issueText = issue => liveMessages[issue] || '实时识别已中断。'

  function fillersOf(t) {
    const lower = String(t || '').toLowerCase().replace(/[^a-z']+/g, ' ').trim()
    const out = []
    for (const f of FILLERS) {
      const n = (lower.match(new RegExp(`(?:^| )${f}(?= |$)`, 'g')) || []).length
      if (n)
        out.push([f, n])
    }
    return out
  }

  /* ---------- recording ---------- */

  function timerOnly() {
    const started = Date.now()
    return { transcribing: false, timerOnly: true, stop: async () => ({ url: '', type: '', transcript: '', secs: (Date.now() - started) / 1000 }) }
  }

  async function startRec(key, limit, label, autoStop) {
    if (starting) return
    const version = ++captureVersion
    starting = true
    micFailure = null
    if (rec) await stopRec()
    if (version !== captureVersion) return
    V.stopSpeech()
    permissionRequest = new AbortController()
    let handle
    try {
      liveText = ''
      handle = K.canRecord()
        ? await K.record({
          transcribe: K.get('spk:transcribe', true),
          signal: permissionRequest.signal,
          lang: V.store.settings.accent,
          onText: (t) => {
            if (version !== captureVersion) return
            liveText = t
            const box = body && body.querySelector('#sp-live')
            if (box)
              box.textContent = t
          },
          onStatus: code => {
            if (version !== captureVersion) return
            const box = body?.querySelector('#sp-rec-status')
            if (box) box.textContent = code ? issueText(code) + '录音继续。' : '正在听英文…'
          },
        })
        : timerOnly()
    }
    catch (e) {
      if (version !== captureVersion) return
      const reasons = {
        NotAllowedError: '请在浏览器的网站设置中允许使用麦克风，然后再点录音。',
        NotFoundError: '没有找到麦克风。请连接麦克风后重试。',
        NotReadableError: '无法读取麦克风。请检查输入设备，关闭占用它的应用后重试。',
      }
      micFailure = { key, text: reasons[e?.name] || '录音没有启动。请检查麦克风后重试。' }
      permissionRequest = null
      starting = false
      return renderBody()
    }
    if (version !== captureVersion) {
      const discarded = await handle.stop()
      if (discarded.url) URL.revokeObjectURL(discarded.url)
      return
    }
    starting = false
    permissionRequest = null
    rec = { handle, key, label, started: Date.now(), limit, autoStop }
    renderBody()
  }

  async function stopRec() {
    if (!rec)
      return
    const r = rec
    if (r.finishing) return r.finishing
    if (r.stopTick)
      r.stopTick()
    r.finishing = r.handle.stop().then(out => saveTake(r, out)).finally(() => {
      if (rec === r) rec = null
      if (V.isView('speaking')) renderBody()
    })
    const stop = body?.querySelector('[data-act="sp-stop"]')
    if (stop) { stop.disabled = true; stop.querySelector('span').textContent = '正在保存…' }
    return r.finishing
  }

  function saveTake(r, out) {
    const prev = takes.get(r.key)
    if (prev?.url && prev !== firstTakes.get(r.key)) URL.revokeObjectURL(prev.url)
    const n = words(out.transcript)
    const take = {
      id: K.id(), at: Date.now(), part: r.key.startsWith('pron:')?'pron':r.key.includes(':p3:')?'p3':r.key.split(':')[0], blob: out.blob, url: out.blob?.size ? out.url : '', type: out.type, secs: out.secs, transcript: out.transcript, words: n, issue: out.issue,
      wpm: n && out.secs >= 8 ? Math.round(n / (out.secs / 60)) : null,
      fillers: fillersOf(out.transcript), transcribed: r.handle.transcribing, timerOnly: !!r.handle.timerOnly,
    }
    take.feedback = V.speakingFeedback.evaluate(take.transcript,take.part)
    if (!take.url && out.url) URL.revokeObjectURL(out.url)
    if (!firstTakes.has(r.key) && take.url) firstTakes.set(r.key, take)
    takes.set(r.key, take)
    K.set('spk', history().concat({ id: take.id, at: take.at, key: r.key, label: r.label, secs: Math.round(out.secs), ...textStats(take) }).slice(-200))
    if (take.url && V.speakingAsr.supported() && K.get('spk:autoAsr', true)) refine(take)
  }

  function textStats(take) {
    return { feedback:take.feedback, words: take.words, wpm: take.wpm, fillers: take.fillers.reduce((a, [, c]) => a + c, 0), transcript: take.transcript }
  }

  async function refine(take) {
    if (!take?.blob || take.processing || take.refined) return
    take.processing = true
    take.asrStatus = '正在准备录音…'
    if (V.isView('speaking')) renderBody()
    try {
      const text = await V.speakingAsr.run(take.blob, message => {
        take.asrStatus = message
        body?.querySelectorAll('[data-asr-status="' + take.id + '"]').forEach(el => { el.textContent = message })
      })
      take.original = take.transcript
      take.transcript = text
      take.words = words(text)
      take.wpm = take.secs >= 8 ? Math.round(take.words * 60 / take.secs) : null
      take.fillers = fillersOf(text)
      take.feedback = V.speakingFeedback.evaluate(text,take.part)
      take.refined = take.transcribed = true
      take.asrStatus = ''
      K.set('spk', history().map(h => h.id === take.id ? { ...h, ...textStats(take), original: take.original, source: 'whisper-base.en' } : h))
    } catch (err) {
      take.asrStatus = err.message || '转写失败，可以重试。'
    } finally {
      take.processing = false
      if (V.isView('speaking')) renderBody()
    }
  }

  /** Four-criterion band estimate, corrections and a rewritten model answer for one take. */
  function feedbackHtml(f, take, part) {
    if (!f) return ''
    const estimate=V.speakingFeedback.bands(take.transcript || '',part,{secs:take.secs})
    const summary=estimate ? '<b>练习估分 '+estimate.overall.toFixed(1)+'</b><p>'+esc(estimate.basis)+'</p>'+estimate.criteria.map(c=>
      '<p><b>'+esc(c.name)+' · '+(c.band==null?'无法评估':c.band.toFixed(1))+'</b> '+esc(c.why.join('，'))+'</p>').join('') : '<p>发音无法评估。文本不足 8 词，暂不估分。</p>'
    const fixes = f.corrections.map(c => '<li><del lang="en">' + esc(c.before) + '</del><b lang="en">' + esc(c.after) + '</b><span class="muted">' + esc(c.explanation) + '</span></li>').join('')
    return '<div class="sp-feedback">' +
      summary+'<p class="muted">参照 <a href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail">IELTS 四项评分维度</a>。转写可能出错，语速和连接词只能粗略反映流利度，词汇与语法规则会漏判或误判。练习分不代表考官成绩。</p>'+
      (fixes ? '<h4 class="section-title">需要改正的说法</h4><ul class="sc-samples">' + fixes + '</ul>' : '') +
      '<details class="sp-checks"><summary>表达检查 · ' + f.score + ' / 4</summary><ul>' + f.checks.map(x => '<li class="' + (x.ok ? 'ok' : 'warn') + '"><b>' + esc(x.label) + '</b> · ' + esc(x.detail) + '</li>').join('') + '</ul></details></div>'
  }
  function revise(el) {
    const take = [...takes.values(), ...firstTakes.values()].find(t=>t.id===el.dataset.id)
    const text = el.closest('details').querySelector('textarea').value.trim()
    if (!take || take.processing || !text) return V.toast('请输入你实际说出的英文')
    take.machine ??= take.transcript
    take.transcript = text
    take.revised = true
    take.words = words(text)
    take.wpm = take.secs>=8 ? Math.round(60*take.words/take.secs) : null
    take.fillers = fillersOf(text)
    take.feedback = V.speakingFeedback.evaluate(text,take.part)
    K.set('spk',history().map(h=>h.id===take.id ? {...h,...textStats(take),machine:take.machine,source:'人工校正'} : h))
    renderBody()
  }

  function judgeLength(secs, part) {
    if (part === 'p2')
      return secs < 90 ? ['warn', '不到 1 分半：考官会提示你继续说，尽量说满接近 2 分钟'] : ['ok', '接近 2 分钟']
    if (part === 'p3')
      return secs < 20 ? ['warn', '偏短：观点后面加理由和例子'] : ['ok', '']
    if (part === 'pron')
      return ['ok', '']
    return secs < 10 ? ['warn', '偏短：直接回答后加一个理由或细节'] : secs > 45 ? ['warn', '偏长：Part 1 每题 20–30 秒就够'] : ['ok', '']
  }

  function takeHtml(take, part) {
    const [lv, msg] = take.typed ? ['ok', ''] : judgeLength(take.secs, part)
    const fill = take.fillers.map(([f, n]) => `<span class="chip" lang="en">${esc(f)} ×${n}</span>`).join('')
    return `<div class="sp-take">
      ${take.url ? `<audio controls preload="metadata" src="${take.url}"></audio>` : ''}
      <div class="w-stats">${take.typed ? '' : `<span class="${lv === 'warn' ? 'warn' : ''}">时长 <b>${K.clock(take.secs)}</b>${msg ? ` · ${esc(msg)}` : ''}</span>`}
        ${take.transcript ? `<span>${take.typed ? '打字回答' : take.revised ? '人工校正' : take.refined ? '精听转写' : '实时转写'} <b>${take.words}</b> 词</span>${take.wpm ? `<span>约 <b>${take.wpm}</b> 词/分钟</span>` : ''}` : ''}</div>
      ${take.transcript ? `<p class="sp-transcript" lang="en">${esc(take.transcript)}</p>` : ''}
      ${part!=='pron' ? feedbackHtml(take.feedback, take, part) || '<p class="muted">发音无法评估。至少需要五个可识别的英文词才能分析本次表达。</p>' : ''}
      ${take.revised ? '<details><summary>校正前的转写</summary><p lang="en">'+esc(take.machine || '空白')+'</p></details>' : ''}
      ${part!=='pron' ? '<details class="sp-edit"><summary>校正转写并重新检查</summary><label>我实际说的英文<textarea class="text-area" lang="en">'+esc(take.transcript || '')+'</textarea></label><button type="button" class="btn" data-act="sp-revise" data-id="'+take.id+'" '+(take.processing?'disabled':'')+'>保存并检查</button></details>' : ''}
      ${take.original && take.original !== take.transcript ? `<details><summary>查看实时转写原稿</summary><p lang="en">${esc(take.original)}</p></details>` : ''}
      ${!take.refined && (take.issue || !take.transcript) ? `<p class="muted">${take.timerOnly ? '本次只计时。请检查网站的麦克风权限再录音。' : take.issue ? issueText(take.issue) : '实时转写没有返回文字。'}</p>` : ''}
      ${take.url && !take.refined && !take.revised && V.speakingAsr.supported() ? `<div class="sp-asr"><button type="button" class="btn" data-act="sp-refine" data-id="${take.id}" ${take.processing ? 'disabled' : ''}>${icon('audio-lines')}<span>${take.processing ? '精听转写中' : '用原录音精听转写'}</span></button>
        <small class="muted" role="status" data-asr-status="${take.id}">${esc(take.asrStatus || '首次约 90 MB，在本机识别英文。')}</small></div>` : ''}
      ${fill ? `<div class="sp-fillers"><span class="label">口头禅</span><span class="chips">${fill}</span></div>` : ''}</div>`
  }

  function mayCount(key, take) {
    const studyDay = at => V.scheduler.dayKey(at, V.trainer.cfg().dayStart)
    return take?.url && /^(p1|p2):/.test(key) && studyDay(take.at) === studyDay(Date.now())
  }

  function recBlock(key, part, limit, label, autoStop) {
    if (rec && rec.key === key) {
      return `<div class="sp-rec live"><button type="button" class="sp-recbtn on" data-act="sp-stop">${icon('square')}<span>停止</span></button>
        <span class="sh-timer">${icon('timer')}<span id="sp-rec-clock"></span></span>
        <span id="sp-rec-status" class="muted" role="status">${rec.handle.timerOnly ? '只计时' : rec.handle.issue ? issueText(rec.handle.issue) + '录音继续。' : '正在听英文…'}</span>
        ${rec.handle.transcribing ? `<p id="sp-live" class="sp-live" lang="en" aria-live="polite">${esc(liveText)}</p>` : ''}</div>`
    }
    const take = takes.get(key)
    const first = firstTakes.get(key)
    const goal = K.get('spk:goal:'+key,'')
    const comparison = first && first !== take ? '<details><summary>对照首录</summary>'+takeHtml(first,part)+'</details>' : ''
    const canCount = mayCount(key, take)
    const credited = V.daily.credited('speak', key)
    const controls = take?.url ? '<div class="sp-revision"><label>再录一次时，想改哪一点？<select class="text-input" aria-label="改进目标" data-sp-goal="'+esc(key)+'"><option value="">选择一项</option>'+goals.map(g=>'<option '+(goal===g?'selected':'')+'>'+g+'</option>').join('')+'</select></label>'+comparison+
      (canCount ? '<button type="button" class="btn" data-act="sp-credit" data-key="'+esc(key)+'" '+(credited?'disabled':'')+'>'+(credited?'今天已计入这道题':'我已完整回答，计入今天')+'</button>' : '')+'</div>' : ''
    return `<div class="sp-rec"><button type="button" class="sp-recbtn" data-act="sp-rec" data-key="${esc(key)}" data-part="${part}" data-limit="${limit || 0}" data-label="${esc(label)}" data-auto="${autoStop ? 1 : 0}">${icon('mic')}<span>${take ? '重新录' : '录音回答'}</span></button>
      ${micFailure?.key === key ? `<p role="alert">${esc(micFailure.text)}</p>` : ''}
      ${!take && part !== 'pron' ? `<details class="sp-type"><summary>${icon('pen-line')}<span>不方便录音：打字回答并估分</span></summary>
        <textarea class="text-area" lang="en" rows="4" spellcheck="false" placeholder="用英文写下你会怎么回答" data-sp-typed="${esc(key)}"></textarea>
        <button type="button" class="btn primary" data-act="sp-typed" data-key="${esc(key)}" data-part="${part}" data-label="${esc(label)}">${icon('gauge')}<span>估分</span></button></details>` : ''}
      ${take ? takeHtml(take, part) + controls : ''}</div>`
  }

  /** A typed answer is scored like a corrected transcript; it has no audio and no speaking rate. */
  function typedTake(el) {
    const box = el.closest('details').querySelector('textarea')
    const text = box.value.trim()
    if (words(text) < 8) return V.toast('至少写 8 个英文词')
    const part = el.dataset.part
    const take = { id: K.id(), at: Date.now(), part, url: '', secs: 0, transcript: text, words: words(text), wpm: null, fillers: fillersOf(text), transcribed: true, revised: true, typed: true }
    take.feedback = V.speakingFeedback.evaluate(text, part)
    takes.set(el.dataset.key, take)
    K.set('spk', history().concat({ id: take.id, at: take.at, key: el.dataset.key, label: el.dataset.label, secs: 0, source: '打字回答', ...textStats(take) }).slice(-200))
    renderBody()
  }

  /* ---------- Part 1 ---------- */

  const countFor = prefix => history().filter(h => h.key.startsWith(prefix)).length

  function p1List() {
    return `${seasonHtml()}${optionsHtml()}<ul class="sp-topics">${selected('part1').map(t => `<li><button type="button" class="sp-topic" data-act="sp-p1" data-id="${t.id}">
      <b lang="en">${esc(t.topic)}</b><span class="muted">${esc(t.zh)} · ${t.q.length} 题${countFor(`p1:${t.id}:`) ? ` · 答过 ${countFor(`p1:${t.id}:`)} 次` : ''}</span></button></li>`).join('')}</ul>
      ${recentHtml('p1:')}`
  }

  function questionCard(text, playAct) {
    const hide = K.get('spk:hideq', false)
    return `<div class="sp-qcard"><button type="button" class="sd-play" data-act="${playAct}" title="听题" aria-label="听题">${icon('volume-2')}</button>
      <p class="sp-q${hide ? ' masked' : ''}" lang="en"${hide ? ' data-act="sp-peek" role="button" tabindex="0"' : ''}>${esc(text)}</p>
      <button type="button" class="icon-btn sm" data-act="sp-hideq" aria-pressed="${hide}" title="${hide ? '显示题目文字' : '只听不看'}" aria-label="${hide ? '显示题目文字' : '只听不看'}">${icon(hide ? 'eye-off' : 'eye')}</button></div>`
  }

  function p1Run() {
    const t = S.part1.find(x => x.id === flow.id)
    if (flow.stage === 'done') {
      const rows = t.q.map((q, i) => {
        const take = takes.get(`p1:${t.id}:${i}`)
        return `<li class="sp-sumrow"><p lang="en"><b>${i + 1}.</b> ${esc(q)}</p>${take ? takeHtml(take, 'p1') : '<span class="muted">没有作答</span>'}</li>`
      }).join('')
      return `<div class="sp-run"><div class="rd-bar"><button type="button" class="btn ghost" data-act="sp-back">${icon('chevron-left')}<span>话题列表</span></button><b lang="en">${esc(t.topic)}</b></div>
        <ul class="sp-sum">${rows}</ul>${critHtml()}
        <div class="sk-actions"><span class="spacer"></span><button type="button" class="btn" data-act="sp-p1" data-id="${t.id}">${icon('rotate-ccw')}<span>再答一遍</span></button></div></div>`
    }
    const q = t.q[flow.qi]
    const key = `p1:${t.id}:${flow.qi}`
    return `<div class="sp-run">
      <div class="rd-bar"><button type="button" class="btn ghost" data-act="sp-back">${icon('chevron-left')}<span>话题列表</span></button>
        <b lang="en">${esc(t.topic)}</b><span class="muted">${esc(t.zh)}</span><span class="spacer"></span><span class="muted">${flow.qi + 1} / ${t.q.length}</span></div>
      <div class="panel sp-stage">${questionCard(q, 'sp-sayq')}
        ${recBlock(key, 'p1', 0, `Part 1 · ${t.topic}`, false)}
        <div class="sk-actions"><button type="button" class="btn ghost" data-act="sp-prev"${flow.qi ? '' : ' disabled'}>${icon('chevron-left')}<span>上一题</span></button><span class="spacer"></span>
          <button type="button" class="btn primary" data-act="sp-next">${icon('arrow-right')}<span>${flow.qi < t.q.length - 1 ? '下一题' : '完成'}</span></button></div></div>
      <p class="sk-note">${icon('lightbulb')}<span>${esc((S.frames[0] || {}).tip || '')}</span></p></div>`
  }

  /* ---------- Part 2 and 3 ---------- */

  function p2List() {
    const groups=seasons.flatMap(s=>s.part3Topics || []).filter(t=>['all',t.season].includes(K.get('spk:season','all')))
    const discussion=groups.length ? '<details class="sp-discussion"><summary>Part 3 专题练习</summary>'+groups.map(t=>
      '<details><summary>'+esc(t.topic)+'</summary>'+t.questions.map(x=>'<p lang="en">'+esc(x.q)+'</p><details><summary>参考答案</summary><p lang="en">'+esc(x.answer)+'</p></details>').join('')+'</details>').join('')+'</details>' : ''
    return `${seasonHtml()}${optionsHtml()}${discussion}<ul class="sp-topics">${selected('part2').map(c => `<li><button type="button" class="sp-topic" data-act="sp-p2" data-id="${c.id}">
      <b lang="en">${esc(c.topic)}</b><span class="muted">${esc(c.zh)}${countFor(`p2:${c.id}:`) ? ` · 答过 ${countFor(`p2:${c.id}:`)} 次` : ''}</span></button></li>`).join('')}</ul>
      ${recentHtml('p2:')}`
  }

  function cueCard(c) {
    return `<div class="sp-cue" lang="en"><b>${esc(c.topic)}</b><span>You should say:</span><ul>${c.say.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
      ${c.sampleAnswer ? '<details class="sp-model"><summary>话题词块与 Band 7–8 参考范文</summary><ul>'+c.vocab.map(x=>'<li>'+esc(x.phrase)+' · '+esc(x.zh)+'</li>').join('')+'</ul><p lang="en">'+esc(c.sampleAnswer)+'</p></details>' : ''}`
  }

  function optionsHtml() {
    if (!K.canRecord())
      return `<p class="sk-note">${icon('info')}<span>这个浏览器不能录音，作答时只计时。</span></p>`
    return `<div class="sp-opts"><label class="sh-check"><input type="checkbox" data-act="sp-transcribe"${K.canTranscribe() && K.get('spk:transcribe', true) ? ' checked' : ''}${K.canTranscribe() ? '' : ' disabled'}><span>录音时实时转写${K.canTranscribe() ? '' : '（当前浏览器不支持）'}</span></label>
      ${V.speakingAsr.supported() ? `<label class="sh-check"><input type="checkbox" data-act="sp-auto-asr"${K.get('spk:autoAsr', true) ? ' checked' : ''}><span>录完自动精听转写（英文模型首次约 90 MB）</span></label>` : ''}</div>`
  }

  function p2Run() {
    const c = S.part2.find(x => x.id === flow.id)
    const notes = K.get(`spk:notes:${c.id}`, '')
    const bar = `<div class="rd-bar"><button type="button" class="btn ghost" data-act="sp-back">${icon('chevron-left')}<span>题卡列表</span></button>
      <span class="muted">${esc(c.zh)}</span><span class="spacer"></span>
      ${V.seg('sp-stage', [{ value: 'prep', label: '准备' }, { value: 'talk', label: 'Part 2' }, { value: 'p3', label: 'Part 3' }], flow.stage === 'done' ? 'p3' : flow.stage)}</div>`
    if (flow.stage === 'prep') {
      return `<div class="sp-run">${bar}<div class="panel sp-stage">${cueCard(c)}
        <div class="sp-prep"><span class="sh-timer" title="准备时间">${icon('hourglass')}<span id="sp-prep-clock"></span></span><span class="muted">准备 1 分钟，只写关键词</span></div>
        <textarea id="sp-notes" class="text-area" rows="4" lang="en" spellcheck="false" autocapitalize="none" placeholder="notes">${esc(notes)}</textarea>
        <div class="sk-actions"><span class="spacer"></span><button type="button" class="btn primary lg" data-act="sp-talk">${icon('mic')}<span>开始说（2 分钟）</span></button></div></div>
        <p class="sk-note">${icon('lightbulb')}<span>${esc((S.frames[1] || {}).tip || '')}</span></p></div>`
    }
    if (flow.stage === 'talk') {
      return `<div class="sp-run">${bar}<div class="panel sp-stage">${cueCard(c)}
        ${notes ? `<div class="sp-notes-ro" lang="en">${esc(notes)}</div>` : ''}
        ${recBlock(`p2:${c.id}:talk`, 'p2', TALK, `Part 2 · ${c.zh}`, true)}
        <div class="sk-actions"><span class="spacer"></span><button type="button" class="btn${takes.get(`p2:${c.id}:talk`) ? ' primary' : ''}" data-act="sp-p3">${icon('arrow-right')}<span>进入 Part 3</span></button></div></div></div>`
    }
    const rows = c.part3.map((q, i) => `<li class="panel sp-stage">${questionCard(q.q, `sp-sayp3-${i}`)}${recBlock(`p2:${c.id}:p3:${i}`, 'p3', 0, `Part 3 · ${c.zh}`, false)}${q.answer?'<details><summary>Part 3 参考答案</summary><p lang="en">'+esc(q.answer)+'</p></details>':''}</li>`).join('')
    return `<div class="sp-run">${bar}<ul class="sp-p3">${rows}</ul>${critHtml()}
      <p class="sk-note">${icon('lightbulb')}<span>${esc((S.frames[2] || {}).tip || '')}</span></p></div>`
  }

  function startPrepClock() {
    if (stopPrep) {
      stopPrep()
      stopPrep = null
    }
    const el = body.querySelector('#sp-prep-clock')
    if (!el)
      return
    let warned = false
    stopPrep = K.ticker(el, flow.prepAt, PREP, (used) => {
      if (used >= PREP && !warned) {
        warned = true
        const btn = body.querySelector('[data-act="sp-talk"]')
        if (btn)
          btn.classList.add('pulse')
      }
    })
  }

  /* ---------- pronunciation ---------- */

  function compare(drill, transcript) {
    const said = new Set(String(transcript || '').toLowerCase().split(/[^a-z']+/).filter(Boolean))
    return drill.split(/\s+/).map((w) => {
      const n = w.toLowerCase().replace(/[^a-z']/g, '')
      return `<span class="${!n || said.has(n) ? 'pr-ok' : 'pr-miss'}">${esc(w)}</span>`
    }).join(' ')
  }

  function pronHtml() {
    return `${optionsHtml()}<ul class="pr-list">${S.pronunciation.map((p, i) => {
      const take = takes.get(`pron:${i}`)
      return `<li class="panel pr-item"><div class="pr-head"><b>${esc(p.point)}</b></div><p>${esc(p.detail)}</p>
        <div class="pr-drill"><button type="button" class="icon-btn" data-act="sp-saypr" data-i="${i}" title="听示范" aria-label="听示范">${icon('volume-2')}</button><span lang="en">${esc(p.drill)}</span></div>
        ${recBlock(`pron:${i}`, 'pron', 20, `发音 · ${p.point}`, false)}
        ${take && take.transcribed && take.transcript ? `<div class="pr-cmp"><span class="label">识别对照</span><span lang="en">${compare(p.drill, take.transcript)}</span></div>` : ''}</li>`
    }).join('')}</ul>
    <p class="sk-note">${icon('info')}<span>识别对照只说明语音识别听出了哪些词。识别会自动纠错，没标红不代表发音完全准确，以回放录音、和示范对比为准。</span></p>`
  }

  /* ---------- frames and criteria ---------- */

  function critHtml() {
    return `<details class="sp-crit"><summary>${icon('list-checks')}<span>按评分标准自查</span></summary><div class="kit-grid">${S.criteria.map(c => `<div class="kit-card"><b>${esc(c.name)}</b><ul>${c.checks.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></details>`
  }

  function kitHtml() {
    return `<div class="kit">
      <h3 class="section-title">三个部分怎么答</h3>
      <div class="kit-grid">${S.frames.map(f => `<div class="kit-card"><b>${esc(f.part)}</b><span>${esc(f.tip)}</span><pre class="kit-example" lang="en">${esc(f.example)}</pre></div>`).join('')}</div>
      <h3 class="section-title">常用表达</h3>
      <div class="kit-grid">${S.phrases.map(g => `<div class="kit-card"><b>${esc(g.group)}</b><ul lang="en">${g.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
      <h3 class="section-title">四项评分标准</h3>
      <div class="kit-grid">${S.criteria.map(c => `<div class="kit-card"><b>${esc(c.name)}</b><ul>${c.checks.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
      <h3 class="section-title">口头禅</h3><div class="chips">${S.fillers.map(f => `<span class="chip" lang="en">${esc(f)}</span>`).join('')}</div>
      <p class="sk-note">${icon('info')}<span>偶尔用 you know、I mean 很自然，问题在于频繁出现、代替了内容。用 Let me think 这类完整句子争取时间更好。</span></p>
      <div class="sk-actions"><a class="btn" href="https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf" target="_blank" rel="noopener">${icon('external-link')}<span>官方口语评分标准（PDF）</span></a></div></div>`
  }

  function recentHtml(prefix) {
    const list = history().filter(h => h.key.startsWith(prefix)).slice(-6).reverse()
    if (!list.length)
      return ''
    return `<h3 class="section-title">最近的回答</h3><ul class="sh-list">${list.map(h => `<li class="sh-hist"><span class="muted">${K.date(h.at)}</span><span>${esc(h.label)}</span><b>${K.clock(h.secs)}</b>
      ${h.words ? `<span class="muted">${h.words} 词${h.wpm ? ` · ${h.wpm} 词/分钟` : ''}</span>` : ''}${h.transcript ? `<span class="sp-hist-text" lang="en">${esc(h.transcript.slice(0, 120))}${h.transcript.length > 120 ? '…' : ''}</span>` : ''}${h.feedback ? '<details><summary>查看表达反馈</summary>'+feedbackHtml(h.feedback,h,h.key.includes(':p3:')?'p3':h.key.split(':')[0])+'</details>':''}</li>`).join('')}</ul>`
  }

  /* ---------- page ---------- */

  function renderBody() {
    if (!body)
      return
    if (stopPrep) {
      stopPrep()
      stopPrep = null
    }
    if (rec && rec.stopTick) {
      rec.stopTick()
      rec.stopTick = null
    }
    if (tab === 'pron')
      body.innerHTML = pronHtml()
    else if (tab === 'kit')
      body.innerHTML = kitHtml()
    else if (flow && flow.part === tab)
      body.innerHTML = tab === 'p1' ? p1Run() : p2Run()
    else
      body.innerHTML = tab === 'p1' ? p1List() : p2List()
    if (flow && flow.part === 'p2' && flow.stage === 'prep' && tab === 'p2')
      startPrepClock()
    const clock = body.querySelector('#sp-rec-clock')
    if (rec && !rec.finishing && clock) {
      const r = rec
      r.stopTick = K.ticker(clock, r.started, r.limit, (used) => {
        if (r.autoStop && r.limit && used >= r.limit && rec === r)
          stopRec()
      })
    }
  }

  function render() {
    tab = K.get('tab:speaking', 'p1')
    if (!TABS.some(x => x.value === tab))
      tab = 'p1'
    root.innerHTML = `<div class="skill">${K.head('口语', '', K.tabs(TABS, tab))}<div class="sk-body"></div></div>`
    body = root.querySelector('.sk-body')
    renderBody()
  }

  function cancelPending() {
    captureVersion++
    permissionRequest?.abort()
    permissionRequest = null
    starting = false
  }

  function leave() {
    cancelPending()
    if (stopPrep) {stopPrep(); stopPrep = null}
    if (rec)
      stopRec()
    V.stopSpeech()
  }

  window.addEventListener('pagehide', leave)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && V.isView('speaking')) leave()
  })

  async function onAct(name, el) {
    if (['sub','sp-back','sp-next','sp-prev','sp-p1','sp-p2','sp-p3'].includes(name)) cancelPending()
    if (name.startsWith('sp-sayp3-')) {
      const c = S.part2.find(x => x.id === flow.id)
      return say(c.part3[Number(name.slice(9))].q)
    }
    switch (name) {
      case 'sub':
        if (rec)
          await stopRec()
        V.stopSpeech()
        K.set('tab:speaking', el.dataset.value)
        return render()
      case 'sp-p1':
        if (rec)
          await stopRec()
        flow = { part: 'p1', id: el.dataset.id, stage: 'q', qi: 0 }
        S.part1.find(x => x.id === el.dataset.id).q.forEach((_, i) => {
          const old = takes.get(`p1:${el.dataset.id}:${i}`)
          const first = firstTakes.get(`p1:${el.dataset.id}:${i}`)
          if (first?.url && first !== old) URL.revokeObjectURL(first.url)
          firstTakes.delete(`p1:${el.dataset.id}:${i}`)
          if (old?.url) URL.revokeObjectURL(old.url)
          takes.delete(`p1:${el.dataset.id}:${i}`)
        })
        renderBody()
        return say(S.part1.find(x => x.id === flow.id).q[0])
      case 'sp-p2':
        if (rec)
          await stopRec()
        flow = { part: 'p2', id: el.dataset.id, stage: 'prep', prepAt: Date.now() }
        renderBody()
        return window.scrollTo(0, 0)
      case 'sp-back':
        if (rec)
          await stopRec()
        V.stopSpeech()
        flow = null
        return renderBody()
      case 'sp-sayq':
        return say(S.part1.find(x => x.id === flow.id).q[flow.qi])
      case 'sp-prev':
      case 'sp-next': {
        if (rec)
          await stopRec()
        const t = S.part1.find(x => x.id === flow.id)
        if (name === 'sp-next' && flow.qi >= t.q.length - 1) {
          flow.stage = 'done'
          V.stopSpeech()
          return renderBody()
        }
        flow.qi += name === 'sp-next' ? 1 : -1
        renderBody()
        return say(t.q[flow.qi])
      }
      case 'sp-talk': {
        flow.stage = 'talk'
        const c = S.part2.find(x => x.id === flow.id)
        return startRec(`p2:${c.id}:talk`, TALK, `Part 2 · ${c.zh}`, true)
      }
      case 'sp-p3':
        if (rec)
          await stopRec()
        flow.stage = 'p3'
        renderBody()
        return window.scrollTo(0, 0)
      case 'sp-rec':
        return startRec(el.dataset.key, Number(el.dataset.limit), el.dataset.label, el.dataset.auto === '1')
      case 'sp-revise': return revise(el)
      case 'sp-typed': return typedTake(el)
      case 'sp-refine':
        return refine([...takes.values(), ...firstTakes.values()].find(t => t.id === el.dataset.id))
      case 'sp-credit': {
        if (!mayCount(el.dataset.key, takes.get(el.dataset.key)) || V.daily.credited('speak',el.dataset.key)) return
        V.daily.mark('speak', 1, el.dataset.key)
        return renderBody()
      }
      case 'sp-stop':
        return stopRec()
      case 'sp-hideq':
        K.set('spk:hideq', !K.get('spk:hideq', false))
        return renderBody()
      case 'sp-peek':
        return el.classList.toggle('peeked')
      case 'sp-saypr':
        return say(S.pronunciation[Number(el.dataset.i)].drill)
    }
  }

  V.pages = V.pages || {}
  V.pages.speaking = {
    mount(el) {
      root = el
      K.wire(el, {
        onAct,
        async onSeg(name, value) {
          if (name === 'sp-stage' && flow) {
            cancelPending()
            if (rec)
              await stopRec()
            if (value === 'prep')
              flow.prepAt = Date.now()
            flow.stage = value
            renderBody()
          }
        },
        onInput(e) {
          if (e.target.id === 'sp-notes' && flow)
            K.set(`spk:notes:${flow.id}`, e.target.value)
        },
        onChange(e) {
          if (e.target.matches('[data-sp-season]')) {K.set('spk:season',e.target.value);return renderBody()}
          if (e.target.dataset.spGoal) K.set('spk:goal:'+e.target.dataset.spGoal, e.target.value)
          if (e.target.dataset.act === 'sp-transcribe')
            K.set('spk:transcribe', e.target.checked)
          if (e.target.dataset.act === 'sp-auto-asr')
            K.set('spk:autoAsr', e.target.checked)
        },
      })
    },
    render,
    leave,
    busy: () => !!(flow && flow.stage !== 'done'),
    open(sub) {
      K.set('tab:speaking', sub)
      flow = null
    },
  }
})()
