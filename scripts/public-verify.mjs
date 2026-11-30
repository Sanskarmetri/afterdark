import { chromium } from 'playwright'

const base = (process.env.SITE_URL || '').replace(/\/$/, '')
if (!base) throw new Error('Set SITE_URL to the public deployment URL')

const browser = await chromium.launch({ headless: true })
const issues = []
const results = []
const check = async (name, fn) => {
  try { const detail = await fn(); results.push(`PASS ${name}${detail ? ` — ${detail}` : ''}`) }
  catch (e) { issues.push(`${name}: ${e.message}`); results.push(`FAIL ${name} — ${e.message}`) }
}
const newPage = async (viewport = { width: 1440, height: 900 }) => {
  const p = await browser.newPage({ viewport })
  p.on('console', (m) => { if (m.type() === 'error') issues.push(`console error: ${m.text()}`) })
  p.on('pageerror', (e) => issues.push(`page error: ${e.message}`))
  p.on('requestfailed', (r) => issues.push(`request failed: ${r.url()}`))
  return p
}
const enter = async (p) => {
  await p.goto(base, { waitUntil: 'networkidle' })
  const btn = p.getByRole('button', { name: /18 or older/i })
  if (await btn.count()) await btn.click()
  await p.waitForTimeout(300)
}

await check('public URL returns 200', async () => {
  const res = await fetch(base)
  if (!res.ok) throw new Error(`${res.status}`)
  return `${res.status}`
})

const desktop = await newPage()
await enter(desktop)
await check('age gate before entry', async () => {
  const p = await newPage()
  await p.goto(base, { waitUntil: 'networkidle' })
  const gate = await p.getByRole('button', { name: /18 or older/i }).isVisible()
  if (!gate) throw new Error('no age gate on fresh session')
  await p.close()
  return 'self-declaration gate present'
})
await check('homepage renders', async () => {
  const t = await desktop.locator('main').innerText()
  if (!/Good friends/.test(t) || !/Bad decisions/.test(t)) throw new Error('hero copy missing')
  const h = await desktop.locator('h1').first().innerText()
  return h.replace(/\n/g, ' / ')
})
await check('homepage images load', async () => {
  await desktop.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await desktop.waitForTimeout(700)
  const broken = await desktop.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src))
  if (broken.length) throw new Error(broken.join(', '))
  return `${await desktop.locator('img').count()} images`
})

const games = ['truth-or-dare', 'never-have-i-ever', 'would-you-rather', 'most-likely-to', 'spin-the-bottle', 'couple-challenges', 'challenge-generator', 'adult-quiz']
for (const slug of games) {
  await check(`direct refresh /games/${slug}`, async () => {
    const res = await fetch(`${base}/games/${slug}`)
    if (!res.ok) throw new Error(`${res.status}`)
    const p = await newPage()
    await enter(p)
    await p.goto(`${base}/games/${slug}`, { waitUntil: 'networkidle' })
    const title = await p.locator('main h1').innerText()
    const body = await p.locator('main').innerText()
    if (body.length < 300) throw new Error('empty game page')
    const next = p.locator('main button').filter({ hasText: /Next (prompt|dilemma|question)|Spin the bottle|Generate another|I have done it/i }).first()
    await next.click()
    await p.waitForTimeout(slug === 'spin-the-bottle' ? 4200 : 200)
    await p.getByRole('button', { name: /^Skip$/ }).first().click()
    await p.getByRole('button', { name: /Restart/i }).first().click()
    await p.close()
    return title
  })
}
await check('spin result', async () => {
  const p = await newPage()
  await enter(p)
  await p.goto(`${base}/games/spin-the-bottle`, { waitUntil: 'networkidle' })
  await p.locator('main button').filter({ hasText: /Spin the bottle/i }).first().click()
  await p.waitForTimeout(4300)
  const t = await p.locator('main').innerText()
  if (!/(truth|dare) for/i.test(t)) throw new Error('no selected player')
  await p.close()
  return t.match(/(?:truth|dare) for[^\n]*/i)?.[0]
})
await check('player management', async () => {
  const p = await newPage()
  await enter(p)
  await p.goto(`${base}/games/truth-or-dare`, { waitUntil: 'networkidle' })
  await p.getByLabel('Player name').fill('Public QA')
  await p.getByLabel('Add player').click()
  await p.getByText('Public QA').first().waitFor()
  await p.close()
  return 'add works'
})
await check('game night hub', async () => {
  const p = await newPage()
  await enter(p)
  await p.goto(`${base}/multiplayer`, { waitUntil: 'networkidle' })
  const t = await p.locator('main').innerText()
  if (!/Room code/.test(t)) throw new Error('room code missing')
  await p.close()
  return 'room code present'
})
await check('mobile layout', async () => {
  const p = await newPage({ width: 390, height: 844 })
  await enter(p)
  for (const path of ['/', '/games/truth-or-dare', '/games/spin-the-bottle', '/multiplayer']) {
    await p.goto(`${base}${path}`, { waitUntil: 'networkidle' })
    const o = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (o > 2) throw new Error(`${path} overflow ${o}px`)
  }
  await p.goto(base, { waitUntil: 'networkidle' })
  await p.getByLabel('Open menu').click()
  await p.getByLabel('Close menu').waitFor()
  await p.close()
  return 'no overflow, menu works'
})

console.log(results.join('\n'))
console.log('\n--- ISSUES ---')
console.log(issues.length ? [...new Set(issues)].join('\n') : 'None')
await browser.close()
process.exit(issues.length ? 1 : 0)
