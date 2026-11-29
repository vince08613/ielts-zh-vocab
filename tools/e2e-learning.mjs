// Isolated browser profiles. The recording adapter is simulated to exercise delayed permission and no-mic cases.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium, webkit } = createRequire(import.meta.url)('playwright')
const engine = process.env.BROWSER === 'webkit' ? webkit : chromium
const browser = await engine.launch(engine === chromium ? {channel:'msedge'} : {})
const base = process.env.BASE || 'http://127.0.0.1:5237/'
try {
  const page = await browser.newPage({viewport:{width:390,height:844}, serviceWorkers:'block'})
  await page.addInitScript(()=>localStorage.setItem('ielts-zh-vocab:settings',JSON.stringify({focus:false,autoSpeak:false})))
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('dialog', d => d.accept())
  const act = name => page.locator('[data-act="'+name+'"]:visible').first()
  async function nav(view) {
    const link=page.locator('.tabs [data-view="'+view+'"]')
    if (!(await link.isVisible())) await act('fx-peek').click()
    await link.click()
    await page.locator('#view-'+view+':not([hidden])').waitFor()
  }
  const state = key => page.evaluate(k=>VocabApp.kit.get(k),key)
  const now = new Date(2026,10,29,12)
  await page.clock.setFixedTime(now)
  await page.goto(base+'#today',{waitUntil:'domcontentloaded'})
  await page.locator('[data-name="td-energy"] [data-value="low"]').click()
  assert.equal(await page.locator('.td-list li').count(),1)
  await act('td-next').click()
  const answer = page.locator('#ex-answer')
  assert.doesNotMatch(await page.locator('.ex-card').innerText(),/within walking distance/i)
  await act('ex-hint').click()
  await answer.fill('within walking distance')
  await answer.dispatchEvent('keydown',{key:'Enter',isComposing:true,keyCode:229})
  assert.equal((await state('expr:practice')).attempt.result,undefined)
  await answer.press('Enter')
  await page.locator('#ex-own').fill('My office is within walking distance of a park.')
  const snapshot = await state('expr:practice')
  assert.equal(snapshot.cards.travel.due,+now+600000)
  assert.equal(snapshot.cards.travel.independent,0)
  await page.reload({waitUntil:'domcontentloaded'})
  await page.locator('#ex-own').waitFor()
  await nav('today')
  await act('td-next').click()
  assert.equal(await page.locator('#ex-own').inputValue(),snapshot.attempt.own)
  await act('ex-finish').click()
  await page.locator('.td-done').waitFor()
  const next = new Date(2026,10,30,12)
  await page.clock.setFixedTime(next)
  await act('td-expr').click()
  assert.equal(await answer.inputValue(),'')
  await answer.fill('within walking distance')
  await answer.press('Enter')
  assert.equal((await state('expr:practice')).cards.travel.independent,1)
  assert.equal((await state('expr:practice')).cards.travel.due,+next+86400000)
  await act('ex-finish').click()
  await nav('listening')
  await page.evaluate(()=>{
    const kind=Object.keys(VocabApp.answers.KINDS)[0]
    VocabApp.kit.set('dictstats',{[kind]:{n:4,ok:1}})
  })
  await page.locator('#view-listening .sk-tabs [data-value="info"]').click()
  await act('d-weak').click()
  const run = await state('dictrun')
  assert.equal(run.items.length,3)
  assert.ok(run.items.every(item=>item.kind===run.kind))
  await page.locator('#d-answer').fill('unfinished')
  await page.reload({waitUntil:'domcontentloaded'})
  assert.equal(await page.locator('#d-answer').inputValue(),'unfinished')
  await nav('speaking')
  await act('sp-p1').click()
  await page.evaluate(()=>VocabApp.kit.canRecord=()=>false)
  await act('sp-rec').click()
  await act('sp-stop').click()
  assert.equal(await act('sp-credit').count(),0)
  assert.equal(await page.evaluate(()=>VocabApp.daily.count('speak')),0)
  await page.evaluate(()=>{
    VocabApp.kit.canRecord=()=>true
    window.stopCalls=0
    const handle = {stop:async()=>{
      window.stopCalls++
      const blob=new Blob(['sample'],{type:'audio/wav'})
      return {url:URL.createObjectURL(blob),blob,type:blob.type,secs:5,transcript:''}
    }}
    window.recHandle=handle
    VocabApp.kit.record=()=>new Promise(resolve=>window.allowMic=()=>resolve(handle))
  })
  await act('sp-rec').click()
  await page.waitForFunction(()=>!!window.allowMic)
  await nav('today')
  await page.evaluate(()=>window.allowMic())
  await page.waitForFunction(()=>window.stopCalls===1)
  await nav('speaking')
  if (!(await act('sp-rec').count())) await act('sp-p1').click()
  await page.evaluate(()=>VocabApp.kit.record=async()=>window.recHandle)
  await act('sp-rec').click()
  await act('sp-stop').click()
  await act('sp-credit').click()
  await act('sp-rec').click()
  await act('sp-stop').click()
  assert.ok(await act('sp-credit').isDisabled())
  assert.equal(await page.evaluate(()=>VocabApp.daily.count('speak')),1)
  assert.equal(await page.getByText('对照首录',{exact:true}).count(),1)
  assert.deepEqual(errors,[])
  console.log('PASS '+engine.name()+': expression recall, IME, resume, daily goal, spaced recall, targeted listening, recording lifecycle and unique speaking credit')
} finally { await browser.close() }
