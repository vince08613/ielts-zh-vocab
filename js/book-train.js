/* Wordbook entry panel for the listening and writing pages. Starting a wordbook runs the
   vocabulary trainer on it: word cards first, then 英译中 and 中译英 with spaced reviews. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { esc, icon } = V

  const DONE = ['passed', 'retained', 'skipped']

  function counts(list) {
    const c = { total: list.length, done: 0, learning: 0, fresh: null }
    for (const w of list) {
      const st = V.trainer.wordStatus(w.uid)
      if (DONE.includes(st))
        c.done++
      else if (st === 'learning')
        c.learning++
      else if (!c.fresh)
        c.fresh = w
    }
    return c
  }

  function bar(c) {
    const pct = n => `${c.total ? (n / c.total) * 100 : 0}%`
    return `<div class="sbar" role="img" aria-label="已学 ${c.done} / ${c.total}"><span class="b-mastered" style="width:${pct(c.done)}"></span><span class="b-learning" style="width:${pct(c.learning)}"></span></div>`
  }

  function startBtn(key, c, label, primary) {
    const uid = c.fresh ? c.fresh.uid : ''
    return `<button type="button" class="btn${primary ? ' primary' : ''}" data-act="bt-start" data-book="${esc(key)}" data-uid="${esc(uid)}"${c.fresh || c.learning ? '' : ' disabled'}>${icon('play')}<span>${esc(label)}</span></button>`
  }

  function row(key, name, list, sub) {
    const c = counts(list)
    return `<li class="bt-row">
      <div class="bt-name"><b>${esc(name)}</b><span class="muted">${list.length} 词${c.done ? ` · 已学 ${c.done}` : ''}${c.learning ? ` · 在学 ${c.learning}` : ''}${sub ? ` · ${esc(sub)}` : ''}</span></div>
      ${bar(c)}
      ${startBtn(key, c, c.done + c.learning ? '继续' : '开始', false)}</li>`
  }

  /**
   * key: wordbook key (LSV, L179, WV). opts.title, opts.note (source line).
   * Rows are scenes (with their sections inside) when the book has scenes, otherwise groups.
   */
  function html(key, opts = {}) {
    const ch = V.bookIndex(key)
    if (ch < 0)
      return ''
    const meta = V.data.chapters[ch]
    const list = V.chapterWords[ch]
    const names = meta.groupNames || []
    const inGroup = g => list.filter(w => w.group === g)
    const total = counts(list)
    let rows
    if (meta.scenes) {
      rows = meta.scenes.map((sc) => {
        const words = list.filter(w => sc.groups.includes(w.group))
        const inner = sc.groups.length > 1
          ? `<ul class="bt-sub">${sc.groups.map(g => row(key, (names[g] || '').replace(/^.*? · /, ''), inGroup(g))).join('')}</ul>`
          : ''
        const c = counts(words)
        const head = `<div class="bt-name"><b>${esc(sc.name)}</b><span class="muted" lang="en">${esc(sc.key)}</span><span class="muted">${words.length} 词${c.done ? ` · 已学 ${c.done}` : ''}${c.learning ? ` · 在学 ${c.learning}` : ''}</span></div>${bar(c)}${startBtn(key, c, c.done + c.learning ? '继续' : '开始', false)}`
        return inner
          ? `<li class="bt-row bt-scene"><details><summary>${icon('chevron-right', 'bt-chev')}${head}</summary>${inner}</details></li>`
          : `<li class="bt-row bt-scene">${head}</li>`
      }).join('')
    }
    else {
      const groups = Math.max(0, ...list.map(w => w.group)) + 1
      rows = Array.from({ length: groups }, (_, g) => row(key, names[g] || `第 ${g + 1} 组`, inGroup(g))).join('')
    }
    return `<section class="bt" data-book="${esc(key)}">
      <div class="bt-head">
        <div class="bt-title"><h2>${esc(opts.title || meta.name)}</h2>
          <p class="muted">${list.length} 词 · 已学 ${total.done}${total.learning ? ` · 在学 ${total.learning}` : ''}${opts.note ? ` · ${esc(opts.note)}` : ''}</p></div>
        ${startBtn(key, total, total.done + total.learning ? '训练下一组' : '开始训练', true)}
      </div>
      ${bar(total)}
      <ol class="bt-steps" aria-label="训练步骤"><li>${icon('rotate-3d')}<span>单词卡</span></li><li>${icon('languages')}<span>英译中</span></li><li>${icon('pen-line')}<span>中译英拼写</span></li><li>${icon('calendar-clock')}<span>间隔复习</span></li></ol>
      <ul class="bt-list">${rows}</ul>
    </section>`
  }

  /** bt-start: point the trainer at the wordbook from the first unlearned word, then start. */
  function act(name, el) {
    if (name !== 'bt-start')
      return false
    const ch = V.bookIndex(el.dataset.book)
    if (ch < 0)
      return true
    V.trainer.setCfg({ newScope: ch, newStart: el.dataset.uid || '' })
    V.go('train')
    V.trainer.startDaily()
    return true
  }

  V.bookTrain = { html, act, counts }
})()
