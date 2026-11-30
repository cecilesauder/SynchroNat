// End-to-end smoke test for the SynchroNat 3D demonstration.
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const port = 4300 + Math.floor(Math.random() * 500)
const url = `http://127.0.0.1:${port}/`
const out = process.env.SHOTS_DIR ?? 'shots'
mkdirSync(out, { recursive: true })

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--config', 'scripts/manus-game-assets/vite.config.mjs', '--port', String(port), '--strictPort', '--host', '127.0.0.1'], { stdio: 'ignore', detached: false })
let browser
const guard = setTimeout(() => fail('timed out'), 120_000)

function cleanup() {
  clearTimeout(guard)
  try { server.kill('SIGTERM') } catch {}
}
async function fail(message) {
  console.error(`smoke: FAIL — ${message}`)
  await browser?.close().catch(() => {})
  cleanup()
  process.exit(1)
}
async function waitForServer() {
  for (let i = 0; i < 60; i += 1) {
    try {
      if ((await fetch(url)).ok) return
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 250))
  }
  throw new Error('preview server did not start')
}

try {
  await waitForServer()
  const args = ['--ignore-gpu-blocklist', '--use-angle=swiftshader']
  browser = await chromium.launch({ args }).catch(() => chromium.launch({ args, channel: 'chrome' }))
  const errors = []
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'fr-FR' })
  const page = await context.newPage()
  page.on('console', message => message.type() === 'error' && errors.push(message.text()))
  page.on('pageerror', error => errors.push(String(error)))
  page.on('response', response => response.status() >= 400 && errors.push(`HTTP ${response.status()} ${response.url()}`))

  await page.goto(url)
  await page.waitForSelector('.app-shell', { timeout: 30_000 })
  await page.waitForSelector('.stage-caption strong')
  const heading = await page.locator('.stage-caption strong').textContent()
  if (heading !== 'Parcours à sec') throw new Error(`unexpected figure heading: ${heading}`)
  if (await page.locator('.task-row').count() !== 22) throw new Error('dryland task list is incomplete')
  if (await page.locator('html').getAttribute('lang') !== 'fr') throw new Error('document language is not French')

  await page.screenshot({ path: `${out}/01-synchro-demo.png` })
  await page.click('[data-action="play"]')
  await page.waitForFunction(() => {
    const element = document.querySelector('.timeline-progress')
    return element ? parseFloat(getComputedStyle(element).width) > 0 : false
  }, undefined, { timeout: 5_000 })
  const progressWidth = await page.locator('.timeline-progress').evaluate(element => parseFloat(getComputedStyle(element).width))
  if (!(progressWidth > 0)) throw new Error(`timeline did not advance: width=${progressWidth}`)

  await page.click('[data-action="play"]')
  await page.waitForFunction(() => document.querySelector('[data-action="play"]')?.textContent === 'Lire')
  const pausedLabel = await page.locator('[data-action="play"]').textContent()
  if (pausedLabel !== 'Lire') throw new Error(`play control did not pause: ${pausedLabel}`)

  await page.click('[data-action="mode"][data-mode="judge"]')
  const judgeNote = await page.locator('.mode-note').textContent()
  if (!judgeNote?.includes('Mode Juge')) throw new Error(`judge mode not selected: ${judgeNote}`)

  await page.click('[data-action="guides"]')
  if (await page.locator('[data-action="guides"]').getAttribute('aria-pressed') !== 'false') throw new Error('guides did not toggle')
  await page.click('[data-action="reset"]')
  if ((await page.locator('.time-value').textContent()) !== '00:00 / 00:44') throw new Error('reset did not return to start')
  await page.screenshot({ path: `${out}/02-synchro-controls.png` })

  if (errors.length) throw new Error(`console errors:\n  ${errors.join('\n  ')}`)
  await context.close()
  await browser.close()
  cleanup()
  console.log(`smoke: OK — screenshots in ${out}/`)
} catch (error) {
  await fail(error?.message ?? String(error))
}
