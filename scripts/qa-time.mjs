import { chromium } from 'playwright'

const base = process.env.AUDIT_URL || 'http://localhost:5173'
const browser = await chromium.launch({ headless: true })
const issues = []
const notes = []
const assert = (name, cond, detail = '') => {
  if (cond) console.log(`PASS ${name}${detail ? ` — ${detail}` : ''}`)
  else { issues.push(`${name}: ${detail}`); console.log(`FAIL ${name} — ${detail}`) }
}
const note = (text) => notes.push(text)

const profileLabels = { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', night: 'Night' }
const periods = ['morning', 'afternoon', 'evening', 'night']

async function openPage({
  viewport = { width: 1440, height: 900 },
  timezoneId = 'Asia/Kolkata',
  iso = null,
  mode = null,
} = {}) {
  const context = await browser.newContext({ viewport, timezoneId })
  if (iso) {
    await context.addInitScript(({ iso }) => {
      const RealDate = Date
      window.__qaMockNow = iso
      class MockDate extends RealDate {
        constructor(...args) {
          if (args.length === 0 && window.__qaMockNow) super(window.__qaMockNow)
          else super(...args)
        }
        static now() {
          return window.__qaMockNow ? new RealDate(window.__qaMockNow).getTime() : RealDate.now()
        }
      }
      window.Date = MockDate
    }, { iso })
  }
  if (mode) {
    await context.addInitScript(({ mode }) => {
      try { window.localStorage.setItem('ad-time-mode-v1', mode) } catch { /* ignore */ }
    }, { mode })
  }
  const page = await context.newPage()
  page.on('console', (message) => {
    if (message.type() === 'error') issues.push(`console error: ${message.text()}`)
  })
  page.on('pageerror', (error) => issues.push(`page error: ${error.message}`))
  await page.goto(base, { waitUntil: 'networkidle' })
  const gate = page.getByRole('button', { name: /18 or older/i })
  if (await gate.count()) await gate.click()
  await page.waitForTimeout(500)
  return { context, page }
}

async function ensureCockpitOpen(page) {
  const toggle = page.getByRole('button', { name: /Open time controls|Close time controls/i })
  if ((await toggle.getAttribute('aria-expanded')) === 'false') await toggle.click()
  await page.waitForTimeout(180)
}

async function selectPeriod(page, period) {
  await ensureCockpitOpen(page)
  await page.getByTestId(`time-mode-${period}`).click()
  await page.waitForFunction((value) => document.documentElement.dataset.period === value, period)
  await page.waitForTimeout(250)
}

async function worldState(page) {
  return page.evaluate(() => {
    const cockpit = document.querySelector('[data-testid="time-cockpit"]')
    const ambient = document.querySelector('[data-testid="ambient-world"]')
    const clock = document.querySelector('[data-testid="time-clock"]')
    const homePeriod = document.querySelector('[data-testid="home-period"]')
    return {
      root: document.documentElement.dataset.period ?? '',
      ambient: ambient?.getAttribute('data-period') ?? '',
      cockpit: cockpit?.getAttribute('data-period') ?? '',
      cockpitMode: cockpit?.getAttribute('data-mode') ?? '',
      clock: clock?.textContent?.trim() ?? '',
      label: cockpit?.textContent ?? '',
      homePeriod: homePeriod?.getAttribute('data-period') ?? '',
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    }
  })
}

// 1. Live clock follows the user's local timezone and period boundaries.
for (const test of [
  { iso: '2026-12-02T06:30:00+05:30', period: 'morning', clock: '06:30' },
  { iso: '2026-12-02T12:30:00+05:30', period: 'afternoon', clock: '12:30' },
  { iso: '2026-12-02T18:30:00+05:30', period: 'evening', clock: '18:30' },
  { iso: '2026-12-02T22:30:00+05:30', period: 'night', clock: '22:30' },
  { iso: '2026-12-02T04:59:00+05:30', period: 'night', clock: '04:59' },
  { iso: '2026-12-02T05:00:00+05:30', period: 'morning', clock: '05:00' },
  { iso: '2026-12-02T08:59:00+05:30', period: 'morning', clock: '08:59' },
  { iso: '2026-12-02T09:00:00+05:30', period: 'afternoon', clock: '09:00' },
  { iso: '2026-12-02T16:59:00+05:30', period: 'afternoon', clock: '16:59' },
  { iso: '2026-12-02T17:00:00+05:30', period: 'evening', clock: '17:00' },
  { iso: '2026-12-02T19:59:00+05:30', period: 'evening', clock: '19:59' },
  { iso: '2026-12-02T20:00:00+05:30', period: 'night', clock: '20:00' },
]) {
  const { context, page } = await openPage({ iso: test.iso })
  await ensureCockpitOpen(page)
  const state = await worldState(page)
  assert(`live boundary ${test.clock} → ${test.period}`, state.root === test.period && state.cockpit === test.period, `${state.root}/${state.cockpit}`)
  assert(`live clock ${test.clock}`, state.clock === test.clock, state.clock)
  assert(`timezone shown as Asia/Kolkata`, state.label.includes('Asia/Kolkata'), 'Asia/Kolkata')
  await context.close()
}

// 2. Real-time mode automatically updates at the polling interval without a refresh.
{
  const { context, page } = await openPage({ iso: '2026-12-02T10:30:00+05:30' })
  const before = await worldState(page)
  assert('automatic transition starts in afternoon', before.root === 'afternoon', before.root)
  await page.evaluate(() => { window.__qaMockNow = '2026-12-02T20:30:00+05:30' })
  await page.waitForFunction(() => document.documentElement.dataset.period === 'night', null, { timeout: 22000 })
  const after = await worldState(page)
  assert('automatic transition to night without refresh', after.root === 'night' && after.ambient === 'night', `${after.root}/${after.ambient}`)
  note('real-time clock refreshed automatically within the 15s poll interval')
  await context.close()
}

// 3. Simulation controls update the whole world, one period at a time.
{
  const { context, page } = await openPage()
  await ensureCockpitOpen(page)
  for (const period of periods) {
    await selectPeriod(page, period)
    const state = await worldState(page)
    assert(`simulation ${period} updates root`, state.root === period, state.root)
    assert(`simulation ${period} updates ambient`, state.ambient === period, state.ambient)
    assert(`simulation ${period} updates cockpit`, state.cockpit === period && state.cockpitMode === period, `${state.cockpit}/${state.cockpitMode}`)
    assert(`simulation ${period} updates homepage badge`, state.homePeriod === period, state.homePeriod)
    assert(`simulation ${period} label`, state.label.includes(profileLabels[period]), profileLabels[period])
    assert(`simulation ${period} clock format`, /^\d{2}:\d{2}$/.test(state.clock), state.clock)
    assert(`simulation ${period} no overflow`, state.overflow <= 2, `${state.overflow}px`)
    await page.screenshot({ path: `qa-time-${period}.png`, fullPage: false })
  }
  note('desktop screenshots captured for all four periods at 1440x900')

  await page.getByTestId('time-mode-live').click()
  await page.waitForTimeout(300)
  const live = await worldState(page)
  assert('real-time mode restores live judgement', live.cockpitMode === 'live', live.cockpitMode)
  assert('real-time mode keeps a valid period', periods.includes(live.root), live.root)
  await context.close()
}

// 4. Characters, outfits, lighting and activities follow the period.
{
  const { context, page } = await openPage()
  await selectPeriod(page, 'night')
  await page.goto(`${base}/characters`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const gallery = await page.evaluate(() => {
    const period = document.querySelector('[data-testid="characters-period"]')
    const cards = [...document.querySelectorAll('[data-testid="character-card"]')]
    return {
      period: period?.getAttribute('data-period') ?? '',
      cards: cards.length,
      cardPeriods: cards.map((card) => card.getAttribute('data-period')),
      activities: cards.map((card) => card.querySelector('[data-testid="character-card-activity"]')?.textContent?.trim() ?? ''),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    }
  })
  assert('gallery shows selected period', gallery.period === 'night', gallery.period)
  assert('all gallery cards inherit period', gallery.cardPeriods.length === 12 && gallery.cardPeriods.every((value) => value === 'night'), `${gallery.cardPeriods.length} cards`)
  assert('gallery cards show period activities', gallery.activities.every((activity) => activity.length > 20), `${gallery.activities.filter(Boolean).length} activities`)
  assert('gallery no overflow', gallery.overflow <= 2, `${gallery.overflow}px`)

  await page.goto(`${base}/characters/aurora`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  const night = await page.evaluate(() => ({
    stage: document.querySelector('[data-testid="character-stage"]')?.getAttribute('data-period') ?? '',
    outfit: document.querySelector('[data-testid="character-stage"]')?.getAttribute('data-outfit') ?? '',
    header: document.querySelector('[data-testid="character-period"]')?.getAttribute('data-period') ?? '',
    activity: document.querySelector('[data-testid="character-activity"]')?.textContent ?? '',
    overflow: document.documentElement.scrollWidth - window.innerWidth,
  }))
  assert('character stage uses night', night.stage === 'night' && night.header === 'night', `${night.stage}/${night.header}`)
  assert('character wears night look', night.outfit === 'time-night', night.outfit)
  assert('character activity matches period', /night/i.test(night.activity) && night.activity.length > 60, `${night.activity.trim().slice(0, 54)}…`)
  assert('character detail no overflow', night.overflow <= 2, `${night.overflow}px`)

  await selectPeriod(page, 'morning')
  await page.waitForTimeout(700)
  const morning = await page.evaluate(() => ({
    stage: document.querySelector('[data-testid="character-stage"]')?.getAttribute('data-period') ?? '',
    outfit: document.querySelector('[data-testid="character-stage"]')?.getAttribute('data-outfit') ?? '',
    header: document.querySelector('[data-testid="character-period"]')?.getAttribute('data-period') ?? '',
  }))
  assert('character stage updates to morning', morning.stage === 'morning' && morning.header === 'morning', `${morning.stage}/${morning.header}`)
  assert('character outfit updates to sunrise look', morning.outfit === 'time-morning', morning.outfit)

  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(700)
  const persisted = await page.evaluate(() => ({
    root: document.documentElement.dataset.period ?? '',
    mode: document.querySelector('[data-testid="time-cockpit"]')?.getAttribute('data-mode') ?? '',
  }))
  assert('simulation survives reload', persisted.root === 'morning' && persisted.mode === 'morning', `${persisted.root}/${persisted.mode}`)
  await context.close()
}

// 5. The companion speaks from the current period and keeps period context.
{
  const { context, page } = await openPage()
  await selectPeriod(page, 'evening')
  await page.goto(`${base}/after-hours/virtual-companion?character=aurora`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  const badge = await page.evaluate(() => ({
    period: document.querySelector('[data-testid="companion-period"]')?.getAttribute('data-period') ?? '',
    stage: document.querySelector('[data-testid="character-stage"]')?.getAttribute('data-period') ?? '',
  }))
  assert('companion shows evening', badge.period === 'evening', badge.period)
  assert('companion stage uses evening', badge.stage === 'evening', badge.stage)

  const input = page.locator('input[aria-label^="Message"]')
  await input.fill('What are you doing right now?')
  await input.press('Enter')
  await page.waitForTimeout(1200)
  const bubbles = page.locator('main .rounded-2xl.border.px-4.py-3')
  const reply = await bubbles.last().innerText()
  assert('companion answers with period activity', /Right now I am|caught me|Golden hour|long shadows|city/i.test(reply), reply.slice(0, 160))
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  assert('companion no overflow', overflow <= 2, `${overflow}px`)

  await selectPeriod(page, 'morning')
  await page.waitForTimeout(600)
  const next = await page.evaluate(() => ({
    period: document.querySelector('[data-testid="companion-period"]')?.getAttribute('data-period') ?? '',
    stage: document.querySelector('[data-testid="character-stage"]')?.getAttribute('data-period') ?? '',
  }))
  assert('companion period updates live', next.period === 'morning' && next.stage === 'morning', `${next.period}/${next.stage}`)
  await context.close()
}

// 6. Mobile cockpit is usable, stays inside the viewport and changes all four periods.
{
  const { context, page } = await openPage({ viewport: { width: 390, height: 844 } })
  await ensureCockpitOpen(page)
  const cockpits = page.locator('[data-testid="time-cockpit"]')
  assert('mobile cockpit visible', await cockpits.isVisible())
  const box = await cockpits.boundingBox()
  assert('mobile cockpit fits viewport', !!box && box.x >= 0 && box.x + box.width <= 390 + 1, box ? `${Math.round(box.x)}–${Math.round(box.x + box.width)}` : 'no box')
  for (const period of periods) {
    await selectPeriod(page, period)
    const state = await worldState(page)
    assert(`mobile simulation ${period}`, state.root === period && state.ambient === period, `${state.root}/${state.ambient}`)
    assert(`mobile ${period} no overflow`, state.overflow <= 2, `${state.overflow}px`)
  }
  await page.screenshot({ path: 'qa-time-mobile.png', fullPage: false })
  await page.getByRole('button', { name: /Close time controls/i }).click()
  await page.waitForTimeout(200)
  const pill = await page.evaluate(() => {
    const cockpit = document.querySelector('[data-testid="time-cockpit"]')
    const button = cockpit?.querySelector('button[aria-expanded]')
    const rect = button?.getBoundingClientRect()
    return {
      expanded: button?.getAttribute('aria-expanded'),
      inViewport: !!rect && rect.left >= 0 && rect.right <= window.innerWidth && rect.bottom <= window.innerHeight,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    }
  })
  assert('mobile collapsed clock stays on screen', pill.expanded === 'false' && pill.inViewport, `${pill.expanded}/${pill.inViewport}`)
  assert('mobile cockpit no overflow', pill.overflow <= 2, `${pill.overflow}px`)
  note('mobile screenshot captured at 390x844')
  await context.close()
}

await browser.close()

console.log('\n--- NOTES ---')
notes.forEach((text) => console.log(text))
console.log('\n--- ISSUES ---')
if (issues.length === 0) console.log('None')
else issues.forEach((text) => console.log(text))
if (issues.length > 0) process.exitCode = 1
