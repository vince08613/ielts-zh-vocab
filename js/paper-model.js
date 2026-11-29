/* Reading attempts are immutable after submission except for their separate review records. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory()
  else root.VocabApp.paperModel = factory()
})(typeof self === 'undefined' ? this : self, () => {
  'use strict'
  const intervals = [1, 3, 7]
  function dayAfter(at, days) {
    const d = new Date(at)
    d.setDate(d.getDate() + days)
    d.setHours(0, 0, 0, 0)
    return +d
  }
  function mark(q, value, keys, match) {
    if (!keys?.length) return null
    const s = String(value || '').trim()
    return !!s && (!q.limit || s.split(/\s+/).length <= q.limit) && keys.some(k => match(s, k))
  }
  function due(plan, now = Date.now()) {
    return Object.values(plan).filter(x => x.due <= now).sort((a, b) => a.due - b.due || a.n - b.n)
  }
  function finish(run, paper, keys, plan, now, match) {
    if (run.phase !== 'run') return false
    run.phase = 'review'
    run.submitted = now
    run.review = {}
    run.queue = []
    run.first = {}
    for (const n of run.numbers) {
      const q = paper.questions.find(x => x.n === n)
      const answer = run.answers[n] || ''
      const ref = keys[n] || q.keys
      const ok = mark(q, answer, ref, match)
      run.first[n] = { answer, keys: ref.slice(), ok, unsure: !!run.unsure[n] }
      if (ok !== true || run.unsure[n]) run.queue.push(n)
      const id = paper.id + ':' + n
      const old = plan[id]
      if (ok === false || run.unsure[n]) {
        plan[id] = { paper: paper.id, n, anchor: now, step: 0, due: dayAfter(now, 1) }
      } else if (answer.trim() && run.retry && old && old.due <= now) {
        const step = old.step + 1
        if (step >= intervals.length) delete plan[id]
        else plan[id] = { ...old, step, due: Math.max(dayAfter(now, 1), dayAfter(old.anchor, intervals[step])) }
      }
    }
    run.n = run.queue[0] || run.numbers[0]
    run.pane = 'q'
    run.pos = {}
    return true
  }
  function checkSecond(run, q, answer, match, now) {
    const r = run.review[q.n] ||= {}
    if (r.seen || r.second || !r.evidence || !String(answer || '').trim()) return false
    r.second = { answer, at: now, ok: mark(q, answer, run.first[q.n].keys, match) }
    return true
  }
  return { due, finish, mark, checkSecond, dayAfter }
})
