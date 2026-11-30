import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import GameShell from '../../components/GameShell'
import { useGameRound, usePlayers } from '../../hooks/useGameRound'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { dares, tdCategories, truths } from '../../data/content'
import { gameBySlug } from '../../data/games'
import type { Difficulty } from '../../data/games'

const meta = gameBySlug('truth-or-dare')!

export default function TruthDare() {
  const [category, setCategory] = useLocalStorage('ad-td-category', tdCategories[0])
  const [intensity, setIntensity] = useLocalStorage<Difficulty>('ad-td-intensity', 'Light')
  const [mode, setMode] = useState<'Truth' | 'Dare'>('Truth')
  const [score, setScore] = useLocalStorage('ad-td-score', 0)
  const pool = mode === 'Truth' ? truths : dares
  const round = useGameRound(pool, category, intensity)
  const hp = usePlayers('ad-players-td')

  const next = () => { setScore(score + 1); hp.advance(); round.next() }
  const skip = () => { hp.advance(); round.skip() }
  const restart = () => { setScore(0); round.restart() }

  return (
    <GameShell
      meta={meta}
      categories={tdCategories}
      category={category}
      onCategory={setCategory}
      intensity={intensity}
      onIntensity={setIntensity}
      instructions="Choose Truth or Dare, pick a category and intensity, then pass the prompt around the room. Whoever answers gets a point. Anyone can pass — that is part of the game."
      onNext={next}
      onSkip={skip}
      onRestart={restart}
      rounds={round.rounds}
      skips={round.skips}
      score={score}
      scoreLabel="Completed"
      nextLabel="Next prompt"
      players={hp}
      currentPlayer={hp.currentPlayer}
      promptLabel={`${mode} · ${category}`}
      extraControls={
        <section className="glass rounded-2xl p-5">
          <h3 className="mb-3 font-display text-sm font-bold">Pick your poison</h3>
          <div className="grid grid-cols-2 gap-2">
            {(['Truth', 'Dare'] as const).map((m) => (
              <button key={m} onClick={() => { setMode(m); round.restart() }} className={`rounded-xl px-3 py-3 text-sm font-bold ${mode === m ? 'bg-gradient-to-br from-neon to-violet text-white shadow-glow' : 'neu-inset text-white/50 hover:text-white'}`}>
                {m === 'Truth' ? '😌 Truth' : '😈 Dare'}
              </button>
            ))}
          </div>
        </section>
      }
    >
      <AnimatePresence mode="wait">
        {round.current && (
          <motion.div
            key={round.current.id}
            initial={{ opacity: 0, y: 22, rotateX: -8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.38 }}
            className="relative min-h-[230px] rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-7 sm:p-10"
          >
            <Quote className="absolute right-6 top-6 h-10 w-10 text-neon/15" />
            <p className="relative font-display text-2xl font-semibold leading-snug text-white sm:text-4xl">{round.current.text}</p>
            <div className="mt-8 flex items-center gap-2 text-xs text-white/35">
              <span className="h-2 w-2 rounded-full bg-gold" /> {mode} · {round.current.intensity} intensity
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GameShell>
  )
}
