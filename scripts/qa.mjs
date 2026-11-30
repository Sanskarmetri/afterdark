import { chromium } from 'playwright'

const base = 'http://localhost:5173'
const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`))

const log = (...args) => console.log(...args)
const check = (name, fn) => fn().then(() => log(`PASS ${name}`)).catch((e) => { errors.push(`CHECK ${name}: ${e.message}`); log(`FAIL ${name}: ${e.message}`) })

await page.goto(base, { waitUntil: 'networkidle' })
await check('age gate visible', async () => {
  await page.getByText('Welcome to', { exact: false }).first().waitFor()
  const underage = await page.getByRole('button', { name: /under 18/i }).count()
  if (!underage) throw new Error('under-18 button missing')
})
await page.getByRole('button', { name: /18 or older/i }).click()
await page.waitForTimeout(500)
await check('homepage hero', async () => {
  await page.getByRole('link', { name: /Enter the Afterdark/i }).first().waitFor()
  await page.evaluate(async () => {
    window.scrollTo(0, document.body.scrollHeight)
    await new Promise((r) => setTimeout(r, 400))
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(600)
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src))
  if (broken.length) throw new Error(`broken images: ${broken.join(', ')}`)
})

const gameRoutes = [
  ['truth-or-dare', 'Truth or Dare', 'Next prompt'],
  ['never-have-i-ever', 'Never Have I Ever', 'I have done it'],
  ['would-you-rather', 'Would You Rather', 'Next dilemma'],
  ['most-likely-to', 'Most Likely To', 'Next prompt'],
  ['spin-the-bottle', 'Spin the Bottle', 'Spin the bottle'],
  ['couple-challenges', 'Couple Challenges', 'Next question'],
  ['challenge-generator', 'Random Challenge Generator', 'Generate another'],
  ['adult-quiz', 'Adult Quiz', 'Next question'],
]

for (const [slug, title, nextLabel] of gameRoutes) {
  await page.goto(`${base}/games/${slug}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(250)
  await check(`${slug}: header + prompt`, async () => {
    const h1 = await page.locator('h1').first().innerText()
    if (!h1.includes(title)) throw new Error(`heading "${h1}"`)
    const body = await page.locator('main').innerText()
    if (body.length < 300) throw new Error('page looks empty')
  })
  const chips = page.locator('button.chip')
  const chipCount = await chips.count()
  if (chipCount > 1) {
    await chips.nth(Math.min(3, chipCount - 1)).click()
    await page.waitForTimeout(100)
    log(`  category switched (${await chips.nth(Math.min(3, chipCount - 1)).innerText()})`)
  }
  const nextBtn = page.locator('main button').filter({ hasText: /Next (prompt|dilemma|question)|Generate another|Spin the bottle|I have done it/i }).first()
  await nextBtn.click()
  await page.waitForTimeout(slug === 'spin-the-bottle' ? 4200 : 150)
  if (slug === 'would-you-rather') {
    await page.getByRole('button', { name: /OPTION A/i }).first().click()
  }
  if (slug === 'adult-quiz' || slug === 'couple-challenges') {
    const option = page.locator('main button').filter({ hasText: /./ }).last()
    await option.click().catch(() => {})
  }
  await page.getByRole('button', { name: /^Skip$/i }).first().click()
  await page.getByRole('button', { name: /Restart/i }).first().click()
  await page.waitForTimeout(150)
}

await page.goto(`${base}/games/truth-or-dare`, { waitUntil: 'networkidle' })
await check('player add/remove', async () => {
  await page.getByLabel('Player name').fill('QA Player')
  await page.getByLabel('Add player').click()
  await page.getByText('QA Player').first().waitFor()
  await page.getByLabel('Remove QA Player').click()
  await page.waitForTimeout(800)
  if (await page.getByText('QA Player').count()) throw new Error('player was not removed')
})

await page.goto(`${base}/multiplayer`, { waitUntil: 'networkidle' })
await check('game night hub', async () => {
  await page.getByText(/Room code/i).first().waitFor()
  const add = page.getByLabel('Add player')
  await add.click()
  await page.getByText('Leading:').waitFor({ timeout: 2000 }).catch(() => {})
})

await page.goto(`${base}/games`, { waitUntil: 'networkidle' })
await check('games library filters', async () => {
  await page.getByPlaceholder(/Search games/i).fill('spin')
  const cards = await page.locator('a[href="/games/spin-the-bottle"]').count()
  if (!cards) throw new Error('search returned no game')
})

for (const path of ['/', '/how-to-play', '/responsible-play']) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  await check(`${path} renders`, async () => {
    const text = await page.locator('main').innerText()
    if (text.length < 200) throw new Error('empty page')
  })
}

// Mobile viewport
await page.setViewportSize({ width: 390, height: 844 })
await page.goto(base, { waitUntil: 'networkidle' })
await check('mobile nav', async () => {
  await page.getByLabel('Open menu').click()
  await page.getByText('All games', { exact: true }).last().waitFor()
  await page.getByLabel('Close menu').click()
})
await page.screenshot({ path: '/Users/sanskarmetri/Documents/AfterDark/qa-mobile.png', fullPage: false })
await page.setViewportSize({ width: 1440, height: 900 })
await page.goto(base, { waitUntil: 'networkidle' })
await page.screenshot({ path: '/Users/sanskarmetri/Documents/AfterDark/qa-desktop.png', fullPage: false })

log('\n--- ERRORS ---')
if (!errors.length) log('None')
else errors.forEach((e) => log(e))
await browser.close()
process.exit(errors.length ? 1 : 0)
