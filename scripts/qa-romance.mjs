import { chromium } from 'playwright'
import { readFile } from 'node:fs/promises'

const base = process.env.AUDIT_URL || 'http://localhost:5173'
const browser = await chromium.launch({ headless: true })
const issues = []
const notes = []
const assert = (name, cond, detail = '') => {
  if (cond) console.log(`PASS ${name}${detail ? ` — ${detail}` : ''}`)
  else { issues.push(`${name}: ${detail}`); console.log(`FAIL ${name} — ${detail}`) }
}
const note = (text) => notes.push(text)

async function makePage(viewport, label) {
  const context = await browser.newContext({ viewport, acceptDownloads: true })
  const page = await context.newPage()
  page.on('console', (message) => {
    if (message.type() === 'error') issues.push(`[${label}] console error: ${message.text()}`)
  })
  page.on('pageerror', (error) => issues.push(`[${label}] page error: ${error.message}`))
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /18 or older/i }).click()
  await page.waitForTimeout(400)
  return { context, page }
}

async function overflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
}

// ---------- DESKTOP FLOW ----------
const { context, page } = await makePage({ width: 1440, height: 900 }, 'desktop')

const home = await page.evaluate(() => {
  const images = [...document.images]
  return {
    heading: document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim(),
    broken: images.filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src),
    afterHoursCta: [...document.querySelectorAll('a')].some((a) => /Enter After Hours/i.test(a.textContent ?? '')),
  }
})
assert('home hero copy', /Good friends/.test(home.heading ?? ''), home.heading)
assert('home romance CTA', home.afterHoursCta)
assert('home images load', home.broken.length === 0, home.broken.join(', '))
assert('home no overflow', (await overflow(page)) <= 2, `${await overflow(page)}px`)

await page.getByRole('link', { name: 'After Hours', exact: true }).first().click()
await page.waitForTimeout(500)
assert('after-hours heading', /The city/.test(await page.locator('main h1').innerText()))
assert('after-hours five experiences', (await page.locator('main a[href^="/after-hours/"]').count()) >= 5, `${await page.locator('main a[href^="/after-hours/"]').count()} links`)
assert('after-hours no overflow', (await overflow(page)) <= 2, `${await overflow(page)}px`)

await page.goto(`${base}/characters`, { waitUntil: 'networkidle' })
await page.waitForTimeout(300)
assert('character gallery heading', /Meet the cast/.test(await page.locator('main h1').innerText()))
assert('twelve character cards', (await page.locator('main a[href^="/characters/"] h3').count()) === 12, `${await page.locator('main a[href^="/characters/"] h3').count()}`)
await page.getByRole('button', { name: 'Women', exact: true }).click()
await page.waitForTimeout(250)
assert('women filter', (await page.locator('main a[href^="/characters/"] h3').count()) === 6, `${await page.locator('main a[href^="/characters/"] h3').count()}`)
await page.getByRole('button', { name: 'Everyone', exact: true }).click()
await page.waitForTimeout(250)
assert('character gallery no overflow', (await overflow(page)) <= 2, `${await overflow(page)}px`)

await page.goto(`${base}/characters/aurora`, { waitUntil: 'networkidle' })
await page.waitForSelector('canvas', { timeout: 20000 })
await page.waitForTimeout(700)
assert('3D character canvas', (await page.locator('canvas').count()) >= 1)
assert('pose controls', (await page.getByRole('button', { name: 'Wave', exact: true }).count()) === 1)
await page.getByRole('button', { name: /Full profile/i }).click()
await page.waitForTimeout(350)
assert('full profile dialog', await page.getByRole('dialog', { name: /Aurora Vale full profile/i }).isVisible())
await page.getByRole('button', { name: /Close full profile/i }).click()
await page.waitForTimeout(250)
assert('character detail no overflow', (await overflow(page)) <= 2, `${await overflow(page)}px`)

// Create a local profile
await page.getByRole('button', { name: /Sign in/i }).first().click()
await page.waitForTimeout(250)
await page.locator('input[autocomplete="username"]').fill('Astra')
await page.locator('input[autocomplete="new-password"]').fill('afterdark123')
await page.locator('button[type="submit"]').click()
await page.waitForTimeout(700)
assert('profile created', (await page.locator('header').innerText()).includes('Astra'))
assert('profile dialog closed', !(await page.getByRole('dialog', { name: 'Local profile' }).isVisible().catch(() => false)))

// Favourite a character
await page.goto(`${base}/characters`, { waitUntil: 'networkidle' })
await page.waitForTimeout(300)
const favButton = page.locator('main a[href^="/characters/"] button[aria-label^="Favourite"]').first()
await favButton.click()
await page.waitForTimeout(300)
assert('favourite toggles', (await page.locator('main a[href^="/characters/"] button[aria-label^="Remove"]').count()) >= 1)

// Dating simulator route + choice
await page.goto(`${base}/after-hours/dating-simulator`, { waitUntil: 'networkidle' })
await page.waitForTimeout(300)
const routes = await page.locator('main a[href*="?route="]').count()
assert('dating simulator four routes', routes === 4, `${routes} routes`)
await page.locator('main a[href*="?route="]').first().click()
await page.waitForTimeout(600)
assert('story player loaded', (await page.locator('main h1').count()) === 1)
assert('story player choices', (await page.locator('main button.w-full').count()) >= 2, `${await page.locator('main button.w-full').count()} choices`)
assert('story auto-save label', (await page.locator('main').innerText()).includes('Auto-saving to Astra'))
await page.locator('main button.w-full').first().click()
await page.waitForTimeout(600)
assert('choice recorded in route memory', (await page.locator('main').innerText()).includes('Route memory'))

// Other story games
for (const [name, path, selector] of [
  ['Secret Desires', '/after-hours/secret-desires', 'main h1'],
  ['Fantasy Romance', '/after-hours/fantasy-romance', 'main h1'],
  ['Midnight Stories', '/after-hours/midnight-stories', 'main h1'],
]) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  assert(`${name} loads`, (await page.locator(selector).count()) === 1)
  assert(`${name} no overflow`, (await overflow(page)) <= 2, `${await overflow(page)}px`)
}

// Fantasy route choice
await page.goto(`${base}/after-hours/fantasy-romance`, { waitUntil: 'networkidle' })
await page.waitForTimeout(300)
assert('fantasy two routes', (await page.locator('main a[href*="?route="]').count()) === 2, `${await page.locator('main a[href*="?route="]').count()}`)
await page.locator('main a[href*="?route="]').first().click()
await page.waitForTimeout(500)
assert('fantasy story playable', (await page.locator('main button.w-full').count()) >= 2, `${await page.locator('main button.w-full').count()} choices`)

// Midnight story choice
await page.goto(`${base}/after-hours/midnight-stories`, { waitUntil: 'networkidle' })
await page.waitForTimeout(300)
assert('midnight two stories', (await page.locator('main a[href*="?story="]').count()) === 2, `${await page.locator('main a[href*="?story="]').count()}`)
await page.locator('main a[href*="?story="]').first().click()
await page.waitForTimeout(500)
assert('midnight story playable', (await page.locator('main button.w-full').count()) >= 2, `${await page.locator('main button.w-full').count()} choices`)

// Virtual companion
await page.goto(`${base}/after-hours/virtual-companion?character=aurora`, { waitUntil: 'networkidle' })
await page.waitForSelector('canvas', { timeout: 20000 })
await page.waitForTimeout(500)
assert('companion loads Aurora', (await page.locator('main h1').innerText()).includes('Aurora'))
const before = await page.locator('main .rounded-2xl.border.px-4.py-3').count()
await page.locator('input[aria-label^="Message"]').fill('Tell me about your day')
await page.locator('input[aria-label^="Message"]').press('Enter')
await page.waitForTimeout(1200)
const after = await page.locator('main .rounded-2xl.border.px-4.py-3').count()
assert('companion replies', after >= before + 2, `${before} -> ${after} messages`)
assert('companion stored memory', (await page.evaluate(() => Object.keys(localStorage).some((key) => key.startsWith('ad-companion-chat-v1:')))))
await page.reload({ waitUntil: 'networkidle' })
await page.waitForTimeout(900)
assert('companion memory survives reload', (await page.locator('main').innerText()).includes('Tell me about your day'))
assert('companion no overflow', (await overflow(page)) <= 2, `${await overflow(page)}px`)

// Settings and memory toggle
await page.getByRole('button', { name: /Companion settings/i }).click()
await page.waitForTimeout(250)
assert('settings sliders', (await page.locator('input[type="range"]').count()) === 3, `${await page.locator('input[type="range"]').count()}`)
const chatKey = await page.evaluate(() => Object.keys(localStorage).find((key) => key.startsWith('ad-companion-chat-v1:')))
await page.getByRole('button', { name: /Toggle companion memory/i }).click()
await page.waitForTimeout(350)
assert('memory toggle clears storage', await page.evaluate((key) => !localStorage.getItem(key), chatKey))
await page.getByRole('button', { name: /Toggle companion memory/i }).click()
await page.waitForTimeout(350)
assert('memory toggle restores storage', await page.evaluate((key) => Boolean(localStorage.getItem(key)), chatKey))

// Library + saved data
await page.goto(`${base}/library`, { waitUntil: 'networkidle' })
await page.waitForTimeout(400)
const libraryText = await page.locator('main').innerText()
assert('library greeting', libraryText.includes('Good evening') && libraryText.includes('Astra'))
assert('library saved route', /In progress|Complete/.test(libraryText))
assert('library achievements', libraryText.includes('Achievements'))
assert('library favourites', libraryText.includes('Favourites'))
assert('library no overflow', (await overflow(page)) <= 2, `${await overflow(page)}px`)

// Export privacy
const downloadPromise = page.waitForEvent('download')
await page.getByRole('button', { name: /Export my data/i }).click()
const download = await downloadPromise
const exportPath = await download.path()
const exported = JSON.parse(await readFile(exportPath, 'utf8'))
assert('export has profile', exported.profile?.name === 'Astra')
assert('export omits pin hash', !('pinHash' in (exported.profile ?? {})) && !('salt' in (exported.profile ?? {})))
assert('export includes companion chats', Object.keys(exported.companionChats ?? {}).length >= 1)

// Privacy toggle
await page.getByRole('button', { name: /Toggle story progress saving/i }).click()
await page.waitForTimeout(250)
await page.goto(`${base}/after-hours/secret-desires`, { waitUntil: 'networkidle' })
await page.waitForTimeout(400)
assert('saving-off label shown', (await page.locator('main').innerText()).includes('Saving turned off'))
await page.goto(`${base}/library`, { waitUntil: 'networkidle' })
await page.getByRole('button', { name: /Toggle story progress saving/i }).click()
await page.waitForTimeout(250)

await page.screenshot({ path: 'qa-desktop.png', fullPage: true })
note('desktop screenshots captured at 1440x900')

// Delete profile and verify companion data removed
await page.getByRole('button', { name: /Delete profile & saves/i }).click()
await page.waitForTimeout(200)
await page.getByRole('button', { name: /Tap again to delete everything/i }).click()
await page.waitForTimeout(500)
assert('profile deletion returns guest state', (await page.locator('main').innerText()).includes('Create a local profile'))
assert('profile deletion removes companion storage', await page.evaluate(() => !Object.keys(localStorage).some((key) => key.startsWith('ad-companion-chat-v1:') || key.startsWith('ad-companion-settings-v1:'))))

// ---------- MOBILE FLOW ----------
const mobile = await makePage({ width: 390, height: 844 }, 'mobile')
const mp = mobile.page
assert('mobile home no overflow', (await overflow(mp)) <= 2, `${await overflow(mp)}px`)
await mp.getByRole('button', { name: /Open menu/i }).click()
await mp.waitForTimeout(350)
assert('mobile menu opens', await mp.getByRole('link', { name: 'After Hours', exact: true }).isVisible())
await mp.getByRole('link', { name: 'After Hours', exact: true }).click()
await mp.waitForTimeout(500)
assert('mobile after-hours loads', /The city/.test(await mp.locator('main h1').innerText()))
assert('mobile after-hours no overflow', (await overflow(mp)) <= 2, `${await overflow(mp)}px`)

await mp.goto(`${base}/characters`, { waitUntil: 'networkidle' })
await mp.waitForTimeout(300)
assert('mobile gallery no overflow', (await overflow(mp)) <= 2, `${await overflow(mp)}px`)
await mp.goto(`${base}/characters/aurora`, { waitUntil: 'networkidle' })
await mp.waitForSelector('canvas', { timeout: 20000 })
await mp.waitForTimeout(600)
assert('mobile 3D canvas', (await mp.locator('canvas').count()) >= 1)
assert('mobile character detail no overflow', (await overflow(mp)) <= 2, `${await overflow(mp)}px`)

await mp.goto(`${base}/after-hours/virtual-companion`, { waitUntil: 'networkidle' })
await mp.waitForSelector('canvas', { timeout: 20000 })
await mp.waitForTimeout(500)
assert('mobile companion input', await mp.locator('input[aria-label^="Message"]').isVisible())
assert('mobile companion no overflow', (await overflow(mp)) <= 2, `${await overflow(mp)}px`)
await mp.screenshot({ path: 'qa-mobile.png', fullPage: true })
note('mobile screenshot captured at 390x844')

await mobile.context.close()
await context.close()

console.log('\n--- NOTES ---')
notes.forEach((text) => console.log(text))
console.log('\n--- ISSUES ---')
console.log(issues.length ? [...new Set(issues)].join('\n') : 'None')
await browser.close()
process.exit(issues.length ? 1 : 0)
