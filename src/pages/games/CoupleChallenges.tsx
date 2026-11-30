import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Check, HeartHandshake } from 'lucide-react'
import GameShell from '../../components/GameShell'
import { useGameRound } from '../../hooks/useGameRound'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { coupleCategories, coupleQuiz, compatibilityQuiz, romanticQuestions } from '../../data/content'
import { gameBySlug } from '../../data/games'
import type { Difficulty } from '../../data/games'

const meta = gameBySlug('couple-challenges')!
const quizModes = ['Relationship quiz', 'Compatibility test']

export default function CoupleChallenges() {
  const [category, setCategory] = useLocalStorage('ad-couple-category', coupleCategories[0])
  const [intensity, setIntensity] = useLocalStorage<Difficulty>('ad-couple-intensity', 'Light')
  const [score, setScore] = useLocalStorage('ad-couple-score', 0)
  const [selected, setSelected] = useState<number | null>(null)
  const isQuiz = quizModes.includes(category)
  const quizPool = isQuiz ? (category === 'Relationship quiz' ? coupleQuiz : compatibilityQuiz) : coupleQuiz
  const promptPool = romanticQuestions.filter((p) => p.category === category)
  const quizRound = useGameRound(quizPool, isQuiz ? category : 'Relationship quiz', intensity)
  const promptRound = useGameRound(promptPool.length ? promptPool : romanticQuestions, category, intensity)
  const round = isQuiz ? quizRound : promptRound
  const currentQuiz = isQuiz ? quizRound.current : null

  const changeCategory = (c: string) => { setCategory(c); setScore(0); setSelected(null) }
  const answer = (i: number) => {
    if (selected !== null || !currentQuiz) return
    setSelected(i)
    setScore(score + (currentQuiz.options[i]?.score ?? 0))
  }
  const next = () => { setSelected(null); round.next() }
  const restart = () => { setScore(0); setSelected(null); round.restart() }
  const verdict = score >= 15 ? 'You two are alarmingly in sync.' : score >= 10 ? 'A solid match with room for surprises.' : 'Different rhythms — which makes for better stories.'

  return (
    <GameShell
      meta={meta}
      categories={coupleCategories}
      category={category}
      onCategory={changeCategory}
      intensity={intensity}
      onIntensity={setIntensity}
      instructions="For quizzes, both partners answer separately and compare — there are no wrong answers, only interesting ones. For questions and challenges, take turns and keep it kind."
      onNext={next}
      onSkip={() => { setSelected(null); round.skip() }}
      onRestart={restart}
      rounds={round.rounds}
      skips={round.skips}
      score={score}
      scoreLabel="Connection points"
      nextLabel={isQuiz ? 'Next question' : 'Next prompt'}
      currentPlayer=""
      promptLabel={category}
      extraControls={
        <section className="glass rounded-2xl p-5">
          <div className="mb-3 flex items-center gap-2 text-gold"><HeartHandshake className="h-5 w-5" /><span className="font-display font-bold text-sm">For two, not for show</span></div>
          <p className="text-xs leading-relaxed text-white/50">These prompts are private by default. Share only what you both want to share. Compatibility results are playful, not scientific.</p>
          {isQuiz && selected !== null && <div className="mt-4 rounded-xl border border-gold/30 bg-gold/10 p-3 text-xs text-gold">{verdict}</div>}
        </section>
      }
    >
      <AnimatePresence mode="wait">
        {isQuiz && currentQuiz ? (
          <motion.div key={currentQuiz.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>
            <p className="font-display text-2xl font-semibold leading-snug sm:text-3xl">{currentQuiz.text}</p>
            <div className="mt-7 space-y-3">
              {currentQuiz.options.map((option, i) => (
                <button
                  key={option.label}
                  onClick={() => answer(i)}
                  disabled={selected !== null}
                  className={`flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left text-sm font-semibold transition ${
                    selected === i ? 'border-neon bg-neon/15 text-white shadow-glow' : 'border-white/10 bg-white/[0.04] text-white/65 hover:border-neon/40 hover:text-white'
                  } ${selected !== null && selected !== i ? 'opacity-35' : ''}`}
                >
                  {option.label}
                  {selected === i && <Check className="h-4 w-4 text-neon" />}
                </button>
              ))}
            </div>
          </motion.div>
        ) : !isQuiz && round.current ? (
          <motion.div key={round.current.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>
            <Heart className="mb-5 h-8 w-8 text-neon" />
            <p className="font-display text-2xl font-semibold leading-snug sm:text-4xl">{round.current.text}</p>
            <p className="mt-8 text-xs text-white/35">{category} · {round.current.intensity} intensity</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </GameShell>
  )
}
