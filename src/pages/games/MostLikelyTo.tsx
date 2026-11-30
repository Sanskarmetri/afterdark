import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Vote, Users } from 'lucide-react'
import GameShell from '../../components/GameShell'
import { useGameRound, usePlayers } from '../../hooks/useGameRound'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { mlCategories, mostLikelyTo } from '../../data/content'
import { gameBySlug } from '../../data/games'
import type { Difficulty } from '../../data/games'

const meta = gameBySlug('most-likely-to')!

export default function MostLikelyTo() {
  const [intensity, setIntensity] = useLocalStorage<Difficulty>('ad-mlt-intensity', 'Light')
  const [votes, setVotes] = useLocalStorage<Record<string, number>>('ad-mlt-votes', {})
  const [roundVotes, setRoundVotes] = useState<Record<string, number>>({})
  const round = useGameRound(mostLikelyTo, 'Everything', intensity)
  const hp = usePlayers('ad-players-mlt')

  const vote = (name: string) => setRoundVotes((prev) => ({ ...prev, [name]: (prev[name] ?? 0) + 1 }))
  const merge = () => {
    const total = { ...votes }
    Object.entries(roundVotes).forEach(([name, count]) => { total[name] = (total[name] ?? 0) + count })
    setVotes(total)
  }
  const next = () => { merge(); setRoundVotes({}); hp.advance(); round.next() }
  const skip = () => { setRoundVotes({}); hp.advance(); round.skip() }
  const restart = () => { setVotes({}); setRoundVotes({}); round.restart() }

  return (
    <GameShell
      meta={meta}
      categories={mlCategories}
      category="Everything"
      onCategory={() => {}}
      intensity={intensity}
      onIntensity={setIntensity}
      instructions="Read the prompt out loud. Everyone votes by tapping the name of the person most likely to do it. Tally the votes, crown the winner, then deal a new prompt."
      onNext={next}
      onSkip={skip}
      onRestart={restart}
      rounds={round.rounds}
      skips={round.skips}
      score={hp.currentPlayer ? (votes[hp.currentPlayer] ?? 0) : 0}
      scoreLabel="Crowns"
      nextLabel="Next prompt"
      players={hp}
      currentPlayer={hp.currentPlayer}
      promptLabel="Most likely to…"
      extraControls={
        <section className="glass rounded-2xl p-5">
          <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-bold"><Vote className="h-4 w-4 text-neon" /> Crown count</h3>
          {hp.players.length ? (
            <div className="space-y-2">
              {[...hp.players].sort((a, b) => (votes[b] ?? 0) - (votes[a] ?? 0)).map((p) => (
                <div key={p} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm">
                  <span className="text-white/60">{p}</span><span className="font-display font-bold text-gold">{(votes[p] ?? 0) + (roundVotes[p] ?? 0)}</span>
                </div>
              ))}
            </div>
          ) : <p className="text-xs text-white/40">Add players to start voting.</p>}
        </section>
      }
    >
      <AnimatePresence mode="wait">
        {round.current && (
          <motion.div key={round.current.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>
            <p className="font-display text-2xl font-semibold leading-snug text-white sm:text-4xl">{round.current.text}</p>
            <div className="mt-8">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40"><Users className="h-4 w-4" /> Tap a name to vote</p>
              {hp.players.length ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  {hp.players.map((p) => (
                    <button key={p} onClick={() => vote(p)} className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold ${roundVotes[p] ? 'border-neon/60 bg-neon/15 text-white' : 'border-white/10 bg-white/[0.04] text-white/60 hover:border-neon/40 hover:text-white'}`}>
                      {p}<span className="font-display text-gold">×{roundVotes[p] ?? 0}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-white/15 p-5 text-center text-sm text-white/40">Add players on the left to vote.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GameShell>
  )
}
