export type GameMeta = {
  slug: string
  name: string
  short: string
  description: string
  image: string
  players: string
  time: string
  vibe: string
  art: string
  order: number
}

export const games: GameMeta[] = [
  {
    slug: 'truth-or-dare',
    name: 'Truth or Dare',
    short: 'The classic that ends friendships (and starts stories).',
    description: 'Pick truth, pick dare, pick your poison. Five flavours of questions, from harmless fun to delightfully risky.',
    image: '/images/friends-laugh.jpg',
    players: '3–10 players',
    time: '15–40 min',
    vibe: 'Chaotic',
    art: 'from-[#ff2e91] via-[#9b2bff] to-[#3d0d63]',
    order: 1,
  },
  {
    slug: 'never-have-i-ever',
    name: 'Never Have I Ever',
    short: 'Confessions get loud when the room gets dark.',
    description: 'Read a statement. Anyone who has done it loses a finger, takes a sip, or simply owns up to it.',
    image: '/images/cocktail-party.jpg',
    players: '3–12 players',
    time: '20–45 min',
    vibe: 'Revealing',
    art: 'from-[#7b2ff7] via-[#4b1d9e] to-[#160a34]',
    order: 2,
  },
  {
    slug: 'would-you-rather',
    name: 'Would You Rather',
    short: 'Two terrible options. One unreasonable commitment.',
    description: 'Choose between two gloriously awkward scenarios, then defend your decision to the group.',
    image: '/images/dinner-friends.jpg',
    players: '2–10 players',
    time: '10–30 min',
    vibe: 'Debatable',
    art: 'from-[#f5a623] via-[#ff3d9a] to-[#6b125d]',
    order: 3,
  },
  {
    slug: 'most-likely-to',
    name: 'Most Likely To',
    short: 'Point at the friend who would absolutely do it.',
    description: 'A prompt goes up, everyone points, and the person with the most votes takes the temporary crown.',
    image: '/images/group-friends.jpg',
    players: '3–12 players',
    time: '15–30 min',
    vibe: 'Savage',
    art: 'from-[#00d4ff] via-[#5b4bff] to-[#1a0f45]',
    order: 4,
  },
  {
    slug: 'spin-the-bottle',
    name: 'Spin the Bottle',
    short: 'Still the most suspenseful ten seconds at a party.',
    description: 'A velvet bottle, a dramatic spin, and a random player. Choose a safe prompt and let the room decide.',
    image: '/images/dance-floor.jpg',
    players: '3–12 players',
    time: '10–30 min',
    vibe: 'Classic',
    art: 'from-[#ff3d9a] via-[#6d28d9] to-[#120826]',
    order: 5,
  },
  {
    slug: 'couple-challenges',
    name: 'Couple Challenges',
    short: 'How well do you actually know each other?',
    description: 'Relationship quizzes, compatibility tests and romantic prompts for two people who thought they were close.',
    image: '/images/friends-night.jpg',
    players: '2 players',
    time: '15–35 min',
    vibe: 'Romantic',
    art: 'from-[#ff7ab8] via-[#c026d3] to-[#3b0764]',
    order: 6,
  },
  {
    slug: 'challenge-generator',
    name: 'Random Challenge Generator',
    short: 'One button. Zero planning. Instant chaos.',
    description: 'Generate a safe, voluntary challenge for the room. Filter by category and intensity, then keep going.',
    image: '/images/party-room.jpg',
    players: '2–12 players',
    time: '5–30 min',
    vibe: 'Anything',
    art: 'from-[#e8c47a] via-[#ff3d9a] to-[#4c1d95]',
    order: 7,
  },
  {
    slug: 'adult-quiz',
    name: 'Adult Quiz',
    short: 'A personality test with a wink.',
    description: 'Discover your party archetype, or put your relationship through a compatibility quiz. Results are gloriously unscientific.',
    image: '/images/celebration.jpg',
    players: '1–2 players',
    time: '5–15 min',
    vibe: 'Curious',
    art: 'from-[#a855f7] via-[#ec4899] to-[#312e81]',
    order: 8,
  },
]

export const gameBySlug = (slug: string) => games.find((g) => g.slug === slug)

export const difficultyLevels = ['Light', 'Bold', 'Wild'] as const
export type Difficulty = (typeof difficultyLevels)[number]
