// Review frames of the built site (run `npm run build && npx vite preview --port 5181` first):
// named scroll positions on named pages, at desktop and phone sizes, plus any console errors
// (a hydration mismatch shows up there). Writes .impeccable/review/shots/<name>.jpg.
//
//   node art/review_shots.mjs [--base http://localhost:5181]
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'

const args = process.argv.slice(2)
const BASE = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'http://localhost:5181'
const OUT = path.resolve('.impeccable/review/shots')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null

// [name, path, where]: where is a CSS selector to scroll to (top of it), a number of viewport
// heights from the top, or [selector, extra viewport heights]
const DESK = [
  ['home-hero', '/', 0],
  ['home-hero-lit', '/', 0.7],
  ['home-fsae-spread', '/', ['#project-fsae', 0.5]],
  ['home-fsae-spread-lit', '/', ['#project-fsae', 0.95]],
  ['fsae-top', '/work/fsae-front-suspension/', 0],
  ['fsae-brief', '/work/fsae-front-suspension/', ['#brief', 0]],
  ['fsae-kinematics', '/work/fsae-front-suspension/', ['#kinematics', 0.5]],
  ['fsae-rc', '/work/fsae-front-suspension/', ['#kinematics', 2.1]],
  ['fsae-upright', '/work/fsae-front-suspension/', ['#upright', 1.6]],
  ['fsae-drawing', '/work/fsae-front-suspension/', ['#upright', 3.6]],
  ['fsae-fit', '/work/fsae-front-suspension/', ['#fit', 0.6]],
  ['fsae-status', '/work/fsae-front-suspension/', ['#status', 0]],
  ['fsae-end', '/work/fsae-front-suspension/', 999],
  ['gimbal-top', '/work/fpv-camera-gimbal/', 0],
  ['gimbal-gears', '/work/fpv-camera-gimbal/', ['#gears', 0]],
  ['snapfit-top', '/work/snap-fit-sensor-housing/', ['#analysis', 0]],
  ['gearbox-analysis', '/work/helical-planetary-gearbox/', ['#analysis', 0.4]],
  ['brake-top', '/work/driverless-service-brake/', 0],
  ['brake-mech', '/work/driverless-service-brake/', ['#mechanism', 0]],
  ['missing', '/nope/', 0],
]
const PHONE = [
  ['m-home', '/', 0],
  ['m-fsae-spread', '/', ['#project-fsae', 0]],
  ['m-fsae-top', '/work/fsae-front-suspension/', 0],
  ['m-fsae-label', '/work/fsae-front-suspension/', 1],
  ['m-fsae-kin', '/work/fsae-front-suspension/', ['#kinematics', 0]],
  ['m-fsae-chart', '/work/fsae-front-suspension/', ['#kinematics', 1.05]],
  ['m-fsae-upright', '/work/fsae-front-suspension/', ['#upright', 1.3]],
]

fs.mkdirSync(OUT, { recursive: true })
// --disable-gpu: headless screenshots hang on this machine's GPU process (seen 2026-11-24)
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--disable-gpu'] })
const errors = []
for (const [set, viewport, extra] of [
  ['desk', { width: 1440, height: 900 }, {}],
  ['phone', { width: 390, height: 844 }, { isMobile: true, hasTouch: true, deviceScaleFactor: 2 }],
]) {
  const ctx = await browser.newContext({ viewport, ...extra })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => errors.push(`${set} ${page.url()}: ${e}`))
  page.on('console', (m) => m.type() === 'error' && errors.push(`${set} ${page.url()}: ${m.text()}`))
  let at = ''
  for (const [name, url, where] of set === 'desk' ? DESK : PHONE) {
    if (ONLY && !ONLY.includes(name)) continue
    if (at !== url) {
      await page.goto(BASE + url, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      at = url
    }
    await page.evaluate(([w, vh]) => {
      let y = 0
      if (typeof w === 'number') y = w * vh
      else {
        const [sel, k] = Array.isArray(w) ? w : [w, 0]
        y = document.querySelector(sel).getBoundingClientRect().top + window.scrollY + k * vh
      }
      window.scrollTo({ top: y, behavior: 'instant' })
    }, [where, viewport.height])
    await page.waitForTimeout(450)
    await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 70 })
  }
  await ctx.close()
}
await browser.close()
console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no console errors')
