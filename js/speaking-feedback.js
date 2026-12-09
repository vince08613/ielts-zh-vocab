/* Observable practice checks for an English response. Each point has a visible reason. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory()
  else root.VocabApp.speakingFeedback = factory()
})(typeof self === 'undefined' ? this : self, () => {
  'use strict'
  const corrections = [
    [/\b(he|she|it) don't\b/gi, "$1 doesn't", '一般现在时的第三人称单数用 doesn’t。'],
    [/\b(I|we|you|they) has\b/gi, '$1 have', '主语和 have 要一致。'],
    [/\b(he|she|it) have been\b/gi, '$1 has been', '现在完成时的助动词随主语变化。'],
    [/\bdid(n't| not)? (went|saw|took|bought|made|ate)\b/gi,
      (_, neg, verb) => 'did'+(neg || '')+' '+({went:'go',saw:'see',took:'take',bought:'buy',made:'make',ate:'eat'})[verb.toLowerCase()],
      'did 已经表示过去，后面的动词用原形。'],
    [/\b(can|could|should|must|will|would|may|might) to ([a-z]+)\b/gi, '$1 $2', '情态动词后直接接动词原形。'],
    [/\b(many|several|a few) informations\b/gi, 'some information', 'information 是不可数名词。要数条数，可以说 several pieces of information。'],
    [/\bmore better\b/gi, 'better', 'better 已经是比较级。'],
    [/\bdiscuss about (the|my|our|this|that)\b/gi, 'discuss $1', 'discuss 直接接讨论的对象。'],
    [/\b(I|you|we|they) am agree\b/gi, '$1 agree', 'agree 本身是动词。'],
    [/\b(he|she) is agree\b/gi, '$1 agrees', '用动词 agrees 表达赞同。'],
  ]
  function motionScore(text, part) {
    const clean = String(text || '').replace(/’/g, "'").trim()
    const words = clean.match(/[a-z]+(?:'[a-z]+)?/gi) || []
    if (words.length < 5 || part === 'pron') return null
    const found = []
    for (const [pattern, replacement, explanation] of corrections) {
      for (const match of clean.matchAll(pattern)) {
        found.push({before:match[0], after:match[0].replace(pattern, replacement), explanation})
      }
    }
    const distinct = new Set(words.map(w=>w.toLowerCase())).size
    const detail = /\b(for (example|instance)|such as|last (week|year|month|summer)|yesterday|when I|in my|at my|on (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday))\b/i.exec(clean)
    const link = /\b(because|although|since|so that|which means|that is why|as a result|but|whereas|instead|so I|then I)\b/i.exec(clean)
    const checks = [
      {ok:distinct >= (part==='p2'?20:8), label:'展开表达', detail:'本段有 '+distinct+' 个不同英文词。练习目标为 '+(part==='p2'?20:8)+' 个。'},
      {ok:!!link, label:'连接意思', detail:link?'识别到 “'+link[0]+'”。':'试着补一句原因、转折或结果。'},
      {ok:!!detail, label:'给出细节', detail:detail?'识别到 “'+detail[0]+'”。':'可以说一件发生在你身上的具体小事。'},
      {ok:!found.length, label:'常见语法检查', detail:found.length?'下面列出了需要回听核对的说法。':'这段文字通过了当前的常见错误规则。'},
    ]
    return {score:checks.filter(x=>x.ok).length,checks,corrections:found}
  }

  /* ---------- offline band estimate (four IELTS speaking criteria) ---------- */

  const FILLER = /\b(?:um+|uh+|er+|erm+|ah+|you know|i mean|kind of|sort of|basically)\b/gi
  const LINK = /\b(?:because|so|but|although|though|however|actually|for example|for instance|such as|as a result|on the other hand|whereas|while|which|that's why|in addition|also|besides|then|after that|finally|personally|to be honest)\b/gi
  const COMPLEX = /\b(?:which|who|whose|where|when|if|although|though|because|since|unless|whereas|while|whether|so that|what i)\b/gi
  const BASIC = /\b(?:good|nice|very|thing|things|bad|big|a lot|like)\b/gi
  const IDIOM = /\b(?:to be honest|as far as i'?m concerned|i'?d say|it depends|a piece of cake|once in a blue moon|on the whole|by and large|in the long run|to some extent|from time to time|i'?m (?:really )?into|can'?t stand|look forward to|keen on|make the most of|it'?s worth|broaden (?:my|their) horizons|out of this world|hit the books|over the moon)\b/gi
  const RICH = /\b\w{9,}\b/g
  const POLISH = [
    [FILLER, ''], [/\b(\w+) \1\b/gi, '$1'], [/\bvery good\b/gi, 'fantastic'], [/\bvery interesting\b/gi, 'fascinating'],
    [/\bvery happy\b/gi, 'delighted'], [/\bvery tired\b/gi, 'exhausted'], [/\bvery big\b/gi, 'huge'], [/\bvery important\b/gi, 'essential'],
    [/\ba lot of\b/gi, 'plenty of'], [/\bI like\b/g, 'I really enjoy'], [/\bgood\b/gi, 'great'],
  ]
  const band = v => Math.max(3, Math.min(8, Math.round(v)))
  const count = (re, s) => (s.match(re) || []).length

  /**
   * text: transcript; part: p1 | p2 | p3; opts: { secs, refined, grammar: extra grammar issues }.
   * Returns { overall, criteria, basis, rewrite, corrections } or null when there is too little speech.
   */
  function bands(text, part, opts = {}) {
    const clean = String(text || '').replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim()
    const words = clean.match(/[a-z]+(?:'[a-z]+)?/gi) || []
    if (words.length < 8 || part === 'pron') return null
    const n = words.length
    const secs = opts.secs || 0
    const wpm = secs >= 8 ? (n / secs) * 60 : 0
    const fillers = count(FILLER, clean)
    const fillRate = (fillers / n) * 100
    const links = new Set((clean.toLowerCase().match(LINK) || [])).size
    const distinct = new Set(words.map(w => w.toLowerCase())).size
    const ratio = distinct / n
    const rich = new Set((clean.toLowerCase().match(RICH) || [])).size
    const idioms = new Set((clean.toLowerCase().match(IDIOM) || [])).size
    const basic = count(BASIC, clean)
    const found = []
    for (const [pattern, replacement, explanation] of corrections)
      for (const m of clean.matchAll(pattern)) found.push({ before: m[0], after: m[0].replace(pattern, replacement), explanation })
    const errs = found.length + (opts.grammar || 0)
    const errRate = (errs / n) * 100
    const sents = clean.split(/[.!?]+/).filter(s => s.trim().split(' ').length > 2)
    const complex = count(COMPLEX, clean) / Math.max(1, sents.length || n / 15)
    const want = { p1: 35, p2: 170, p3: 60 }[part] || 40

    const fc = { why: [], v: 6 }
    if (wpm) {
      fc.why.push('语速约 ' + Math.round(wpm) + ' 词/分钟')
      if (wpm < 70) fc.v -= 1.5
      else if (wpm < 95) fc.v -= 0.75
      else if (wpm >= 115 && wpm <= 175) fc.v += 0.75
      else if (wpm > 200) fc.v -= 0.5
    }
    else fc.why.push('没有录音时长，未计语速')
    if (fillRate > 6) { fc.v -= 1; fc.why.push('停顿词 ' + fillers + ' 个（每百词 ' + fillRate.toFixed(1) + '）') }
    else if (fillRate > 3) { fc.v -= 0.5; fc.why.push('停顿词 ' + fillers + ' 个') }
    else fc.why.push(fillers ? '停顿词 ' + fillers + ' 个，较少' : '几乎没有停顿词')
    if (n < want * 0.5) { fc.v -= 1; fc.why.push('只说了 ' + n + ' 词，回答偏短') }
    else if (n >= want) { fc.v += 0.5; fc.why.push('说了 ' + n + ' 词，展开充分') }
    if (links >= 4) { fc.v += 0.5; fc.why.push('连接词 ' + links + ' 种') }
    else if (links <= 1) { fc.v -= 0.5; fc.why.push('几乎没有连接词') }

    const lr = { why: ['不同的词 ' + distinct + ' 个'], v: ratio >= 0.65 ? 6.5 : ratio >= 0.55 ? 6 : ratio >= 0.45 ? 5.5 : 5 }
    if (rich >= 5) { lr.v += 0.5; lr.why.push('较长较正式的词 ' + rich + ' 个') }
    else if (rich <= 1) { lr.v -= 0.5; lr.why.push('词汇偏基础') }
    if (idioms) { lr.v += 0.5 * Math.min(2, idioms); lr.why.push('地道表达 ' + idioms + ' 个') }
    if (basic / n > 0.06) { lr.v -= 0.5; lr.why.push('good / very / thing 这类词用了 ' + basic + ' 次') }
    if (n < want * 0.5) lr.v = Math.min(lr.v, 5.5)

    const gr = { why: [errs ? '可识别的语法错误 ' + errs + ' 处' : '没有发现常见语法错误'], v: errRate === 0 ? 6.5 : errRate < 2 ? 6 : errRate < 4 ? 5.5 : 5 }
    if (complex >= 0.8) { gr.v += 0.75; gr.why.push('复合句较多') }
    else if (complex >= 0.4) { gr.v += 0.25; gr.why.push('有一些复合句') }
    else { gr.v -= 0.5; gr.why.push('几乎都是简单句') }
    if (/\b(?:was|were|did|went|had|used to)\b/i.test(clean) && /\b(?:will|going to|would|have been|has been)\b/i.test(clean)) { gr.v += 0.25; gr.why.push('用到多种时态') }

    // Pronunciation cannot be measured from text: a rough estimate from how smoothly the speech was recognised.
    const pr = { why: ['只能粗估：依据录音被识别成连贯英文的程度和语速，听不出音准和语调'], v: (fc.v + lr.v + gr.v) / 3 }
    if (wpm && wpm < 60) { pr.v -= 0.5; pr.why.push('识别出的词很少，可能有说得不清楚的地方') }
    if (!opts.refined) pr.why.push('先用“精听转写”再估分会更准')
    pr.v = Math.min(pr.v, 7)

    const longer = part === 'p2' ? 'Part 2 说满 2 分钟' : part === 'p3' ? 'Part 3 每题 40 秒以上' : 'Part 1 每题 3 到 4 句'
    const criteria = [
      { key: 'FC', name: '流利连贯 FC', band: band(fc.v), why: fc.why, tip: fillRate > 3 ? '想不出词时用 well / let me think 代替 um；先说观点，再用 because 和 for example 展开。' : n < want ? '回答再长一点：观点 + 原因 + 例子，' + longer + '。' : '保持语速，用 on the other hand / that is why 让观点之间有层次。' },
      { key: 'LR', name: '词汇丰富 LR', band: band(lr.v), why: lr.why, tip: basic / n > 0.06 ? '把 good / very / thing 换成更具体的词：fantastic、incredibly、aspect。' : '每个回答准备 1 到 2 个话题词组和一个地道表达（to be honest、it depends）。' },
      { key: 'GRA', name: '语法多样与准确 GRA', band: band(gr.v), why: gr.why, tip: errs ? '先改下面标出的错误，再练习用 which / if / although 把两个短句连成一句。' : '多用条件句和定语从句，例如 If I had more time, I would ...' },
      { key: 'P', name: '发音 P（粗估）', band: band(pr.v), why: pr.why, tip: '回听录音：重读每句的关键词，-ed 和 -s 结尾读清楚，句末语调自然下降。' },
    ]
    const avg = criteria.reduce((a, c) => a + c.band, 0) / 4
    // IELTS rounds the average to the nearest half band (.25 up to .5, .75 up to the next band).
    const overall = Math.floor(avg) + (avg % 1 >= 0.75 ? 1 : avg % 1 >= 0.25 ? 0.5 : 0)
    let rewrite = clean
    for (const c of found) rewrite = rewrite.replace(c.before, c.after)
    for (const [re, rep] of POLISH) rewrite = rewrite.replace(re, rep)
    rewrite = rewrite.replace(/\s{2,}/g, ' ').replace(/\s+([,.!?])/g, '$1').replace(/,\s*,/g, ',').replace(/(^|[.!?]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase()).trim()
    if (links <= 1)
      rewrite += part === 'p1' ? ' That is mainly because ...（补一句原因）' : ' For example, ...（补一个具体例子）'
    return { overall, criteria, corrections: found, rewrite: rewrite !== clean ? rewrite : '', basis: '依据转写文本和录音时长。' }
  }

  return { evaluate:motionScore, bands }
})
