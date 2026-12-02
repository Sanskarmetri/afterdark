import { datingStories } from './dating'
import { secretDesiresStory } from './secretDesires'
import { fantasyStories } from './fantasy'
import { midnightStories } from './midnight'
import type { Story, StoryGameId } from './types'

export const allStories: Story[] = [
  ...datingStories,
  secretDesiresStory,
  ...fantasyStories,
  ...midnightStories,
]

export const storiesByGame = (gameId: StoryGameId) => allStories.filter((story) => story.gameId === gameId)

export const storyById = (id: string) => allStories.find((story) => story.id === id)

export { datingStories, datingStoryByCharacter } from './dating'
export { secretDesiresStory } from './secretDesires'
export { fantasyStories, fantasyStoryById } from './fantasy'
export { midnightStories } from './midnight'
export type { Story, StoryGameId } from './types'
