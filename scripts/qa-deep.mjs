import { chromium } from 'playwright'

const base = 'http://localhost:5173'
const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push(e.message))
const log = (...a) => console.log(...a)
const ok = (name, cond, detail = '') => {
  if (cond) log(`PASS ${name}${detail ? ` (${detail})` : ''}`)
  else { errors.push(`${name}: ${detail}`); log(`FAIL ${name}: ${detail}`) }
}

// Age gate underage path + persistence
await page.goto(base, { waitUntil: 'networkidle' })
await page.getByRole('button', { name: /under 18/i }).click()
await page.getByText(/right call/i).waitFor({ timeout: 3000 })
ok('underage exit screen', await page.getByText(/right call/i).isVisible())
await page.reload({ waitUntil: 'networkidle' })
ok('age gate persists after refusal', await page.getByRole('button', { name: /18 or older/i }).isVisible())
await page.getByRole('button', { name: /18 or older/i }).click()
await page.reload({ waitUntil: 'networkidle' })
ok('age confirmation persists', !(await page.getByRole('button', { name: /18 or older/i }).count()))

// Never Have I Ever score increments
await page.goto(`${base}/games/never-have-i-ever`, { waitUntil: 'networkidle' })
const before = await page.locator('main').innerText()
await page.locator('main button').filter({ hasText: /I have done it/i }).first().click()
await page.waitForTimeout(300)
const after = await page.locator('main').innerText()
ok('NHIE score updates', before !== after)

// Would You Rather vote locks in
await page.goto(`${base}/games/would-you-rather`, { waitUntil: 'networkidle' })
await page.getByRole('button', { name: /OPTION A/i }).first().click()
ok('WYR vote registers', await page.getByText(/Bold choice/i).isVisible())

// Most Likely To voting
await page.goto(`${base}/games/most-likely-to`, { waitUntil: 'networkidle' })
const voteBtn = page.locator('main button').filter({ hasText: /^Alex/ }).last()
await voteBtn.click()
ok('MLT vote registers', (await page.locator('main').innerText()).includes('×1'))

// Spin the bottle settles on a player
await page.goto(`${base}/games/spin-the-bottle`, { waitUntil: 'networkidle' })
await page.locator('main button').filter({ hasText: /Spin the bottle/i }).first().click()
await page.waitForTimeout(4300)
const spinText = await page.locator('main').innerText()
ok('spin selects a player + prompt', /truth for|dare for/i.test(spinText), spinText.match(/(?:truth|dare) for[^\n]*/i)?.[0] ?? 'no result label')

// Adult quiz completes and shows result
await page.goto(`${base}/games/adult-quiz`, { waitUntil: 'networkidle' })
for (let i = 0; i < 5; i++) {
  const option = page.locator('main button').filter({ hasText: /^(A |)/ })
  await page.locator('main button').filter({ hasText: /surprise|night|person|weekend|drive|dance|playlist|quiet|crowd|hello|conversation|snack|thoughts|chosen|moment/i }).first().click().catch(async () => {
    await page.locator('main button').last().click()
  })
  await page.waitForTimeout(150)
  if (i < 4) await page.locator('main button').filter({ hasText: /Next question/i }).first().click()
  await page.waitForTimeout(150)
  void option
}
const quizText = await page.locator('main').innerText()
ok('adult quiz result', /archetype|in sync/i.test(quizText), quizText.slice(0, 90).replace(/\n/g, ' '))

// Mobile overflow across key pages
await page.setViewportSize({ width: 375, height: 812 })
for (const path of ['/', '/games', '/games/truth-or-dare', '/games/spin-the-bottle', '/multiplayer', '/how-to-play', '/responsible-play']) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  const m = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, inner: window.innerWidth }))
  ok(`no horizontal overflow ${path}`, m.scroll <= m.inner + 2, `${m.scroll} vs ${m.inner}`)
}

// Images on every route
await page.setViewportSize({ width: 1280, height: 800 })
for (const path of ['/', '/games', '/how-to-play']) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForTimeout(700)
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src))
  ok(`images load ${path}`, broken.length === 0, broken.join(', '))
}

log('\n--- ERRORS ---')
log(errors.length ? [...new Set(errors)].join('\n') : 'None')
await browser.close()
process.exit(errors.length ? 1 : 0)
