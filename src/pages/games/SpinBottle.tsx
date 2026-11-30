import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCw, Sparkles } from 'lucide-react'
import GameShell from '../../components/GameShell'
import { useGameRound, usePlayers } from '../../hooks/useGameRound'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { spinCategories, spinDares, spinTruths } from '../../data/content'
import { gameBySlug } from '../../data/games'
import type { Difficulty } from '../../data/games'

const meta = gameBySlug('spin-the-bottle')!

export default function SpinBottle() {
  const [category, setCategory] = useLocalStorage('ad-spin-category', 'Truth')
  const [intensity, setIntensity] = useLocalStorage<Difficulty>('ad-spin-intensity', 'Light')
  const [angle, setAngle] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [target, setTarget] = useState<number | null>(null)
  const timer = useRef<number | null>(null)
  const pool = category === 'Truth' ? spinTruths : spinDares
  const round = useGameRound(pool, category, intensity)
  const hp = usePlayers('ad-players-spin')

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current) }, [])

  const spin = () => {
    if (spinning || hp.players.length < 2) return
    setSpinning(true)
    setTarget(null)
    const index = Math.floor(Math.random() * hp.players.length)
    const segment = 360 / hp.players.length
    const mod = ((angle % 360) + 360) % 360
    const delta = (((index * segment - mod) % 360) + 360) % 360
    const nextAngle = angle + (5 + Math.floor(Math.random() * 3)) * 360 + delta
    setAngle(nextAngle)
    timer.current = window.setTimeout(() => {
      setSpinning(false)
      setTarget(index)
      hp.setCurrentPlayer(index)
      round.next()
    }, 3900)
  }

  const restart = () => { setTarget(null); setAngle(0); round.restart() }
  const segment = hp.players.length ? 360 / hp.players.length : 360

  return (
    <GameShell
      meta={meta}
      categories={spinCategories}
      category={category}
      onCategory={(c) => { setCategory(c); setTarget(null) }}
      intensity={intensity}
      onIntensity={setIntensity}
      instructions="Add at least two players, then spin. The bottle picks someone at random — that person answers a safe Truth or performs a Dare. Only do what feels comfortable; passing is always fine."
      onNext={spin}
      onSkip={() => { round.skip(); hp.advance(); setTarget(null) }}
      onRestart={restart}
      rounds={round.rounds}
      skips={round.skips}
      nextLabel={spinning ? 'Spinning…' : 'Spin the bottle'}
      players={hp}
      currentPlayer={target !== null ? hp.players[target] ?? '' : hp.currentPlayer}
      promptLabel={target !== null ? `${category} for ${hp.players[target]}` : 'Ready when you are'}
      extraControls={
        <section className="glass rounded-2xl p-5">
          <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-bold"><Sparkles className="h-4 w-4 text-neon" /> The rules</h3>
          <ul className="space-y-2 text-xs leading-relaxed text-white/50">
            <li>• The bottle selects a player at random.</li>
            <li>• That player picks Truth or Dare from the category above.</li>
            <li>• No forced physical contact — ever.</li>
            <li>• "Skip" moves on with no penalty.</li>
          </ul>
        </section>
      }
    >
      <div className="flex flex-col items-center">
        <div className="relative h-[300px] w-[300px] sm:h-[360px] sm:w-[360px]">
          <div className="absolute inset-4 rounded-full border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent" />
          <div className="absolute inset-9 rounded-full border border-dashed border-white/10" />
          {hp.players.map((p, i) => (
            <div
              key={p}
              className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ transform: `translate(-50%, -50%) rotate(${i * segment}deg) translateY(-145px) rotate(${-i * segment}deg)` }}
            >
              <span className={`block whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-bold ${target === i ? 'border-neon bg-neon/20 text-white shadow-glow' : 'border-white/10 bg-[#150e25] text-white/55'}`}>{p}</span>
            </div>
          ))}
          <div
            className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 sm:h-48 sm:w-48"
            style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)`, transition: spinning ? 'transform 3.9s cubic-bezier(.12,.78,.12,1)' : 'none' }}
          >
            <div className="absolute left-1/2 top-0 -translate-x-1/2 translate-y-[-14px]">
              <div className="h-0 w-0 border-x-[9px] border-b-[18px] border-x-transparent border-b-neon drop-shadow-[0_0_10px_rgba(255,61,154,.8)]" />
            </div>
            <div className="absolute inset-4 rounded-[38%_38%_32%_32%/26%_26%_48%_48%] bg-gradient-to-br from-[#ff6bb5] via-[#ff2e91] to-[#6d28d9] shadow-[inset_0_3px_12px_rgba(255,255,255,.45),0_16px_40px_-10px_rgba(255,61,154,.8)]">
              <div className="absolute inset-x-0 top-7 mx-auto h-3 w-8 rounded-full bg-white/25 blur-[2px]" />
              <div className="absolute bottom-4 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full border-2 border-white/40" />
            </div>
            <div className="absolute left-1/2 top-3 h-5 w-7 -translate-x-1/2 rounded-t-md bg-gradient-to-b from-gold to-[#9b6d2e] shadow-md" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {spinning ? (
            <motion.div key="spinning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 text-sm font-bold text-neon">
              <RotateCw className="h-4 w-4 animate-spin" /> Choosing someone…
            </motion.div>
          ) : target !== null && round.current ? (
            <motion.div key={round.current.id + target} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-2 w-full rounded-2xl border border-neon/30 bg-neon/10 p-6 text-center">
              <p className="eyebrow mb-3">{hp.players[target]} · {category}</p>
              <p className="font-display text-xl font-semibold leading-snug sm:text-2xl">{round.current.text}</p>
            </motion.div>
          ) : (
            <p className="mt-3 text-center text-sm text-white/40">
              {hp.players.length < 2 ? 'Add at least two players to spin.' : 'Press spin to pick a player.'}
            </p>
          )}
        </AnimatePresence>
      </div>
    </GameShell>
  )
}
