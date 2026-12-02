// Exercise the actual home route and subject shortcuts on a clean browser profile.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
const { chromium } = createRequire(import.meta.url)('playwright')
const base = process.env.BASE || 'http://127.0.0.1:5180/'
const browser = await chromium.launch({ channel: 'msedge' })
try {
  for (const width of [1280, 768, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 840 }, colorScheme: width === 768 ? 'dark' : 'light', reducedMotion: 'reduce' })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 90000 })
    await page.getByRole('heading', {name:'今日学习'}).waitFor()
    await page.waitForFunction(() => {
      const overview = document.querySelector('.desk-overview')
      return overview && getComputedStyle(overview).display === 'grid'
    })
    async function checkWidth() {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no horizontal page overflow at '+width)
    }
    await checkWidth()
    if (process.env.SHOTS) {
      await mkdir(process.env.SHOTS, {recursive:true})
      await page.screenshot({path:join(process.env.SHOTS,'study-desk-'+width+'.png')})
    }
    for (const [subject, tab] of [['listening','info'],['speaking','p1'],['writing','sent'],['reading','papers']]) {
      await page.locator('.subject-'+subject).click()
      await page.locator('#view-'+subject+':not([hidden]) [role="tab"][data-value="'+tab+'"][aria-selected="true"]').waitFor()
      if (subject === 'reading') {
        await page.locator('.exam-card').first().waitFor()
        await checkWidth()
        await page.locator('[data-paper="choose-exam"]').click()
        assert.equal(await page.locator('.exam-card button').getAttribute('data-id'),'exam-c4-t1')
        assert.match(await page.locator('.exam-card').innerText(),/40 道原题/)
      }
      await page.locator('.tabs a[data-view="today"]').click()
      await page.getByRole('heading',{name:'今日学习'}).waitFor()
    }
    await page.locator('[data-name="td-energy"] [data-value="low"]').click()
    assert.equal(await page.locator('.td-list li').count(),1)
    await page.reload({waitUntil:'domcontentloaded'})
    await page.locator('.td-next').waitFor()
    assert.equal(await page.locator('.td-list li').count(),1)
    assert.deepEqual(errors, [])
    console.log('PASS '+width+'px home, subject shortcuts, full paper selector, saved plan')
    await page.close()
  }
} finally { await browser.close() }
