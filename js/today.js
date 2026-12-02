/* 今天: the start page. One "next step" with a start button, today's plan in order (vocabulary
   training first, then the chosen 听说读写 tasks), a choice of how much to do today (精力好 /
   一般 / 很累), and the week's reading and essays. Starting a task opens its page and starts
   the drill, so there is nothing else to decide. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { esc, icon } = V
  const K = V.kit
  const DEFAULT_PLAN = ['wv', 'sent', 'tense', 'speak']
  const ENERGY = [{ value: 'good', label: '精力好' }, { value: 'mid', label: '一般' }, { value: 'low', label: '很累' }]
  const WEEKDAY = '日一二三四五六'
  // How each task's page starts the drill.
  const START = {
    l179: '[data-act="sd-start"][data-kind="mixed"]',
    dict: '[data-act="d-resume"], #view-listening [data-act="d-start"]',
    r538: '[data-act="sd-start"][data-kind="mixed"]',
    sent: '[data-act="s-start"][data-kind="mixed"]',
    wv: '[data-act="wv-start"][data-kind="today"]',
    tense: '[data-act="g-start"]:not([data-weak])',
  }

  let root = null
  let entered = false
  const subjects = [
    { page: 'listening', sub: 'info', title: '听力', name: 'Listening', action: '信息听写', icon: 'headphones' },
    { page: 'speaking', sub: 'p1', title: '口语', name: 'Speaking', action: '录音与纠错', icon: 'mic' },
    { page: 'reading', sub: 'papers', title: '阅读', name: 'Reading', action: '真题整套模考', icon: 'book-open-text' },
    { page: 'writing', sub: 'sent', title: '写作', name: 'Writing', action: '100 句翻译', icon: 'pen-line' },
  ]

  const plan = () => K.get('today:plan', DEFAULT_PLAN)
  const energy = () => K.get('today:energy', 'mid')
  const fmtMin = m => (m >= 60 ? `${Math.floor(m / 60)} 小时 ${Math.round(m % 60)} 分` : `${Math.max(1, Math.round(m))} 分钟`)

  /** The vocabulary trainer as a plan item. */
  function vocabItem() {
    const T = V.trainer
    const o = T.overview()
    const s = T.session()
    const due = o.due.length
    const left = o.dayTotal
    const mins = left * o.secs / 60
    const parts = [due ? `复习 ${due}` : '', o.newPlanned ? `新词 ${o.newPlanned}` : '', o.learning.length ? `待完成 ${o.learning.length}` : ''].filter(Boolean)
    return {
      key: 'vocab', name: '词汇训练', icon: 'brain',
      done: !s && left === 0,
      detail: s ? `上次没练完 · 剩约 ${V.session.remaining(s, o.c, T.state)} 题` : parts.join(' · ') || '今天的词都练完了',
      progress: o.d.ans ? `今天已答 ${o.d.ans} 题` : '',
      mins: s ? V.session.remaining(s, o.c, T.state) * o.secs / 60 : mins,
      run: () => {
        V.go('train')
        if (T.session())
          return T.resume()
        T.onHomeAct('h-daily')
      },
    }
  }

  function taskItem(t) {
    const n = V.daily.count(t.key)
    const locked = t.needs === 'priv' && !V.priv.get()
    return {
      key: t.key, name: t.name, icon: t.icon, locked,
      done: n >= t.target,
      detail: locked ? '联网后自动载入' : `${Math.min(n, t.target)} / ${t.target} ${t.unit}`,
      progress: n > t.target ? `今天已做 ${n} ${t.unit}` : '',
      mins: Math.max(0, t.target - n) * t.min,
      pct: Math.min(1, n / t.target),
      run: () => open(t),
    }
  }

  /** Go to the task's page and press its start button once the page has rendered. */
  function open(t) {
    const sel = START[t.key]
    const press = () => {
      const b = sel && document.querySelector(`#view-${t.page} ${sel}`)
      if (b && !b.disabled)
        b.click()
    }
    const page = V.pages[t.page]
    if (page && page.open)
      page.open(t.sub)
    if (location.hash === `#${t.page}`) {
      V.go(t.page)
      V.rerender()
      press()
    }
    else {
      window.addEventListener('hashchange', () => setTimeout(press, 0), { once: true })
      V.go(t.page)
    }
  }

  function openPapers(dueOnly) {
    K.set('paper:wantDue', dueOnly)
    V.pages.reading.open('papers')
    V.go('reading')
  }

  function expressionItem() {
    const o = V.expressions.overview()
    return {
      key:'expr', name:'回忆一个表达', icon:'repeat', mins:2,
      detail:o.pending ? '继续刚才的一条' : o.today ? '今天已练 '+o.today+' 条' : o.due ? o.due+' 条到期，先练一条' : '补出英文，再试着用它说一句',
      done:!o.pending && (o.today > 0 || !o.available),
      run() { V.expressions.begin(); V.pages.reading.open('expr'); V.go('reading') },
    }
  }

  function items() {
    const e = energy()
    const expr = expressionItem()
    if (e === 'low') return [expr]
    const list = []
    const overdue = V.papers.due()
    const total = overdue.length
    if (total) list.push({key:'paper-due', name:'阅读错题重练', icon:'book-open-text', done:false,
      detail:total+' 题到期，先做同一篇', mins:Math.max(1, overdue.filter(x => x.paper===overdue[0].paper).length)*1.5,
      run:()=>openPapers(true)})
    const exp = V.expressions.overview()
    if (exp.pending || exp.due && !expr.done) list.push(expr)
    list.push(vocabItem())
    const chosen = plan().map(k => V.daily.TASKS.find(t => t.key === k)).filter(Boolean)
    if (e === 'mid' && chosen.length) {
      // Rotate the selected skills by study day, keeping the list stable during the day.
      const key = V.scheduler.dayKey(Date.now(),V.trainer.cfg().dayStart)
      const first = Math.floor(Date.parse(key+'T00:00:00Z') / 86400000) % chosen.length
      chosen.push(...chosen.splice(0, first))
    }
    list.push(...chosen.map(taskItem))
    if (e !== 'mid') return list
    return list.filter(x=>!x.locked).concat(list.filter(x=>x.locked)).slice(0,4)
  }

  function weekHtml() {
    return V.daily.WEEKLY.map((t) => {
      const n = V.daily.weekCount(t.key)
      return `<button type="button" class="td-week${n >= t.target ? ' done' : ''}" data-act="td-week" data-key="${t.key}">${icon(n >= t.target ? 'circle-check' : t.icon)}<span>${esc(t.name)}</span><b>${n}</b><small>/ ${t.target} ${t.unit}</small></button>`
    }).join('')
  }

  function render() {
    if (!root)
      return
    // Keep the plan editor open while ticking several boxes.
    const editing = !!(root.querySelector('.td-edit') || {}).open
    const all = items()
    // A task that needs the writing pack is listed, but never the next step until it is loaded.
    const list = all.filter(x => !x.locked)
    const next = list.find(x => !x.done)
    const doneN = list.filter(x => x.done).length
    const left = list.filter(x => !x.done).reduce((m, x) => m + x.mins, 0)
    const d = new Date()
    const sprint = V.sprint.state()
    const rows = all.map((x, i) => {
      const isNext = x === next
      if (x.locked) {
        return `<li class="td-row locked"><span class="td-ic">${icon('lock')}</span>
        <div class="td-name"><b>${esc(x.name)}</b><span class="muted">${esc(x.detail)}</span></div><span class="td-min muted">未载入</span>
        <button type="button" class="btn ghost" data-act="priv-reload">${icon('rotate-ccw')}<span>载入</span></button></li>`
      }
      return `<li class="td-row${x.done ? ' done' : ''}${isNext ? ' next' : ''}">
        <span class="td-ic">${icon(x.done ? 'circle-check' : x.icon)}</span>
        <div class="td-name"><b>${esc(x.name)}</b><span class="muted">${esc(x.detail)}${x.progress ? ` · ${esc(x.progress)}` : ''}</span></div>
        <span class="td-min muted">${x.done ? '完成' : `约 ${fmtMin(x.mins)}`}</span>
        <button type="button" class="btn${isNext ? ' primary' : x.done ? ' ghost' : ''}" data-act="td-run" data-i="${i}">${icon(x.done ? 'rotate-ccw' : 'play')}<span>${x.done ? '再练' : '开始'}</span></button></li>`
    }).join('')
    const opts = V.daily.TASKS.map(t => `<label class="sh-check"><input type="checkbox" data-act="td-plan" value="${t.key}"${plan().includes(t.key) ? ' checked' : ''}><span>${esc(t.name)}（${t.target} ${t.unit}）</span></label>`).join('')
    const due = V.papers.due().length
    const subjectLinks = subjects.map(s => `<button type="button" class="desk-subject subject-${s.page}" data-act="${s.page === 'reading' ? 'td-papers' : 'td-subject'}" data-subject="${s.page}">
        <span class="subject-icon">${icon(s.icon)}</span><span class="subject-name"><small lang="en">${s.name}</small><b>${s.title}</b></span>
        <span class="subject-action">${s.action}${icon('arrow-right')}</span></button>`).join('')
    const minutes = V.sprint.todayMinutes()
    root.innerHTML = `<div class="today study-desk">
      <div class="td-head"><div><span class="desk-date">${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日 · 星期${WEEKDAY[d.getDay()]}</span><h1>今日学习</h1></div><span class="spacer"></span>
        <div class="td-energy"><span class="label">今天状态</span>${V.seg('td-energy', ENERGY, energy())}</div></div>
      <div class="desk-overview">
      ${next ? `<section class="td-next desk-feature"><div class="desk-feature-copy"><span class="desk-next-label">${icon('play')}下一项训练</span>
          <h2>${esc(next.name)}</h2><p>${esc(next.detail)}</p></div>
          <div class="desk-photo" aria-hidden="true"><img src="icons/study-cat.jpg" alt=""></div>
          <div class="td-next-actions"><div class="td-sprint"${energy() === 'low' ? ' hidden' : ''}><span class="label">专注计时</span>${V.seg('td-sprint', [{ value: '0', label: '不计时' }, { value: '10', label: '10 分' }, { value: '15', label: '15 分' }, { value: '25', label: '25 分' }], String(K.get('sprint:len', 15)))}</div>
            <button type="button" class="btn primary lg" data-act="td-next"><span>${sprint ? '继续训练' : '开始训练'}</span>${icon('arrow-right')}</button></div></section>`
        : `<section class="td-next td-done desk-feature"><div class="desk-feature-copy"><span class="desk-next-label">${icon('circle-check')}今日计划</span><h2>今天练完了</h2><p>想再做一组？从下面选一科开始。</p></div></section>`}
        <section class="desk-summary"><h2>计划进度</h2><div class="desk-count" aria-label="已完成 ${doneN} 项，共 ${list.length} 项"><strong>${doneN}</strong><span>/ ${list.length} 项</span></div>
        <div class="desk-meter" aria-hidden="true"><i style="width:${100*doneN/Math.max(1,list.length)}%"></i></div>
        <dl><div><dt>今日专注</dt><dd>${minutes} 分钟</dd></div><div><dt>剩余任务预计</dt><dd>${left ? fmtMin(left) : '已完成'}</dd></div></dl></section>
      </div>
      <section class="desk-subjects" aria-label="听说读写专项训练">${subjectLinks}</section>
      <div class="desk-bottom"><section>
      <h3 class="section-title">今天的计划</h3>
      <ul class="td-list">${rows}</ul>
      <details class="td-edit"${editing ? ' open' : ''}><summary>${icon('settings')}<span>调整每天的计划</span></summary>
        <div class="td-opts">${opts}</div><p class="muted">“一般”优先安排到期的阅读复习，每天轮换所选科目，最多四项。“很累”只练一个表达。</p></details>
      </section><aside><h3 class="section-title">本周练习</h3><div class="td-weeks">${weekHtml()}</div>
      <h3 class="section-title">阅读复盘</h3><div class="desk-review"><button class="btn" data-act="td-expr">${icon('repeat')}表达回忆</button>${due ? `<button class="btn primary" data-act="td-paper-due">今日重练 · ${due} 题</button>` : '<small>今天没有到期的阅读错题</small>'}</div></aside></div>
    </div>`
    const card = root.querySelector('.td-next')
    if (card && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (!entered) window.gsap?.fromTo(card,{y:8},{y:0,duration:0.3,clearProps:'transform'})
      entered = true
      card.onpointermove = event => {
        if (event.pointerType!=='mouse') return
        const box = card.getBoundingClientRect()
        card.style.setProperty('--pointer-x',event.clientX-box.left+'px')
        card.style.setProperty('--pointer-y',event.clientY-box.top+'px')
      }
    }
  }

  function onClick(e) {
    const seg = e.target.closest('.seg button')
    if (seg && root.contains(seg)) {
      const name = seg.parentElement.dataset.name
      if (name === 'td-energy')
        K.set('today:energy', seg.dataset.value)
      else if (name === 'td-sprint')
        K.set('sprint:len', Number(seg.dataset.value))
      return render()
    }
    const el = e.target.closest('[data-act]')
    if (!el || !root.contains(el) || /^(INPUT|SELECT)$/.test(el.tagName))
      return
    const list = items()
    if (el.dataset.act === 'td-next') {
      const next = list.find(x => !x.done && !x.locked)
      const len = Number(K.get('sprint:len', 15))
      if (energy() !== 'low' && len && !V.sprint.state())
        V.sprint.start(len)
      return next && next.run()
    }
    if (['td-papers','td-paper-due'].includes(el.dataset.act))
      return openPapers(el.dataset.act === 'td-paper-due')
    if (el.dataset.act === 'td-subject') {
      const subject = subjects.find(s => s.page === el.dataset.subject)
      if (subject) {
        V.pages[subject.page].open(subject.sub)
        V.go(subject.page)
      }
      return
    }
    if (el.dataset.act === 'td-expr') return expressionItem().run()
    if (el.dataset.act === 'td-run')
      return list[Number(el.dataset.i)].run()
    if (el.dataset.act === 'td-week')
      return V.daily.go(el.dataset.key)
  }

  function onChange(e) {
    if (e.target.dataset.act !== 'td-plan')
      return
    const keys = [...root.querySelectorAll('[data-act="td-plan"]')].filter(x => x.checked).map(x => x.value)
    K.set('today:plan', V.daily.TASKS.map(t => t.key).filter(k => keys.includes(k)))
    render()
  }

  V.pages = V.pages || {}
  V.pages.today = {
    mount(el) {
      root = el
      el.addEventListener('click', onClick)
      el.addEventListener('change', onChange)
    },
    render,
    busy: () => false,
  }
})()
