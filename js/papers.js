/* Cambridge reading desk. UI state is private to the current browser profile. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { kit: K, esc, paperModel: M, paperLibrary: L } = V
  const reasons = ['定位错段','没看懂同义替换','漏看限定词','混淆 False 和 Not Given','拼写或字数','其他']
  let body, run, paper, timer, ready = false, epoch = 0, selection, keyPaper
  let active = false
  let onlyOriginal = false, selectedTest = 0
  const plan = () => K.get('paper:plan', {})
  const index = () => K.get('paper:attempts', [])
  const due = () => M.due(plan())
  const saved = id => K.get('paper:try:' + id, null)
  const save = () => { if (run) K.set('paper:try:' + run.id, run) }
  const keyFor = id => K.get('paper:keys:' + id, {})
  const current = () => paper.questions.find(q => q.n === run.n)
  const passage = () => paper.exam ? paper.sources.get(current().source) : paper
  const textPosition = () => paper.exam ? 'text:'+passage().part : 'text'
  const review = () => run.review[run.n] ||= {}
  const match = (a,b) => !!V.answers.match(a,b)
  const button = (act, label, attr = '', primary = false) =>
    '<button type="button" class="btn' + (primary ? ' primary' : '') + '" data-paper="' + act + '" ' + attr + '>' + esc(label) + '</button>'
  const ref = p => p.exam ? '剑'+p.book+' · Test '+p.test+' · 整套模考' : p.original ? '原创判断题' : '剑' + p.book + ' · Test ' + p.test + ' · Passage ' + p.part
  const title = p => p.title || ref(p)
  const keyLabel = f => f.keySource === '本站参考答案' ? '本站推导 · 待答案表核对' : f.keySource || '参考答案'
  function listingTitle(p) {
    if (p.title) return p.title
    const first=p.paras.find(x=>x.text)?.text || ''
    return first ? first.slice(0,82)+(first.length>82?'…':'') : ref(p)
  }
  function getPaper(id, snapshot) {
    const exam = /^exam-c(\d+)-t(\d+)$/.exec(id)
    if (exam) {
      const pages = [...L.papers.values()].filter(p => p.book===Number(exam[1]) && p.test===Number(exam[2])).sort((a,b)=>a.part-b.part)
      return M.assemble(id,pages,snapshot)
    }
    if (id === L.demo.id) return L.demo
    if (id.endsWith('-gap')) {
      const p = L.papers.get(id.slice(0,-4))
      return p && {...p,id,questions:p.gaps || [],localDrill:true,cloze:true}
    }
    if (!id.endsWith('-loc')) return L.papers.get(id)
    const p = L.papers.get(id.slice(0,-4))
    return p && { ...p, id, questions: p.locate || [], localDrill: true }
  }
  function pauseClock() {
    if (timer) timer()
    timer = null
    if (run?.since) { run.elapsed += Date.now() - run.since; run.since = 0; save() }
  }
  function clock() {
    if (timer) timer()
    timer = null
    const el = body?.querySelector('[data-clock]')
    if (!el || !active || document.hidden || run.phase !== 'run') return
    if (run.deadline) {
      const update = () => {
        const remaining = run.deadline - Date.now()
        if (remaining <= 0) return submit(true)
        el.textContent = '剩余 '+K.clock(Math.ceil(remaining / 1000))
        const time = el.closest('.cbt-time')
        time.classList.toggle('is-low', remaining <= 600000)
        time.classList.toggle('is-critical', remaining <= 300000)
        const threshold = [1,5,10].find(m => remaining <= m * 60000)
        if (threshold && threshold < (run.warnedAt || Infinity)) {
          run.warnedAt = threshold
          save()
          V.toast('剩余时间不超过 '+threshold+' 分钟')
        }
      }
      const tick = setInterval(update,500)
      timer = () => clearInterval(tick)
      update()
      return
    }
    if (!run.since) { run.since = Date.now(); save() }
    timer = K.ticker(el, run.since - run.elapsed, 0)
  }
  function leave() {
    active = false
    epoch++
    pauseClock()
    selection = null
  }
  window.addEventListener('pagehide', pauseClock)
  document.addEventListener('visibilitychange', () => {
    if (!active) return
    if (document.hidden) pauseClock()
    else if (run) clock()
    else if (!keyPaper) home()
  })
  function home() {
    pauseClock()
    run = paper = keyPaper = selection = null
    K.set('paper:open', null)
    const lib = [...L.papers.values()].sort((a,b) => b.book-a.book || a.test-b.test || a.part-b.part)
    const books = [...new Set(lib.map(p => p.book))]
    let book = K.get('paper:book',books[0])
    if (!books.includes(book)) book = books[0]
    const record = index()
    const file = '<label class="btn file-pick">导入本机题包<input type="file" accept=".json,application/json" data-paper-file aria-label="导入私人题包"></label>'
    const history = record.map(a => {
      const p = getPaper(a.paper)
      if (!p) return ''
      return '<li class="sh-row"><span>' + esc(ref(p)) + (a.parent ? ' · 错题强化' : p.exam ? '' : p.cloze ? ' · 填空' : p.localDrill ? ' · 定位' : p.original ? '' : ' · 原题') + ' · ' + K.date(a.at) + '</span>' +
        button('resume',a.phase === 'run' ? '继续做题' : '继续复盘','data-id="' + esc(a.id) + '"') + '</li>'
    }).filter(Boolean).reverse()
    const chosen = lib.filter(p => (onlyOriginal || p.book === book) && (!onlyOriginal || p.questions.length) && (!selectedTest || p.test === selectedTest))
    const rows = chosen.map(p => {
      const attr = 'data-id="'+esc(p.id)+'"'
      const keys = keyFor(p.id)
      const missing = p.questions.filter(q => !(keys[q.n] || q.keys).length).length
      return '<li class="sh-row"><div class="sh-name"><b>'+esc(listingTitle(p))+'</b><span class="muted">'+ref(p)+' · '+
        (p.questions.length ? p.questions.length+' 道原题'+(missing ? ' · '+missing+' 题待补答案' : '') : '待补原书题页')+
        (p.issues.length ? ' · '+esc(p.issues.join('、')) : '')+'</span></div><div class="row-actions">'+
        (p.questions.length ? button('start','做原题',attr,true) + button('keys','补答案表',attr) : '')+
        (p.gaps?.length ? button('start','原句定位填空','data-id="'+p.id+'-gap"') : '')+
        (p.locate?.length ? button('start','原文定位练习','data-id="'+p.id+'-loc"') : '')+
        (!p.questions.length && !p.locate?.length && !p.gaps?.length ? button('start','读原文',attr) : '')+'</div></li>'
    }).join('')
    const examIds = new Set(chosen.map(p=>'exam-c'+p.book+'-t'+p.test))
    const exams = [...examIds].map(id => {
      const exam = getPaper(id)
      if (!exam) return ''
      const extra = exam.questions.length-exam.originalCount
      const first = lib.find(p => p.book === exam.book && p.test === exam.test && p.part === 1)
      return '<article class="exam-card"><div class="exam-book">剑桥 '+exam.book+'<span>'+exam.questions.length+' 题</span></div>'+
        '<h4 lang="en">Test '+exam.test+'</h4><p class="exam-topic" lang="en">'+esc(first?.title || 'Passage 1–3')+'</p><small>'+
        [exam.originalCount && exam.originalCount+' 道原题', extra && extra+' 道配套题'].filter(Boolean).join(' ＋ ')+
        '</small>'+button('start','开始整套模考','data-id="'+exam.id+'"',true)+'</article>'
    }).join('')
    const latest = [...record].reverse().find(a => a.phase === 'run' && getPaper(a.paper))
    const clips = K.get('paper:clips',[])
    const full = lib.find(p => p.part === 1 && p.questions.length && [2,3].every(part =>
      lib.some(other => other.book === p.book && other.test === p.test && other.part === part && other.questions.length)))
    const fullLink = full && !examIds.has('exam-c'+full.book+'-t'+full.test)
      ? button('choose-exam','选剑'+full.book+' Test '+full.test+' · 三篇原题','data-book-number="'+full.book+'" data-test-number="'+full.test+'"') : ''
    body.innerHTML = '<div class="paper-library"><header class="paper-mast"><div><h3>阅读真题训练</h3><p>'+
      (lib.length ? lib.length+' 篇原文 · '+lib.reduce((a,p)=>a+p.questions.length,0)+' 道原书题' :
        '可以先练一组判断题，也可以导入自己的题包。')+'</p></div>'+file+'</header>'+
      (L.warning ? '<div class="panel" role="status">'+esc(L.warning)+button('retry-load','重新加载')+'</div>' : '')+
      '<div class="sk-actions">'+button('demo','判断题辨析 · 6 题')+(due().length ? button('due','今日重练 · '+due().length+' 题') : '')+
      (latest ? button('resume','继续上次 · '+ref(getPaper(latest.paper)), 'data-id="'+esc(latest.id)+'"',true) : '')+
      (books.length ? '<label>册数 <select class="text-input" data-book '+(onlyOriginal?'disabled':'')+'>'+books.map(b=>'<option '+(b===book?'selected':'')+' value="'+b+'">剑桥 '+b+'</option>').join('')+'</select></label>'+
        '<label>套数 <select class="text-input" data-paper-test>'+[0,...new Set(lib.map(p=>p.test).sort((a,b)=>a-b))].map(n=>'<option value="'+n+'" '+(selectedTest===n?'selected':'')+'>'+(n?'Test '+n:'全部')+'</option>').join('')+'</select></label>'+
        '<label class="sh-check"><input type="checkbox" data-original '+(onlyOriginal?'checked':'')+'>只看有原书题的篇目（跨册）</label>' : '')+'</div>'+
      (exams ? '<section class="exam-shelf"><div class="exam-shelf-head"><div><h3>整套模考</h3><p class="muted">三篇共用 60 分钟，到时自动交卷。缺原书题页的篇目练定位和填空。</p></div>'+fullLink+'</div><div class="exam-cards">'+exams+'</div></section>' : '')+
      (history.length ? '<details class="panel"><summary>练习记录 · '+history.length+'</summary><ul class="sh-list">'+history.join('')+'</ul></details>' : '')+
      (chosen.length ? '<h3 class="paper-passages-title">按篇训练</h3><ul class="sh-list paper-list">'+rows+'</ul>' : lib.length ? '<p class="muted">此筛选下没有篇目，可以切换套数。</p>' : '')+
      (clips.length ? '<details class="panel"><summary>表达收藏 · '+clips.length+'</summary>'+button('expressions','用收藏练回忆')+clips.map(c=>'<p><b>'+esc(c.from)+'</b> → '+esc(c.to)+'<br>'+esc(c.sentence)+'<br><small>'+esc(c.source)+'</small></p>').join('')+'</details>' : '')+'</div>'
  }
  function start(id, numbers, retry = false, parent = null) {
    const p = getPaper(id,parent?.references)
    if (!p) return V.toast('请先导入对应题包')
    const unfinished = index().slice().reverse().find(a => a.paper === id && a.phase === 'run' && a.retry === retry && (a.parent || null)===(parent?.id || null))
    if (unfinished) return resume(unfinished.id)
    pauseClock()
    paper = p
    const ns = numbers || p.questions.map(q => q.n)
    run = { id:K.id(), paper:id, phase:'run', numbers:ns, n:ns[0], answers:{}, unsure:{}, elapsed:0, since:0,
      pos:{}, marks:[], pane:'text', retry, at:Date.now() }
    if (parent) run.parent=parent.id
    if (p.exam) {
      if (!parent) run.deadline = run.at + 3600000
      run.references = p.references
    }
    K.set('paper:attempts',index().concat({id:run.id,paper:id,at:run.at,phase:'run',retry,parent:run.parent}))
    K.set('paper:open',run.id)
    save()
    draw()
  }
  function resume(id) {
    pauseClock()
    const next = saved(id)
    const p = next && getPaper(next.paper,next.references)
    if (!p) return home()
    run = next
    paper = p
    run.since = 0
    K.set('paper:open',id)
    draw()
  }
  function beginDue() {
    const list = due()
    if (!list.length) return V.toast('今天没有到期的阅读题')
    if (!getPaper(list[0].paper)) return V.toast('请先导入这条记录对应的题包')
    const id = list[0].paper
    start(id,list.filter(x=>x.paper===id).map(x=>x.n),true)
  }
  function input(q,value,disabled = false) {
    const attr = ' data-response aria-label="第 '+q.n+' 题答案" '+(disabled?'disabled':'')
    if (q.options.length) return '<select class="text-input"'+attr+'><option value="">请选择</option>'+
      q.options.map(x=>'<option value="'+esc(x)+'" '+(value===x?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>'
    return '<input class="text-input" autocomplete="off" spellcheck="false"'+attr+' value="'+esc(value || '')+'">'
  }
  function evidenceHtml(q,r) {
    const f = run.first[q.n]
    const w = q.why
    return '<div class="panel paper-explanation"><b>'+ (f.keys.length ? esc(keyLabel(f))+' · '+esc(f.keys.join(' / ')) : '未提供答案表 · 暂不计分')+'</b>'+
      (f.explanationNeedsReview ? '<p>解析待核对。你的答案表与题包答案有出入，本题按你的答案表计分。</p>' : '')+
      (w ? '<p><b>'+esc(w.keyword)+'</b> → <span lang="en">'+esc(w.phrase)+'</span></p><p>'+esc(w.detail)+'</p>'+button('jump','定位到 '+w.label+' 段') :
        '<p>解析待核对。可保存你选中的证据和错因。</p>')+
      '<p>首答 · '+esc(f.answer || '未答')+(f.ok===null?'':f.ok?'（正确）':'（未答对）')+'<br>二答 · '+esc(r.second?.answer || '未独立二答')+
      (r.second ? r.second.ok===null?'（待补答案）':r.second.ok ? '（独立答对）' : '（仍需练习）' : '')+'</p></div>'
  }
  function questionHtml(q) {
    const rev = run.phase==='review'
    const r = rev ? review() : {}
    const f = rev && run.first[q.n]
    const p = passage()
    const instructions = p.cloze ? '找到原文对应句，填入一个英文单词。' : p.localDrill ? '从原文中找出对应这条中文线索的段落。' :
      q.limit ? (q.limit===1?'ONE WORD ONLY':'NO MORE THAN '+(q.limit===3?'THREE':q.limit)+' WORDS') :
      q.options.includes('NOT GIVEN') ? 'Choose TRUE, FALSE or NOT GIVEN.' : '根据原题选择答案。'
    const plate = q.plate==null ? '' : '<details class="paper-plate" open><summary>原题页与选项</summary><button class="paper-zoom" type="button" data-paper="zoom" aria-label="放大原题页"><img src="'+p.plates[q.plate]+'" alt="含第 '+q.n+' 题的完整原题图表与选项">放大原图</button></details>'
    const result = !rev || (!r.second && !r.seen) ? '' : '<p class="muted">'+(f.unsure?'首答标记没把握 · ':'')+
      (f.ok===null?'待补答案':f.ok?'首答正确':'首答未答对')+'</p>'
    const second = r.second ? '<p>已保存独立二答 <b>'+esc(r.second.answer)+'</b> · '+
      (r.second.ok===null?'待补答案':r.second.ok?'答对':'仍需练习')+'</p>' : ''
    const entry = !rev ? input(q,run.answers[q.n])+ '<label class="sh-check"><input type="checkbox" data-unsure '+(run.unsure[q.n]?'checked':'')+'>没把握</label>' :
      (!r.seen ? '<p>'+(r.evidence?'我的证据 · '+esc(r.evidence.text):(q.options.includes('NOT GIVEN')?'选中最相关的句子，检查题干的限定条件是否有依据，再点「记为本题证据」。':'先回原文选中证据句，再点「记为本题证据」。'))+'</p>'+
        (r.second ? second : input(q,r.draft)+button('second','提交独立二答'))+button('reveal','看解析') : evidenceHtml(q,r))+
      '<p>错因</p><div class="chips">'+reasons.map((s,i)=>'<button class="chip-btn" data-paper="reason" data-i="'+i+'" aria-pressed="'+(r.reason===s)+'">'+s+'</button>').join('')+'</div>'+
      (r.seen ? '<details class="paper-pair"><summary>收藏表达</summary><label>题干表达<input class="text-input" data-pair="from" value="'+esc(r.from??q.why?.keyword??'')+'"></label><label>原文表达<input class="text-input" data-pair="to" value="'+esc(r.to??q.why?.phrase??'')+'"></label><label>原句<textarea class="text-input" data-pair="sentence">'+esc(r.sentence??(r.evidence?.text || sourceSentence(q)))+'</textarea></label>'+button('clip','保存表达')+'</details>' : '')
    return '<div class="rd-group"><h3>第 '+q.n+' 题</h3>'+(paper.exam ? '<p class="muted">Passage '+p.part+' · '+(p.localDrill ? (p.cloze ? '原句填空' : '段落定位') : '原书题')+' Q'+q.sourceN+'</p>' : '')+result+plate+'<p class="rd-instr">'+esc(instructions)+'</p><p lang="'+(p.localDrill && !p.cloze?'zh':'en')+'">'+esc(q.prompt)+'</p>'+entry+'</div>'
  }
  function sourceSentence(q) {
    const w=q.why
    if (!w) return ''
    const p=passage().paras.find(x=>x.label===w.label)
    const idx=p.text.indexOf(w.phrase), end=idx+w.phrase.length
    const left=p.text.slice(0,idx).search(/[^.!?]*$/)
    const right=/[.!?]$/.test(w.phrase) ? '' : p.text.slice(end).match(/^[^.!?]*[.!?]?/)[0]
    return (p.text.slice(left,end)+right).trim()
  }
  function article() {
    const rev = run.phase==='review'
    const r = rev && run.review[run.n]
    return passage().paras.map((p,i)=>{
      const spans = rev ? [r?.evidence].filter(Boolean) : run.marks
      const selected = spans.filter(m=>m.i===i && (!paper.exam || m.part===passage().part)).map(m=>[m.start,m.end,m.note])
      let anchor = -1
      if (rev && r?.seen && current()?.why?.label===p.label) {
        const phrase = current().why.phrase
        const start = p.text.indexOf(phrase)
        anchor=start
        selected.push([start,start+phrase.length])
      }
      selected.sort((a,b)=>a[0]-b[0])
      let at=0, html=''
      for (const [a,b,note] of selected) {
        if (b<=at || a<0) continue
        html+=esc(p.text.slice(at,Math.max(a,at)))+'<mark class="hl'+(note!=null?' has-note':'')+'"'+(note?' title="'+esc(note)+'"':'')+(a<=anchor && anchor<b?' data-anchor':'')+'>'+esc(p.text.slice(Math.max(at,a),b))+'</mark>'
        at=b
      }
      html+=esc(p.text.slice(at))
      return '<div class="rd-para" data-paragraph="'+i+'"><b class="rd-letter">'+esc(p.label)+'</b><div><p class="rd-p" data-text="'+i+'">'+html+'</p>'+
        p.images.map(src=>'<img class="paper-image" alt="原文插图" src="'+src+'">').join('')+
        (r?.seen && p.translation?.length ? '<details class="paper-translation"><summary>'+esc(p.label)+' 段参考译文</summary><p>'+p.translation.map(esc).join(' ')+'</p></details>' : '')+'</div></div>'
    }).join('')
  }
  function reportHtml() {
    const graded = Object.values(run.first).filter(f=>f.ok!==null)
    const correct = graded.filter(f=>f.ok).length
    const unsure = Object.values(run.first).filter(f=>f.ok && f.unsure).length
    const missed = run.numbers.length-graded.length
    const elapsed = run.deadline ? Math.min(run.submitted-run.at,3600000) : run.elapsed
    const reinforce = reinforcementNumbers().length
    return '<section class="exam-report"><h3>交卷成绩</h3><p><strong>'+correct+' / '+graded.length+
      '</strong> 题答对 · 用时 '+K.clock(Math.round(elapsed/1000))+'</p><p>'+ (graded.length-correct)+' 道错题 · '+unsure+' 道答对但没把握'+
      (missed?' · '+missed+' 题暂不计分':'')+'</p>'+
      (reinforce?'<p>已加入第 1、3、7 天重练，可先独立改错。</p>':'')+
      (reinforce ? button('boost','立即重练这 '+reinforce+' 题') : '')+
      button('report',run.keyList?'收起全卷答案':'查看全卷答案和解析')+
      (!run.keyList && run.numbers.some(n=>!run.review[n]?.seen && !run.review[n]?.second)
        ? '<p class="muted">展开全卷答案会结束独立二答。想自己改错，可以先在下方找证据、再答一次。</p>' : '')+
      (run.keyList ? '<ol class="exam-key">'+run.numbers.map(n=>{
        const q=paper.questions.find(q=>q.n===n), f=run.first[n]
        return '<li><b>Q'+n+' · '+(f.ok===null?'未计分':f.ok?'正确':'错误')+'</b><p>你的作答：'+esc(f.answer || '未答')+'<br>'+esc(keyLabel(f))+'：'+esc(f.keys.join(' / ') || '待补')+'</p>'+
          (f.explanationNeedsReview?'<p>解析待核对。你的答案表与题包答案有出入，本题按你的答案表计分。</p>':'')+
          (q.why?'<p>'+esc(q.why.keyword)+' → '+esc(q.why.phrase)+'<br>'+esc(q.why.detail)+'</p>'+button('report-jump','回原文核对','data-n="'+n+'"'):'<p>解析待核对</p>')+'</li>'
      }).join('')+'</ol>' : '')+'</section>'
  }
  // Computer-delivered IELTS look: candidate bar with countdown, passage and questions side by
  // side with a draggable divider, a question navigator by part, text size and colour options.
  const FONTS = { s: '小', m: '标准', l: '大', xl: '特大' }
  const COLOURS = { std: '黑字白底', dark: '白字黑底', yellow: '黄字黑底' }
  const prefs = () => Object.assign({ font: 'm', colour: 'std', split: window.innerWidth >= 1280 ? 54 : 52 }, K.get('paper:cbt', {}))
  const setPrefs = patch => K.set('paper:cbt', Object.assign(prefs(), patch))
  const ic = (name, label) => V.icon(name) + (label ? '<span>' + esc(label) + '</span>' : '')
  const iconBtn = (act, name, label, attr = '') => '<button type="button" class="btn cbt-ib" data-paper="' + act + '" title="' + esc(label) + '" aria-label="' + esc(label) + '" ' + attr + '>' + V.icon(name) + '</button>'
  function partInstr(part, pool) {
    const ns = pool.filter(n => paper.questions.find(x => x.n === n).part === part)
    return ns.length ? 'Read the text and answer Questions ' + ns[0] + (ns.length > 1 ? '–' + ns[ns.length - 1] : '') + '.' : ''
  }
  function navHtml(pool, rev) {
    const parts = paper.exam ? [...new Set(pool.map(n => paper.questions.find(x => x.n === n).part))] : [passage().part || 1]
    const partOf = n => (paper.exam ? paper.questions.find(x => x.n === n).part : parts[0])
    const cur = current()
    return parts.map((part) => {
      const ns = pool.filter(n => partOf(n) === part)
      const done = ns.filter(n => (rev ? run.review[n]?.seen || run.review[n]?.second : run.answers[n]?.trim())).length
      const btns = ns.map((n) => {
        const st = rev ? (run.review[n]?.seen ? ' is-ans is-seen' : run.review[n]?.second ? ' is-ans' : '') + (run.first[n]?.ok === false ? ' is-wrong' : run.first[n]?.ok ? ' is-right' : '')
          : (run.answers[n]?.trim() ? ' is-ans' : '') + (run.unsure[n] ? ' is-flag' : '')
        return '<button type="button" class="cbt-q' + st + '" data-paper="pick" data-n="' + n + '" aria-pressed="' + (run.n === n) + '" aria-label="第 ' + n + ' 题' + (st.includes('is-ans') ? '，已答' : '，未答') + (st.includes('is-flag') ? '，已标记' : '') + '">' + n + '</button>'
      }).join('')
      const here = cur && partOf(cur.n) === part
      return '<div class="cbt-grp' + (here ? ' is-here' : '') + '"><button type="button" class="cbt-grp-label" data-paper="part" data-first="' + ns[0] + '">Part ' + part + '<small>' + done + ' / ' + ns.length + '</small></button><span class="cbt-grp-qs">' + btns + '</span></div>'
    }).join('')
  }
  function draw() {
    if (!body || !active) return
    selection = null
    const rev = run.phase==='review'
    const q = current()
    const marked = rev ? Object.values(run.first).filter(x=>x.ok!==null) : []
    const pool = rev && !run.showAll && run.queue.length ? run.queue : run.numbers
    const pos = pool.indexOf(run.n)
    const pf = prefs()
    const kind = run.parent?'错题强化':run.retry?'今日重练':paper.exam?'整套模考':paper.cloze?'原句定位填空':paper.localDrill?'配套定位练习':paper.original?'原创判断题':'原书题'
    const tools = rev ? (!review().seen && !review().second ? button('evidence','记为本题证据') : '') :
      '<button type="button" class="btn" data-paper="mark">'+ic('highlighter','划关键词')+'</button><button type="button" class="btn" data-paper="note">'+ic('sticky-note','笔记')+'</button><button type="button" class="btn ghost" data-paper="clear">'+ic('eraser','清除划线')+'</button>'
    const notes = run.marks.filter(m=>m.note!=null && (!paper.exam || m.part===passage().part))
    const noteList = !rev && notes.length ? '<details class="cbt-notes" open><summary>'+ic('sticky-note','笔记 '+notes.length)+'</summary><ul>'+notes.map(m=>{
      const i=run.marks.indexOf(m)
      return '<li><q lang="en">'+esc(m.text.slice(0,60))+'</q><textarea class="text-input" rows="2" data-note="'+i+'" placeholder="写下你的笔记">'+esc(m.note)+'</textarea><button type="button" class="btn ghost cbt-ib" data-paper="unnote" data-i="'+i+'" title="删除笔记" aria-label="删除笔记">'+V.icon('trash-2')+'</button></li>'}).join('')+'</ul></details>' : ''
    const settings = '<details class="cbt-settings"><summary class="btn cbt-ib" title="字号和颜色" aria-label="字号和颜色">'+V.icon('type')+'</summary><div class="cbt-pop" role="group" aria-label="显示设置">'+
      '<span class="label">字号</span><div class="seg">'+Object.entries(FONTS).map(([k,v])=>'<button type="button" data-paper="font" data-v="'+k+'" aria-pressed="'+(pf.font===k)+'">'+v+'</button>').join('')+'</div>'+
      '<span class="label">颜色</span><div class="seg">'+Object.entries(COLOURS).map(([k,v])=>'<button type="button" data-paper="colour" data-v="'+k+'" aria-pressed="'+(pf.colour===k)+'">'+v+'</button>').join('')+'</div></div></details>'
    const part = passage().part
    body.innerHTML='<section class="rd-run paper-desk cbt cbt-fs-'+pf.font+' cbt-c-'+pf.colour+(rev?' is-review':'')+(run.pane==='q'?' show-q':'')+'" style="--cbt-split:'+pf.split+'%">'+
      '<header class="cbt-top"><div class="cbt-cand">'+V.icon('user-round')+'<div><b>IELTS Academic Reading</b><span>'+esc(ref(paper))+' · '+kind+'</span></div></div>'+
      '<div class="cbt-time">'+(rev ? ic('clipboard-list','复盘 '+run.queue.length+' 题 · 已计分 '+marked.length+' · 待补答案 '+(run.numbers.length-marked.length)) : V.icon('clock')+'<span data-clock></span>')+'</div>'+
      '<div class="cbt-actions">'+settings+'<button type="button" class="btn ghost" data-paper="home">'+ic('chevron-left','返回题库')+'</button>'+(!rev && q ? '<button type="button" class="btn primary" data-paper="finish">'+ic('send','交卷')+'</button>' : '')+'</div></header>'+
      '<div class="cbt-partbar"><b>'+(paper.exam ? 'Part '+part : esc(kind))+'</b><span lang="en">'+esc(paper.exam ? partInstr(part,pool) : partInstr(part, pool) || '')+'</span></div>'+
      '<div class="rd-pane-seg sk-actions">'+button('text','原文')+button('q',rev && review().seen?'返回本题解析':rev?'复盘':'题目')+'</div>'+
      '<div class="rd-split cbt-split"><section class="rd-text" data-scroll="text"><div class="rd-tools">'+tools+'</div>'+noteList+'<article class="rd-article"><h3>'+esc(title(passage()))+'</h3>'+article()+'</article></section>'+
      '<div class="cbt-divider" role="separator" aria-orientation="vertical" aria-label="拖动调整原文和题目的宽度" aria-valuenow="'+pf.split+'" aria-valuemin="25" aria-valuemax="75" tabindex="0">'+V.icon('grip-vertical')+'</div>'+
      '<section class="rd-qs" data-scroll="q">'+(rev ? reportHtml() : '')+
      (rev ? '<h3>证据复盘</h3><p class="muted">错题、没把握和待补答案的题已集中在这里。'+(run.queue.length?'':'本次全部独立答对。')+'</p>' : '')+
      (rev && run.queue.length<run.numbers.length && run.queue.length ? button('all',run.showAll?'只看复盘题':'查看全部题目') : '')+
      (q ? questionHtml(q) : '<p>这篇原文还缺题页。</p>')+
      '<div class="sk-actions">'+(pos>0?button('pick','上一题','data-n="'+pool[pos-1]+'"'):'')+
      (pos<pool.length-1?button('pick','下一题','data-n="'+pool[pos+1]+'"'):rev?button('home','完成复盘','',true):'')+'</div></section></div>'+
      '<footer class="cbt-foot">'+(!rev && q ? '<button type="button" class="btn cbt-flag" data-paper="flag" aria-pressed="'+!!run.unsure[run.n]+'">'+ic('bookmark',run.unsure[run.n]?'已标记复查':'标记复查')+'</button>' : '<span></span>')+
      '<nav class="paper-nav cbt-nav" aria-label="题号">'+navHtml(pool,rev)+'</nav>'+
      '<div class="cbt-arrows">'+iconBtn('pick','arrow-left','上一题',pos>0?'data-n="'+pool[pos-1]+'"':'disabled')+iconBtn('pick','arrow-right','下一题',pos<pool.length-1?'data-n="'+pool[pos+1]+'"':'disabled')+'</div></footer></section>'
    body.querySelectorAll('[data-scroll]').forEach(el=>{
      const posKey = el.dataset.scroll==='text' ? textPosition() : 'q'
      el.scrollTop=run.pos[posKey] || 0
      el.onscroll=()=>{if (active && run && el.isConnected && el.clientHeight) {run.pos[posKey]=el.scrollTop; save()}}
    })
    body.querySelector('.cbt-nav [aria-pressed="true"]')?.scrollIntoView({block:'nearest',inline:'nearest'})
    clock()
  }
  /** Drag (or arrow keys on) the divider between the passage and the questions. */
  function wireDivider(el) {
    let drag = null
    const apply = (pct) => {
      const v = Math.max(25, Math.min(75, Math.round(pct)))
      const desk = el.querySelector('.cbt')
      desk?.style.setProperty('--cbt-split', v + '%')
      desk?.querySelector('.cbt-divider')?.setAttribute('aria-valuenow', v)
      return v
    }
    el.addEventListener('pointerdown', (e) => {
      const d = e.target.closest('.cbt-divider')
      if (!d) return
      const box = d.parentElement.getBoundingClientRect()
      drag = { box, id: e.pointerId }
      d.setPointerCapture(e.pointerId)
      e.preventDefault()
    })
    el.addEventListener('pointermove', (e) => {
      if (drag) drag.v = apply(((e.clientX - drag.box.left) / drag.box.width) * 100)
    })
    const end = () => { if (drag?.v) setPrefs({ split: drag.v }); drag = null }
    el.addEventListener('pointerup', end)
    el.addEventListener('pointercancel', end)
    el.addEventListener('keydown', (e) => {
      if (!e.target.closest?.('.cbt-divider') || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return
      e.preventDefault()
      setPrefs({ split: apply(prefs().split + (e.key === 'ArrowLeft' ? -5 : 5)) })
    })
  }
  function setPane(pane) {
    run.pane=pane
    body.querySelector('.rd-run').classList.toggle('show-q',pane==='q')
    const el=body.querySelector('[data-scroll="'+pane+'"]')
    el.scrollTop=run.pos[pane==='text'?textPosition():'q'] || 0
    save()
  }
  function capture() {
    if (!active || !run || !body?.isConnected) return
    const s=window.getSelection()
    if (!s?.rangeCount || s.isCollapsed) return
    const range=s.getRangeAt(0)
    const node=range.startContainer
    const el=(node.nodeType===1 ? node : node.parentElement)?.closest('[data-text]')
    if (!el || !el.contains(range.endContainer) || !body.contains(el)) {selection=null;return}
    const prefix=range.cloneRange()
    prefix.selectNodeContents(el)
    prefix.setEnd(range.startContainer,range.startOffset)
    selection={part:passage().part,i:Number(el.dataset.text),start:prefix.toString().length,end:prefix.toString().length+range.toString().length,text:range.toString()}
  }
  document.addEventListener('selectionchange',capture)
  function jump() {
    const why=current()?.why
    if (!why) return
    setPane('text')
    const i=passage().paras.findIndex(p=>p.label===why.label)
    const el=body.querySelector('[data-paragraph="'+i+'"]')
    ;(el?.querySelector('[data-anchor]') || el)?.scrollIntoView({block:'center'})
  }
  function zoomPlate() {
    const pageImage = body.querySelector('.paper-plate img')
    if (!pageImage) return
    const dlg = document.createElement('dialog')
    dlg.className = 'paper-lightbox'
    dlg.innerHTML = '<button type="button" class="btn">关闭原图</button><div><img alt="完整原题页"></div>'
    dlg.querySelector('img').src = pageImage.src
    dlg.querySelector('button').onclick = () => dlg.close()
    dlg.onclose = () => dlg.remove()
    body.append(dlg)
    dlg.showModal()
  }
  function keysForm(id) {
    const p=getPaper(id)
    keyPaper=id
    const existing=keyFor(id)
    const lines=Object.entries(existing).map(([n,opts])=>n+' '+opts.join(' / ')).join('\n')
    body.innerHTML='<div class="panel">'+button('home','返回题库')+'<h3>'+ref(p)+' · 补入我的答案表</h3><p>每行一个原题号和答案，例如 1 TRUE。多个可接受写法用 / 分开。未填写的题沿用题包参考答案。</p><textarea class="text-input" rows="12" aria-label="答案表" data-key>'+esc(lines)+'</textarea>'+button('savekeys','保存答案表','',true)+'</div>'
  }
  function applyKeys() {
    const lines=body.querySelector('[data-key]').value.trim().split(/[;\n]+/).filter(s=>s.trim())
    const p=getPaper(keyPaper), keys={}
    for (const line of lines) {
      const parsed=V.answers.parseKey(line)
      const item=parsed.items[0]
      if (parsed.errors.length || !item || item.group || keys[item.n] || !p.questions.some(q=>q.n===item.n))
        return V.toast('请检查题号、格式或重复行 · '+line)
      keys[item.n]=item.alts
    }
    K.set('paper:keys:'+p.id,keys)
    home()
    V.toast('已保存答案表，新作答将按此计分')
  }
  function submit(expired = false, confirmed = false) {
    if (run.phase!=='run') return
    const left=run.numbers.filter(n=>!run.answers[n]?.trim()).length
    if (!expired && left && !confirmed) {
      const dialog=document.createElement('dialog')
      dialog.className='cbt-confirm'
      dialog.setAttribute('aria-labelledby','paper-confirm-title')
      dialog.innerHTML='<form method="dialog"><p id="paper-confirm-title">还有 '+left+' 题没答，确定交卷？</p><button class="btn" autofocus>继续答题</button> <button class="btn primary" value="submit">仍然交卷</button></form>'
      body.querySelector('.cbt').append(dialog)
      dialog.onclose=()=>{
        if (!dialog.isConnected) return
        dialog.remove()
        if (dialog.returnValue==='submit') submit(false,true)
      }
      dialog.showModal()
      return
    }
    pauseClock()
    const next=plan()
    const keys = paper.exam ? {} : keyFor(paper.id)
    if (paper.exam) {
      const overrides = new Map([...paper.sources.keys()].map(id=>[id,keyFor(id)]))
      for (const q of paper.questions) {
        const own = overrides.get(q.source)?.[q.sourceN]
        if (own?.length) keys[q.n] = own
      }
    }
    if (!M.finish(run,paper,keys,next,Date.now(),match)) return
    K.set('paper:plan',next)
    K.set('paper:attempts',index().map(a=>a.id===run.id?{...a,phase:'review'}:a))
    if (!run.retry && !run.parent && !paper.localDrill && !paper.original && run.numbers.some(n => run.answers[n]?.trim())) V.daily.mark('read',1)
    save(); draw()
  }
  function reinforcementNumbers() {
    return run.numbers.filter(n=>run.first[n].ok===false || run.first[n].unsure)
  }
  function action(el) {
    const a=el.dataset.paper
    if (a==='demo') return start(L.demo.id)
    if (a==='retry-load') {L.retry();return render(body)}
    if (a==='expressions') {leave();V.expressions.begin();V.pages.reading.open('expr');return V.go('reading')}
    if (a==='home') return home()
    if (a==='choose-exam') {
      onlyOriginal = false
      selectedTest = Number(el.dataset.testNumber)
      K.set('paper:book',Number(el.dataset.bookNumber))
      home()
      body.querySelector('.exam-card button')?.focus()
      return
    }
    if (a==='start') return start(el.dataset.id)
    if (a==='resume') return resume(el.dataset.id)
    if (a==='due') return beginDue()
    if (a==='keys') return keysForm(el.dataset.id)
    if (a==='savekeys') return applyKeys()
    if (!run) return
    if (a==='boost' && run.phase==='review') {
      const numbers=reinforcementNumbers()
      if (numbers.length) return start(paper.id,numbers,false,run)
    }
    if (a==='finish') return submit()
    if (a==='text' || a==='q') return setPane(a)
    if (a==='jump') return jump()
    if (a==='zoom') return zoomPlate()
    if (a==='font' || a==='colour') {
      setPrefs({ [a]: el.dataset.v })
      save(); draw()
      body.querySelector('.cbt-settings')?.setAttribute('open', '')
      return
    }
    if (a==='flag') run.unsure[run.n]=!run.unsure[run.n]
    if (a==='unnote') run.marks.splice(Number(el.dataset.i),1)
    if (a==='clear') run.marks=[]
    if (a==='mark' || a==='evidence' || a==='note') {
      capture()
      if (!selection?.text.trim()) return V.toast('请在原文同一段内选中关键词或证据句')
      if (a==='mark') run.marks.push(selection)
      else if (a==='note') run.marks.push(Object.assign({}, selection, { note: '' }))
      else { review().evidence=selection; run.pane='q' }
      window.getSelection()?.removeAllRanges()
    }
    if (a==='report') {
      run.keyList=!run.keyList
      if (run.keyList) for (const n of run.numbers) (run.review[n] ||= {}).seen ||= Date.now()
    }
    if (a==='report-jump') {
      run.n=Number(el.dataset.n); run.showAll=true; run.keyList=false
      save(); draw(); return jump()
    }
    if (a==='all') {run.showAll=!run.showAll; if (!run.showAll) run.n=run.queue[0]}
    if (a==='pick') {run.n=Number(el.dataset.n);run.pos.q=0}
    if (a==='part') {run.n=Number(el.dataset.first);run.pos.q=0}
    if (a==='second' && !M.checkSecond(run,current(),review().draft,match,Date.now()))
      return V.toast('先标出原文证据并填写二答')
    if (a==='reason') review().reason=reasons[Number(el.dataset.i)]
    if (a==='reveal') review().seen ||= Date.now()
    if (a==='clip') {
      const inputs=[...body.querySelectorAll('[data-pair]')].map(e=>e.value.trim())
      if (inputs.some(s=>!s)) return V.toast('请补齐两种表达和原句')
      const [from,to,sentence]=inputs, clips=K.get('paper:clips',[])
      if (!clips.some(c=>c.from===from && c.to===to && c.sentence===sentence))
        K.set('paper:clips',[...clips,{from,to,sentence,source:ref(paper)+' Q'+run.n}])
      return V.toast('表达已收藏')
    }
    save(); draw()
    if (a==='reveal' && current().why) jump()
    if (a==='note') body.querySelector('[data-note="'+(run.marks.length-1)+'"]')?.focus()
  }
  function onInput(e) {
    const el=e.target
    if (!run) return
    if (el.dataset.note!=null) {
      const m=run.marks[Number(el.dataset.note)]
      if (m) { m.note=el.value; save() }
      return
    }
    if (run.phase==='run' && run.deadline && run.deadline<=Date.now()) return submit(true)
    if (el.matches('[data-response]')) {
      if (run.phase==='run') run.answers[run.n]=el.value
      else review().draft=el.value
    } else if (el.matches('[data-unsure]')) run.unsure[run.n]=el.checked
    else if (el.dataset.pair) review()[el.dataset.pair]=el.value
    else return
    save()
    // Keep the navigator in step with the answer without redrawing the input being typed in.
    const nb = body.querySelector('.cbt-nav [data-n="'+run.n+'"]')
    if (nb && run.phase==='run') {
      const answered=!!run.answers[run.n]?.trim()
      nb.classList.toggle('is-ans', answered)
      nb.setAttribute('aria-label','第 '+run.n+' 题'+(answered?'，已答':'，未答')+(run.unsure[run.n]?'，已标记':''))
      const group=nb.closest('.cbt-grp')
      group.querySelector('small').textContent=group.querySelectorAll('.is-ans').length+' / '+group.querySelectorAll('.cbt-q').length
      nb.classList.toggle('is-flag', !!run.unsure[run.n])
      const fl = body.querySelector('.cbt-flag')
      if (fl && el.matches('[data-unsure]')) draw()
    }
  }
  async function render(el) {
    active=true
    const token=++epoch
    body=el
    if (!ready) body.innerHTML='<div class="panel">正在读取阅读题库…</div>'
    try { await L.load(); ready=true }
    catch (e) { if (token===epoch) {home(); V.toast('读取私人题库失败 · '+e.message)} return }
    if (token!==epoch || !el.isConnected) return
    const open=K.get('paper:open',null)
    if (run && run.id===open) draw()
    else if (open) resume(open)
    else home()
    if (K.get('paper:wantDue',false)) {K.set('paper:wantDue',false);beginDue()}
  }
  function mount(el) {
    wireDivider(el)
    const tools='[data-paper="mark"],[data-paper="note"],[data-paper="evidence"]'
    el.addEventListener('pointerdown',e=>{if(e.target.closest(tools))capture(); else selection=null})
    el.addEventListener('mousedown',e=>{if(e.target.closest(tools))e.preventDefault()})
    const fitKeyboard=()=>{
      const desk=el.querySelector('.cbt'), viewport=window.visualViewport
      if (!desk || !viewport || viewport.scale!==1) return
      desk.style.bottom=Math.max(0,innerHeight-viewport.height-viewport.offsetTop)+'px'
      const field=document.activeElement
      if (desk.contains(field) && field.matches('textarea,input:not([type=checkbox])')) field.scrollIntoView({block:'nearest'})
    }
    window.visualViewport?.addEventListener('resize',fitKeyboard)
    el.addEventListener('focusin',fitKeyboard)
    el.addEventListener('click',e=>{const btn=e.target.closest('[data-paper]');if(btn && active)action(btn)})
    el.addEventListener('input',onInput)
    el.addEventListener('change',async e=>{
      if (!active) return
      if (e.target.matches('[data-original]')) {onlyOriginal=e.target.checked; return home()}
      if (e.target.matches('[data-paper-test]')) {selectedTest=Number(e.target.value); return home()}
      if (e.target.matches('[data-book]')) {K.set('paper:book',Number(e.target.value));return home()}
      if (e.target.matches('[data-paper-file]')) {
        const file=e.target.files[0]
        if (!file) return
        try { await L.importPack(JSON.parse(await file.text())); if(active)home();V.toast('私人题包已导入') }
        catch(err) {V.toast(err.message)}
      } else onInput(e)
    })
  }
  V.papers={render,mount,leave,due,busy:()=>active && run?.phase==='run'}
})()
