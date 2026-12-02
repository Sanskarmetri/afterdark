import { chromium } from 'playwright'

const base = process.env.AUDIT_URL || 'http://localhost:5173'
const browser = await chromium.launch({ headless: true })
const issues = []
const notes = []
const note = (s) => notes.push(s)
const assert = (name, cond, detail = '') => {
  if (cond) console.log(`PASS ${name}${detail ? ` — ${detail}` : ''}`)
  else { issues.push(`${name}: ${detail}`); console.log(`FAIL ${name} — ${detail}`) }
}

async function newPage(viewport) {
  const p = await browser.newPage({ viewport })
  p.on('console', (m) => { if (m.type() === 'error') issues.push(`console error: ${m.text()}`) })
  p.on('pageerror', (e) => issues.push(`page error: ${e.message}`))
  p.on('requestfailed', (r) => issues.push(`request failed: ${r.url()}`))
  return p
}

// AGE GATE (desktop + mobile)
for (const [label, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 375, height: 812 }]]) {
  const page = await newPage(viewport)
  await page.goto(base, { waitUntil: 'networkidle' })
  const gate = await page.evaluate(() => {
    const h1 = document.querySelector('h1')
    const buttons = [...document.querySelectorAll('button')].map((b) => ({ text: b.textContent?.trim(), h: b.getBoundingClientRect().height }))
    const img = document.querySelector('img')
    return {
      heading: h1?.textContent?.trim(),
      font: h1 ? getComputedStyle(h1).fontFamily : '',
      buttons,
      imgOk: !!img && img.complete && img.naturalWidth > 0,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    }
  })
  assert(`age gate heading (${label})`, /Welcome to\s*AFTERDARK/.test(gate.heading ?? ''), gate.heading)
  assert(`age gate display font (${label})`, /Space Grotesk|sans-serif/.test(gate.font), gate.font)
  assert(`age gate two choices (${label})`, gate.buttons.filter((b) => /18/.test(b.text ?? '')).length === 2, JSON.stringify(gate.buttons.map((b) => b.text)))
  assert(`age gate background image (${label})`, gate.imgOk)
  assert(`age gate no overflow (${label})`, gate.overflow <= 2, `${gate.overflow}px`)
  assert(`age gate button targets (${label})`, gate.buttons.every((b) => b.h >= 36), JSON.stringify(gate.buttons.map((b) => Math.round(b.h))))
  await page.close()
}

// HOMEPAGE + GAMES (desktop and mobile)
for (const [label, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 375, height: 812 }]]) {
  const page = await newPage(viewport)
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /18 or older/i }).click()
  await page.waitForTimeout(600)

  const home = await page.evaluate(() => {
    const h1 = document.querySelector('h1')
    const nav = document.querySelector('header')
    const cta = [...document.querySelectorAll('a')].find((a) => /Enter After Hours/i.test(a.textContent ?? '') && a.getBoundingClientRect().height > 30)
    const imgs = [...document.images]
    return {
      heading: h1?.textContent?.replace(/\s+/g, ' ').trim(),
      h1Size: h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0,
      font: h1 ? getComputedStyle(h1).fontFamily : '',
      navBottom: nav?.getBoundingClientRect().bottom ?? 0,
      h1Top: h1?.getBoundingClientRect().top ?? 0,
      ctaVisible: !!cta && cta.getBoundingClientRect().height > 30,
      imgCount: imgs.length,
      imgBroken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      minNaturalWidth: Math.min(...imgs.filter((i) => i.naturalWidth).map((i) => i.naturalWidth)),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      sections: document.querySelectorAll('section').length,
    }
  })
  assert(`hero copy (${label})`, /Good friends/.test(home.heading ?? '') && /Bad decisions/.test(home.heading ?? ''), home.heading)
  assert(`hero typography scale (${label})`, home.h1Size >= (label === 'mobile' ? 44 : 80), `${home.h1Size}px`)
  assert(`hero font (${label})`, /Space Grotesk/.test(home.font))
  assert(`hero below nav (${label})`, home.h1Top >= home.navBottom - 5, `${Math.round(home.h1Top)} vs ${Math.round(home.navBottom)}`)
  assert(`CTA visible (${label})`, home.ctaVisible)
  assert(`homepage sections (${label})`, home.sections >= 8, `${home.sections} sections`)
  note(`homepage (${label}): ${home.imgCount} images, min natural width ${home.minNaturalWidth}px, ${home.sections} sections`)
  assert(`homepage images (${label})`, home.imgBroken.length === 0 && home.minNaturalWidth >= 800, home.imgBroken.join(', '))
  assert(`homepage no overflow (${label})`, home.overflow <= 2, `${home.overflow}px`)

  const games = ['truth-or-dare', 'never-have-i-ever', 'would-you-rather', 'most-likely-to', 'spin-the-bottle', 'couple-challenges', 'challenge-generator', 'adult-quiz']
  for (const slug of games) {
    await page.goto(`${base}/games/${slug}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(180)
    const g = await page.evaluate(() => {
      const h1 = document.querySelector('main h1')
      const prompt = [...document.querySelectorAll('main p')].find((p) => p.textContent && p.textContent.length > 45)
      const chips = [...document.querySelectorAll('main button.chip')]
      const controls = [...document.querySelectorAll('main button')].filter((b) => /Next|Skip|Restart|Spin|Generate|done it/i.test(b.textContent ?? ''))
      return {
        title: h1?.textContent?.trim(),
        titleSize: h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0,
        prompt: prompt?.textContent?.trim().slice(0, 70),
        chipCount: chips.length,
        chipTargets: chips.every((c) => c.getBoundingClientRect().height >= 28),
        controls: controls.map((c) => c.textContent?.trim()),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      }
    })
    assert(`${slug} title (${label})`, !!g.title && g.titleSize >= (label === 'mobile' ? 32 : 48), `${g.title} @ ${g.titleSize}px`)
    assert(`${slug} prompt (${label})`, !!g.prompt, g.prompt ?? 'none')
    assert(`${slug} selectors (${label})`, g.chipCount >= 4 && g.chipTargets, `${g.chipCount} chips`)
    assert(`${slug} controls (${label})`, g.controls.length >= 3, g.controls.join(' | '))
    assert(`${slug} no overflow (${label})`, g.overflow <= 2, `${g.overflow}px`)
  }
  await page.close()
}

console.log('\n--- AUDIT NOTES ---')
notes.forEach(note => console.log(note))
console.log('\n--- ISSUES ---')
console.log(issues.length ? [...new Set(issues)].join('\n') : 'None')
await browser.close()
process.exit(issues.length ? 1 : 0)
