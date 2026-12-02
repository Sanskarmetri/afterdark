export type StoryStats = {
  affection: number
  trust: number
  tension: number
  courage: number
}

export type StoryTone = 'romantic' | 'bold' | 'honest' | 'playful' | 'cautious'

export type StoryChoice = {
  id: string
  label: string
  hint?: string
  tone?: StoryTone
  effects?: Partial<StoryStats>
  flag?: string
  requiresFlag?: string
  requiresNotFlag?: string
  next: string
}

export type StoryDialogue = {
  speaker: string
  text: string
}

export type StoryEnding = {
  id: string
  title: string
  subtitle: string
  description: string
  tone: 'tender' | 'electric' | 'bittersweet' | 'triumphant'
}

export type StoryScene = {
  id: string
  chapter: string
  title: string
  location: string
  image: string
  characterId?: string
  narration: string[]
  dialogue?: StoryDialogue[]
  choices?: StoryChoice[]
  next?: string
  nextLabel?: string
  ending?: StoryEnding
  unlockLocation?: string
}

export type StoryGameId =
  | 'dating-simulator'
  | 'secret-desires'
  | 'fantasy-romance'
  | 'midnight-stories'

export type Story = {
  id: string
  gameId: StoryGameId
  gameTitle: string
  title: string
  subtitle: string
  description: string
  cover: string
  characterId: string
  characterIds: string[]
  start: string
  initialStats: StoryStats
  scenes: Record<string, StoryScene>
  contentNotes: string[]
  endingCount: number
  accent: string
}

export const statLabels: Record<keyof StoryStats, string> = {
  affection: 'Attraction',
  trust: 'Trust',
  tension: 'Tension',
  courage: 'Courage',
}
