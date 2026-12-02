export type AfterHoursGame = {
  id: 'dating-simulator' | 'secret-desires' | 'fantasy-romance' | 'virtual-companion' | 'midnight-stories'
  slug: string
  title: string
  kicker: string
  description: string
  image: string
  characterIds: string[]
  format: string
  time: string
  accent: string
  art: string
}

export const afterHoursGames: AfterHoursGame[] = [
  {
    id: 'dating-simulator',
    slug: 'dating-simulator',
    title: 'After Dark: Dating Simulator',
    kicker: 'Four routes. Three endings each.',
    description: 'Meet Aurora, Sienna, Dorian and Jace in a city that only shows its best side after midnight. Build attraction and trust, survive the jealousy, and decide what kind of ending you have earned.',
    image: '/characters/aurora.jpg',
    characterIds: ['aurora', 'sienna', 'dorian', 'jace'],
    format: 'Interactive romance',
    time: '15–25 min per route',
    accent: '#ff4f87',
    art: 'from-[#ff4f87] via-[#9b2bff] to-[#2a0b16]',
  },
  {
    id: 'secret-desires',
    slug: 'secret-desires',
    title: 'Secret Desires',
    kicker: 'A masked gala. A beautiful liar.',
    description: 'A choice-driven romantic mystery at the Hotel Nocturne. Trust Elena, hear Adrian out, and live with the consequence of the version of the truth you choose.',
    image: '/characters/elena.jpg',
    characterIds: ['elena', 'adrian'],
    format: 'Branching visual novel',
    time: '15–20 min',
    accent: '#ffb3a0',
    art: 'from-[#ffb3a0] via-[#c2185b] to-[#210912]',
  },
  {
    id: 'fantasy-romance',
    slug: 'fantasy-romance',
    title: 'Fantasy Romance',
    kicker: 'Two realms. One borrowed crown.',
    description: 'Choose the Ember Knight or the Moon Queen. Customise your persona, unlock the Moonlit Sanctum and decide how much of your own heart you are willing to spend on a dying realm.',
    image: '/scenes/enchanted-forest.jpg',
    characterIds: ['kai', 'aurora'],
    format: 'Fantasy romance',
    time: '15–25 min per route',
    accent: '#7ce8d5',
    art: 'from-[#7ce8d5] via-[#7c3aed] to-[#0c1b21]',
  },
  {
    id: 'virtual-companion',
    slug: 'virtual-companion',
    title: 'Virtual Companion',
    kicker: 'Twelve personalities. One conversation at a time.',
    description: 'Talk to any character in the cast. Set their warmth, playfulness and boldness, choose your content mode, and build a memory that persists between visits.',
    image: '/characters/lilia.jpg',
    characterIds: ['aurora', 'sienna', 'elena', 'mira', 'lilia', 'nadia', 'dorian', 'jace', 'adrian', 'leo', 'kai', 'rowan'],
    format: 'Local companion engine + optional AI',
    time: 'Open-ended',
    accent: '#d8b4fe',
    art: 'from-[#d8b4fe] via-[#8b5cf6] to-[#1a0f2e]',
  },
  {
    id: 'midnight-stories',
    slug: 'midnight-stories',
    title: 'Midnight Stories',
    kicker: 'Two nights. Two people. No easy exits.',
    description: 'An anthology of short, cinematic romance stories. Miss the last train with Sienna, or share a blackout with Rowan and discover what he has been building all along.',
    image: '/scenes/city-night.jpg',
    characterIds: ['sienna', 'rowan'],
    format: 'Story anthology',
    time: '10–15 min per story',
    accent: '#e8c47a',
    art: 'from-[#e8c47a] via-[#b45309] to-[#1a0f0c]',
  },
]

export const afterHoursGameById = (id: string) => afterHoursGames.find((game) => game.id === id)
