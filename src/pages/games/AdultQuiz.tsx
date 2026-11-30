import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Brain, Check, Trophy, RotateCcw } from 'lucide-react'
import GameShell from '../../components/GameShell'
import { useGameRound } from '../../hooks/useGameRound'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { partyQuiz, compatibilityQuiz, quizCategories, quizResults } from '../../data/content'
import { gameBySlug } from '../../data/games'
import type { Difficulty } from '../../data/games'

const meta = gameBySlug('adult-quiz')!
const QUESTIONS_PER_QUIZ = 5

export default function AdultQuiz() {
  const [category, setCategory] = useLocalStorage('ad-quiz-category', quizCategories[0])
  const [intensity, setIntensity] = useLocalStorage<Difficulty>('ad-quiz-intensity', 'Light')
  const [answers, setAnswers] = useState<{ score: number; archetype?: string }[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const isParty = category === 'Party personality'
  const pool = isParty ? partyQuiz : compatibilityQuiz
  const round = useGameRound(pool, category, intensity)
  const finished = answers.length >= QUESTIONS_PER_QUIZ
  const score = answers.reduce((sum, a) => sum + a.score, 0)

  const reset = () => { setAnswers([]); setSelected(null); round.restart() }
  const changeCategory = (c: string) => { setCategory(c); reset() }
  const answer = (i: number) => {
    if (selected !== null || !round.current || finished) return
    setSelected(i)
    setAnswers([...answers, round.current.options[i]])
  }
  const next = () => {
    if (finished) { reset(); return }
    setSelected(null)
    round.next()
  }

  const tally = answers.reduce<Record<string, number>>((acc, a) => {
    if (a.archetype) acc[a.archetype] = (acc[a.archetype] ?? 0) + 1
    return acc
  }, {})
  const winner = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'The Firestarter'
  const result = quizResults[winner] ?? quizResults['The Firestarter']
  const percent = Math.min(100, Math.round((score / (QUESTIONS_PER_QUIZ * 3)) * 100))

  return (
    <GameShell
      meta={meta}
      categories={quizCategories}
      category={category}
      onCategory={changeCategory}
      intensity={intensity}
      onIntensity={(d) => { setIntensity(d); reset() }}
      instructions="Answer five quick questions. The party quiz reveals your after-dark archetype; the compatibility quiz gives two people a playful, entirely unscientific sync score."
      onNext={next}
      onSkip={() => { if (!finished) { setSelected(null); round.skip() } }}
      onRestart={reset}
      rounds={answers.length}
      skips={round.skips}
      score={finished ? (isParty ? undefined : percent) : undefined}
      scoreLabel={isParty ? 'Archetype' : 'Sync score'}
      nextLabel={finished ? 'Retake quiz' : 'Next question'}
      promptLabel={finished ? 'Your result' : `Question ${answers.length + 1} of ${QUESTIONS_PER_QUIZ}`}
      extraControls={
        <section className="glass rounded-2xl p-5">
          <div className="mb-2 flex items-center gap-2 text-gold"><Brain className="h-5 w-5" /><span className="font-display text-sm font-bold">Unscientific, on purpose</span></div>
          <p className="text-xs leading-relaxed text-white/50">There are no right answers here. Pick the option that feels most like you — or like the two of you together.</p>
        </section>
      }
    >
      <AnimatePresence mode="wait">
        {finished ? (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 via-neon/10 to-transparent p-8 text-center sm:p-10">
            <Trophy className="mx-auto mb-4 h-10 w-10 text-gold" />
            <p className="eyebrow mb-2">{isParty ? 'Your after-dark archetype' : 'Your compatibility result'}</p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">{isParty ? result.title : `${percent}% in sync`}</h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/60">{isParty ? result.text : percent > 75 ? 'You finish each other’s sentences. Suspiciously good.' : percent > 45 ? 'A strong match with just enough friction to keep things interesting.' : 'Opposites attract — or you just need a better snack playlist.'}</p>
            <button className="btn-ghost mt-7" onClick={reset}><RotateCcw className="h-4 w-4" /> Take it again</button>
          </motion.div>
        ) : round.current ? (
          <motion.div key={round.current.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>
            <div className="mb-5 flex items-center gap-2">
              {Array.from({ length: QUESTIONS_PER_QUIZ }).map((_, i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full ${i < answers.length ? 'bg-gradient-to-r from-neon to-violet' : 'bg-white/10'}`} />
              ))}
            </div>
            <p className="font-display text-2xl font-semibold leading-snug sm:text-3xl">{round.current.text}</p>
            <div className="mt-7 space-y-3">
              {round.current.options.map((option, i) => (
                <button
                  key={option.label}
                  onClick={() => answer(i)}
                  disabled={selected !== null}
                  className={`flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left text-sm font-semibold transition ${
                    selected === i ? 'border-neon bg-neon/15 text-white shadow-glow' : 'border-white/10 bg-white/[0.04] text-white/65 hover:border-neon/40 hover:text-white'
                  } ${selected !== null && selected !== i ? 'opacity-35' : ''}`}
                >
                  {option.label}{selected === i && <Check className="h-4 w-4 text-neon" />}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </GameShell>
  )
}
