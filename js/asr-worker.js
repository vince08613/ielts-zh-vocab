// The model is loaded on demand in this worker, never on the UI thread.
import { env, pipeline } from '../data/asr-en-v1/transformers.min.js'

const assets = new URL('../data/asr-en-v1/', import.meta.url).href
env.allowRemoteModels = false
env.localModelPath = assets
env.backends.onnx.wasm.wasmPaths = assets
env.backends.onnx.wasm.numThreads = 1
env.backends.onnx.wasm.proxy = false
let recognizer

self.onmessage = async ({ data: samples }) => {
  try {
    if (!recognizer) {
      self.postMessage({ status: '正在加载英文语音模型…' })
      const files = new Map()
      let lastMB = -1
      recognizer = await pipeline('automatic-speech-recognition', 'whisper-base.en', {
        quantized: true,
        progress_callback(event) {
          if (event.status !== 'progress') return
          files.set(event.file, event.loaded)
          const mb = Math.floor([...files.values()].reduce((sum, size) => sum + size, 0) / 1e6)
          if (mb !== lastMB) self.postMessage({ status: '正在读取英文模型 · ' + mb + ' MB' })
          lastMB = mb
        },
      })
    }
    self.postMessage({ status: '正在听原录音…' })
    let chunks = 0
    const result = await recognizer(samples, {
      chunk_length_s: samples.length > 30 * 16000 ? 30 : 0, stride_length_s: 5, do_sample: false,
      chunk_callback() {
        chunks++
        if (samples.length > 30 * 16000) self.postMessage({ status: '已处理约 ' + Math.min(chunks * 20, Math.round(samples.length / 16000)) + ' 秒…' })
      },
    })
    self.postMessage({ text: result.text.trim() })
  } catch (error) {
    self.postMessage({ error: String(error?.message || error) })
  }
}
