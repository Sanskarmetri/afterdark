import type { Character, Gender } from './characters'

export type TimePeriod = 'morning' | 'afternoon' | 'evening' | 'night'

export type PeriodPalette = {
  primary: string
  secondary: string
  accent: string
}

export type PeriodLook = {
  name: string
  style: 'gown' | 'suit' | 'fantasy' | 'casual'
  palette: PeriodPalette
  detail: string
}

export type PeriodLighting = {
  ambient: number
  keyColor: string
  keyIntensity: number
  fillColor: string
  fillIntensity: number
  rimColor: string
  rimIntensity: number
  fog: string
  background: string
}

export type PeriodProfile = {
  id: TimePeriod
  label: string
  shortLabel: string
  eyebrow: string
  clockRange: string
  greeting: string
  tagline: string
  description: string
  scene: string
  sceneAlt: string
  sky: { from: string; via: string; to: string; glow: string; haze: string }
  lighting: PeriodLighting
  environment: string[]
  soundscape: string
  expression: string
  behaviour: string
  hairMotion: number
  idleEnergy: number
  women: PeriodLook
  men: PeriodLook
}

export const DEFAULT_TIME_ZONE = 'Asia/Kolkata'

export const periodOrder: TimePeriod[] = ['morning', 'afternoon', 'evening', 'night']

export const periodProfiles: Record<TimePeriod, PeriodProfile> = {
  morning: {
    id: 'morning',
    label: 'Morning',
    shortLabel: 'Morning',
    eyebrow: '05:00 — 09:00',
    clockRange: '5am – 9am',
    greeting: 'Good morning',
    tagline: 'Mist, dew and the first light through the garden.',
    description:
      'The world is still soft at the edges. Low fog drifts between the trees, birds trade notes, and the first sun catches every window. Characters are waking slowly, dressed for the day rather than the night.',
    scene: '/scenes/enchanted-forest.jpg',
    sceneAlt: 'Misty enchanted garden at sunrise',
    sky: { from: '#1b2430', via: '#4a3b45', to: '#0d0b12', glow: '#ffcf9e', haze: '#a9d7cf' },
    lighting: {
      ambient: 0.82,
      keyColor: '#ffe8d1',
      keyIntensity: 2.45,
      fillColor: '#9fd8c2',
      fillIntensity: 9,
      rimColor: '#ffcf8a',
      rimIntensity: 1.65,
      fog: '#1c1a22',
      background: '#151218',
    },
    environment: ['Low mist', 'Dew on stone', 'First birds', 'Gentle wind'],
    soundscape: 'Soft birdsong, a distant kettle, leaves moving in a light breeze.',
    expression: 'Sleep-soft smile, slower blinks, a little open curiosity.',
    behaviour: 'Stretching, cradling a warm drink, turning toward the light.',
    hairMotion: 0.8,
    idleEnergy: 0.7,
    women: {
      name: 'Sunrise Linen',
      style: 'casual',
      palette: { primary: '#e9d7c4', secondary: '#b98568', accent: '#f4c9a1' },
      detail: 'Washed linen, soft knit, hair half-tied, bare feet on cool stone.',
    },
    men: {
      name: 'Morning Linen',
      style: 'casual',
      palette: { primary: '#d9cab5', secondary: '#776756', accent: '#e8c47a' },
      detail: 'Open linen shirt, rolled sleeves, a watch left on the dresser.',
    },
  },
  afternoon: {
    id: 'afternoon',
    label: 'Afternoon',
    shortLabel: 'Afternoon',
    eyebrow: '09:00 — 17:00',
    clockRange: '9am – 5pm',
    greeting: 'Good afternoon',
    tagline: 'High sun, green shade and a pool waiting somewhere.',
    description:
      'The city is wide awake. Bright sky, warm stone, leaves moving in the heat. Characters are out in the world — working, training, swimming, making plans — and the light is honest enough that nobody can hide.',
    scene: '/scenes/rooftop-evening.jpg',
    sceneAlt: 'Sunlit rooftop terrace with open sky',
    sky: { from: '#2d6f86', via: '#7fb9b3', to: '#101a1c', glow: '#ffe3a3', haze: '#c8f0df' },
    lighting: {
      ambient: 1.05,
      keyColor: '#fff6df',
      keyIntensity: 2.8,
      fillColor: '#7ce8d5',
      fillIntensity: 11,
      rimColor: '#ffe3a3',
      rimIntensity: 2,
      fog: '#1b2421',
      background: '#121a18',
    },
    environment: ['Bright sun', 'Open sky', 'Green shade', 'Pool light'],
    soundscape: 'Water moving, distant conversation, a warm breeze across a terrace.',
    expression: 'Bright eyes, quick smile, sun-warmed confidence.',
    behaviour: 'Rolling up sleeves, shading their eyes, laughing at something off-screen.',
    hairMotion: 1.2,
    idleEnergy: 1.15,
    women: {
      name: 'Poolside Silk',
      style: 'casual',
      palette: { primary: '#ffd9c7', secondary: '#c96f7a', accent: '#ffe3a3' },
      detail: 'Silk co-ord, sun-warm skin, hair loose and moving with the breeze.',
    },
    men: {
      name: 'Riviera Hour',
      style: 'casual',
      palette: { primary: '#cfe4e8', secondary: '#3f7f8c', accent: '#ffcf8a' },
      detail: 'Open-collared shirt, sleeves pushed up, sunglasses hooked at the neck.',
    },
  },
  evening: {
    id: 'evening',
    label: 'Evening',
    shortLabel: 'Evening',
    eyebrow: '17:00 — 20:00',
    clockRange: '5pm – 8pm',
    greeting: 'Good evening',
    tagline: 'Golden hour, long shadows and the first lights coming on.',
    description:
      'Everything turns amber. Cafés fill, rooftops open, the city begins to dress for the night. Characters are between plans — a drink after work, a last walk, a table held for someone who has not arrived yet.',
    scene: '/scenes/city-night.jpg',
    sceneAlt: 'City skyline at golden hour with lights coming on',
    sky: { from: '#5a2a35', via: '#b45a2a', to: '#140b12', glow: '#ffcf8a', haze: '#ff9e7a' },
    lighting: {
      ambient: 0.7,
      keyColor: '#ffcf8a',
      keyIntensity: 2.5,
      fillColor: '#ff7a59',
      fillIntensity: 15,
      rimColor: '#ff3d9a',
      rimIntensity: 1.8,
      fog: '#241216',
      background: '#160c12',
    },
    environment: ['Golden hour', 'Long shadows', 'Café lights', 'City switching on'],
    soundscape: 'Glasses on a terrace, low chatter, a tram passing below.',
    expression: 'Warm, knowing smile, eyes catching the last light.',
    behaviour: 'Holding a jacket over one arm, checking the time, saving a seat.',
    hairMotion: 1,
    idleEnergy: 0.95,
    women: {
      name: 'Golden Hour',
      style: 'gown',
      palette: { primary: '#5a1226', secondary: '#b45a2a', accent: '#ffcf8a' },
      detail: 'Slip dress in deep wine, gold at the wrist, a jacket borrowed from someone.',
    },
    men: {
      name: 'Sunset Tailoring',
      style: 'suit',
      palette: { primary: '#3a1a1e', secondary: '#8a4a2a', accent: '#ffcf8a' },
      detail: 'Softly tailored jacket, collar open, cufflinks still in a pocket.',
    },
  },
  night: {
    id: 'night',
    label: 'Night',
    shortLabel: 'Night',
    eyebrow: '20:00 — 05:00',
    clockRange: '8pm – 5am',
    greeting: 'Good evening',
    tagline: 'Moonlight, neon and the version of the city that tells the truth.',
    description:
      'After dark the rules loosen. Velvet interiors, neon on wet pavement, a bassline through a wall. Characters are fully themselves — dressed with intent, speaking a little lower, choosing who gets the real story.',
    scene: '/scenes/velvet-bar.jpg',
    sceneAlt: 'Velvet lounge with neon light at night',
    sky: { from: '#1a0b2e', via: '#3b0a52', to: '#08050d', glow: '#ff3d9a', haze: '#9b5cf6' },
    lighting: {
      ambient: 0.55,
      keyColor: '#ffe3ee',
      keyIntensity: 2.1,
      fillColor: '#9b5cf6',
      fillIntensity: 18,
      rimColor: '#ff4f87',
      rimIntensity: 1.45,
      fog: '#08050d',
      background: '#08050d',
    },
    environment: ['Moonlight', 'Neon skyline', 'Velvet interiors', 'Low music'],
    soundscape: 'A distant bassline, rain on glass, one very good vinyl record.',
    expression: 'Slow smile, steady eye contact, a little danger at the corner of the mouth.',
    behaviour: 'Leaning in, turning a glass by the stem, choosing their next words carefully.',
    hairMotion: 0.65,
    idleEnergy: 0.55,
    women: {
      name: 'Midnight Noir',
      style: 'gown',
      palette: { primary: '#1b0b18', secondary: '#5c102d', accent: '#ff4f87' },
      detail: 'Floor-length noir, sculpted shoulders, one piece of jewellery that means something.',
    },
    men: {
      name: 'After Midnight',
      style: 'suit',
      palette: { primary: '#14101a', secondary: '#2a1830', accent: '#c9b8ff' },
      detail: 'Dark suit, no tie, silver at the wrist, a coat left at the door.',
    },
  },
}

export function periodForHour(hour: number): TimePeriod {
  const h = ((hour % 24) + 24) % 24
  if (h >= 5 && h < 9) return 'morning'
  if (h >= 9 && h < 17) return 'afternoon'
  if (h >= 17 && h < 20) return 'evening'
  return 'night'
}

export function detectTimeZone(): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (!zone) return DEFAULT_TIME_ZONE
    // Chromium and some ICU builds still return the old alias.
    if (zone === 'Asia/Calcutta') return 'Asia/Kolkata'
    return zone
  } catch {
    return DEFAULT_TIME_ZONE
  }
}

export function zonedParts(date: Date, timeZone: string) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      weekday: 'short',
      hour12: false,
    }).formatToParts(date)
    const get = (type: string) => parts.find((part) => part.type === type)?.value ?? ''
    const hour = Number(get('hour')) % 24
    return {
      hour,
      minute: Number(get('minute')),
      second: Number(get('second')),
      weekday: get('weekday'),
    }
  } catch {
    return {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds(),
      weekday: date.toLocaleDateString(undefined, { weekday: 'short' }),
    }
  }
}

export function periodAt(date: Date, timeZone: string): TimePeriod {
  return periodForHour(zonedParts(date, timeZone).hour)
}

export function formatClock(date: Date, timeZone: string): string {
  const parts = zonedParts(date, timeZone)
  return `${String(parts.hour).padStart(2, '0')}:${String(parts.minute).padStart(2, '0')}`
}

export function formatSeconds(date: Date, timeZone: string): string {
  return String(zonedParts(date, timeZone).second).padStart(2, '0')
}

export function nextPeriod(period: TimePeriod): TimePeriod {
  const index = periodOrder.indexOf(period)
  return periodOrder[(index + 1) % periodOrder.length]
}

export function periodIndex(period: TimePeriod) {
  return periodOrder.indexOf(period)
}

export function lookFor(period: TimePeriod, gender: Gender): PeriodLook {
  return periodProfiles[period][gender === 'female' ? 'women' : 'men']
}

type ActivityMap = Record<string, [string, string, string, string]>

const roleActivities: ActivityMap = {
  'Art curator': [
    'walking the empty gallery before opening, checking how the sunrise lands on a new canvas',
    'rehanging one painting for the third time because the light is not honest yet',
    'at a private preview, pretending not to notice who is watching her',
    'in the back room with a glass of wine, deciding which secret to show you first',
  ],
  'Mixologist': [
    'at the market choosing citrus and calling it research',
    'testing a new syrup behind the bar, sleeves rolled, music too loud',
    'setting out the good glasses before the room fills',
    'behind the velvet bar, inventing a drink based on the way you looked at her',
  ],
  'Creative director': [
    'reviewing fabric swatches with coffee going cold beside her',
    'in a fitting, pinning a hem and rewriting the whole collection in her head',
    'on a rooftop with the team, one drink, one impossible deadline',
    'in the studio after hours, barefoot, choosing the final look by instinct',
  ],
  'Dancer': [
    'stretching by the studio window with her headphones in',
    'rehearsing the same eight counts until the room disappears',
    'on the walk home, still moving to something only she can hear',
    'in the wings before the set, rolling her shoulders, grinning at you',
  ],
  'Bookshop owner': [
    'opening the shop, rereading a favourite page before the bell rings',
    'shelving returns and leaving notes in the margins for strangers',
    'closing up slowly, one chapter away from leaving',
    'curled in the back room with tea and a book she keeps recommending to you',
  ],
  'Investigative journalist': [
    'chasing a lead through the morning market with her notebook open',
    'on the phone with a source, pacing, winning an argument politely',
    'at a café table with three pens and one very strong drink',
    'at her desk after midnight, red pen in hand, deciding what the city is allowed to know',
  ],
  'Sommelier': [
    'at the suppliers, tasting something far too early for anyone else',
    'decanting for the evening service, explaining patience to nobody',
    'lighting the bar, setting the first record, saving the corner table',
    'behind the bar with the good bottle, waiting for you to choose honesty',
  ],
  'Musician': [
    'on the roof with a guitar and no audience',
    'arguing with a chorus that will not resolve, smoking a cigarette he will regret',
    'soundcheck, one hand on the amp, watching the room fill',
    'in the green room after the set, still humming the song he will not admit is about you',
  ],
  'CEO': [
    'already three calls deep, watching the city wake up through the glass',
    'walking the floor, fixing problems nobody has reported yet',
    'at a hotel bar, loosening his tie, deciding whether to stay for one more',
    'on the top floor with the lights low, choosing a reason over a distraction',
  ],
  'Chef': [
    'at the market, arguing politely about tomatoes',
    'in the kitchen, flour on his sleeve, testing a sauce on the nearest willing person',
    'plating the first course, saving the best table for someone',
    'after service, sitting on the counter, feeding you something he made just because',
  ],
  'Free diver': [
    'in the water before the beach gets busy',
    'drying off on the rocks, salt in his hair, no plans until sunset',
    'watching the light go gold across the water, saving you a place',
    'on the night shore with a fire and a story he has never told anyone',
  ],
  'Architect': [
    'on site, checking how the dawn lands on a building he designed',
    'sketching in a café, eavesdropping on a conversation he will use later',
    'walking a half-finished space, imagining where the light will fall',
    'on a rooftop with a model building and a glass of something, choosing to be chosen',
  ],
}

const fallbackActivities: [string, string, string, string] = [
  'waking slowly, taking their first coffee somewhere quiet',
  'in the middle of a bright, busy day, making time for one good conversation',
  'watching the light turn gold and deciding the evening is not over yet',
  'somewhere low-lit and unhurried, saving the next hour for you',
]

export function periodActivity(character: Character, period: TimePeriod): string {
  const role = character.role.split(' · ')[0]
  const activities = roleActivities[role] ?? fallbackActivities
  return activities[periodIndex(period)]
}

export function periodActivitySentence(character: Character, period: TimePeriod): string {
  const firstName = character.name.split(' ')[0]
  return `Right now, ${firstName} is ${periodActivity(character, period)}.`
}

export function periodById(id: string): PeriodProfile {
  return periodProfiles[id as TimePeriod] ?? periodProfiles.night
}
