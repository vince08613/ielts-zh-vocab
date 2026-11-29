import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const M = require('../js/paper-model.js')
const A = require('../js/answers.js')
const match = (a,b) => Boolean(A.match(a,b))
const now = new Date(2026, 9, 31, 19).getTime()
const paper = {id:'unit', questions:[
  {n:1, keys:['TRUE'], limit:0}, {n:2, keys:['walking'], limit:1}, {n:3, keys:[], limit:0},
]}
const run = (numbers, answers, unsure={}, retry=false) => ({numbers, answers, unsure, retry, phase:'run'})
const plan = {}
const a = run([1,2,3],{1:'FALSE',2:'walking',3:'unknown'},{2:true})
assert.ok(M.finish(a,paper,{},plan,now,match))
assert.deepEqual(a.queue,[1,2,3])
assert.equal(a.first[3].ok,null)
assert.equal(a.first[2].ok,true)
assert.equal(M.due(plan,now).length,0)
assert.ok(!M.finish(a,paper,{},plan,now,match))
assert.deepEqual(M.due(plan,M.dayAfter(now,1)).map(x=>x.n),[1,2])
assert.ok(!M.checkSecond(a,paper.questions[0],'TRUE',match,now))
a.review[1].evidence={i:0,text:'selected'}
assert.ok(M.checkSecond(a,paper.questions[0],'TRUE',match,now))
assert.ok(!M.checkSecond(a,paper.questions[0],'FALSE',match,now))
assert.deepEqual([a.first[1].answer,a.review[1].second.ok],['FALSE',true])
a.review[2]={seen:now,evidence:{text:'read'}}
assert.ok(!M.checkSecond(a,paper.questions[1],'walking',match,now))
assert.equal(M.mark({limit:1},'the road',['the road'],match),false)
const success=(day,retry=true)=>M.finish(run([1],{1:'T'},{},retry),paper,{},plan,M.dayAfter(now,day),match)
success(0); success(1,false)
assert.equal(plan['unit:1'].step,0)
for (const [day,next] of [[1,3],[3,7]]) {
  success(day)
  assert.equal(plan['unit:1'].due,M.dayAfter(now,next))
}
success(9)
assert.equal(plan['unit:1'],undefined)
const late=M.dayAfter(now,20)
M.finish(run([2],{2:'running'},{},true),paper,{},plan,late,match)
assert.deepEqual(plan['unit:2'],{paper:'unit',n:2,anchor:late,step:0,due:M.dayAfter(late,1)})
M.finish(run([3],{3:'guess'},{3:true}),paper,{},plan,now,match)
M.finish(run([3],{},{},true),paper,{},plan,late,match)
assert.equal(plan['unit:3'].step,0)
M.finish(run([3],{3:'another try'},{},true),paper,{},plan,late,match)
assert.equal(plan['unit:3'].step,0)
assert.equal(plan['unit:3'].due,M.dayAfter(now,1))
console.log('PASS reading scoring, ungraded items, blind second answers, D1/D3/D7, early/overdue/reset and duplicates')
