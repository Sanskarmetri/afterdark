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
await check('24-hour world cockpit', async () => {
  await desktop.getByRole('button', { name: /Open time controls/i }).click()
  await desktop.waitForTimeout(300)
  const clock = await desktop.getByTestId('time-clock').innerText()
  if (!/^\d{2}:\d{2}$/.test(clock.trim())) throw new Error(`bad clock ${clock}`)
  const periods = ['morning', 'afternoon', 'evening', 'night']
  for (const period of periods) {
    await desktop.getByTestId(`time-mode-${period}`).click()
    await desktop.waitForFunction((value) => document.documentElement.dataset.period === value, period)
    const state = await desktop.evaluate(() => ({
      root: document.documentElement.dataset.period,
      ambient: document.querySelector('[data-testid="ambient-world"]')?.getAttribute('data-period'),
      badge: document.querySelector('[data-testid="home-period"]')?.getAttribute('data-period'),
    }))
    if (state.root !== period || state.ambient !== period || state.badge !== period) {
      throw new Error(`${period} did not reach root/ambient/badge: ${JSON.stringify(state)}`)
    }
  }
  await desktop.getByTestId('time-mode-live').click()
  await desktop.waitForTimeout(300)
  const live = await desktop.evaluate(() => document.documentElement.dataset.period)
  if (!periods.includes(live)) throw new Error(`invalid live period ${live}`)
  return `clock ${clock.trim()}, four simulations, live ${live}`
})

const games = ['truth-or-dare', 'never-have-i-ever', 'would-you-rather', 'most-likely-to', 'spin-the-bottle', 'couple-challenges', 'challenge-generator', 'adult-quiz']
const afterHoursRoutes = [
  ['/after-hours', /The city/],
  ['/after-hours/dating-simulator', /Four people|choose|route|Dating/i],
  ['/after-hours/secret-desires', /Velvet|Secret/i],
  ['/after-hours/fantasy-romance', /crown|realm|fantasy|choose/i],
  ['/after-hours/virtual-companion', /Talk to/i],
  ['/after-hours/midnight-stories', /Two nights|Midnight|stories/i],
  ['/characters', /Meet the cast/i],
  ['/characters/aurora', /Aurora/i],
  ['/library', /nights|library|profile/i],
]
for (const [path, expected] of afterHoursRoutes) {
  await check(`direct refresh ${path}`, async () => {
    const res = await fetch(`${base}${path}`)
    if (!res.ok) throw new Error(`${res.status}`)
    const p = await newPage()
    await enter(p)
    await p.goto(`${base}${path}`, { waitUntil: 'networkidle' })
    await p.waitForTimeout(500)
    const title = await p.locator('main h1').first().innerText()
    if (!expected.test(title)) throw new Error(`unexpected heading: ${title}`)
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 2) throw new Error(`overflow ${overflow}px`)
    if (path === '/characters/aurora') {
      await p.waitForSelector('canvas', { timeout: 20000 })
      const stage = await p.evaluate(() => ({
        period: document.querySelector('[data-testid="character-stage"]')?.getAttribute('data-period'),
        outfit: document.querySelector('[data-testid="character-stage"]')?.getAttribute('data-outfit'),
      }))
      if (!['morning', 'afternoon', 'evening', 'night'].includes(stage.period ?? '')) throw new Error(`bad stage period ${stage.period}`)
      if (!/^time-/.test(stage.outfit ?? '')) throw new Error(`stage outfit not time-aware: ${stage.outfit}`)
    }
    if (path === '/after-hours/virtual-companion') {
      const period = await p.evaluate(() => document.querySelector('[data-testid="companion-period"]')?.getAttribute('data-period'))
      if (!['morning', 'afternoon', 'evening', 'night'].includes(period ?? '')) throw new Error(`bad companion period ${period}`)
    }
    await p.close()
    return title.replace(/\n/g, ' / ')
  })
}
await check('dating simulator choice saves route memory', async () => {
  const p = await newPage()
  await enter(p)
  await p.goto(`${base}/after-hours/dating-simulator?route=aurora`, { waitUntil: 'networkidle' })
  await p.waitForTimeout(900)
  await p.locator('main button.w-full:not([disabled])').first().click({ force: true })
  await p.waitForTimeout(700)
  const t = await p.locator('main').innerText()
  if (!/Route memory/i.test(t)) throw new Error('choice history not shown')
  await p.close()
  return 'choice recorded'
})
await check('virtual companion replies', async () => {
  const p = await newPage()
  await enter(p)
  await p.goto(`${base}/after-hours/virtual-companion?character=aurora`, { waitUntil: 'networkidle' })
  await p.waitForSelector('canvas', { timeout: 20000 })
  await p.locator('input[aria-label^="Message"]').fill('Tell me about your day')
  await p.locator('input[aria-label^="Message"]').press('Enter')
  await p.waitForTimeout(1200)
  const t = await p.locator('main').innerText()
  if (!/Tell me about your day/i.test(t)) throw new Error('message missing')
  await p.close()
  return 'local reply rendered'
})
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
  for (const path of ['/', '/after-hours', '/characters', '/after-hours/virtual-companion', '/games/truth-or-dare', '/games/spin-the-bottle', '/multiplayer']) {
    await p.goto(`${base}${path}`, { waitUntil: 'networkidle' })
    const o = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (o > 2) throw new Error(`${path} overflow ${o}px`)
  }
  await p.goto(base, { waitUntil: 'networkidle' })
  await p.getByRole('button', { name: /Open time controls/i }).click()
  const box = await p.locator('[data-testid="time-cockpit"]').boundingBox()
  if (!box || box.x < 0 || box.x + box.width > 390 + 1) throw new Error('time cockpit outside viewport')
  await p.getByTestId('time-mode-night').click()
  await p.waitForFunction(() => document.documentElement.dataset.period === 'night')
  const clockOverflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  if (clockOverflow > 2) throw new Error(`cockpit overflow ${clockOverflow}px`)
  await p.getByLabel('Open menu').click()
  await p.getByLabel('Close menu').waitFor()
  await p.close()
  return 'no overflow, time cockpit fits, menu works'
})

console.log(results.join('\n'))
console.log('\n--- ISSUES ---')
console.log(issues.length ? [...new Set(issues)].join('\n') : 'None')
await browser.close()
process.exit(issues.length ? 1 : 0)
