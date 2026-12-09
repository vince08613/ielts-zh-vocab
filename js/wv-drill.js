/* 写作 · 写作词汇: the writing-vocabulary handbook from the private pack (13 topics).
   语料: see the Chinese (and the usual collocations), type the English phrase. A phrase written
   wrong comes back 4 items later; every phrase is then reviewed after 1, 3, 7, 15, 30, 60 days.
   A hint or practice before the review date does not move the schedule.
   句子: the handbook's translation sentences, judged by js/translate-check.js, with the topic
   phrase each sentence practises. 浏览: the phrase table with the English covered, like the
   handbook's dictation sheet. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { esc, icon } = V
  const K = V.kit
  const M = V.wvMatch
  const DAY = 864e5
  const STEPS = [1, 3, 7, 15, 30, 60]
  const RUN = 10
  // 背词训练 runs the vocabulary trainer on the 写作词汇 wordbook (word cards, 英译中, 中译英);
  // 语料默写 is the phrase-writing drill with its own 1-3-7-15-30-60 day reviews.
  const SUBS = [{ value: 'train', label: '背词训练' }, { value: 'phrase', label: '语料默写' }, { value: 'sent', label: '句子' }, { value: 'browse', label: '浏览' }]

  let run = null // { ids, pos, res, typed, hint, firstOk, first: Set, again: Map(id -> times queued), prev }
  let reveal = new Set()

  const topics = () => V.priv.vocab()
  const phrases = () => topics().flatMap(t => t.phrases.map(p => Object.assign({ topic: t.id, tname: t.name }, p)))
  const byId = id => phrases().find(p => p.id === id)
  const stats = () => K.get('wvstats', {})
  const isDue = (x, now) => x && x.n && x.due && x.due <= now
  const sub = () => K.get('wv:sub', 'train')

  /* ---------- sentences: the shared translation drill ---------- */

  let cache = null
  function sentItems() {
    const pack = V.priv.get()
    if (!pack)
      return []
    if (cache && cache.built === pack.built)
      return cache.items
    const items = pack.wvocab.flatMap(t => t.sentences.map((s, i) => ({ no: s.id, num: i + 1, zh: s.zh, book: s.en, orig: s.orig, why: s.why, section: t.name, hint: s.hint, targets: s.targets, minCover: s.minCover })))
    cache = { built: pack.built, items }
    return items
  }
  const sent = V.sentDrill({
    statsKey: 'wvsentstats',
    acceptKey: 'wvsentaccept',
    daily: 'sent',
    run: 5,
    items: sentItems,
    itemOf: (s, acc) => ({ refs: [s.book], keys: [], targets: s.targets, minCover: s.minCover, accepted: acc }),
    hintKeys: s => (s.targets || []).map(t => t.zh),
    label: s => s.num,
    note: '这些句子来自写作词汇手册，每句都在练本话题的一两个语料。判分时检查意思是否完整、拼写和常见语法错误；没用上要练的语料会提醒你，但意思对了仍算基本正确。手册里有错的答案已经改正，原句在“勘误”里。',
  })

  /* ---------- phrases ---------- */

  function record(p, ok, hinted) {
    const all = stats()
    const x = Object.assign({ n: 0, ok: 0, wrong: 0, hint: 0, lvl: 0, due: 0, at: 0, lastOk: false }, all[p.id])
    const now = Date.now()
    x.n++
    x.at = now
    if (ok && !hinted) {
      x.ok++
      x.lastOk = true
      if (!x.due || x.due <= now) {
        x.lvl = Math.min(x.lvl + 1, STEPS.length)
        x.due = now + STEPS[x.lvl - 1] * DAY
      }
    }
    else {
      x[hinted && ok ? 'hint' : 'wrong']++
      x.lastOk = false
      x.lvl = 0
      x.due = now
    }
    all[p.id] = x
    K.set('wvstats', all)
    if (V.daily)
      V.daily.mark('wv', 1)
  }

  /** Today's phrases: due ones first, then new ones in handbook order. */
  function pick(kind, topic) {
    const st = stats()
    const now = Date.now()
    let list = phrases().filter(p => !topic || p.topic === topic)
    if (kind === 'due')
      return list.filter(p => isDue(st[p.id], now) && st[p.id].lastOk).sort((a, b) => st[a.id].due - st[b.id].due)
    if (kind === 'wrong')
      return list.filter(p => st[p.id] && !st[p.id].lastOk)
    if (kind === 'topic')
      return list.filter(p => !st[p.id] || !st[p.id].lastOk || isDue(st[p.id], now))
    const due = list.filter(p => st[p.id] && (!st[p.id].lastOk || isDue(st[p.id], now))).sort((a, b) => st[a.id].due - st[b.id].due)
    const fresh = list.filter(p => !st[p.id])
    list = due.concat(fresh)
    return list.slice(0, RUN)
  }

  function start(kind, topic) {
    const list = pick(kind, topic).slice(0, kind === 'topic' ? 20 : 40)
    if (!list.length)
      return V.toast(kind === 'due' ? '现在没有到期的语料' : '没有可练的语料')
    run = { ids: list.map(p => p.id), pos: 0, res: null, typed: '', hint: false, firstOk: 0, first: new Set(), again: new Map(), prev: null }
    return true
  }

  function submit(body) {
    const inp = body.querySelector('#wv-answer')
    const val = inp ? inp.value.trim() : ''
    if (!val)
      return inp && inp.focus()
    const id = run.ids[run.pos]
    const p = byId(id)
    const res = M.judge(val, p)
    run.typed = val
    run.res = res
    const firstTry = !run.first.has(id)
    if (firstTry) {
      run.first.add(id)
      record(p, res.ok, run.hint)
      if (res.ok && !run.hint)
        run.firstOk++
    }
    // Missed or hinted: it comes back 4 items later, up to 3 times in one run.
    if (!res.ok || run.hint) {
      const n = run.again.get(id) || 0
      if (n < 3) {
        run.again.set(id, n + 1)
        run.ids.splice(Math.min(run.ids.length, run.pos + 4), 0, id)
      }
    }
    // A right answer without a hint moves on at once; the banner shows what it was.
    if (res.ok && !run.hint) {
      run.prev = { en: p.en, zh: p.zh }
      return next(body, true)
    }
    render(body)
  }

  function next(body, keepPrev) {
    run.pos++
    run.res = null
    run.typed = ''
    run.hint = false
    if (!keepPrev)
      run.prev = null
    render(body)
  }

  function runHtml() {
    const id = run.ids[run.pos]
    const p = byId(id)
    const res = run.res
    const again = run.ids.indexOf(id) < run.pos
    const fb = res ? `<div class="sd-fb ${res.ok ? 'is-close' : 'is-wrong'}">
        <div class="sd-fb-row"><b>${res.ok ? '对了（看过提示，不算独立写对）' : res.near ? '差一个字母' : '不对'}</b></div>
        <div class="sd-fb-row"><span class="label">答案</span><b lang="en">${esc(p.en)}</b></div>
        ${p.use ? `<div class="sd-fb-row"><span class="label">搭配</span><span lang="en">${esc(p.use)}</span></div>` : ''}
        ${!res.ok ? `<div class="sd-fb-row muted"><span class="label">你写的</span><s lang="en">${esc(run.typed)}</s></div>` : ''}</div>` : ''
    return `<div class="sd-run wv-run">
      <div class="sd-top"><span class="tag">${esc(p.tname)}${p.cat ? ` · ${esc(p.cat)}` : ''}</span>${again ? '<span class="tag warn">再写一次</span>' : ''}<span class="muted sd-count">${run.pos + 1} / ${run.ids.length}</span><span class="spacer"></span>
        <button type="button" class="btn ghost" data-act="wv-quit">${icon('x')}<span>结束</span></button></div>
      ${run.prev && !res ? `<div class="gd-prev">${icon('circle-check')}<span>上一条正确：<span lang="en">${esc(run.prev.en)}</span></span></div>` : ''}
      <div class="sd-q panel">
        <p class="wv-zh">${esc(p.zh)}</p>
        ${p.use && !res ? `<p class="muted wv-use">常见搭配：<span lang="en">${esc(p.use)}</span></p>` : ''}
        ${run.hint && !res ? `<p class="gd-rule" lang="en">${esc(M.hint(p.en))}</p>` : ''}
        <input id="wv-answer" class="text-input gd-input wide" type="text" lang="en" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${esc(run.typed)}"${res ? ' readonly' : ''} placeholder="写出英文语料">
        ${fb}
        <div class="sk-actions"><span class="spacer"></span>
          ${res ? `<button type="button" class="btn primary" data-act="wv-next">${icon('arrow-right')}<span>下一条</span></button>`
            : `<button type="button" class="btn ghost" data-act="wv-hint"${run.hint ? ' disabled' : ''}>${icon('lightbulb')}<span>首字母</span></button>
               <button type="button" class="btn primary" data-act="wv-check">${icon('send')}<span>提交</span></button>`}</div></div></div>`
  }

  function homeHtml() {
    const st = stats()
    const now = Date.now()
    const all = phrases()
    const dueN = all.filter(p => isDue(st[p.id], now) && st[p.id].lastOk).length
    const wrongN = all.filter(p => st[p.id] && !st[p.id].lastOk).length
    const knownN = all.filter(p => st[p.id] && st[p.id].lastOk).length
    const today = pick('today')
    const fresh = today.filter(p => !st[p.id]).length
    const sum = run && run.pos >= run.ids.length
      ? `<div class="panel sd-sum-box"><div class="sd-sum-score"><b>${run.firstOk}</b><span>/ ${run.first.size}</span></div><div><b>本组完成</b><div class="muted">第一次就写对 ${run.firstOk} 条${run.first.size - run.firstOk ? `，没写对的 ${run.first.size - run.firstOk} 条已安排复习` : ''}</div></div></div>` : ''
    const rows = topics().map((t) => {
      const ok = t.phrases.filter(p => st[p.id] && st[p.id].lastOk).length
      const due = t.phrases.filter(p => isDue(st[p.id], now) && st[p.id].lastOk).length
      return `<li class="sd-group"><div class="sd-gname"><b>${esc(t.name)}</b><span class="muted">${t.phrases.length} 条 · 记住 ${ok}${due ? ` · 到期 ${due}` : ''} · ${t.sentences.length} 句</span></div>
        <div class="sbar" role="img" aria-label="记住 ${ok} / ${t.phrases.length}"><span class="b-mastered" style="width:${(ok / Math.max(1, t.phrases.length)) * 100}%"></span></div>
        <button type="button" class="btn" data-act="wv-start" data-kind="topic" data-topic="${esc(t.id)}">${icon('play')}<span>练习</span></button></li>`
    }).join('')
    return `<div class="s-home">${sum}
      <div class="sk-actions sd-quick"><button type="button" class="btn primary lg" data-act="wv-start" data-kind="today"${today.length ? '' : ' disabled'}>${icon('play')}<span>今日 ${today.length} 条</span><small>${today.length - fresh ? `复习 ${today.length - fresh} · ` : ''}新 ${fresh}</small></button>
        <button type="button" class="btn" data-act="wv-start" data-kind="due"${dueN ? '' : ' disabled'}>${icon('calendar-clock')}<span>到期 ${dueN}</span></button>
        <button type="button" class="btn" data-act="wv-start" data-kind="wrong"${wrongN ? '' : ' disabled'}>${icon('book-x')}<span>没记住的 ${wrongN}</span></button><span class="spacer"></span>
        <span class="muted">记住 ${knownN} / ${all.length}</span></div>
      <ul class="sd-groups">${rows}</ul>
      <p class="sk-note">${icon('info')}<span>看中文写出英文语料，常见搭配可以一起写（promote equality 也算对），英美拼写都算。写错的语料隔 4 条再出，同一组里最多再出 3 遍；写对后按 1、3、7、15、30、60 天复习。用了首字母提示的不算独立写对。</span></p></div>`
  }

  function browseHtml() {
    const t = topics().find(x => x.id === K.get('wv:topic', '')) || topics()[0]
    const hide = K.get('wv:hide', true)
    const st = stats()
    let cat = null
    const rows = t.phrases.map((p) => {
      const head = p.cat && p.cat !== cat ? `<tr class="wv-cat"><th colspan="3">${esc(p.cat)}</th></tr>` : ''
      cat = p.cat
      const open = !hide || reveal.has(p.id)
      const s = st[p.id]
      return `${head}<tr><td>${esc(p.zh)}</td>
        <td lang="en">${open ? esc(p.en) : `<button type="button" class="wv-mask" data-act="wv-reveal" data-id="${esc(p.id)}" aria-label="显示英文">${esc(M.hint(p.en).replace(/[a-z]/gi, '·'))}</button>`}</td>
        <td class="muted" lang="en">${esc(p.use)}${s ? ` <span class="tag ${s.lastOk ? 'ok' : 'bad'}">${s.lastOk ? '记住' : '没记住'}</span>` : ''}</td></tr>`
    }).join('')
    return `<div class="wv-browse">
      <div class="sk-bar"><select data-act="wv-topic" aria-label="话题">${topics().map(x => `<option value="${esc(x.id)}"${x.id === t.id ? ' selected' : ''}>${esc(x.name)}（${x.phrases.length}）</option>`).join('')}</select>
        ${V.seg('wv-hide', [{ value: '1', label: '遮住英文' }, { value: '0', label: '显示英文' }], hide ? '1' : '0')}<span class="spacer"></span>
        <button type="button" class="btn primary" data-act="wv-start" data-kind="topic" data-topic="${esc(t.id)}">${icon('play')}<span>练这个话题</span></button></div>
      <div class="sk-table-wrap"><table class="sk-table wv-table"><thead><tr><th>中文</th><th>英文语料</th><th>常见搭配</th></tr></thead><tbody>${rows}</tbody></table></div></div>`
  }

  /* ---------- page ---------- */

  function render(body) {
    if (!V.priv.get()) {
      body.innerHTML = V.priv.emptyHtml('写作词汇')
      return
    }
    const s = sub()
    if (run && run.pos < run.ids.length && s === 'phrase') {
      body.innerHTML = `<div class="wv">${runHtml()}</div>`
      const inp = body.querySelector('#wv-answer')
      if (inp && !run.res)
        inp.focus({ preventScroll: true })
      else if (run.res)
        body.querySelector('[data-act="wv-next"]').focus({ preventScroll: true })
      return
    }
    if (s === 'sent' && sent.active()) {
      body.innerHTML = '<div class="wv"></div>'
      return sent.render(body.firstChild)
    }
    body.innerHTML = `<div class="wv"><div class="pc-subs">${V.seg('wv-sub', SUBS, s)}</div><div class="wv-body"></div></div>`
    const box = body.querySelector('.wv-body')
    if (s === 'sent')
      sent.render(box)
    else if (s === 'browse')
      box.innerHTML = browseHtml()
    else if (s === 'phrase')
      box.innerHTML = homeHtml()
    else
      box.innerHTML = V.bookTrain.html('WV', { note: '13 个话题' })
  }

  function act(name, el, body) {
    if (name.startsWith('s-')) {
      const box = body.querySelector('.wv') || body
      return Promise.resolve(sent.act(name, el, box)).then(() => {
        if (!sent.active())
          render(body)
      })
    }
    switch (name) {
      case 'wv-start':
        K.set('wv:sub', 'phrase')
        if (start(el.dataset.kind, el.dataset.topic))
          render(body)
        return
      case 'wv-check': return submit(body)
      case 'wv-next': return next(body)
      case 'wv-hint':
        run.typed = (body.querySelector('#wv-answer') || {}).value || ''
        run.hint = true
        return render(body)
      case 'wv-quit':
        run = null
        return render(body)
      case 'wv-reveal':
        reveal.add(el.dataset.id)
        return render(body)
    }
  }

  function onSeg(name, value, body) {
    if (name === 'wv-sub')
      K.set('wv:sub', value)
    else if (name === 'wv-hide') {
      K.set('wv:hide', value === '1')
      reveal = new Set()
    }
    render(body)
  }

  function onChange(e, body) {
    if (e.target.dataset.act === 'wv-topic') {
      K.set('wv:topic', e.target.value)
      reveal = new Set()
      render(body)
    }
  }

  function onKeydown(e, body) {
    if (e.target.id === 's-answer') {
      sent.onKeydown(e, body.querySelector('.wv') || body)
      // Enter on the last sentence ends the run: bring back the page tabs.
      if (!sent.active() && !body.querySelector('.wv .pc-subs'))
        render(body)
      return
    }
    if (e.target.id !== 'wv-answer' || e.key !== 'Enter' || e.isComposing || e.keyCode === 229 || !run)
      return
    e.preventDefault()
    if (run.res)
      next(body)
    else
      submit(body)
  }

  V.wvDrill = {
    render, act, onSeg, onChange, onKeydown,
    busy: () => !!(run && run.pos < run.ids.length) || sent.active(),
    current: () => (run && run.pos < run.ids.length ? byId(run.ids[run.pos]) : null),
    todayCount: () => (V.priv.get() ? pick('today').length : 0),
  }
})()
