/* Private papers are stored separately from exportable learning records. */
(function () {
  'use strict'
  const image = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/
  const texts = a => Array.isArray(a) && a.every(s => typeof s === 'string')
  const images = a => texts(a) && a.every(s => image.test(s))
  function validate(pack) {
    if (pack?.format !== 'cambridge-reading-v1' || !pack.papers?.length || !Array.isArray(pack.papers))
      throw Error('请选择 cambridge-reading.json 阅读题包')
    const ids = new Set()
    for (const p of pack.papers) {
      if (![p.book,p.test,p.part].every(n => Number.isInteger(n) && n > 0) ||
        p.id !== 'c'+p.book+'-t'+p.test+'-p'+p.part || ids.has(p.id) || typeof p.title !== 'string' ||
        !Array.isArray(p.paras) || !p.paras.length || !images(p.plates) || !texts(p.issues) ||
        !p.paras.every(x => typeof x.label === 'string' && typeof x.text === 'string' && images(x.images)))
        throw Error('文章格式或册套篇标识有误')
      ids.add(p.id)
      if (!Array.isArray(p.questions) || new Set(p.questions.map(q => q.n)).size !== p.questions.length)
        throw Error('题号重复或题目格式有误')
      if (p.locate && !Array.isArray(p.locate)) throw Error('定位练习格式有误')
      for (const q of [...p.questions,...(p.locate || [])]) {
        if (!Number.isInteger(q.n) || q.n <= 0 || !q.prompt || typeof q.prompt !== 'string' ||
          !texts(q.options) || !texts(q.keys) || !Number.isInteger(q.limit) || q.limit < 0 ||
          (q.plate != null && (!Number.isInteger(q.plate) || !p.plates[q.plate])))
          throw Error('请核对 '+p.id+' 第 '+q.n+' 题')
        if (q.why && (!['label','keyword','phrase','detail'].every(k => typeof q.why[k] === 'string' && q.why[k]) ||
          !p.paras.some(x => x.label === q.why.label && x.text.includes(q.why.phrase))))
          throw Error('请核对 '+p.id+' 第 '+q.n+' 题的原文定位')
      }
    }
  }
  let opening
  const db = () => opening ||= new Promise((resolve,reject) => {
    const r = indexedDB.open('ielts-cambridge-papers',1)
    r.onupgradeneeded = () => r.result.createObjectStore('papers',{keyPath:'id'})
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  })
  const papers = new Map()
  async function importPack(pack) {
    validate(pack)
    const database = await db()
    await new Promise((resolve,reject) => {
      const tx = database.transaction('papers','readwrite')
      pack.papers.forEach(p => tx.objectStore('papers').put(p))
      tx.oncomplete = resolve
      tx.onabort = tx.onerror = () => reject(tx.error || Error('本机空间不足'))
    })
    pack.papers.forEach(p => papers.set(p.id,p))
  }
  let loading
  function load() {
    return loading ||= (async () => {
      const database = await db()
      await new Promise((resolve,reject) => {
        const r = database.transaction('papers').objectStore('papers').getAll()
        r.onsuccess = () => { r.result.forEach(p => papers.set(p.id,p)); resolve() }
        r.onerror = () => reject(r.error)
      })
      if (['localhost','127.0.0.1','[::1]'].includes(location.hostname)) {
        const response = await fetch('bank/cambridge-reading.json',{cache:'no-store'}).catch(() => null)
        if (response?.ok && response.headers.get('content-type')?.includes('json'))
          await importPack(await response.json())
      }
    })().catch(e => { loading = null; throw e })
  }
  window.VocabApp.paperLibrary = { load, importPack, papers }
})()
