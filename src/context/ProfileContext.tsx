import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from 'react'
import { achievementById } from '../data/achievements'
import { outfitById, outfits } from '../data/outfits'

export type StoryStats = {
  affection: number
  trust: number
  tension: number
  courage: number
}

export type StoryHistoryEntry = {
  sceneId: string
  title: string
  choice: string
  at: number
}

export type StorySave = {
  storyId: string
  gameId: string
  storyTitle: string
  characterId: string
  sceneId: string
  stats: StoryStats
  flags: string[]
  history: StoryHistoryEntry[]
  endingId?: string
  endingTitle?: string
  startedAt: number
  updatedAt: number
  completedAt?: number
}

export type RecentItem = {
  id: string
  title: string
  subtitle: string
  path: string
  image: string
  at: number
}

export type Persona = {
  displayName: string
  pronouns: string
  vibe: 'romantic' | 'playful' | 'bold' | 'mysterious'
  intensity: 'soft' | 'warm' | 'bold'
}

export type Profile = {
  id: string
  name: string
  pinHash: string
  salt: string
  createdAt: number
  lastSeen: number
  avatarHue: number
  persona: Persona
  favorites: string[]
  discovered: string[]
  outfits: Record<string, string>
  recent: RecentItem[]
  saves: Record<string, StorySave>
  achievements: string[]
  endings: string[]
  stats: { choices: number; completed: number; messages: number }
  privacy: { saveHistory: boolean; saveProgress: boolean }
}

type PublicProfile = Omit<Profile, 'pinHash' | 'salt'>

type ProfileContextValue = {
  profile: PublicProfile | null
  profiles: PublicProfile[]
  dialogOpen: boolean
  openProfileDialog: () => void
  closeProfileDialog: () => void
  signup: (name: string, pin: string) => Promise<string | null>
  login: (name: string, pin: string) => Promise<string | null>
  logout: () => void
  toggleFavorite: (characterId: string) => boolean
  markDiscovered: (characterId: string) => void
  setOutfit: (characterId: string, outfitId: string) => void
  recordPlay: (item: Omit<RecentItem, 'at'>) => void
  saveStory: (save: StorySave) => void
  clearStory: (storyId: string) => void
  addEnding: (storyId: string, endingId: string) => void
  unlockAchievement: (achievementId: string) => void
  recordChoice: (count?: number) => void
  recordCompanionMessage: () => void
  updatePersona: (persona: Partial<Persona>) => void
  updatePrivacy: (privacy: Partial<Profile['privacy']>) => void
  clearHistory: () => void
  deleteProfile: () => void
  exportProfile: () => string
}

const PROFILES_KEY = 'ad-profiles-v1'
const CURRENT_KEY = 'ad-profile-current-v1'

const defaultPersona: Persona = {
  displayName: 'Night Owl',
  pronouns: 'they/them',
  vibe: 'romantic',
  intensity: 'warm',
}

const ProfileContext = createContext<ProfileContextValue | null>(null)

function readProfiles(): Profile[] {
  try {
    const raw = window.localStorage.getItem(PROFILES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed as Profile[] : []
  } catch {
    return []
  }
}

function readCurrentId(): string | null {
  try { return window.localStorage.getItem(CURRENT_KEY) } catch { return null }
}

function publicProfile(profile: Profile): PublicProfile {
  return Object.fromEntries(
    Object.entries(profile).filter(([key]) => key !== 'pinHash' && key !== 'salt'),
  ) as unknown as PublicProfile
}

function makeId() {
  try { return crypto.randomUUID() } catch { return `p-${Date.now()}-${Math.random().toString(16).slice(2)}` }
}

function makeSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function hashPin(pin: string, salt: string) {
  const bytes = new TextEncoder().encode(`${salt}:${pin}:afterdark`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

function withAchievement(profile: Profile, achievementId: string): Profile {
  if (!achievementById(achievementId)) return profile
  if (profile.achievements.includes(achievementId)) return profile
  return { ...profile, achievements: [...profile.achievements, achievementId] }
}

function unique<T>(items: T[]) {
  return Array.from(new Set(items))
}

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profiles, setProfiles] = useState<Profile[]>(() => readProfiles())
  const [currentId, setCurrentId] = useState<string | null>(() => readCurrentId())
  const [dialogOpen, setDialogOpen] = useState(false)

  const profile = useMemo(
    () => profiles.find((item) => item.id === currentId) ?? null,
    [profiles, currentId],
  )

  useEffect(() => {
    try { window.localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles)) } catch { /* private mode */ }
  }, [profiles])

  useEffect(() => {
    try {
      if (currentId) window.localStorage.setItem(CURRENT_KEY, currentId)
      else window.localStorage.removeItem(CURRENT_KEY)
    } catch { /* private mode */ }
  }, [currentId])

  const mutate = useCallback((updater: (profile: Profile) => Profile) => {
    setProfiles((list) => list.map((item) => (item.id === currentId ? updater(item) : item)))
  }, [currentId])

  const signup = useCallback(async (name: string, pin: string) => {
    const clean = name.trim()
    if (clean.length < 2) return 'Name must be at least 2 characters.'
    if (pin.length < 4) return 'Use a PIN of at least 4 characters.'
    if (profiles.some((item) => item.name.toLowerCase() === clean.toLowerCase())) {
      return 'That profile name is already taken on this device.'
    }
    const salt = makeSalt()
    const pinHash = await hashPin(pin, salt)
    const created: Profile = {
      id: makeId(),
      name: clean,
      pinHash,
      salt,
      createdAt: Date.now(),
      lastSeen: Date.now(),
      avatarHue: Math.floor(Math.random() * 360),
      persona: { ...defaultPersona, displayName: clean },
      favorites: [],
      discovered: [],
      outfits: {},
      recent: [],
      saves: {},
      achievements: [],
      endings: [],
      stats: { choices: 0, completed: 0, messages: 0 },
      privacy: { saveHistory: true, saveProgress: true },
    }
    setProfiles((list) => [...list, created])
    setCurrentId(created.id)
    setDialogOpen(false)
    return null
  }, [profiles])

  const login = useCallback(async (name: string, pin: string) => {
    const found = profiles.find((item) => item.name.toLowerCase() === name.trim().toLowerCase())
    if (!found) return 'No profile with that name on this device.'
    const hash = await hashPin(pin, found.salt)
    if (hash !== found.pinHash) return 'That PIN does not match.'
    setProfiles((list) => list.map((item) => item.id === found.id ? { ...item, lastSeen: Date.now() } : item))
    setCurrentId(found.id)
    setDialogOpen(false)
    return null
  }, [profiles])

  const logout = useCallback(() => setCurrentId(null), [])

  const toggleFavorite = useCallback((characterId: string) => {
    if (!profile) {
      setDialogOpen(true)
      return false
    }
    mutate((item) => {
      const isFavorite = item.favorites.includes(characterId)
      const next: Profile = {
        ...item,
        favorites: isFavorite
          ? item.favorites.filter((id) => id !== characterId)
          : [...item.favorites, characterId],
      }
      return next.favorites.length >= 3 ? withAchievement(next, 'collector') : next
    })
    return true
  }, [mutate, profile])

  const markDiscovered = useCallback((characterId: string) => {
    if (!profile) return
    mutate((item) => item.discovered.includes(characterId)
      ? item
      : { ...item, discovered: [...item.discovered, characterId] })
  }, [mutate, profile])

  const setOutfit = useCallback((characterId: string, outfitId: string) => {
    if (!profile) {
      setDialogOpen(true)
      return
    }
    const chosen = outfitById(outfitId)
    if (!outfits.some((item) => item.id === chosen.id)) return
    if (profile.achievements.length < chosen.requirement.achievements) return
    mutate((item) => {
      const next: Profile = {
        ...item,
        outfits: { ...item.outfits, [characterId]: outfitId },
      }
      return outfitId !== 'signature' ? withAchievement(next, 'fashion-icon') : next
    })
  }, [mutate, profile])

  const recordPlay = useCallback((item: Omit<RecentItem, 'at'>) => {
    if (!profile || !profile.privacy.saveHistory) return
    mutate((current) => {
      const next: Profile = {
        ...current,
        recent: [
          { ...item, at: Date.now() },
          ...current.recent.filter((entry) => entry.id !== item.id),
        ].slice(0, 12),
      }
      return withAchievement(next, 'first-night')
    })
  }, [mutate, profile])

  const saveStory = useCallback((save: StorySave) => {
    if (!profile || !profile.privacy.saveProgress) return
    mutate((current) => {
      const completed = Boolean(save.completedAt)
      const endingKey = save.endingId ? `${save.storyId}:${save.endingId}` : ''
      const firstTimeEnding = Boolean(endingKey && !current.endings.includes(endingKey))
      let next: Profile = {
        ...current,
        saves: { ...current.saves, [save.storyId]: save },
      }
      if (endingKey) {
        next = {
          ...next,
          endings: unique([...next.endings, endingKey]),
        }
      }
      if (!completed) return next
      if (firstTimeEnding) {
        next = {
          ...next,
          stats: { ...next.stats, completed: next.stats.completed + 1 },
        }
      }
      next = withAchievement(next, 'first-ending')
      if (save.gameId === 'dating-simulator') next = withAchievement(next, 'dating-heart')
      if (save.gameId === 'secret-desires') next = withAchievement(next, 'secret-keeper')
      if (save.gameId === 'fantasy-romance') next = withAchievement(next, 'realm-walker')
      if (save.gameId === 'midnight-stories') next = withAchievement(next, 'midnight-regular')
      const gamesCompleted = unique(
        Object.values(next.saves)
          .filter((entry) => entry.completedAt)
          .map((entry) => entry.gameId),
      )
      if (gamesCompleted.length >= 3) next = withAchievement(next, 'polyamorous-reader')
      return next
    })
  }, [mutate, profile])

  const clearStory = useCallback((storyId: string) => {
    mutate((current) => {
      const nextSaves = { ...current.saves }
      delete nextSaves[storyId]
      return { ...current, saves: nextSaves }
    })
  }, [mutate])

  const addEnding = useCallback((storyId: string, endingId: string) => {
    mutate((current) => ({
      ...current,
      endings: unique([...current.endings, `${storyId}:${endingId}`]),
    }))
  }, [mutate])

  const unlockAchievement = useCallback((achievementId: string) => {
    mutate((current) => withAchievement(current, achievementId))
  }, [mutate])

  const recordChoice = useCallback((count = 1) => {
    mutate((current) => ({
      ...current,
      stats: { ...current.stats, choices: current.stats.choices + count },
    }))
  }, [mutate])

  const recordCompanionMessage = useCallback(() => {
    mutate((current) => {
      const next: Profile = {
        ...current,
        stats: { ...current.stats, messages: current.stats.messages + 1 },
      }
      return next.stats.messages >= 10 ? withAchievement(next, 'companion-bond') : next
    })
  }, [mutate])

  const updatePersona = useCallback((persona: Partial<Persona>) => {
    mutate((current) => ({ ...current, persona: { ...current.persona, ...persona } }))
  }, [mutate])

  const updatePrivacy = useCallback((privacy: Partial<Profile['privacy']>) => {
    mutate((current) => ({ ...current, privacy: { ...current.privacy, ...privacy } }))
  }, [mutate])

  const clearHistory = useCallback(() => {
    mutate((current) => ({ ...current, recent: [] }))
  }, [mutate])

  const deleteProfile = useCallback(() => {
    if (!currentId) return
    try {
      const chatPrefix = `ad-companion-chat-v1:${currentId}:`
      const settingsPrefix = `ad-companion-settings-v1:${currentId}:`
      Object.keys(window.localStorage)
        .filter((key) => key.startsWith(chatPrefix) || key.startsWith(settingsPrefix))
        .forEach((key) => window.localStorage.removeItem(key))
    } catch { /* private mode */ }
    setProfiles((list) => list.filter((item) => item.id !== currentId))
    setCurrentId(null)
  }, [currentId])

  const exportProfile = useCallback(() => {
    if (!profile) return ''
    const companionChats: Record<string, unknown> = {}
    const companionSettings: Record<string, unknown> = {}
    try {
      const chatPrefix = `ad-companion-chat-v1:${profile.id}:`
      const settingsPrefix = `ad-companion-settings-v1:${profile.id}:`
      Object.keys(window.localStorage).forEach((key) => {
        if (key.startsWith(chatPrefix)) {
          const charId = key.slice(chatPrefix.length)
          companionChats[charId] = JSON.parse(window.localStorage.getItem(key) ?? '[]')
        }
        if (key.startsWith(settingsPrefix)) {
          const charId = key.slice(settingsPrefix.length)
          companionSettings[charId] = JSON.parse(window.localStorage.getItem(key) ?? '{}')
        }
      })
    } catch { /* incomplete export is still useful */ }
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      profile: publicProfile(profile),
      companionChats,
      companionSettings,
    }, null, 2)
  }, [profile])

  const value: ProfileContextValue = {
    profile: profile ? publicProfile(profile) : null,
    profiles: profiles.map(publicProfile),
    dialogOpen,
    openProfileDialog: () => setDialogOpen(true),
    closeProfileDialog: () => setDialogOpen(false),
    signup,
    login,
    logout,
    toggleFavorite,
    markDiscovered,
    setOutfit,
    recordPlay,
    saveStory,
    clearStory,
    addEnding,
    unlockAchievement,
    recordChoice,
    recordCompanionMessage,
    updatePersona,
    updatePrivacy,
    clearHistory,
    deleteProfile,
    exportProfile,
  }

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile() {
  const context = useContext(ProfileContext)
  if (!context) throw new Error('useProfile must be used inside ProfileProvider')
  return context
}
