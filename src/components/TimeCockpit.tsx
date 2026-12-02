import { useEffect, useRef, useState } from 'react'
import {
  ChevronDown, Clock3, MapPin, Moon, Radio, Sun, Sunrise, Sunset, Volume2, VolumeX,
} from 'lucide-react'
import { useTimeOfDay } from '../context/TimeOfDayContext'
import { periodOrder, periodProfiles, type TimePeriod } from '../data/dayCycle'
import { AmbientAudioEngine } from '../lib/ambientAudio'

const periodIcons = {
  morning: Sunrise,
  afternoon: Sun,
  evening: Sunset,
  night: Moon,
} as const

function modeLabel(mode: 'live' | TimePeriod) {
  return mode === 'live' ? 'Real time' : `${periodProfiles[mode].label} simulation`
}

export default function TimeCockpit() {
  const {
    clock, period, profile, mode, isLive, timeZone, weekday,
    setMode, useLiveTime, ambientSound, toggleAmbientSound,
  } = useTimeOfDay()
  const [open, setOpen] = useState(false)
  const engine = useRef<AmbientAudioEngine | null>(null)
  const PeriodIcon = periodIcons[period]

  useEffect(() => {
    if (!engine.current) engine.current = new AmbientAudioEngine()
    const audio = engine.current
    if (ambientSound) {
      void audio.start(period)
      const resume = () => { void audio.start(period) }
      window.addEventListener('pointerdown', resume, { once: true })
      return () => window.removeEventListener('pointerdown', resume)
    }
    audio.stop()
    return undefined
  }, [ambientSound, period])

  useEffect(() => () => { engine.current?.dispose() }, [])

  return (
    <div
      className="fixed bottom-4 left-4 z-40 w-[min(23rem,calc(100vw-2rem))] sm:bottom-5 sm:left-5"
      data-testid="time-cockpit"
      data-period={period}
      data-mode={mode}
      style={{
        ['--time-accent' as string]: profile.sky.glow,
        ['--time-haze' as string]: profile.sky.haze,
      }}
    >
      {open && (
        <div className="mb-2 overflow-hidden rounded-[22px] border border-white/15 bg-[#0c0713]/95 shadow-soft backdrop-blur-xl">
          <div
            className="relative border-b border-white/10 px-4 py-3.5"
            style={{ background: `linear-gradient(120deg, ${profile.sky.from}, ${profile.sky.via}55 55%, ${profile.sky.to})` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/55">World clock</p>
                <p className="mt-1 font-display text-3xl font-bold tabular-nums text-white" data-testid="time-clock">
                  {clock}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">
                  {weekday} · {timeZone}
                </p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white/70">
                <PeriodIcon className="h-3 w-3" style={{ color: profile.sky.glow }} /> {profile.label}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/65">{profile.tagline}</p>
          </div>

          <div className="space-y-3 p-4">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={useLiveTime}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[10px] font-bold uppercase tracking-wider transition ${
                  isLive ? 'border-neon/60 bg-neon/15 text-white' : 'border-white/10 bg-white/[0.03] text-white/50 hover:text-white'
                }`}
                data-testid="time-mode-live"
                aria-pressed={isLive}
              >
                <Radio className="h-3.5 w-3.5" /> Real time
              </button>
              {periodOrder.map((option) => {
                const Icon = periodIcons[option]
                const active = mode === option
                return (
                  <button
                    key={option}
                    onClick={() => setMode(option)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[10px] font-bold uppercase tracking-wider transition ${
                      active ? 'border-white/30 bg-white/15 text-white' : 'border-white/10 bg-white/[0.03] text-white/50 hover:text-white'
                    }`}
                    data-testid={`time-mode-${option}`}
                    aria-pressed={active}
                  >
                    <Icon className="h-3.5 w-3.5" /> {periodProfiles[option].shortLabel}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {profile.environment.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-white/45">
                  {item}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <p className="flex items-center gap-1.5 text-[10px] leading-relaxed text-white/40">
                <Clock3 className="h-3 w-3" /> {modeLabel(mode)} · {profile.clockRange}
              </p>
              <button
                onClick={toggleAmbientSound}
                className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider transition ${
                  ambientSound ? 'border-violet/50 bg-violet/15 text-white' : 'border-white/10 bg-white/[0.03] text-white/45 hover:text-white'
                }`}
                aria-pressed={ambientSound}
                aria-label={ambientSound ? 'Turn ambient sound off' : 'Turn ambient sound on'}
                data-testid="time-sound-toggle"
              >
                {ambientSound ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
                {ambientSound ? 'Sound on' : 'Sound off'}
              </button>
            </div>
            <p className="text-[9px] leading-relaxed text-white/30">
              {ambientSound ? profile.soundscape : 'Ambient sound is synthesized locally and off by default.'}
            </p>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center gap-3 rounded-2xl border border-white/15 bg-[#0c0713]/90 px-3.5 py-2.5 text-left shadow-soft backdrop-blur-xl transition hover:border-white/30"
        aria-expanded={open}
        aria-label={open ? 'Close time controls' : 'Open time controls'}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15"
          style={{ background: `linear-gradient(145deg, ${profile.sky.via}, ${profile.sky.to})` }}
        >
          <PeriodIcon className="h-4 w-4" style={{ color: profile.sky.glow }} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 font-display text-sm font-bold tabular-nums text-white">
            {clock}
            <span className="text-[9px] font-semibold uppercase tracking-wider text-white/40">· {profile.label}</span>
          </span>
          <span className="flex items-center gap-1 truncate text-[9px] font-semibold uppercase tracking-wider text-white/35">
            <MapPin className="h-2.5 w-2.5" /> {isLive ? 'Live in your timezone' : 'Simulation'} · {timeZone}
          </span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-white/40 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
    </div>
  )
}
