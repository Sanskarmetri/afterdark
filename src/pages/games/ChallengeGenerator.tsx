import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, WandSparkles, Zap } from 'lucide-react'
import GameShell from '../../components/GameShell'
import { useGameRound } from '../../hooks/useGameRound'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { challengeCategories, challenges } from '../../data/content'
import { gameBySlug } from '../../data/games'
import type { Difficulty } from '../../data/games'

const meta = gameBySlug('challenge-generator')!

export default function ChallengeGenerator() {
  const [category, setCategory] = useLocalStorage('ad-challenge-category', challengeCategories[0])
  const [intensity, setIntensity] = useLocalStorage<Difficulty>('ad-challenge-intensity', 'Light')
  const [score, setScore] = useLocalStorage('ad-challenge-score', 0)
  const round = useGameRound(challenges, category, intensity)

  const next = () => { setScore(score + 1); round.next() }
  const restart = () => { setScore(0); round.restart() }

  return (
    <GameShell
      meta={meta}
      categories={challengeCategories}
      category={category}
      onCategory={setCategory}
      intensity={intensity}
      onIntensity={setIntensity}
      instructions="Set the mood, press generate and get an instant challenge. Complete it together or skip it — every challenge is safe, voluntary and designed to get the room laughing."
      onNext={next}
      onSkip={round.skip}
      onRestart={restart}
      rounds={round.rounds}
      skips={round.skips}
      score={score}
      scoreLabel="Completed"
      nextLabel="Generate another"
      promptLabel="Your random challenge"
      extraControls={
        <section className="glass rounded-2xl p-5 text-center">
          <WandSparkles className="mx-auto mb-3 h-7 w-7 text-gold" />
          <p className="text-xs leading-relaxed text-white/50">No planning, no prep. One tap = one new challenge from over 30 original prompts.</p>
        </section>
      }
    >
      <AnimatePresence mode="wait">
        {round.current && (
          <motion.div
            key={round.current.id}
            initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative min-h-[240px] rounded-2xl border border-neon/25 bg-gradient-to-br from-neon/15 via-violet/10 to-transparent p-7 sm:p-10"
          >
            <Sparkles className="absolute right-6 top-6 h-8 w-8 text-neon/25" />
            <span className="chip chip-active mb-5">{category}</span>
            <p className="font-display text-2xl font-semibold leading-snug sm:text-4xl">{round.current.text}</p>
            <div className="mt-8 flex items-center gap-2 text-xs text-white/35"><Zap className="h-3.5 w-3.5 text-gold" /> {round.current.intensity} intensity · Always optional</div>
          </motion.div>
        )}
      </AnimatePresence>
    </GameShell>
  )
}
