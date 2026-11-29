/* Judging a typed phrase against a handbook phrase. Pure functions (node tests use them).
   "allow sb to do" accepts "allow students to do" and "allow sb to do"; "put ... at risk" accepts
   "put children at risk"; "restrict access/opportunities" either word; "A / B" either phrase;
   one's / sb's any possessive; British and American -ise/-ize, -our/-or, -re/-er spellings. */
(function (root, factory) {
  const api = factory()
  if (typeof module === 'object' && module.exports)
    module.exports = api
  else
    (root.VocabApp = root.VocabApp || {}).wvMatch = api
})(typeof self !== 'undefined' ? self : this, () => {
  'use strict'
  const WILD = new Set(['sb', 'sth', 'sb/sth', '...', '…', 'adj', 'adj.', 'do', 'doing', '+'])
  const POSS = /^(one's|sb's|my|your|his|her|their|our|its|people's|someone's)$/
  const norm = s => String(s || '').toLowerCase().normalize('NFKC').replace(/[‘’`´]/g, '\'').replace(/[‐-―−]/g, '-')
    .replace(/[()（）]/g, ' ').replace(/\.\.\.|…/g, ' … ').replace(/[,，.。;；!?！？]+(\s|$)/g, ' ').replace(/\s+/g, ' ').trim()
  const toks = s => norm(s).split(' ').filter(Boolean)
  const spell = w => w.replace(/is(e|ed|es|ing|ation|ations|er|ers)$/, 'iz$1').replace(/our(s|ed|ing|ite|ites|hood|hoods)?$/, 'or$1').replace(/tre(s)?$/, 'ter$1').replace(/ogue(s)?$/, 'og$1')
  const same = (a, b) => a === b || spell(a) === spell(b)

  /** Alternatives of a phrase: [[token or Set of tokens or WILD]]. */
  function alts(en) {
    const list = String(en).split(/\s+\/\s+/).map(a => toks(a).map((t) => {
      if (WILD.has(t))
        return 'WILD'
      if (POSS.test(t))
        return 'POSS'
      return t.includes('/') ? t.split('/').filter(Boolean) : [t]
    }))
    // "government regulation / legislation": the one-word alternative also replaces the last word.
    for (const a of list.slice(1)) {
      if (a.length === 1 && list[0].length > 1)
        list.push(list[0].slice(0, -1).concat(a))
    }
    return list
  }

  // Match tokens from position i of the answer against pattern position j.
  function walk(p, j, a, i, tail) {
    if (j === p.length)
      return i === a.length || (tail && a.length - i <= 3 && a.slice(i).every(w => tail.has(w)))
    const el = p[j]
    if (el === 'WILD') {
      for (let k = 0; k <= 4 && i + k <= a.length; k++) {
        if (walk(p, j + 1, a, i + k, tail))
          return true
      }
      return false
    }
    if (el === 'POSS')
      return i < a.length && POSS.test(a[i]) ? walk(p, j + 1, a, i + 1, tail) : walk(p, j + 1, a, i, tail)
    // A leading article in the phrase may be left out.
    if (j === 0 && /^(a|an|the)$/.test(el[0]) && el.length === 1 && !(i < a.length && same(a[i], el[0])))
      return walk(p, j + 1, a, i, tail)
    return i < a.length && el.some(t => same(a[i], t)) && walk(p, j + 1, a, i + 1, tail)
  }

  /**
   * phrase: { en, use }. Returns { ok, near } where near means one word is one letter off.
   * Words from the collocation column may follow (promote + equality).
   */
  function judge(answer, phrase) {
    const a = toks(answer)
    if (!a.length)
      return { ok: false, near: false }
    // The phrase exactly as printed ("restrict access/opportunities") is right too.
    if (a.join(' ') === toks(phrase.en).join(' '))
      return { ok: true, near: false }
    const tail = new Set(toks(String(phrase.use || '').replace(/\//g, ' ')))
    const ps = alts(phrase.en)
    if (ps.some(p => walk(p, 0, a, 0, tail)))
      return { ok: true, near: false }
    const near = ps.some(p => p.length === a.length && p.every((el, i) => el === 'WILD' || el === 'POSS' || el.some(t => t === a[i] || dist(t, a[i]) === 1)) && p.some((el, i) => Array.isArray(el) && !el.some(t => same(t, a[i]))))
    return { ok: false, near }
  }

  function dist(a, b) {
    if (Math.abs(a.length - b.length) > 1)
      return 2
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i])
    for (let j = 1; j <= b.length; j++)
      d[0][j] = j
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    return d[a.length][b.length]
  }

  /** First letters as a hint: "pr_____ s_____ m_______". */
  function hint(en) {
    return String(en).split(/\s+\/\s+/)[0].split(/\s+/).map(w => (WILD.has(w.toLowerCase()) || w.length < 3 ? w : `${w.slice(0, w.length > 5 ? 2 : 1)}${'_'.repeat(Math.min(8, w.length - (w.length > 5 ? 2 : 1)))}`)).join(' ')
  }

  return { judge, hint, norm, alts }
})
