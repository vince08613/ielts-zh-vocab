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
  function assemble(id, passages, snapshot) {
    if (passages.length !== 3 || ![1,2,3].every(part=>passages.some(p=>p.part===part))) return null
    const sources = new Map()
    for (const p of passages) {
      sources.set(p.id, p)
      for (const [suffix, rows] of [['gap',p.gaps],['loc',p.locate]]) {
        sources.set(p.id+'-'+suffix,{...p,id:p.id+'-'+suffix,localDrill:true,cloze:suffix==='gap',questions:rows || []})
      }
    }
    const references = snapshot || passages.flatMap(p => {
      const ids = p.questions.length ? [p.id] : [p.id+'-loc',p.id+'-gap']
      return ids.flatMap(source => sources.get(source).questions.map(q => [source,q.n]))
    })
    const questions = []
    for (const [source,sourceN] of references) {
      const p = sources.get(source)
      const q = p?.questions.find(row => row.n === sourceN)
      if (!q) return null
      questions.push({...q,n:questions.length+1,source,sourceN,part:p.part})
    }
    if (!questions.length) return null
    const {book,test} = passages[0]
    return {id, exam:true,book,test,questions,sources,references,
      originalCount:questions.filter(q=>!sources.get(q.source).localDrill).length}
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
      run.first[n] = { answer, keys: ref.slice(), keySource: keys[n]?.length ? '我的答案表' : q.keySource || '参考答案', ok, unsure: !!run.unsure[n] }
      if (keys[n]?.length && q.keys.length && !ref.some(k=>q.keys.some(original=>match(k, original)))) {
        run.first[n].explanationNeedsReview = true
      }
      if (ok !== true || run.unsure[n]) run.queue.push(n)
      const source = q.source || paper.id, sourceN = q.sourceN || n
      const id = source + ':' + sourceN
      const old = plan[id]
      if (ok === false || run.unsure[n]) {
        plan[id] = { paper: source, n:sourceN, anchor: now, step: 0, due: dayAfter(now, 1) }
      } else if (ok === true && run.retry && old && old.due <= now) {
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
  return { assemble, due, finish, mark, checkSecond, dayAfter }
})
