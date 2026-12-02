import { lookFor, type PeriodLook, type TimePeriod } from './dayCycle'
import type { Character, Gender } from './characters'

export type Outfit = {
  id: string
  name: string
  description: string
  style: 'gown' | 'suit' | 'fantasy' | 'casual'
  primary: string
  secondary: string
  accent: string
  requirement: { achievements: number; label: string }
}

export const outfits: Outfit[] = [
  {
    id: 'signature',
    name: 'Signature',
    description: 'Their everyday statement piece. Always available.',
    style: 'gown',
    primary: '#7b1638',
    secondary: '#1b0b12',
    accent: '#ff9cc2',
    requirement: { achievements: 0, label: 'Available now' },
  },
  {
    id: 'midnight-formal',
    name: 'Midnight Formal',
    description: 'Floor-length noir, sculpted shoulders and a dangerous amount of polish.',
    style: 'gown',
    primary: '#240b1b',
    secondary: '#5c102d',
    accent: '#e8c47a',
    requirement: { achievements: 1, label: 'Earn 1 achievement' },
  },
  {
    id: 'velvet-suit',
    name: 'Velvet Hour',
    description: 'A tailored suit in deep wine. Confidence, but make it cinematic.',
    style: 'suit',
    primary: '#2b0d18',
    secondary: '#5e152a',
    accent: '#f3c9a8',
    requirement: { achievements: 2, label: 'Earn 2 achievements' },
  },
  {
    id: 'realm-royal',
    name: 'Realm Royal',
    description: 'Fantasy couture from the Crown of Embers collection. Cape included.',
    style: 'fantasy',
    primary: '#24112f',
    secondary: '#4d216a',
    accent: '#ffcf8a',
    requirement: { achievements: 3, label: 'Earn 3 achievements' },
  },
  {
    id: 'after-hours',
    name: 'After Hours',
    description: 'Soft knit, low light and nowhere else to be. The rarest collection.',
    style: 'casual',
    primary: '#1b1424',
    secondary: '#3b2b48',
    accent: '#d8b4fe',
    requirement: { achievements: 5, label: 'Earn 5 achievements' },
  },
]

export const outfitById = (id: string) => outfits.find((outfit) => outfit.id === id) ?? outfits[0]

export function outfitForCharacter(
  baseStyle: 'gown' | 'suit' | 'fantasy' | 'casual',
  selected: Outfit,
): 'gown' | 'suit' | 'fantasy' | 'casual' {
  if (selected.id === 'signature') return baseStyle
  return selected.style
}

export function periodOutfit(period: TimePeriod, gender: Gender): Outfit {
  const look: PeriodLook = lookFor(period, gender)
  return {
    id: `time-${period}`,
    name: look.name,
    description: look.detail,
    style: look.style,
    primary: look.palette.primary,
    secondary: look.palette.secondary,
    accent: look.palette.accent,
    requirement: { achievements: 0, label: 'Time-of-day styling' },
  }
}

/**
 * User-selected outfits always win. The signature look automatically follows
 * the current period so every character changes with the world clock.
 */
export function resolveOutfit(character: Character, selected: Outfit, period: TimePeriod) {
  if (selected.id !== 'signature') return { outfit: selected, timeAware: false }
  return { outfit: periodOutfit(period, character.gender), timeAware: true }
}
