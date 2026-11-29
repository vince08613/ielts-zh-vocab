/* Turn a saved reading phrase into a closed-book recall and a sentence of the learner's own. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { kit: K, esc } = V
  const starters = [
    ['travel', 'can be reached on foot', 'within walking distance', 'Both clinics are within walking distance of the station.', '介绍你家附近的一处设施。'],
    ['evidence', 'is explained in part by', 'is partly due to', 'The fall in water use is partly due to repairs to leaking pipes.', '解释某个变化，给其他可能的原因留出余地。'],
    ['trend', 'changed very little', 'remained relatively stable', 'While evening demand rose, morning demand remained relatively stable.', '对比两个时段的变化。'],
    ['access', 'make it easier to obtain', 'improve access to', 'Later opening hours could improve access to health care for shift workers.', '说明一项措施能帮谁获得什么服务。'],
    ['contrast', 'unlike the first group', 'in contrast to', 'In contrast to full-time staff, most volunteers worked at weekends.', '比较两类人群。'],
    ['frequency', 'occasionally', 'from time to time', 'I still borrow books from the old library from time to time.', '描述一个偶尔做的活动。'],
    ['quantity', 'made up', 'accounted for', 'Bus journeys accounted for roughly a third of all trips.', '描述一种出行方式占总量的比例。'],
    ['limit', 'on condition that', 'provided that', 'Schools may use the hall provided that a supervisor is present.', '描述一项有条件的许可。'],
    ['comparison', 'was more significant than', 'outweighed', 'For these commuters, the saving in time outweighed the extra cost.', '权衡两种选择的得失。'],
    ['certainty', 'could help', 'may benefit', 'A quieter study space may benefit students who share a room.', '提出一项可能有帮助的改变。'],
    ['habit', 'became accustomed to', 'got used to', 'I gradually got used to speaking in front of the whole class.', '描述自己适应的一件事。'],
    ['scope', 'almost all', 'the vast majority of', 'The vast majority of respondents preferred an earlier start.', '概括一组人的选择。'],
  ].map(([id,from,to,sentence,prompt]) => ({id,from,to,sentence,prompt,source:'本站原创'}))
  const intervals = [1, 3, 7, 15, 30]
  const state = () => K.get('expr:practice', {cards:{}, attempt:null})
  const save = s => K.set('expr:practice', s)
  const day = t => V.scheduler.dayKey(t, V.trainer.cfg().dayStart)
  function pool() {
    const clips = K.get('paper:clips', []).filter(c => [c.from,c.to,c.sentence].every(x => typeof x === 'string' && x.trim()))
    return clips.map(c => ({...c, id:'clip:' + JSON.stringify([c.from,c.to,c.sentence])})).concat(starters)
  }
  function candidates(s, now) {
    return pool().filter(c => !s.cards[c.id] || s.cards[c.id].due <= now)
      .sort((a,b) => (s.cards[a.id]?.due ?? Infinity) - (s.cards[b.id]?.due ?? Infinity))
  }
  function overview(now = Date.now()) {
    const s = state(), list = candidates(s, now)
    const records = Object.values(s.cards)
    return {due:list.filter(c => s.cards[c.id]).length, available:list.length,
      today:records.filter(c => day(c.at) === day(now)).length, pending:!!s.attempt}
  }
  function begin(advance = false) {
    const s = state()
    if (s.attempt && (!advance || !s.attempt.result) && pool().some(c => c.id === s.attempt.id)) return
    const card = candidates(s, Date.now())[0]
    s.attempt = card ? {id:card.id, draft:'', own:'', hinted:false} : null
    save(s)
  }
  const btn = (k,t,primary=false) => '<button class="btn'+(primary?' primary':'')+'" type="button" data-act="ex-'+k+'">'+t+'</button>'
  function notebook(s) {
    const used = pool().filter(c => s.cards[c.id]).sort((a,b) => s.cards[b.id].at - s.cards[a.id].at)
    if (!used.length) return ''
    return '<details class="panel ex-notes"><summary>我的练习记录 · '+used.length+' 条</summary><ul class="sh-list">'+used.map(c=>{
      const r = s.cards[c.id]
      return '<li><strong lang="en">'+esc(c.to)+'</strong><p lang="en">'+esc(r.own || c.sentence)+'</p><small>'+ (r.own?'我的造句':'参考原句')+' · 独立写对 '+r.independent+' 次 · 下次 '+esc(K.date(r.due))+'</small></li>'
    }).join('')+'</ul></details>'
  }
  function render(body) {
    const s = state(), a = s.attempt, c = pool().find(c => c.id === a?.id)
    if (!a || !c) {
      const o = overview()
      body.innerHTML = '<section class="panel ex-card"><h3>表达回忆</h3><p>根据语境写出英文表达，再把它用进自己的句子。阅读复盘里收藏的表达会加入这里。</p><p class="muted">当前到期 '+o.due+' 条 · 今日已练 '+o.today+' 条</p>'+ (o.available ? btn('start','练一个表达',true) : '<p>本轮已完成，到期后可以再练。</p>')+'</section>'+notebook(s)
      return
    }
    const escaped = c.to.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(escaped,'gi')
    const context = c.sentence.replace(regex,'_____')
    const masked = context !== c.sentence && context.replace(/[_\s.!?]/g,'') ? context : ''
    const clue = c.from.replace(regex, '_____')
    const field = '<label>写出原文中的英文表达<input id="ex-answer" class="text-input" autocomplete="off" autocapitalize="none" spellcheck="false" lang="en" value="'+esc(a.draft)+'"></label>'
    const outcome = {right:'独立写对', aided:'提示后写对', miss:'需要再练', seen:'已看答案'}
    const head = '<div class="ex-meta"><span>'+esc(c.source)+'</span><span>表达回忆 · 1 条</span></div>'
    if (!a.result) {
      body.innerHTML = '<section class="panel ex-card">'+head+'<h3>'+esc(clue)+'</h3>'+(masked ? '<p class="ex-context" lang="en">'+esc(masked)+'</p>' : '')+field+
        (a.hinted ? '<p class="muted">首字母 '+esc(c.to.trim()[0])+' · '+c.to.trim().split(/\s+/).length+' 个词</p>' : '')+
        '<div class="row-actions">'+btn('submit','核对',true)+(!a.hinted?btn('hint','提示'):'')+btn('reveal','想不起来')+'</div></section>'
      return
    }
    const record = s.cards[c.id]
    const again = candidates(s,Date.now()).length
    body.innerHTML = '<section class="panel ex-card">'+head+'<p role="status"><b>'+outcome[a.result]+'</b> · 下次 '+esc(K.date(record.due))+'</p>'+
      (a.draft ? '<p class="muted">你的答案　'+esc(a.draft)+'</p>' : '')+
      '<h3 lang="en">'+esc(c.to)+'</h3><p class="ex-context" lang="en">'+esc(c.sentence)+'</p>'+
      '<div class="row-actions">'+btn('listen','听原句')+'</div><label>换个场景用一次<span class="muted">'+esc(c.prompt || '用这个表达写一句和你自己有关的话。')+'</span><textarea class="text-area" id="ex-own" lang="en" rows="2" placeholder="My sentence…">'+esc(a.own)+'</textarea></label>'+
      '<p class="muted">造句自动保存，供自己回看。</p><div class="row-actions">'+btn('finish','完成，回到今天',true)+(again?btn('start','再练一条'):'')+'</div></section>'
  }
  function submit(s,a,c,reveal) {
    const now = Date.now()
    if (!a.draft.trim() && !reveal) return false
    a.result = reveal ? 'seen' : V.answers.match(a.draft, c.to) ? (a.hinted ? 'aided' : 'right') : 'miss'
    const old = s.cards[c.id]
    const stage = a.result === 'right' ? Math.min(intervals.length-1,(old?.stage ?? -1)+1) : -1
    const next = new Date(now)
    if (stage >= 0) next.setDate(next.getDate()+intervals[stage])
    else next.setMinutes(next.getMinutes()+10)
    s.cards[c.id] = {stage, at:now, due:+next, own:old?.own || '', independent:(old?.independent || 0)+Number(a.result==='right'), last:a.result}
    a.own = old?.own || ''
    save(s)
    return true
  }
  function act(name,body) {
    const s = state(), a = s.attempt, c = pool().find(c => c.id === a?.id)
    if (name==='ex-start') begin(true)
    else if (!a || !c) return
    else if (name==='ex-finish') { s.attempt=null; save(s); return V.go('today') }
    else if (name==='ex-listen' && a.result) return V.say(c.sentence)
    else if (name==='ex-hint' && !a.result) { a.hinted=true; save(s) }
    else if (!a.result && ['ex-submit','ex-reveal'].includes(name)) {
      if (!submit(s,a,c,name==='ex-reveal')) return V.toast('先写下你的答案，或点「想不起来」')
    } else return
    render(body)
    body.querySelector('#ex-answer')?.focus()
  }
  function input(el) {
    if (!['ex-answer','ex-own'].includes(el.id)) return
    const s=state(), a=s.attempt
    if (!a) return
    if (el.id==='ex-answer' && !a.result) a.draft=el.value
    if (el.id==='ex-own' && a.result) {a.own=el.value; s.cards[a.id].own=el.value}
    save(s)
  }
  V.expressions={overview,begin,render,act,input}
})()
