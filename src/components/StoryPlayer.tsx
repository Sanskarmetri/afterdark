import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, Bookmark, Check, ChevronRight, Flame, Heart, LockKeyhole,
  RotateCcw, Shield, Sparkles, UserPlus, WandSparkles,
} from 'lucide-react'
import { characterById } from '../data/characters'
import { statLabels, type Story, type StoryChoice, type StoryStats } from '../data/stories/types'
import { useProfile, type StoryHistoryEntry, type StorySave } from '../context/ProfileContext'

type Props = {
  story: Story
  backTo: string
  backLabel: string
}

const freshStats = (story: Story): StoryStats => ({ ...story.initialStats })

const clamp = (value: number) => Math.max(0, Math.min(100, value))

const toneStyles: Record<string, string> = {
  romantic: 'border-neon/30 hover:border-neon hover:bg-neon/10',
  bold: 'border-rose-400/30 hover:border-rose-300 hover:bg-rose-400/10',
  honest: 'border-gold/30 hover:border-gold hover:bg-gold/10',
  playful: 'border-violet/30 hover:border-violet hover:bg-violet/10',
  cautious: 'border-white/15 hover:border-white/40 hover:bg-white/5',
}

function initialSave(story: Story): StorySave {
  const now = Date.now()
  return {
    storyId: story.id,
    gameId: story.gameId,
    storyTitle: story.title,
    characterId: story.characterId,
    sceneId: story.start,
    stats: freshStats(story),
    flags: [],
    history: [],
    startedAt: now,
    updatedAt: now,
  }
}

export default function StoryPlayer({ story, backTo, backLabel }: Props) {
  const { profile, saveStory, recordPlay, recordChoice, openProfileDialog } = useProfile()
  const existing = profile?.saves[story.id]
  const [save, setSave] = useState<StorySave>(() => existing ?? initialSave(story))
  const [restartArmed, setRestartArmed] = useState(false)
  const saveRef = useRef(save)
  saveRef.current = save

  const scene = story.scenes[save.sceneId] ?? story.scenes[story.start]
  const character = characterById(scene.characterId ?? story.characterId)
  const portrait = character?.image ?? '/characters/aurora.jpg'
  const isEnding = Boolean(scene.ending)
  const progress = isEnding ? 100 : Math.min(96, ((save.history.length + 1) / 6) * 100)

  useEffect(() => {
    recordPlay({
      id: story.id,
      title: story.title,
      subtitle: story.gameTitle,
      path: `${window.location.pathname}${window.location.search}`,
      image: story.cover,
    })
    // Only record once per route entry; profile dedupes by id.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [story.id])

  useEffect(() => {
    if (!profile) return
    const stored = profile.saves[story.id]
    if (!stored) {
      saveStory(initialSave(story))
      return
    }
    if (stored.updatedAt > saveRef.current.updatedAt) setSave(stored)
    // Load the cloud-local copy only when the profile changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.id, story.id])

  const persist = (next: StorySave) => {
    setSave(next)
    if (profile) saveStory(next)
  }

  const goTo = (nextSceneId: string, stats: StoryStats, flags: string[], history: StoryHistoryEntry[]) => {
    const target = story.scenes[nextSceneId]
    if (!target) return
    const now = Date.now()
    const next: StorySave = {
      ...saveRef.current,
      sceneId: nextSceneId,
      stats,
      flags,
      history,
      updatedAt: now,
      endingId: target.ending?.id,
      endingTitle: target.ending?.title,
      completedAt: target.ending ? (saveRef.current.completedAt ?? now) : undefined,
    }
    persist(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const choose = (choice: StoryChoice) => {
    if (choice.requiresFlag && !save.flags.includes(choice.requiresFlag)) return
    if (choice.requiresNotFlag && save.flags.includes(choice.requiresNotFlag)) return
    const stats = { ...save.stats }
    Object.entries(choice.effects ?? {}).forEach(([key, value]) => {
      const statKey = key as keyof StoryStats
      stats[statKey] = clamp(stats[statKey] + (value ?? 0))
    })
    const flags = choice.flag ? Array.from(new Set([...save.flags, choice.flag])) : save.flags
    const history = [
      ...save.history,
      { sceneId: scene.id, title: scene.title, choice: choice.label, at: Date.now() },
    ]
    recordChoice()
    goTo(choice.next, stats, flags, history)
  }

  const advance = () => {
    if (!scene.next) return
    goTo(scene.next, save.stats, save.flags, save.history)
  }

  const restart = () => {
    if (!restartArmed) {
      setRestartArmed(true)
      window.setTimeout(() => setRestartArmed(false), 3500)
      return
    }
    const fresh = initialSave(story)
    setSave(fresh)
    setRestartArmed(false)
    if (profile) saveStory(fresh)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const availableChoices = useMemo(() => (scene.choices ?? []).map((choice) => ({
    choice,
    locked: Boolean(
      (choice.requiresFlag && !save.flags.includes(choice.requiresFlag)) ||
      (choice.requiresNotFlag && save.flags.includes(choice.requiresNotFlag)),
    ),
  })), [scene, save.flags])

  return (
    <div className="relative overflow-hidden pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img src={story.cover} alt="" className="h-full w-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/95 to-ink" />
        <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full opacity-20 blur-[140px]" style={{ background: story.accent }} />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <Link to={backTo} className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-neon">
            <ArrowLeft className="h-4 w-4" /> {backLabel}
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-white/45">
              {profile ? (
                profile.privacy.saveProgress
                  ? <><Bookmark className="mr-1 inline h-3 w-3 text-gold" /> Auto-saving to {profile.name}</>
                  : <><LockKeyhole className="mr-1 inline h-3 w-3 text-white/40" /> Saving turned off</>
              ) : 'Guest mode · not saved'}
            </span>
            {profile && !profile.privacy.saveProgress && (
              <Link to="/library" className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/55 hover:text-white">
                Turn saving on
              </Link>
            )}
            {!profile && (
              <button onClick={openProfileDialog} className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-gold hover:bg-gold/15">
                <UserPlus className="mr-1 inline h-3 w-3" /> Save progress
              </button>
            )}
          </div>
        </div>

        <div className="mb-6">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <span className="eyebrow">{story.gameTitle}</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/40">{story.subtitle}</span>
            {profile && (
              <>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold">Playing as {profile.persona.displayName}</span>
              </>
            )}
          </div>
          <h1 className="font-display text-4xl font-bold sm:text-6xl">{story.title}</h1>
          <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${story.accent}, #ff3d9a)` }} animate={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.article
                key={scene.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0e0817]/95 shadow-soft"
              >
                <div className="relative h-52 overflow-hidden sm:h-64">
                  <img src={scene.image} alt="" className="h-full w-full object-cover opacity-65" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0817] via-[#0e0817]/40 to-transparent" />
                  <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${story.accent}, #ff3d9a)` }} />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                      <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 backdrop-blur">{scene.chapter}</span>
                      <span>{scene.location}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold sm:text-4xl">{scene.title}</h2>
                  </div>
                </div>

                <div className="p-5 sm:p-8">
                  <div className="space-y-4 text-[15px] leading-relaxed text-white/75">
                    {scene.narration.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>

                  {scene.dialogue && scene.dialogue.length > 0 && (
                    <div className="mt-7 flex gap-4">
                      {character && (
                        <Link to={`/characters/${character.id}`} className="shrink-0">
                          <img src={character.image} alt={character.name} className="h-14 w-14 rounded-2xl object-cover ring-1 ring-white/15 sm:h-16 sm:w-16" />
                        </Link>
                      )}
                      <div className="min-w-0 flex-1 space-y-3">
                        {scene.dialogue.map((line) => (
                          <div key={`${line.speaker}-${line.text}`} className={`rounded-2xl border px-4 py-3 ${line.speaker === 'You' ? 'border-white/10 bg-white/[0.035]' : 'border-white/10 bg-black/25'}`}>
                            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-neon">{line.speaker}</p>
                            <p className="text-sm leading-relaxed text-white/80">{line.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {isEnding && scene.ending ? (
                    <div className="mt-8 rounded-[24px] border border-gold/25 bg-gradient-to-br from-gold/10 via-transparent to-neon/5 p-6 sm:p-8">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-gold"><WandSparkles className="h-5 w-5" /></span>
                        <div>
                          <p className="eyebrow">Ending unlocked</p>
                          <h3 className="font-display text-2xl font-bold">{scene.ending.title}</h3>
                        </div>
                      </div>
                      <p className="font-serif text-lg italic text-gold/90">{scene.ending.subtitle}</p>
                      <p className="mt-4 text-sm leading-relaxed text-white/65">{scene.ending.description}</p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button className="btn-primary" onClick={restart}>
                          <RotateCcw className="h-4 w-4" /> {restartArmed ? 'Confirm replay' : 'Replay this route'}
                        </button>
                        <Link to={backTo} className="btn-ghost"><ArrowLeft className="h-4 w-4" /> Back to {backLabel.toLowerCase()}</Link>
                        {!profile && <button className="btn-ghost" onClick={openProfileDialog}><UserPlus className="h-4 w-4" /> Save endings</button>}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-8 space-y-3">
                      <p className="eyebrow">What do you do?</p>
                      {availableChoices.map(({ choice, locked }) => (
                        <button
                          key={choice.id}
                          onClick={() => choose(choice)}
                          disabled={locked}
                          className={`group flex w-full items-start justify-between gap-4 rounded-2xl border bg-white/[0.02] p-4 text-left transition ${toneStyles[choice.tone ?? 'cautious']} ${locked ? 'cursor-not-allowed opacity-35' : ''}`}
                        >
                          <span>
                            <span className="block font-display text-base font-semibold text-white">{choice.label}</span>
                            {choice.hint && <span className="mt-1 block text-xs text-white/45">{choice.hint}</span>}
                          </span>
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/25 text-white/55 transition group-hover:border-white/35 group-hover:text-white">
                            {locked ? <LockKeyhole className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                          </span>
                        </button>
                      ))}
                      {scene.next && (
                        <button onClick={advance} className="btn-primary w-full sm:w-auto">
                          Continue <ArrowRight className="h-4 w-4" />
                        </button>
                      )}
                      {!scene.next && !scene.choices?.length && (
                        <p className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/55">This scene has no exit. Restart the route below.</p>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4">
              <div className="flex items-center gap-2 text-xs text-white/40">
                <Shield className="h-4 w-4 text-gold" /> All characters are 21+. Every romantic beat is consensual and non-explicit.
              </div>
              <button onClick={restart} className="text-xs font-bold text-white/45 hover:text-neon">
                <RotateCcw className="mr-1 inline h-3 w-3" /> {restartArmed ? 'Tap again to restart' : 'Restart route'}
              </button>
            </div>
          </div>

          <aside className="space-y-4">
            {character && (
              <section className="glass rounded-[24px] p-5">
                <div className="flex items-center gap-3">
                  <img src={portrait} alt={character.name} className="h-16 w-16 rounded-2xl object-cover" />
                  <div className="min-w-0">
                    <p className="eyebrow mb-1">With</p>
                    <Link to={`/characters/${character.id}`} className="font-display text-lg font-bold hover:text-neon">{character.name}</Link>
                    <p className="truncate text-xs text-white/45">{character.personality}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  {(Object.keys(statLabels) as (keyof StoryStats)[]).map((key) => {
                    const Icon = key === 'affection' ? Heart : key === 'trust' ? Shield : key === 'tension' ? Flame : Sparkles
                    return (
                      <div key={key}>
                        <div className="mb-1 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/45">
                          <span className="flex items-center gap-1.5"><Icon className="h-3 w-3" /> {statLabels[key]}</span>
                          <span className="text-white/65">{save.stats[key]}</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div className="h-full rounded-full" style={{ background: key === 'tension' ? '#ff7a59' : key === 'trust' ? '#e8c47a' : '#ff4f87' }} animate={{ width: `${save.stats[key]}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}

            <section className="glass rounded-[24px] p-5">
              <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-bold">
                <Bookmark className="h-4 w-4 text-gold" /> Route memory
              </h3>
              {save.history.length === 0 ? (
                <p className="text-xs leading-relaxed text-white/40">Your choices will appear here. They shape which ending you reach.</p>
              ) : (
                <ol className="space-y-3">
                  {save.history.slice(-5).reverse().map((entry, index) => (
                    <li key={`${entry.at}-${index}`} className="flex gap-2.5 text-xs">
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-neon/15 text-neon"><Check className="h-2.5 w-2.5" /></span>
                      <span className="text-white/50"><span className="block font-semibold text-white/70">{entry.title}</span>{entry.choice}</span>
                    </li>
                  ))}
                </ol>
              )}
              {save.flags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {save.flags.map((flag) => (
                    <span key={flag} className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white/40">
                      {flag.replace(/-/g, ' ')}
                    </span>
                  ))}
                </div>
              )}
            </section>

            <section className="glass rounded-[24px] p-5">
              <h3 className="mb-2 font-display text-sm font-bold">Content notes</h3>
              <p className="text-xs leading-relaxed text-white/50">{story.contentNotes.join(' · ')}</p>
              <p className="mt-3 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/35">
                You can stop or restart at any point. No choice forces physical contact. Characters are fictional adults aged 21+.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}
