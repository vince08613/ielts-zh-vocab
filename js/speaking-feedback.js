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
    [/\b(can|could|should|must) to (go|be|do|make|take|use|see|learn)\b/gi, '$1 $2', '情态动词后直接接动词原形。'],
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
  return { evaluate:motionScore }
})
