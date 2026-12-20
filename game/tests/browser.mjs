import assert from 'node:assert/strict'
import { chromium } from 'playwright'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: process.env.SOFTWARE_GL
    ? ['--in-process-gpu', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    : [],
  headless: true,
})
try {
  const errors = []
  const page = await browser.newPage({ viewport: { width: 800, height: 450 }, offline: true })
  page.on('pageerror', (e) => {
    console.error(e)
    errors.push(String(e))
  })
  page.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  page.on('request', (r) => {
    if (/^https?:/.test(r.url())) errors.push('External request: ' + r.url())
  })
  page.setDefaultTimeout(60000)
  const click = (selector) => {
    console.log('Click', selector)
    return page.locator(selector).click()
  }
  const wait = async (id, expected) => {
    console.log('Wait', expected)
    return page.waitForFunction(([id, s]) => document.getElementById(id).textContent === s, [id, expected], {
      polling: 80,
    })
  }
  if (process.env.VERBOSE) {
    page.on('console', (m) => console.log('Browser:', m.text().slice(0, 350)))
    await page.addInitScript(() => {
      document.addEventListener('mousemove', (e) =>
        console.log('Move', e.movementX, e.movementY, document.pointerLockElement?.id),
      )
      for (const e of ['keydown', 'keyup', 'pointerlockchange', 'blur', 'focus'])
        window.addEventListener(e, (x) =>
          console.log(x.type, x.code, document.pointerLockElement?.id, x.target.id),
        )
      setInterval(() => console.log(document.body?.innerText.slice(-320)), 3000)
    })
  }
  await page.goto(new URL('../dist/Dead-Current-v0.02.13.html', import.meta.url).href)
  assert.deepEqual(errors, [])
  await page.locator('#boot').waitFor({ state: 'hidden' })
  await click('#home [data-panel=options]')
  await page.selectOption('#quality', '0')
  await click('#meter')
  await click('#closeDialog')
  await click('#field')
  await wait('wave', 'Field test')
  await page.keyboard.press('f')
  await wait('left', '1 infected')
  await page.keyboard.down('x')
  await wait('left', '0 infected')
  await page.keyboard.up('x')
  await page.keyboard.press('r')
  await wait('charge', '24')
  console.log('Offline load, settings, field spawn, shots and recharge OK')
  await page.keyboard.press('m')
  await page.locator('#blockMap').waitFor({ state: 'visible' })
  await page.getByRole('button', { name: 'Travel to Night Owl Diner' }).click()
  await wait('area', 'Night Owl Diner')
  await page.keyboard.press('m')
  await page.getByRole('button', { name: 'Travel to Mercer Street' }).click()
  await wait('area', 'Mercer Street')
  await page.keyboard.press('p')
  await page.locator('#intermission').waitFor({ state: 'visible' })
  assert.match(await page.innerText('#results'), /1 DOWN/i)
  await click('#continue')
  await page.locator('#hud').waitFor({ state: 'visible' })
  await page.keyboard.press('m')
  await click('#practice')
  await wait('left', '1 infected')
  await page.keyboard.press('Space')
  await wait('actionCue', 'Car roof')
  await page.keyboard.down('v')
  await wait('left', '0 infected')
  await page.keyboard.up('v')
  assert.equal(await page.locator('#charge').textContent(), '24')
  console.log('Field Test climb and melee OK')
  await page.keyboard.press('p')
  await click('#mainMenu')
  await click('[data-panel=controls]')
  await page.keyboard.press('Escape')
  await click('#start')
  await wait('wave', 'Wave 01')
  await wait('left', '5 infected')
  await page.keyboard.press('m')
  await page.locator('#blockMap').waitFor({ state: 'visible' })
  assert.equal(await page.locator('#destinations button').count(), 0)
  await page.keyboard.press('m')
  await page.locator('#hud').waitFor({ state: 'visible' })
  await page.keyboard.press('p')
  await click('#again')
  await wait('charge', '24')
  assert.deepEqual(errors, [])
  console.log('Pause, resume, controls, survival, restart and no external requests OK')
} finally {
  await browser.close()
}
