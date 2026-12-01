// Supply an English WAV file and expected keywords to exercise the real recognizer.
// SPEECH_WAV=... SPEECH_WORDS=library,saturday BASE=http://localhost:5268/ node tools/e2e-speaking-asr.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const { chromium, webkit } = createRequire(import.meta.url)('playwright')
const wav = readFileSync(process.env.SPEECH_WAV).toString('base64')
const expected = process.env.SPEECH_WORDS.toLowerCase().split(',')
const base = process.env.BASE || 'http://127.0.0.1:5268/'
const engine = process.env.BROWSER === 'webkit' ? webkit : chromium
const browser = await engine.launch(engine === chromium ? { channel: 'msedge', args: ['--autoplay-policy=no-user-gesture-required'] } : {})
try {
  const page = await browser.newPage({ viewport: { width: 820, height: 1180 }, serviceWorkers: 'block' })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.addInitScript(() => localStorage.setItem('ielts-zh-vocab:settings',JSON.stringify({focus:false,autoSpeak:false})))
  await page.goto(base + '#speaking', { waitUntil: 'domcontentloaded' })
  const auto = page.locator('#view-speaking [data-act="sp-auto-asr"]')
  if (await auto.count()) await auto.uncheck()
  await page.locator('#view-speaking [data-act="sp-p1"]').first().click()
  const act = name => page.locator('#view-speaking [data-act="' + name + '"]:visible').first()
  if (!await page.evaluate(() => !!(window.AudioContext || window.webkitAudioContext) && VocabApp.kit.canRecord())) {
    assert.equal(await page.evaluate(() => VocabApp.kit.canRecord()), false)
    await act('sp-rec').click()
    await act('sp-stop').click()
    await page.locator('.sp-take').waitFor()
    assert.equal(await act('sp-refine').count(), 0)
    console.log('SKIP audio recognition: no audio capture in this browser build. Timer fallback verified.')
  } else {
    await page.evaluate(async encoded => {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const buffer = await ctx.decodeAudioData(await (await fetch('data:audio/wav;base64,' + encoded)).arrayBuffer())
      window.feedDone = false
      navigator.mediaDevices.getUserMedia = async () => {
        await ctx.resume()
        const dest = ctx.createMediaStreamDestination()
        const source = ctx.createBufferSource()
        source.buffer = buffer
        source.connect(dest)
        source.onended = () => { window.feedDone = true }
        source.start(ctx.currentTime + 0.3)
        return dest.stream
      }
      window.SpeechRecognition = class {
        constructor() { window.liveRecognizer = this }
        start() {}
        stop() {
          // Previously cut off at 600 ms.
          setTimeout(() => {
            this.onresult({ results: [[{ transcript: 'late final words' }]] })
            this.onend()
          }, 950)
        }
      }
    }, wav)
    await act('sp-rec').click()
    await act('sp-stop').waitFor()
    await page.evaluate(() => {
      const event = { results: [[{ transcript: 'temporary words' }]] }
      liveRecognizer.onresult(event)
      liveRecognizer.onresult(event)
    })
    assert.equal(await page.locator('#sp-live').textContent(), 'temporary words')
    await page.waitForFunction(() => window.feedDone)
    await act('sp-stop').click()
    await act('sp-refine').waitFor()
    assert.equal(await page.locator('.sp-transcript').textContent(),'late final words')
    await act('sp-refine').click()
    const history = () => page.evaluate(() => VocabApp.kit.get('spk',[]))
    await page.waitForFunction(() => VocabApp.kit.get('spk',[]).some(h => h.source === 'whisper-base.en'), null, {timeout:240000})
    const [take] = await history()
    assert.equal(take.original, 'late final words')
    for (const word of expected) assert.ok(take.transcript.toLowerCase().includes(word), take.transcript)
    assert.equal(take.words, take.transcript.split(/\s+/).length)
    assert.ok(take.feedback?.score>=2)
    await page.locator('.sp-edit summary').first().click()
    await page.locator('.sp-edit textarea').first().fill("She don't go to the library because it is closed on Saturday.")
    await act('sp-revise').click()
    const revised=(await history())[0]
    assert.equal(revised.machine,take.transcript)
    assert.equal(revised.feedback.corrections[0].after,"She doesn't")
    console.log('Real transcription:', take.transcript)
    await page.reload({waitUntil:'domcontentloaded'})
    await page.waitForFunction(() => window.VocabApp?.kit?.get('spk',[]).length === 1)
    assert.equal((await history())[0].transcript, revised.transcript)
    await page.locator('#view-speaking [data-act="sp-auto-asr"]').check()
    await act('sp-p1').click()
    await page.evaluate(() => {
      navigator.mediaDevices.getUserMedia = async () => { throw new DOMException('denied','NotAllowedError') }
      window.srStarts = 0
      window.SpeechRecognition = class {
        start() {
          srStarts++
          setTimeout(() => { this.onerror?.({error:'network'}); this.onend?.() }, 20)
        }
        stop() { this.onend?.() }
      }
    })
    await act('sp-rec').click()
    await page.locator('#view-speaking [role="alert"]').waitFor()
    assert.equal((await history()).length, 1)
    await page.evaluate(() => {
      navigator.mediaDevices.getUserMedia = async () => {
        const ctx = new AudioContext()
        await ctx.resume()
        const dest = ctx.createMediaStreamDestination()
        const oscillator = ctx.createOscillator(), mute = ctx.createGain()
        mute.gain.value = 0
        oscillator.connect(mute).connect(dest)
        oscillator.start()
        return dest.stream
      }
    })
    await act('sp-rec').click()
    await page.waitForFunction(() => document.querySelector('#sp-rec-status')?.textContent.includes('连接失败'))
    await page.waitForTimeout(800)
    assert.equal(await page.evaluate(() => srStarts), 2, 'permanent error must not restart recognition')
    await act('sp-stop').click()
    await page.waitForFunction(() => document.querySelector('.sp-asr small')?.textContent.includes('几乎没有声音'))
    assert.equal((await history())[1].transcript, '')
    assert.ok(await act('sp-refine').isEnabled())
    assert.deepEqual(errors, [])
    console.log('PASS', engine.name(), 'recording, delayed final, English transcription, history, permission denial, network failure and silence')
  }
} finally { await browser.close() }
