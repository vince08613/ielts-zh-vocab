/* Focus mode and sprints.
   Focus mode: while a drill, a test or an essay is on screen, the top navigation and page tabs
   are hidden, so the only things left are the task and its own buttons. "显示导航" brings the
   navigation back for this run. It can be switched off in the settings.
   Sprint: a 10 / 15 / 25 minute timer shown in the top bar. The end time is stored, so it is
   correct after the app was in the background; at the end it suggests a short break. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { icon } = V
  const K = V.kit
  let peek = false
  let wasBusy = false
  let tick = 0
  let bar = null

  /* ---------- focus mode ---------- */

  function busyNow() {
    const view = V.activeView && V.activeView()
    if (!view)
      return false
    if (view === 'train')
      return V.trainer.busy()
    if (view === 'practice')
      return !!(V.practice.busy && V.practice.busy())
    const page = V.pages && V.pages[view]
    return !!(page && page.busy && page.busy())
  }

  let queued = false
  function update() {
    if (queued)
      return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      const busy = busyNow()
      if (!busy)
        peek = false
      const on = busy && V.store.settings.focus !== false && !V.modalOpen()
      document.documentElement.classList.toggle('focus', on && !peek)
      document.documentElement.classList.toggle('focus-peek', on && peek)
      if (busy !== wasBusy) {
        wasBusy = busy
        renderBar()
      }
    })
  }

  /* ---------- sprint ---------- */

  const state = () => {
    const s = K.get('sprint', null)
    return s && s.end > Date.now() ? s : null
  }
  const dayKey = () => {
    const d = new Date()
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
  }
  const log = () => K.get('sprintlog', {})

  function start(mins) {
    K.set('sprint', { start: Date.now(), end: Date.now() + mins * 60e3, mins })
    renderBar()
  }

  function stop(finished) {
    const s = K.get('sprint', null)
    K.set('sprint', null)
    if (s) {
      const all = log()
      const mins = finished ? s.mins : Math.round((Date.now() - s.start) / 60e3)
      if (mins > 0) {
        all[dayKey()] = (all[dayKey()] || 0) + mins
        const keep = Object.keys(all).sort().slice(-40)
        K.set('sprintlog', Object.fromEntries(keep.map(k => [k, all[k]])))
      }
    }
    renderBar()
  }

  function done() {
    stop(true)
    const box = document.getElementById('sprint-done')
    box.hidden = false
    box.querySelector('[data-act="sp-again"]').focus({ preventScroll: true })
    if (navigator.vibrate)
      navigator.vibrate(200)
  }

  function clock() {
    const s = K.get('sprint', null)
    const el = bar && bar.querySelector('.sprint-left')
    if (!s)
      return
    const left = s.end - Date.now()
    if (left <= 0)
      return done()
    if (el) {
      const m = Math.floor(left / 60e3)
      const sec = Math.floor((left % 60e3) / 1000)
      el.textContent = `${m}:${String(sec).padStart(2, '0')}`
    }
  }

  function renderBar() {
    if (!bar)
      return
    const s = state()
    clearInterval(tick)
    bar.innerHTML = `${s ? `<button type="button" class="sprint-chip" data-act="sp-stop" title="结束这次专注" aria-label="结束这次专注">${icon('timer')}<span class="sprint-left"></span></button>` : ''}
      <button type="button" class="btn ghost fx-peek-btn" data-act="fx-peek" aria-pressed="${peek}">${icon(peek ? 'eye-off' : 'list')}<span>${peek ? '隐藏导航' : '显示导航'}</span></button>`
    if (s) {
      clock()
      tick = setInterval(clock, 1000)
    }
  }

  function mount() {
    bar = document.getElementById('focus-bar')
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]')
      if (!b)
        return
      if (b.dataset.act === 'fx-peek') {
        peek = !peek
        renderBar()
        update()
      }
      else if (b.dataset.act === 'sp-stop' && window.confirm('结束这次专注计时？')) {
        stop(false)
      }
    })
    const box = document.getElementById('sprint-done')
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]')
      if (!b)
        return
      box.hidden = true
      if (b.dataset.act === 'sp-again')
        start(10)
      if (V.isView('today'))
        V.rerender()
    })
    // Any render or answer may start or end a run.
    new MutationObserver(update).observe(document.querySelector('main'), { childList: true, subtree: true })
    // Long notes are clamped to one line; a tap opens or closes them.
    document.addEventListener('click', (e) => {
      const note = e.target.closest('.sk-note')
      if (!note || e.target.closest('button, a, input, select, label, textarea'))
        return
      note.classList.toggle('open')
    })
    window.addEventListener('hashchange', update)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible')
        clock()
    })
    renderBar()
    update()
  }

  V.focus = { update, busy: busyNow }
  V.sprint = {
    start,
    stop,
    state,
    todayMinutes: () => log()[dayKey()] || 0,
    mount,
  }
})()
