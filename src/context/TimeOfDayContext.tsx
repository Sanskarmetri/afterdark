import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from 'react'
import {
  detectTimeZone, formatClock, periodAt, periodProfiles, zonedParts,
  type PeriodProfile, type TimePeriod,
} from '../data/dayCycle'

export type TimeMode = 'live' | TimePeriod

type TimeOfDayValue = {
  now: Date
  timeZone: string
  mode: TimeMode
  period: TimePeriod
  profile: PeriodProfile
  clock: string
  hour: number
  minute: number
  weekday: string
  isLive: boolean
  ambientSound: boolean
  setMode: (mode: TimeMode) => void
  useLiveTime: () => void
  setAmbientSound: (enabled: boolean) => void
  toggleAmbientSound: () => void
}

const MODE_KEY = 'ad-time-mode-v1'
const SOUND_KEY = 'ad-ambient-sound-v1'

const TimeOfDayContext = createContext<TimeOfDayValue | null>(null)

function readMode(): TimeMode {
  try {
    const stored = window.localStorage.getItem(MODE_KEY)
    if (stored === 'live' || stored === 'morning' || stored === 'afternoon' || stored === 'evening' || stored === 'night') {
      return stored
    }
  } catch { /* private mode */ }
  return 'live'
}

function readSound(): boolean {
  try { return window.localStorage.getItem(SOUND_KEY) === 'true' } catch { return false }
}

export function TimeOfDayProvider({ children }: { children: ReactNode }) {
  const [now, setNow] = useState(() => new Date())
  const [timeZone] = useState(() => detectTimeZone())
  const [mode, setModeState] = useState<TimeMode>(() => readMode())
  const [ambientSound, setAmbientSoundState] = useState(() => readSound())

  useEffect(() => {
    const tick = () => setNow(new Date())
    const timer = window.setInterval(tick, 15000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') tick()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  const parts = useMemo(() => zonedParts(now, timeZone), [now, timeZone])
  const livePeriod = periodAt(now, timeZone)
  const period: TimePeriod = mode === 'live' ? livePeriod : mode
  const profile = periodProfiles[period]
  const clock = formatClock(now, timeZone)

  useEffect(() => {
    try { window.localStorage.setItem(MODE_KEY, mode) } catch { /* private mode */ }
  }, [mode])

  useEffect(() => {
    try { window.localStorage.setItem(SOUND_KEY, String(ambientSound)) } catch { /* private mode */ }
  }, [ambientSound])

  useEffect(() => {
    document.documentElement.dataset.period = period
    return () => { delete document.documentElement.dataset.period }
  }, [period])

  const setMode = useCallback((next: TimeMode) => setModeState(next), [])
  const useLiveTime = useCallback(() => setModeState('live'), [])
  const setAmbientSound = useCallback((enabled: boolean) => setAmbientSoundState(enabled), [])
  const toggleAmbientSound = useCallback(() => setAmbientSoundState((value) => !value), [])

  const value: TimeOfDayValue = {
    now,
    timeZone,
    mode,
    period,
    profile,
    clock,
    hour: parts.hour,
    minute: parts.minute,
    weekday: parts.weekday,
    isLive: mode === 'live',
    ambientSound,
    setMode,
    useLiveTime,
    setAmbientSound,
    toggleAmbientSound,
  }

  return <TimeOfDayContext.Provider value={value}>{children}</TimeOfDayContext.Provider>
}

export function useTimeOfDay() {
  const context = useContext(TimeOfDayContext)
  if (!context) throw new Error('useTimeOfDay must be used inside TimeOfDayProvider')
  return context
}
