/* The shipped collection and independently imported papers share one reading desk. */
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
        !p.paras.every(x => typeof x.label === 'string' && typeof x.text === 'string' && (x.translation == null || texts(x.translation)) && images(x.images)))
        throw Error('文章格式或册套篇标识有误')
      ids.add(p.id)
      if (!Array.isArray(p.questions) || new Set(p.questions.map(q => q.n)).size !== p.questions.length)
        throw Error('题号重复或题目格式有误')
      if (p.locate && !Array.isArray(p.locate)) throw Error('定位练习格式有误')
      if (p.gaps && !Array.isArray(p.gaps)) throw Error('原句填空格式有误')
      for (const q of [...p.questions,...(p.locate || []),...(p.gaps || [])]) {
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
  // A short original exercise uses the same attempt, evidence and retry flow on every device.
  function contrastLesson() {
    const source = window.READING_DATA.passages.find(p => p.id === 'p1')
    const group = source.groups.find(g => g.type === 'tfng')
    return {
      id:'original-spacing', original:true, title:source.title, book:0, test:1, part:1, plates:[], issues:[],
      paras:source.paragraphs.map(([label,text]) => ({label,text,images:[]})),
      questions:group.questions.map(q => ({n:q.n,prompt:q.text,options:['TRUE','FALSE','NOT GIVEN'],
        keys:q.answer,limit:0,plate:null,why:{label:q.para, keyword:q.pair[0], phrase:q.evidence, detail:q.explain}})),
    }
  }
  let opening
  const db = () => opening ||= new Promise((resolve,reject) => {
    const r = indexedDB.open('ielts-cambridge-papers',1)
    r.onupgradeneeded = () => r.result.createObjectStore('papers',{keyPath:'id'})
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => {opening = null; reject(r.error)}
  })
  const papers = new Map()
  const bundled = new Map()
  let warning = ''
  function putCustom(p) {
    const base = bundled.get(p.id)
    const paragraphs = new Map(base?.paras.map(x=>[x.label,x]) || [])
    const paras = p.paras.map(x => {
      const shipped = paragraphs.get(x.label)
      return !x.translation && shipped?.text === x.text ? {...x,translation:shipped.translation} : x
    })
    const sameText = base?.paras.length === paras.length &&
      base.paras.every((x,i) => x.label === paras[i].label && x.text === paras[i].text)
    const questions = p.questions.map(q => {
      const supplied = sameText && base.questions.find(x => x.n === q.n && x.prompt === q.prompt &&
        x.limit === q.limit && JSON.stringify(x.options) === JSON.stringify(q.options))
      return !q.keys.length && supplied?.keys.length ? {...q,keys:supplied.keys,keySource:supplied.keySource} : q
    })
    papers.set(p.id,{...(sameText ? base : {}),...p,questions,paras})
  }
  async function importPack(pack) {
    validate(pack)
    const database = await db()
    await new Promise((resolve,reject) => {
      const tx = database.transaction('papers','readwrite')
      pack.papers.forEach(p => tx.objectStore('papers').put(p))
      tx.oncomplete = resolve
      tx.onabort = tx.onerror = () => reject(tx.error || Error('本机空间不足'))
    })
    pack.papers.forEach(putCustom)
  }
  let loading
  function load() {
    return loading ||= (async () => {
      warning = ''
      const [site, local] = await Promise.allSettled([
        (async () => {
          const response = await fetch('data/cambridge-reading.json')
          if (!response.ok) throw Error('阅读题库暂未载入')
          const pack = await response.json()
          validate(pack)
          return pack.papers
        })(),
        (async () => {
          const database = await db()
          return new Promise((resolve,reject) => {
            const r = database.transaction('papers').objectStore('papers').getAll()
            r.onsuccess = () => resolve(r.result)
            r.onerror = () => reject(r.error)
          })
        })()
      ])
      if (site.status === 'fulfilled') {
        for (const p of site.value) {bundled.set(p.id,p); papers.set(p.id,p)}
      } else warning = '网站题库加载失败，可以联网重试，或先练判断题。'
      if (local.status === 'fulfilled') local.value.forEach(putCustom)
      else warning += ' 浏览器未能读取本机导入的题包。'
    })().catch(e => { loading = null; throw e })
  }
  window.VocabApp.paperLibrary = { load, importPack, papers, demo:contrastLesson(), get warning() {return warning}, retry() {loading=null;return load()} }
})()
