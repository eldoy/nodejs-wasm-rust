import { parentPort } from 'node:worker_threads'
import * as mod from './pkg/cpumod.js' // nodejs target auto-initializes

parentPort.on('message', (data) => {
  const r = mod.heavy(data)
  parentPort.postMessage(r)
})
