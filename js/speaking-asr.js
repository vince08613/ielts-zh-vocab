// Decode the original take at Whisper's sample rate. Never pass the exercise text to the model.
(function () {
  'use strict'
  const V = window.VocabApp
  const workerUrl = new URL('asr-worker.js', document.currentScript.src)
  workerUrl.search = new URL(document.currentScript.src).search
  let worker = null
  let idleTimer
  let queue = Promise.resolve()

  function release() {
    worker?.terminate()
    worker = null
    clearTimeout(idleTimer)
  }

  async function transcribe(blob, onStatus) {
    const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext
    const context = new Offline(1, 1, 16000)
    let audio
    try {
      audio = await context.decodeAudioData(await blob.arrayBuffer())
    } catch {
      throw new Error('这段录音无法解码。请先回放检查，再试录一段。')
    }
    const mono = new Float32Array(audio.length)
    for (let ch = 0; ch < audio.numberOfChannels; ch++) {
      const samples = audio.getChannelData(ch)
      for (let i = 0; i < mono.length; i++) mono[i] += samples[i] / audio.numberOfChannels
    }
    // Skip near-silent recordings before downloading the model. Check short windows so a
    // short spoken phrase surrounded by a long pause still passes.
    let first = -1
    let last = 0
    for (let i = 0; i < mono.length; i += 320) {
      let energy = 0
      const end = Math.min(i + 320, mono.length)
      for (let j = i; j < end; j++) energy += mono[j] * mono[j]
      if (energy > (end - i) * 1e-7) {
        if (first < 0) first = i
        last = end
      }
    }
    if (first < 0) throw new Error('录音几乎没有声音。请回放检查麦克风，再靠近一点重录。')
    // Keep 250 ms of context at either end, without feeding long silent tails to Whisper.
    const speech = mono.subarray(Math.max(0, first - 4000), last + 4000)

    clearTimeout(idleTimer)
    worker ||= new Worker(workerUrl, { type: 'module' })
    return new Promise((resolve, reject) => {
      let timer
      function fail(error) {
        clearTimeout(timer)
        release()
        reject(error)
      }
      function watchdog() {
        clearTimeout(timer)
        timer = setTimeout(() => fail(new Error('设备处理超时。可以保留录音重试。')), 180000)
      }
      worker.onerror = () => fail(new Error('本机识别未能启动。请检查网络和浏览器可用内存，再点重试。'))
      worker.onmessage = ({ data }) => {
        watchdog()
        if (data.status) return onStatus(data.status)
        clearTimeout(timer)
        if (data.error) {
          console.warn('Speaking transcription:', data.error)
          return fail(new Error('英文模型加载或识别失败。请检查网络，再用这段录音重试。'))
        }
        idleTimer = setTimeout(release, 60000)
        if (!data.text) return reject(new Error('没有听清英文。请先回放，检查音量和背景声。'))
        resolve(data.text)
      }
      watchdog()
      worker.postMessage(speech, [speech.buffer])
    })
  }

  V.speakingAsr = {
    supported: () => !!(window.Worker && window.WebAssembly && (window.OfflineAudioContext || window.webkitOfflineAudioContext)),
    run(blob, onStatus) {
      const task = queue.then(() => transcribe(blob, onStatus))
      queue = task.catch(() => {})
      return task
    },
  }
})()
