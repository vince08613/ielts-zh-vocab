/* Score displays shared by the translation, writing and speaking checks:
   a 10-point sentence score with its parts, and an IELTS-style four-criterion band estimate. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { esc, icon } = V

  const LEVEL = { great: '优秀', good: '良好', fair: '还需改进', poor: '需要重写' }

  function ring(value, max, label, cls) {
    const pct = Math.max(0, Math.min(1, value / max))
    return `<div class="sc-ring ${cls || ''}" style="--p:${(pct * 100).toFixed(1)}" role="img" aria-label="${esc(label)} ${value} / ${max}">
      <b>${value}</b><small>/ ${max}</small></div>`
  }

  /** g: result of translateCheck.grade(). */
  V.gradeHtml = (g) => {
    const parts = Object.values(g.parts).map(p => `<li><span>${esc(p.name)}</span><span class="sc-bar"><i style="width:${(p.got / p.max) * 100}%"></i></span><b>${p.got}<small>/${p.max}</small></b></li>`).join('')
    return `<div class="sc-card sc-${g.level}">
      ${ring(g.total, g.max, '得分', `sc-${g.level}`)}
      <div class="sc-main"><div class="sc-head"><b>得分 ${g.total} / ${g.max}</b><span class="tag">${LEVEL[g.level]}</span></div>
        <ul class="sc-parts">${parts}</ul></div>
      ${g.advice.length ? `<div class="sc-advice"><span class="label">${icon('wand-sparkles')}优化建议</span><ol>${g.advice.map(a => `<li>${esc(a)}</li>`).join('')}</ol></div>` : ''}
    </div>`
  }

  /**
   * b: { overall, criteria: [{ key, name, band, why: [..], tip }], basis, rewrite? }
   * Band estimates are offline estimates, never official scores.
   */
  V.bandHtml = (b, opts = {}) => {
    const rows = b.criteria.map(c => `<li class="sc-crit">
      <div class="sc-crit-head"><span>${esc(c.name)}</span><b class="sc-band b${Math.floor(c.band)}">${c.band.toFixed(1)}</b></div>
      <span class="sc-bar"><i style="width:${(c.band / 9) * 100}%"></i></span>
      ${c.why.length ? `<p class="muted">${c.why.map(esc).join('；')}</p>` : ''}
      ${c.tip ? `<p class="sc-tip">${icon('lightbulb')}<span>${esc(c.tip)}</span></p>` : ''}</li>`).join('')
    return `<section class="sc-bands">
      <div class="sc-bands-head">${ring(b.overall, 9, '估计总分', `sc-b${Math.floor(b.overall)}`)}
        <div><b>${esc(opts.title || '雅思四项估分')} · ${b.overall.toFixed(1)}</b>
        <p class="muted">离线估计，按公开评分标准的可量化部分计算，不是官方分数。${esc(b.basis || '')}</p></div></div>
      <ul class="sc-crits">${rows}</ul>
      ${b.rewrite ? `<div class="sc-rewrite"><span class="label">${icon('sparkles')}改写示范</span><p lang="en">${esc(b.rewrite)}</p></div>` : ''}
    </section>`
  }

  /** Score out of 10 for a drill round from first-attempt results. */
  V.roundScore = (ok, total) => (total ? Math.round((ok / total) * 100) / 10 : 0)
})()
