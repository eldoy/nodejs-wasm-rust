import { setInterval } from 'node:timers'
import { runHeavy } from './main.mjs'

async function heavyJS(ms) {
  const start = Date.now()
  const end = start + ms
  while (Date.now() < end) {}
}

async function runTests() {
  let counter

  console.log('\n=== JS BLOCKING TEST ===')
  counter = setInterval(() => console.log('tick (js)'), 100)
  console.log('js heavy start')
  await heavyJS(1000)
  clearInterval(counter)
  console.log('js heavy end\n')

  console.log('=== WORKER NON-BLOCKING TEST ===')
  counter = setInterval(() => console.log('tick (worker)'), 100)
  console.log('worker heavy start')
  await runHeavy(1000)
  clearInterval(counter)
  console.log('worker heavy end\n')

  process.exit(0)
}

runTests()
