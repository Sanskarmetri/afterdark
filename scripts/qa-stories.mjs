import { chromium } from 'playwright'

const base = process.env.AUDIT_URL || 'http://localhost:5173'
const browser = await chromium.launch({ headless: true })
const context = await browser.newContext({ viewport: { width: 1440, height: 960 } })
const page = await context.newPage()
const issues = []
const assert = (name, cond, detail = '') => {
  if (cond) console.log(`PASS ${name}${detail ? ` — ${detail}` : ''}`)
  else { issues.push(`${name}: ${detail}`); console.log(`FAIL ${name} — ${detail}`) }
}
page.on('console', (message) => { if (message.type() === 'error') issues.push(`console error: ${message.text()}`) })
page.on('pageerror', (error) => issues.push(`page error: ${error.message}`))

const stories = [
  ['Dating · Aurora', '/after-hours/dating-simulator?route=aurora'],
  ['Dating · Sienna', '/after-hours/dating-simulator?route=sienna'],
  ['Dating · Dorian', '/after-hours/dating-simulator?route=dorian'],
  ['Dating · Jace', '/after-hours/dating-simulator?route=jace'],
  ['Secret Desires', '/after-hours/secret-desires'],
  ['Fantasy · Kai', '/after-hours/fantasy-romance?route=kai'],
  ['Fantasy · Aurora', '/after-hours/fantasy-romance?route=aurora'],
  ['Midnight · Last Train', '/after-hours/midnight-stories?story=midnight-last-train'],
  ['Midnight · Blueprints', '/after-hours/midnight-stories?story=midnight-blueprints'],
]

function profileState() {
  return page.evaluate(() => {
    const profiles = JSON.parse(localStorage.getItem('ad-profiles-v1') ?? '[]')
    const current = localStorage.getItem('ad-profile-current-v1')
    return profiles.find((item) => item.id === current) ?? null
  })
}

async function playToEnding(name) {
  let steps = 0
  for (; steps < 24; steps += 1) {
    const status = await page.evaluate(() => {
      const main = document.querySelector('main')
      if (/ending unlocked/i.test(main?.textContent ?? '')) return 'ending'
      const buttons = [...document.querySelectorAll('main button.w-full')]
        .filter((button) => !button.disabled)
      if (buttons.length === 0) return 'none'
      buttons[0].click()
      return 'clicked'
    })
    if (status === 'ending') return steps
    if (status === 'none') return -1
    await page.waitForTimeout(780)
  }
  return -1
}

await page.goto(base, { waitUntil: 'networkidle' })
await page.getByRole('button', { name: /18 or older/i }).click()
await page.waitForTimeout(300)
await page.getByRole('button', { name: /Sign in/i }).first().click()
await page.locator('input[autocomplete="username"]').fill('StoryTester')
await page.locator('input[autocomplete="new-password"]').fill('midnight123')
await page.locator('button[type="submit"]').click()
await page.waitForTimeout(600)

// Direct-route refresh on every game
for (const [name, path] of stories) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  assert(`${name} direct refresh`, (await page.locator('main h1').count()) === 1)
}

const endingsFound = []
for (const [name, path] of stories) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  const steps = await playToEnding(name)
  const endingText = await page.locator('main').innerText()
  assert(`${name} reaches an ending`, steps >= 0 && /ending unlocked/i.test(endingText), `${steps} choices`)
  const title = await page.locator('main h1').innerText().catch(() => '')
  endingsFound.push(title)
}

const afterStories = await profileState()
assert('nine unique endings tracked', afterStories?.endings?.length === 9, `${afterStories?.endings?.length}`)
assert('completed count matches endings', afterStories?.stats?.completed === 9, `${afterStories?.stats?.completed}`)
assert('dating achievement', afterStories?.achievements?.includes('dating-heart'))
assert('secret achievement', afterStories?.achievements?.includes('secret-keeper'))
assert('fantasy achievement', afterStories?.achievements?.includes('realm-walker'))
assert('midnight achievement', afterStories?.achievements?.includes('midnight-regular'))
assert('cross-game achievement', afterStories?.achievements?.includes('polyamorous-reader'))

// Replaying the same path must not inflate completions or duplicate endings
await page.goto(`${base}${stories[0][1]}`, { waitUntil: 'networkidle' })
await page.waitForTimeout(250)
await page.getByRole('button', { name: /Replay this route/i }).click()
await page.waitForTimeout(200)
await page.getByRole('button', { name: /Confirm replay/i }).click()
await page.waitForTimeout(300)
const replaySteps = await playToEnding('Dating · Aurora replay')
assert('replay reaches ending', replaySteps >= 0, `${replaySteps} choices`)
const afterReplay = await profileState()
assert('replay does not inflate completed count', afterReplay?.stats?.completed === 9, `${afterReplay?.stats?.completed}`)
assert('replay does not duplicate endings', afterReplay?.endings?.length === 9, `${afterReplay?.endings?.length}`)

// Companion 10-message achievement
await page.goto(`${base}/after-hours/virtual-companion?character=dorian`, { waitUntil: 'networkidle' })
await page.waitForSelector('canvas', { timeout: 20000 })
for (let index = 0; index < 10; index += 1) {
  await page.locator('input[aria-label^="Message"]').fill(`Message ${index + 1}: tell me something real.`)
  await page.locator('input[aria-label^="Message"]').press('Enter')
  await page.waitForTimeout(650)
}
const afterChat = await profileState()
assert('companion message count', afterChat?.stats?.messages >= 10, `${afterChat?.stats?.messages}`)
assert('companion achievement', afterChat?.achievements?.includes('companion-bond'))

// Outfit unlock and persistence after another profile mutation
await page.goto(`${base}/characters/aurora`, { waitUntil: 'networkidle' })
await page.waitForSelector('canvas', { timeout: 20000 })
const formal = page.getByRole('button', { name: /Midnight Formal/i })
assert('premium outfit unlocked', !(await formal.isDisabled()))
await formal.click()
await page.waitForTimeout(500)
const outfitButtonActive = await page.getByRole('button', { name: /Midnight Formal/i }).evaluate((element) => element.className.includes('border-neon/50'))
assert('premium outfit active', outfitButtonActive)
await page.getByRole('button', { name: /Favourite$/i }).click()
await page.waitForTimeout(400)
const stillActive = await page.getByRole('button', { name: /Midnight Formal/i }).evaluate((element) => element.className.includes('border-neon/50'))
assert('outfit survives profile update', stillActive)
const afterOutfit = await profileState()
assert('outfit saved', afterOutfit?.outfits?.aurora === 'midnight-formal', afterOutfit?.outfits?.aurora)
assert('fashion achievement', afterOutfit?.achievements?.includes('fashion-icon'))
await page.reload({ waitUntil: 'networkidle' })
await page.waitForSelector('canvas', { timeout: 20000 })
const persistedActive = await page.getByRole('button', { name: /Midnight Formal/i }).evaluate((element) => element.className.includes('border-neon/50'))
assert('outfit persists after reload', persistedActive)

// Favourite three characters for collector achievement
await page.goto(`${base}/characters`, { waitUntil: 'networkidle' })
await page.waitForTimeout(300)
const favButtons = page.locator('main a[href^="/characters/"] button[aria-label^="Favourite"]')
await favButtons.nth(0).click()
await page.waitForTimeout(150)
await page.locator('main a[href^="/characters/"] button[aria-label^="Favourite"]').nth(0).click()
await page.waitForTimeout(150)
await page.locator('main a[href^="/characters/"] button[aria-label^="Favourite"]').nth(0).click()
await page.waitForTimeout(350)
const afterFavs = await profileState()
assert('collector achievement', afterFavs?.achievements?.includes('collector'))

// Privacy: a fresh profile with saving off must not write story saves
const privacyContext = await browser.newContext({ viewport: { width: 1280, height: 900 } })
const privacyPage = await privacyContext.newPage()
privacyPage.on('console', (message) => { if (message.type() === 'error') issues.push(`privacy console error: ${message.text()}`) })
privacyPage.on('pageerror', (error) => issues.push(`privacy page error: ${error.message}`))
await privacyPage.goto(base, { waitUntil: 'networkidle' })
await privacyPage.getByRole('button', { name: /18 or older/i }).click()
await privacyPage.waitForTimeout(300)
await privacyPage.getByRole('button', { name: /Sign in/i }).first().click()
await privacyPage.locator('input[autocomplete="username"]').fill('PrivacyTester')
await privacyPage.locator('input[autocomplete="new-password"]').fill('private123')
await privacyPage.locator('button[type="submit"]').click()
await privacyPage.waitForTimeout(600)
await privacyPage.goto(`${base}/library`, { waitUntil: 'networkidle' })
await privacyPage.waitForTimeout(300)
await privacyPage.getByRole('button', { name: /Toggle story progress saving/i }).click()
await privacyPage.waitForTimeout(250)
await privacyPage.goto(`${base}/after-hours/secret-desires`, { waitUntil: 'networkidle' })
await privacyPage.waitForTimeout(900)
await privacyPage.evaluate(() => {
  const button = [...document.querySelectorAll('main button.w-full')]
    .find((item) => !item.disabled)
  button?.click()
})
await privacyPage.waitForTimeout(600)
await privacyPage.goto(`${base}/library`, { waitUntil: 'networkidle' })
await privacyPage.waitForTimeout(300)
const privacyText = await privacyPage.locator('main').innerText()
const privacyState = await privacyPage.evaluate(() => {
  const profiles = JSON.parse(localStorage.getItem('ad-profiles-v1') ?? '[]')
  const current = localStorage.getItem('ad-profile-current-v1')
  return profiles.find((item) => item.id === current) ?? null
})
assert('privacy profile created', Boolean(privacyState), privacyText.slice(0, 120))
assert('saving off prevents new saves', Object.keys(privacyState?.saves ?? {}).length === 0 && privacyState?.privacy?.saveProgress === false, `${Object.keys(privacyState?.saves ?? {}).length} saves, saveProgress=${privacyState?.privacy?.saveProgress}`)
assert('privacy library shows saving off', /saving off/i.test(privacyText) && /no routes yet/i.test(privacyText))
await privacyPage.getByRole('button', { name: /Toggle story progress saving/i }).click()
await privacyPage.waitForTimeout(200)
await privacyContext.close()

// Library totals
await page.goto(`${base}/library`, { waitUntil: 'networkidle' })
await page.waitForTimeout(300)
const libraryText = await page.locator('main').innerText()
assert('library displays completed saves', libraryText.includes('Complete'))
assert('library displays achievements', libraryText.includes('Many Lives'))
assert('library displays privacy explanation', libraryText.includes('SHA-256'))

await page.screenshot({ path: 'qa-library-desktop.png', fullPage: true })

console.log('\n--- ISSUES ---')
console.log(issues.length ? [...new Set(issues)].join('\n') : 'None')
await browser.close()
process.exit(issues.length ? 1 : 0)
