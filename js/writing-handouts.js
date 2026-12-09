/* 写作 · 题型讲义: the four Task 2 handouts (观点 / 讨论 / 利弊 / 报告) from the writing pack.
   For each: the paragraph templates (and the handout's own structure charts), model essays with
   paragraph roles, key phrases, corrections and a recall mode that blanks the key phrases, the
   handout notes, and a short drill on the templates. Wrong answers come back later in the run. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { esc, icon } = V
  const K = V.kit
  const CHECK = V.writingCheck
  const ORDER = ['opinion', 'discuss', 'pros', 'report']

  let essayId = ''
  let recall = false
  let shown = new Set()
  let run = null // { hid, list, pos, res, typed, ok, retried }

  const list = () => ORDER.map(id => V.priv.handout(id)).filter(Boolean)
  const cur = () => {
    const all = list()
    return all.find(h => h.id === K.get('ho:id', 'opinion')) || all[0] || null
  }
  const sub = () => K.get('ho:sub', 'structure')
  const roleName = r => (V.priv.roles()[r] || r)
  const norm = s => String(s || '').toLowerCase().replace(/[‘’]/g, '\'').replace(/n't\b/g, ' not').replace(/\bcan not\b/g, 'cannot').replace(/[.,!?;:"]/g, ' ').replace(/\s+/g, ' ').trim()
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const essayWords = e => CHECK.countWords(e.paras.map(p => p[1]).join('\n'))
  const essaysOf = (h, pid) => h.essays.filter(e => e.pid === pid)

  // Drill statistics per handout and category; the earlier 利弊类 drill kept them in pcstats.
  function stats() {
    const st = K.get('hostats', null)
    if (st)
      return st
    const old = K.get('pcstats', {})
    return { pros: old }
  }

  /** Task 2 prompts from the handouts, for the 大作文 list. */
  function prompts() {
    return list().flatMap(h => h.prompts.map(p => ({ id: p.id, type: h.type, prompt: p.prompt, ho: h.id, note: p.note })))
  }

  function planHtml(hid) {
    const h = V.priv.handout(hid)
    if (!h)
      return ''
    return `<ol class="w-plan">${h.structure.map(s => `<li><b>${esc(s.name)}</b>（约 ${s.words} 词）：${esc(s.role)}<br><span class="muted" lang="en">${esc(s.groups.flatMap(g => g.items).slice(0, 2).join('  ·  '))}</span></li>`).join('')}</ol>`
  }

  /* ---------- views ---------- */

  function structureHtml(h) {
    const charts = h.diagrams.length ? `<details class="ho-charts" open><summary>${icon('image')}<span>讲义原图（${h.diagrams.length}）</span></summary>
      <div class="ho-chart-grid">${h.diagrams.map(d => `<figure class="ho-chart"><img src="${d.src}" alt="${esc(d.title)}" width="${d.w}" height="${d.h}" loading="lazy"><figcaption>${esc(d.title)}</figcaption></figure>`).join('')}</div></details>` : ''
    const cards = h.structure.map(s => `<section class="pc-card"><div class="pc-card-head"><b>${esc(s.name)}</b><span class="tag">约 ${s.words} 词</span></div><p class="muted">${esc(s.role)}</p>
      ${s.groups.map(g => `<div class="pc-group"><span class="label">${esc(g.label)}</span><ul lang="en">${g.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</section>`).join('')
    const rows = h.prompts.map((p) => {
      const es = essaysOf(h, p.id)
      return `<li class="sh-row"><div class="sh-name"><b lang="en">${esc(p.prompt)}</b><span class="muted">${es.length ? `${es.length} 篇范文` : esc(p.note || '没有范文')}</span></div><span></span>
        <div class="row-actions">${es.length ? `<button type="button" class="btn" data-act="p-essay" data-id="${es[0].id}">${icon('book-open')}<span>范文</span></button>` : ''}
        <button type="button" class="btn primary" data-act="p-write" data-id="${p.id}">${icon('pen-line')}<span>按模板写</span></button></div></li>`
    }).join('')
    return `${charts}<div class="pc-grid">${cards}</div>
      <h3 class="section-title">用这个结构写一篇</h3><ul class="sh-list ho-prompts">${rows}</ul>
      <p class="muted ho-src">来源：${esc(h.file)}</p>`
  }

  function markEssay(h, text, fixes, pi) {
    // Corrections first (by position), then the key phrases in the remaining text.
    const spans = []
    for (const [wrong] of fixes) {
      const at = text.indexOf(wrong)
      if (at >= 0)
        spans.push({ s: at, e: at + wrong.length, fix: wrong })
    }
    for (const p of h.highlight) {
      const re = new RegExp(`\\b${escRe(p)}\\b`, 'g')
      let m
      while ((m = re.exec(text))) {
        const s = m.index
        const e = s + m[0].length
        if (!spans.some(x => s < x.e && e > x.s))
          spans.push({ s, e, hl: true })
      }
    }
    spans.sort((a, b) => a.s - b.s)
    let out = ''
    let i = 0
    for (const sp of spans) {
      out += esc(text.slice(i, sp.s))
      const seg = text.slice(sp.s, sp.e)
      if (sp.fix) {
        const f = fixes.find(x => x[0] === sp.fix)
        out += `<span class="pc-fix" title="${esc(`${f[1]}：${f[2]}`)}">${esc(seg)}</span>`
      }
      else if (recall) {
        const key = `${essayId}:${pi}:${sp.s}`
        out += shown.has(key) ? `<mark class="pc-hl">${esc(seg)}</mark>` : `<button type="button" class="pc-blank" data-act="p-reveal" data-k="${key}" title="点一下看答案" aria-label="看这个空的答案">${'_'.repeat(Math.min(14, Math.max(4, seg.length)))}</button>`
      }
      else {
        out += `<mark class="pc-hl">${esc(seg)}</mark>`
      }
      i = sp.e
    }
    return out + esc(text.slice(i))
  }

  function essayHtml(h, e) {
    const p = h.prompts.find(x => x.id === e.pid)
    const sibs = essaysOf(h, e.pid)
    const other = sibs.length > 1 ? `<div class="ho-sibs">${V.seg('p-sib', sibs.map((x, i) => ({ value: x.id, label: `范文 ${i + 1}` })), e.id)}</div>` : ''
    return `<div class="pc-essay">
      <div class="rd-bar"><button type="button" class="btn ghost" data-act="p-back">${icon('chevron-left')}<span>返回</span></button><b class="ho-etitle">${esc(e.title)}</b>${e.band ? `<span class="tag">${esc(e.band)}</span>` : ''}<span class="muted">${essayWords(e)} 词</span><span class="spacer"></span>
        <button type="button" class="btn ghost" data-act="p-recall" aria-pressed="${recall}" title="把高亮的句型挖空，先自己说出来再点开">${icon(recall ? 'eye' : 'eye-off')}<span>${recall ? '显示全文' : '挖空复述'}</span></button>
        <button type="button" class="btn primary" data-act="p-write" data-id="${e.pid}">${icon('pen-line')}<span>写这道题</span></button></div>
      ${other}
      ${p ? `<div class="panel w-prompt"><p lang="en">${esc(p.prompt)}</p></div>` : ''}
      <div class="pc-paras">${e.paras.map(([role, text], pi) => `<div class="pc-para"><span class="pc-role r-${esc(role)}">${esc(roleName(role))}</span><p lang="en">${markEssay(h, text, e.fixes, pi)}</p><span class="muted pc-wc">${CHECK.countWords(text)} 词</span></div>`).join('')}</div>
      ${e.fixes.length ? `<h3 class="section-title">范文里需要改的地方</h3><ul class="kit-errors">${e.fixes.map(f => `<li><s lang="en">${esc(f[0])}</s><b lang="en">${esc(f[1])}</b><span class="muted">${esc(f[2])}</span></li>`).join('')}</ul>` : ''}
      ${e.notes.length ? `<h3 class="section-title">要点</h3><ul class="tips-plain">${e.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
      <p class="sk-note">${icon('info')}<span>高亮的是可以借用的结构词和句型；虚线标出的是范文里的错误，悬停或看下方列表。范文用来学结构和逻辑，不要整篇背诵。</span></p></div>`
  }

  function essaysHtml(h) {
    const e = essayId && h.essays.find(x => x.id === essayId)
    if (e)
      return essayHtml(h, e)
    return `<ul class="sh-list">${h.essays.map(x => `<li class="sh-row"><div class="sh-name"><b>${esc(x.title)}</b><span class="muted">${x.band ? `<span class="tag">${esc(x.band)}</span>` : ''}${x.paras.map(p => roleName(p[0])).join(' → ')} · ${essayWords(x)} 词${x.fixes.length ? ` · ${x.fixes.length} 处更正` : ''}</span></div><span></span>
      <div class="row-actions"><button type="button" class="btn primary" data-act="p-essay" data-id="${x.id}">${icon('book-open')}<span>阅读</span></button></div></li>`).join('')}</ul>`
  }

  function notesHtml(h) {
    return `<div class="kit-grid">${h.notes.map(n => `<div class="kit-card"><b>${esc(n.title)}</b><ul>${n.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`
  }

  /* ---------- drill ---------- */

  function startDrill(h, cat) {
    run = { hid: h.id, list: K.shuffle(h.drills.filter(d => !cat || d.cat === cat)), pos: 0, res: null, typed: '', ok: 0, retried: new Set() }
  }

  function check(body) {
    const inp = body.querySelector('#p-answer')
    const val = inp ? inp.value.trim() : ''
    if (!val)
      return inp && inp.focus()
    const d = run.list[run.pos]
    const ok = d.a.some(a => norm(a) === norm(val))
    run.typed = val
    run.res = { ok }
    const st = stats()
    const hs = st[run.hid] || {}
    const x = hs[d.cat] || { n: 0, ok: 0 }
    x.n++
    if (ok)
      x.ok++
    hs[d.cat] = x
    st[run.hid] = hs
    K.set('hostats', st)
    if (ok && !d.retry)
      run.ok++
    if (!ok && !run.retried.has(d)) {
      run.retried.add(d)
      run.list.splice(Math.min(run.list.length, run.pos + 4), 0, Object.assign({}, d, { retry: true }))
    }
    render(body)
  }

  function drillHtml(h) {
    if (run && run.hid === h.id && run.pos < run.list.length) {
      const d = run.list[run.pos]
      const res = run.res
      return `<div class="sd-run pc-drill">
        <div class="sd-top"><span class="tag">${esc(h.drillCats[d.cat] || '')}</span>${d.retry ? '<span class="tag warn">再做一次</span>' : ''}<span class="muted sd-count">${run.pos + 1} / ${run.list.length}</span><span class="spacer"></span>
          <button type="button" class="btn ghost" data-act="p-quit">${icon('x')}<span>结束</span></button></div>
        <div class="sd-q panel"><p class="gd-prompt" lang="en">${esc(d.q)}</p>
          <input id="p-answer" class="text-input gd-input wide" type="text" lang="en" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${esc(run.typed)}"${res ? ' readonly' : ''} placeholder="${/____/.test(d.q) ? '填空格里的词' : '写出答案'}">
        ${res ? `<div class="sd-fb ${res.ok ? 'is-right' : 'is-wrong'}"><div class="sd-fb-row"><b>${res.ok ? '正确' : '不对'}</b><span class="tag ${res.ok ? 'ok' : 'bad'}">本题 ${res.ok ? 1 : 0} / 1 分</span></div>
            ${res.ok ? '' : `<div class="sd-fb-row"><span class="label">你的答案</span><del lang="en">${esc(run.typed)}</del></div>`}
            <div class="sd-fb-row"><span class="label">${res.ok && d.a.length > 1 ? '也可以' : '答案'}</span><span lang="en">${esc(d.a.slice(0, 4).join(' / '))}</span></div></div>` : ''}
          <div class="sk-actions"><span class="spacer"></span>${res ? `<button type="button" class="btn primary" data-act="p-next">${icon('arrow-right')}<span>下一题</span></button>` : `<button type="button" class="btn primary" data-act="p-check">${icon('send')}<span>提交</span></button>`}</div></div></div>`
    }
    const st = stats()[h.id] || {}
    const firstN = run ? run.list.filter(d => !d.retry).length : 0
    const done = run && run.hid === h.id && run.pos >= run.list.length ? `<div class="panel sd-sum-box"><div class="sd-sum-score"><b>${V.roundScore(run.ok, firstN)}</b><span>/ 10</span></div><div><b>本组得分 ${V.roundScore(run.ok, firstN)} 分</b><div class="muted">第一次就答对 ${run.ok} / ${firstN} 题，答错的已在 4 题后再出一次</div></div></div>` : ''
    const cats = Object.entries(h.drillCats).map(([k, name]) => {
      const n = h.drills.filter(d => d.cat === k).length
      const s = st[k]
      return `<li class="sd-group"><div class="sd-gname"><b>${esc(name)}</b><span class="muted">${n} 题${s ? ` · 正确率 ${K.pct(s.ok, s.n)}` : ''}</span></div><span></span>
        <button type="button" class="btn" data-act="p-drill" data-cat="${esc(k)}">${icon('play')}<span>练习</span></button></li>`
    }).join('')
    return `<div class="s-home">${done}<div class="sk-actions sd-quick"><button type="button" class="btn primary" data-act="p-drill" data-cat="">${icon('shuffle')}<span>全部 ${h.drills.length} 题</span></button></div><ul class="sd-groups">${cats}</ul></div>`
  }

  /* ---------- page ---------- */

  function render(body) {
    const supplement = '<a class="btn" href="data/materials/solution-sentences.pdf" target="_blank" rel="noopener">10 个关于 Solution 的高分句型 · PDF</a>'
    const h = cur()
    if (!h) {
      body.innerHTML = supplement + V.priv.emptyHtml('题型讲义')
      return
    }
    const s = sub()
    const subs = [{ value: 'structure', label: '结构' }, { value: 'essays', label: `范文 ${h.essays.length}` }, { value: 'notes', label: '笔记' }, { value: 'drill', label: '练习' }]
    const inner = s === 'essays' ? essaysHtml(h) : s === 'notes' ? notesHtml(h) : s === 'drill' ? drillHtml(h) : structureHtml(h)
    body.innerHTML = `<div class="pc ho">
      <div class="ho-head">${supplement}</div><div class="ho-head">${V.seg('h-id', list().map(x => ({ value: x.id, label: x.name })), h.id)}<span class="muted ho-en" lang="en">${esc(h.en)}</span></div>
      <div class="pc-subs">${V.seg('p-sub', subs, s)}</div>${inner}</div>`
    const inp = body.querySelector('#p-answer')
    if (inp && run && !run.res)
      inp.focus({ preventScroll: true })
    else if (run && run.res) {
      const nx = body.querySelector('[data-act="p-next"]')
      if (nx)
        nx.focus({ preventScroll: true })
    }
  }

  /** Show one essay (from the 大作文 review page): switch to its handout first. */
  function openEssay(id) {
    const h = list().find(x => x.essays.some(e => e.id === id))
    if (!h)
      return false
    K.set('ho:id', h.id)
    K.set('ho:sub', 'essays')
    essayId = id
    shown = new Set()
    return true
  }

  function act(name, el, body) {
    const h = cur()
    switch (name) {
      case 'p-essay':
        openEssay(el.dataset.id)
        render(body)
        return window.scrollTo(0, 0)
      case 'p-back':
        essayId = ''
        return render(body)
      case 'p-recall':
        recall = !recall
        shown = new Set()
        return render(body)
      case 'p-reveal':
        shown.add(el.dataset.k)
        return render(body)
      case 'p-write':
        return { write: el.dataset.id }
      case 'p-drill':
        if (h)
          startDrill(h, el.dataset.cat)
        return render(body)
      case 'p-check':
        return check(body)
      case 'p-next':
        run.pos++
        run.res = null
        run.typed = ''
        return render(body)
      case 'p-quit':
        run = null
        return render(body)
    }
  }

  function onSeg(name, value, body) {
    if (name === 'h-id') {
      K.set('ho:id', value)
      essayId = ''
      run = null
    }
    else if (name === 'p-sub') {
      K.set('ho:sub', value)
      essayId = ''
    }
    else if (name === 'p-sib') {
      essayId = value
      shown = new Set()
    }
    render(body)
  }

  function onKeydown(e, body) {
    if (e.target.id !== 'p-answer' || e.key !== 'Enter' || e.isComposing || e.keyCode === 229 || !run)
      return
    e.preventDefault()
    act(run.res ? 'p-next' : 'p-check', e.target, body)
  }

  V.handouts = {
    render, act, onSeg, onKeydown, planHtml, prompts, openEssay,
    firstEssay: pid => (list().flatMap(h => h.essays).find(e => e.pid === pid) || {}).id,
    busy: () => !!(run && run.pos < run.list.length),
    current: () => (run && run.pos < run.list.length ? run.list[run.pos] : null),
  }
})()
