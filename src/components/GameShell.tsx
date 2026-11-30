import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, RotateCcw, SkipForward, ArrowRight, Info, Play, Sparkles } from 'lucide-react'
import { difficultyLevels, type Difficulty, type GameMeta } from '../data/games'
import PlayerManager from './PlayerManager'

type Props = {
  meta: GameMeta
  categories: string[]
  category: string
  onCategory: (value: string) => void
  intensity: Difficulty
  onIntensity: (value: Difficulty) => void
  instructions: string
  children: ReactNode
  onNext: () => void
  onSkip: () => void
  onRestart: () => void
  rounds: number
  skips: number
  score?: number
  scoreLabel?: string
  nextLabel?: string
  players?: {
    players: string[]
    turn: number
    add: (name: string) => void
    remove: (name: string) => void
    setCurrentPlayer?: (index: number) => void
  }
  currentPlayer?: string
  extraControls?: ReactNode
  promptLabel?: string
}

export default function GameShell({
  meta, categories, category, onCategory, intensity, onIntensity, instructions,
  children, onNext, onSkip, onRestart, rounds, skips, score, scoreLabel = 'Score',
  nextLabel = 'Next prompt', players, currentPlayer, extraControls, promptLabel = 'Your prompt',
}: Props) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <Link to="/games" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-neon">
        <ArrowLeft className="h-4 w-4" /> All games
      </Link>

      <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${meta.art} neon-dot`} />
            <span className="eyebrow">AFTERDARK game · {meta.vibe}</span>
          </div>
          <h1 className="font-display text-4xl font-bold sm:text-6xl">{meta.name}</h1>
          <p className="mt-3 max-w-2xl text-base text-white/55 sm:text-lg">{meta.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip !text-white/60">{meta.players}</span>
          <span className="chip !text-white/60">{meta.time}</span>
          <span className="chip !text-gold">18+</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-5">
          <section className="glass rounded-2xl p-5">
            <h2 className="mb-3 flex items-center gap-2 font-display text-sm font-bold">
              <Info className="h-4 w-4 text-gold" /> How to play
            </h2>
            <p className="text-sm leading-relaxed text-white/55">{instructions}</p>
            <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/40">
              <Sparkles className="h-4 w-4 text-neon" /> Skip any prompt. Always voluntary.
            </div>
          </section>

          <section className="glass rounded-2xl p-5">
            <h3 className="mb-4 font-display text-sm font-bold">Category</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} className={`chip ${category === c ? 'chip-active' : ''}`} onClick={() => onCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
            <h3 className="mb-4 mt-6 font-display text-sm font-bold">Intensity</h3>
            <div className="flex flex-wrap gap-2">
              {difficultyLevels.map((d) => (
                <button key={d} className={`chip ${intensity === d ? 'chip-active' : ''}`} onClick={() => onIntensity(d)}>
                  {d}
                </button>
              ))}
            </div>
          </section>

          {players && <PlayerManager players={players.players} turn={players.turn} onAdd={players.add} onRemove={players.remove} onSelect={players.setCurrentPlayer} />}
          {extraControls}
        </aside>

        <div className="min-w-0 space-y-5">
          <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0d0918] p-6 sm:p-9">
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${meta.art}`} />
            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet/15 blur-[80px]" />
            <div className="relative">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow">{promptLabel}</span>
                <div className="flex gap-2 text-[11px] font-bold text-white/40">
                  <span className="rounded-full bg-white/5 px-3 py-1">{rounds} played</span>
                  <span className="rounded-full bg-white/5 px-3 py-1">{skips} skipped</span>
                  {score !== undefined && <span className="rounded-full bg-gold/15 px-3 py-1 text-gold">{scoreLabel}: {score}</span>}
                </div>
              </div>
              {currentPlayer && (
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 text-xs font-bold">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-neon" /> {currentPlayer} is up
                </div>
              )}
              {children}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="btn-primary flex-1 sm:flex-none" onClick={onNext}>
              <Play className="h-4 w-4 fill-white" /> {nextLabel}
            </button>
            <button className="btn-ghost" onClick={onSkip}><SkipForward className="h-4 w-4" /> Skip</button>
            <button className="btn-ghost" onClick={onRestart}><RotateCcw className="h-4 w-4" /> Restart</button>
          </div>
          <p className="text-xs text-white/30">
            Playing along with a group? Share one screen, or <Link className="text-neon hover:underline" to="/multiplayer">set up game night</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}

export function NextArrow() {
  return <ArrowRight className="h-4 w-4" />
}
