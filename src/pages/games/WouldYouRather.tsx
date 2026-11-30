import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Dices, Check } from 'lucide-react'
import GameShell from '../../components/GameShell'
import { useGameRound, usePlayers } from '../../hooks/useGameRound'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { wouldYouRather, wyrCategories } from '../../data/content'
import { gameBySlug } from '../../data/games'
import type { Difficulty } from '../../data/games'

const meta = gameBySlug('would-you-rather')!

export default function WouldYouRather() {
  const [category, setCategory] = useLocalStorage('ad-wyr-category', wyrCategories[0])
  const [intensity, setIntensity] = useLocalStorage<Difficulty>('ad-wyr-intensity', 'Light')
  const [score, setScore] = useLocalStorage('ad-wyr-score', 0)
  const [votes, setVotes] = useLocalStorage('ad-wyr-votes', { a: 0, b: 0 })
  const [choice, setChoice] = useState<'a' | 'b' | null>(null)
  const round = useGameRound(wouldYouRather, category, intensity)
  const hp = usePlayers('ad-players-wyr')

  const choose = (c: 'a' | 'b') => {
    if (choice) return
    setChoice(c)
    setVotes({ ...votes, [c]: votes[c] + 1 })
    setScore(score + 1)
  }
  const next = () => { setChoice(null); hp.advance(); round.next() }
  const skip = () => { setChoice(null); hp.advance(); round.skip() }
  const restart = () => { setScore(0); setVotes({ a: 0, b: 0 }); round.restart() }

  return (
    <GameShell
      meta={meta}
      categories={wyrCategories}
      category={category}
      onCategory={setCategory}
      intensity={intensity}
      onIntensity={setIntensity}
      instructions="Two options. Pick one and defend it — the best argument wins the room. Tap an option to lock in your vote, then move to the next dilemma."
      onNext={next}
      onSkip={skip}
      onRestart={restart}
      rounds={round.rounds}
      skips={round.skips}
      score={score}
      scoreLabel="Votes cast"
      nextLabel="Next dilemma"
      players={hp}
      currentPlayer={hp.currentPlayer}
      promptLabel="Would you rather…"
      extraControls={
        <section className="glass rounded-2xl p-5">
          <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-bold"><Dices className="h-4 w-4 text-neon" /> Room tally</h3>
          <div className="flex gap-3">
            <div className="flex-1 rounded-xl bg-neon/10 p-3 text-center"><p className="font-display text-2xl font-bold text-neon">{votes.a}</p><p className="text-[10px] uppercase tracking-widest text-white/40">Option A</p></div>
            <div className="flex-1 rounded-xl bg-violet/15 p-3 text-center"><p className="font-display text-2xl font-bold text-violet">{votes.b}</p><p className="text-[10px] uppercase tracking-widest text-white/40">Option B</p></div>
          </div>
        </section>
      }
    >
      <AnimatePresence mode="wait">
        {round.current && (
          <motion.div key={round.current.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
            <p className="mb-6 text-center font-display text-lg text-white/45">Would you rather…</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {(['a', 'b'] as const).map((key) => {
                const selected = choice === key
                const dim = choice !== null && !selected
                return (
                  <button
                    key={key}
                    onClick={() => choose(key)}
                    disabled={choice !== null}
                    className={`group relative min-h-[190px] rounded-2xl border p-6 text-left transition-all sm:p-7 ${
                      selected
                        ? 'border-neon bg-gradient-to-br from-neon/25 to-violet/15 shadow-glow'
                        : dim
                          ? 'border-white/5 bg-white/[0.02] opacity-40'
                          : 'border-white/12 bg-white/[0.045] hover:-translate-y-1 hover:border-neon/50 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className={`font-display text-xs font-bold tracking-widest ${selected ? 'text-neon' : 'text-gold'}`}>OPTION {key.toUpperCase()}</span>
                    <p className="mt-5 font-display text-xl font-semibold leading-snug sm:text-2xl">{key === 'a' ? round.current!.a : round.current!.b}</p>
                    {selected && <span className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-neon"><Check className="h-4 w-4" /></span>}
                  </button>
                )
              })}
            </div>
            {choice && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 text-center text-sm text-white/55">Bold choice. Now explain it to the room.</motion.p>}
          </motion.div>
        )}
      </AnimatePresence>
    </GameShell>
  )
}
