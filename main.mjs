import { Worker } from 'node:worker_threads'

const w = new Worker(new URL('./worker.mjs', import.meta.url), {
  type: 'module'
})

export function runHeavy(x) {
  return new Promise((resolve) => {
    const h = (msg) => {
      w.off('message', h)
      resolve(msg)
      w.terminate() // stop worker so Node exits
    }
    w.on('message', h)
    w.postMessage(x)
  })
}
