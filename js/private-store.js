/* Private pack: the writing handouts (观点 / 讨论 / 利弊 / 报告) and the writing-vocabulary handbook.
   They are class materials for personal use, so they are not part of the published site: the
   local server serves the pack at /bank/ (tools/build-private.mjs), and on another device it is
   imported from a file. Kept in its own IndexedDB database, not in the progress export.
   An imported file is untrusted: only plain strings, numbers and inline raster images are kept. */
(function () {
  'use strict'
  const V = window.VocabApp
  const { esc, icon } = V
  const NAME = 'ielts-private'
  const URL = 'bank/ielts-private.json'
  let pack = null
  let dbP = null
  const listeners = []

  const req = r => new Promise((resolve, reject) => {
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  })
  function open() {
    if (!dbP) {
      dbP = new Promise((resolve) => {
        try {
          const r = indexedDB.open(NAME, 1)
          r.onupgradeneeded = () => r.result.createObjectStore('kv')
          r.onsuccess = () => resolve(r.result)
          r.onerror = () => resolve(null)
          r.onblocked = () => resolve(null)
        }
        catch (e) {
          resolve(null)
        }
      })
    }
    return dbP
  }
  async function put(value) {
    const db = await open()
    if (!db)
      throw new Error('浏览器存储不可用')
    await new Promise((resolve, reject) => {
      const tx = db.transaction('kv', 'readwrite')
      if (value)
        tx.objectStore('kv').put(value, 'pack')
      else
        tx.objectStore('kv').delete('pack')
      tx.oncomplete = resolve
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error || new Error('存储空间不足'))
    })
  }

  /* ---------- validation ---------- */

  const str = v => (typeof v === 'string' ? v : '')
  const strs = v => (Array.isArray(v) ? v.map(str) : [])
  const ID = /^[\w.-]{1,40}$/
  const IMG = /^data:image\/(webp|png|jpeg);base64,[\w+/=]+$/
  function cleanHandout(h) {
    if (!h || !ID.test(h.id) || !Array.isArray(h.essays) || !Array.isArray(h.structure))
      throw new Error('讲义格式不对')
    return {
      id: h.id, name: str(h.name), en: str(h.en), type: str(h.type), file: str(h.file),
      diagrams: (h.diagrams || []).filter(d => d && IMG.test(d.src)).map(d => ({ title: str(d.title), src: d.src, w: Number(d.w) || 0, h: Number(d.h) || 0 })),
      structure: h.structure.map(s => ({ name: str(s.name), words: Number(s.words) || 0, role: str(s.role), groups: (s.groups || []).map(g => ({ label: str(g.label), items: strs(g.items) })) })),
      prompts: (h.prompts || []).filter(p => p && ID.test(p.id)).map(p => ({ id: p.id, prompt: str(p.prompt), note: str(p.note) })),
      essays: h.essays.filter(e => e && ID.test(e.id)).map(e => ({
        id: e.id, pid: str(e.pid), title: str(e.title), band: str(e.band),
        paras: (e.paras || []).map(p => [str(p[0]), str(p[1])]), fixes: (e.fixes || []).map(f => [str(f[0]), str(f[1]), str(f[2])]), notes: strs(e.notes),
      })),
      notes: (h.notes || []).map(n => ({ title: str(n.title), items: strs(n.items) })),
      drillCats: Object.fromEntries(Object.entries(h.drillCats || {}).filter(([k]) => ID.test(k)).map(([k, v]) => [k, str(v)])),
      drills: (h.drills || []).map(d => ({ cat: str(d.cat), q: str(d.q), a: strs(d.a).filter(Boolean) })).filter(d => d.q && d.a.length),
      highlight: strs(h.highlight).filter(Boolean),
    }
  }
  function cleanTopic(t) {
    if (!t || !ID.test(t.id))
      throw new Error('写作词汇格式不对')
    return {
      id: t.id, name: str(t.name),
      phrases: (t.phrases || []).filter(p => p && ID.test(p.id)).map(p => ({ id: p.id, cat: str(p.cat), zh: str(p.zh), en: str(p.en), use: str(p.use), key: str(p.key) })),
      sentences: (t.sentences || []).filter(s => s && ID.test(s.id)).map(s => ({
        id: s.id, cat: str(s.cat), zh: str(s.zh), en: str(s.en), orig: str(s.orig), why: str(s.why), hint: strs(s.hint),
        targets: (s.targets || []).map(x => ({ zh: str(x.zh), en: str(x.en), key: str(x.key) })), minCover: Math.min(1, Math.max(0, Number(s.minCover) || 0)),
      })),
    }
  }
  function cleanPack(p) {
    if (!p || p.format !== 'ielts-private' || !Array.isArray(p.handouts) || !Array.isArray(p.wvocab))
      throw new Error('不是私人资料文件（需要 tools/build-private.mjs 生成的 ielts-private.json 或 ielts-private-all.json）')
    return {
      format: p.format, version: Number(p.version) || 1, built: str(p.built), note: str(p.note),
      roles: Object.fromEntries(Object.entries(p.roles || {}).filter(([k]) => ID.test(k)).map(([k, v]) => [k, str(v)])),
      handouts: p.handouts.map(cleanHandout), wvocab: p.wvocab.map(cleanTopic),
    }
  }

  /* ---------- load / import ---------- */

  function changed() {
    for (const fn of listeners)
      fn(pack)
  }

  async function fromServer() {
    let res
    try {
      res = await fetch(URL, { cache: 'no-cache' })
    }
    catch (e) {
      return 'none'
    }
    if (!res.ok || !/json/.test(res.headers.get('content-type') || ''))
      return 'none'
    const p = cleanPack(await res.json())
    if (pack && pack.built === p.built)
      return 'current'
    await put(p)
    pack = p
    return 'loaded'
  }

  async function load() {
    const db = await open()
    pack = db ? ((await req(db.transaction('kv').objectStore('kv').get('pack'))) || null) : null
    if (pack)
      changed()
    try {
      if (await fromServer() === 'loaded')
        changed()
    }
    catch (e) {}
    return pack
  }

  /**
   * Import a file the learner picked: the private pack, the reading bank, or both in one file
   * (ielts-private-all.json). Resolves to a short summary for a message.
   */
  async function importObject(obj) {
    const out = []
    if (obj && obj.format === 'ielts-private') {
      const p = cleanPack(obj)
      await put(p)
      pack = p
      out.push(`讲义 ${p.handouts.length} 份、写作词汇 ${p.wvocab.reduce((n, t) => n + t.phrases.length, 0)} 条`)
      if (obj.bank) {
        const idx = await V.bankStore.importBundle(obj.bank)
        out.push(`阅读题库 ${idx.count} 篇`)
      }
      changed()
    }
    else if (obj && obj.format === 'ielts-reading-bank') {
      const idx = await V.bankStore.importBundle(obj)
      out.push(`阅读题库 ${idx.count} 篇`)
      changed()
    }
    else {
      throw new Error('不是私人资料文件，请选择 ielts-private-all.json')
    }
    return `已导入：${out.join('，')}`
  }

  async function importFile(file) {
    V.toast('正在导入…')
    try {
      V.toast(await importObject(JSON.parse(await file.text())))
    }
    catch (err) {
      V.toast(err.message || '导入失败')
    }
    if (V.rerender)
      V.rerender()
  }

  async function clear() {
    await put(null)
    pack = null
    changed()
  }

  /** Shown where private material would be. what: e.g. '讲义'. */
  function emptyHtml(what) {
    return `<div class="panel bk-empty priv-empty"><h3>${icon('lock')}<span>${esc(what)}还没有载入</span></h3>
      <p>${esc(what)}来自课堂讲义，只供自己学习，所以不放在公开网址上，只保存在你自己的设备里。</p>
      <ol><li>在电脑上用本机网址（<code>node tools/serve.mjs</code>）打开时会自动载入。</li>
        <li>在 iPad 等其他设备上：把 <code>雅思自用资料/ielts-bank/ielts-private-all.json</code> 存到“文件”App，再点下面的按钮选它。这个文件同时包含讲义、写作词汇和阅读题库，导入一次就行。</li></ol>
      <div class="sk-actions"><label class="btn primary file-pick">${icon('upload')}<span>导入私人资料</span><input type="file" accept="application/json,.json" data-act="priv-file" aria-label="导入私人资料"></label></div></div>`
  }

  // A picker anywhere on the page (empty states, settings) imports through here.
  document.addEventListener('change', (e) => {
    const el = e.target
    if (el && el.dataset && el.dataset.act === 'priv-file' && el.files && el.files[0]) {
      importFile(el.files[0])
      el.value = ''
    }
  })

  const ready = (typeof indexedDB === 'undefined' ? Promise.resolve(null) : load()).catch(() => null)

  V.priv = {
    ready,
    get: () => pack,
    handouts: () => (pack ? pack.handouts : []),
    handout: id => (pack ? pack.handouts.find(h => h.id === id) : null),
    roles: () => (pack ? pack.roles : {}),
    vocab: () => (pack ? pack.wvocab : []),
    importObject,
    importFile,
    clear,
    fromServer,
    emptyHtml,
    onChange: fn => listeners.push(fn),
    cleanPack,
  }
})()
