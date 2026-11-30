import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Hand, RotateCcw } from 'lucide-react'
import GameShell from '../../components/GameShell'
import { useGameRound, usePlayers } from '../../hooks/useGameRound'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { neverHaveIEver, nhieCategories } from '../../data/content'
import { gameBySlug } from '../../data/games'
import type { Difficulty } from '../../data/games'

const meta = gameBySlug('never-have-i-ever')!

export default function NeverHaveIEver() {
  const [category, setCategory] = useLocalStorage('ad-nhie-category', nhieCategories[0])
  const [intensity, setIntensity] = useLocalStorage<Difficulty>('ad-nhie-intensity', 'Light')
  const [fingers, setFingers] = useLocalStorage<Record<string, number>>('ad-nhie-fingers', {})
  const round = useGameRound(neverHaveIEver, category, intensity)
  const hp = usePlayers('ad-players-nhie')
  const [flash, setFlash] = useState(false)

  const didIt = () => {
    if (!hp.currentPlayer) return
    setFingers({ ...fingers, [hp.currentPlayer]: (fingers[hp.currentPlayer] ?? 0) + 1 })
    setFlash(true)
    window.setTimeout(() => setFlash(false), 450)
    hp.advance()
    round.next()
  }
  const skip = () => { hp.advance(); round.skip() }
  const restart = () => { setFingers({}); round.restart() }

  return (
    <GameShell
      meta={meta}
      categories={nhieCategories}
      category={category}
      onCategory={setCategory}
      intensity={intensity}
      onIntensity={setIntensity}
      instructions="I have never… but if you have, lose a finger (or take a sip of anything). The person with the fewest fingers left at the end wins. Honesty is optional; funny stories are not."
      onNext={didIt}
      onSkip={skip}
      onRestart={restart}
      rounds={round.rounds}
      skips={round.skips}
      score={hp.currentPlayer ? (fingers[hp.currentPlayer] ?? 0) : 0}
      scoreLabel="Fingers lost"
      nextLabel="I have done it"
      players={hp}
      currentPlayer={hp.currentPlayer}
      promptLabel="Never have I ever…"
      extraControls={
        <section className="glass rounded-2xl p-5">
          <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-bold"><Hand className="h-4 w-4 text-neon" /> Scoreboard</h3>
          {hp.players.length ? (
            <div className="space-y-2">
              {hp.players.map((p) => (
                <div key={p} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm">
                  <span className={p === hp.currentPlayer ? 'font-bold text-white' : 'text-white/55'}>{p}</span>
                  <span className="font-display font-bold text-gold">{fingers[p] ?? 0} fingers</span>
                </div>
              ))}
            </div>
          ) : <p className="text-xs text-white/40">Add players to keep score.</p>}
          <button className="btn-ghost mt-4 w-full !py-2 text-xs" onClick={restart}><RotateCcw className="h-3.5 w-3.5" /> Reset scores</button>
        </section>
      }
    >
      <AnimatePresence mode="wait">
        {round.current && (
          <motion.div
            key={round.current.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className={`rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-7 sm:p-10 ${flash ? 'ring-2 ring-neon' : ''}`}
          >
            <p className="font-display text-2xl leading-snug text-white sm:text-4xl">I have never…</p>
            <p className="mt-3 font-serif text-2xl italic leading-snug text-neon sm:text-4xl">{round.current.text.replace(/^I have /i, '')}</p>
            <p className="mt-8 text-xs text-white/35">{category} · {round.current.intensity} intensity · Answer honestly or keep your secrets</p>
          </motion.div>
        )}
      </AnimatePresence>
    </GameShell>
  )
}
