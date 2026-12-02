import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Accessibility, ArrowLeft, ArrowRight, Bookmark, Check, Heart, Info, LockKeyhole, Maximize2,
  MessageCircle, Play, RotateCcw, ShieldCheck, Sparkles, Star, UserRound, Wind, X,
} from 'lucide-react'
import { characterById, characters } from '../data/characters'
import { outfits, resolveOutfit } from '../data/outfits'
import { periodActivitySentence } from '../data/dayCycle'
import { useProfile } from '../context/ProfileContext'
import { useTimeOfDay } from '../context/TimeOfDayContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import type { CharacterPose } from '../components/character/CharacterModel'

const CharacterStage = lazy(() => import('../components/character/CharacterStage'))

const poses: { id: CharacterPose; label: string }[] = [
  { id: 'idle', label: 'Idle' },
  { id: 'wave', label: 'Wave' },
  { id: 'dance', label: 'Dance' },
  { id: 'walk', label: 'Walk' },
  { id: 'run', label: 'Run' },
  { id: 'turn', label: 'Turn' },
  { id: 'sit', label: 'Sit' },
]

const interactionLabels = [
  { id: 'hello', label: 'Say hello' },
  { id: 'compliment', label: 'Compliment' },
  { id: 'flirt', label: 'Flirt' },
  { id: 'day', label: 'Ask about their day' },
  { id: 'boundaries', label: 'Ask about boundaries' },
]

export default function CharacterDetail() {
  const { id } = useParams()
  const character = id ? characterById(id) : undefined
  const { profile, toggleFavorite, openProfileDialog, setOutfit, markDiscovered } = useProfile()
  const { period, profile: timeProfile } = useTimeOfDay()
  const { reduced, toggle } = useReducedMotion()
  const [pose, setPose] = useState<CharacterPose>('idle')
  const [outfitId, setOutfitId] = useState('signature')
  const [flash, setFlash] = useState(false)
  const [bubble, setBubble] = useState<string | null>(null)
  const [interactionOpen, setInteractionOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const baseOutfit = outfits.find((outfit) => outfit.id === outfitId) ?? outfits[0]
  const styled = character
    ? resolveOutfit(character, baseOutfit, period)
    : { outfit: baseOutfit, timeAware: false }
  const selectedOutfit = styled.outfit
  const unlockedCount = profile?.achievements.length ?? 0
  const favorite = character ? profile?.favorites.includes(character.id) ?? false : false

  useEffect(() => {
    if (!character) return
    markDiscovered(character.id)
    const saved = profile?.outfits[character.id]
    setOutfitId(saved ?? 'signature')
    setPose('idle')
    setBubble(null)
    // Reload only when the character or account changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character?.id, profile?.id])

  useEffect(() => {
    if (!['wave', 'dance', 'run', 'walk', 'turn'].includes(pose)) return
    const timer = window.setTimeout(() => setPose('idle'), pose === 'turn' ? 2600 : 3800)
    return () => window.clearTimeout(timer)
  }, [pose])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProfileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const storyLinks = useMemo(() => {
    if (!character) return []
    const links = [
      { label: 'Dating Simulator', to: '/after-hours/dating-simulator', show: ['aurora', 'sienna', 'dorian', 'jace'].includes(character.id) },
      { label: 'Secret Desires', to: '/after-hours/secret-desires', show: ['elena', 'adrian'].includes(character.id) },
      { label: 'Fantasy Romance', to: '/after-hours/fantasy-romance', show: ['kai', 'aurora'].includes(character.id) },
      { label: 'Midnight Stories', to: '/after-hours/midnight-stories', show: ['sienna', 'rowan'].includes(character.id) },
      { label: 'Virtual Companion', to: '/after-hours/virtual-companion', show: true },
    ]
    return links.filter((link) => link.show)
  }, [character])

  if (!character) return <Navigate to="/characters" replace />

  const chooseOutfit = (nextId: string) => {
    const next = outfits.find((outfit) => outfit.id === nextId)
    if (!next) return
    if (!profile && nextId !== 'signature') {
      openProfileDialog()
      return
    }
    if (unlockedCount < next.requirement.achievements) return
    if (nextId === outfitId) return
    if (profile) setOutfit(character.id, nextId)
    setOutfitId(nextId)
    setFlash(true)
    window.setTimeout(() => setFlash(false), 850)
    setPose('turn')
    setBubble(nextId === 'signature' ? 'Back to my signature look.' : `${next.name}. I had a feeling you would choose this one.`)
  }

  const interact = (kind: string) => {
    const timeGreeting = {
      morning: 'You are up early. I like the version of you that exists before the day gets noisy.',
      afternoon: 'Middle of the day and you still found me. That is either excellent planning or a very good impulse.',
      evening: 'Perfect timing. The light is about to do something worth watching.',
      night: 'There you are. The night always gets more honest after ten.',
    }[period]
    const lines: Record<string, string[]> = {
      hello: [
        timeGreeting,
        `There you are. I was beginning to think the night had better plans for you.`,
        `You came back. I am choosing not to look too pleased about it.`,
      ],
      compliment: [
        `Careful. I am easily flattered and terribly good at holding a grudge.`,
        `You say that like I have not already decided to make this difficult for both of us.`,
      ],
      flirt: [
        `Bold. I like bold. It saves so much time.`,
        `If that was an invitation, ${profile?.persona.displayName ?? 'you'}, you should know I rarely decline a good one.`,
      ],
      day: [
        periodActivitySentence(character, period),
        `Long, strange, and improved by the last ten seconds. Ask me again in person.`,
        `I have been thinking about ${character.likes[0].toLowerCase()} and how much better it would be shared.`,
      ],
      boundaries: [
        character.boundaries,
        `Simple: ask first, mean the answer, and do not make me repeat myself.`,
      ],
    }
    const options = lines[kind] ?? lines.hello
    setBubble(options[Math.floor(Math.random() * options.length)])
    setInteractionOpen(true)
    if (kind === 'compliment') setPose('wave')
    if (kind === 'flirt') setPose('dance')
    if (kind === 'hello') setPose('wave')
  }

  return (
    <div className="relative overflow-hidden pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img src={character.scene} alt="" className="h-full w-full object-cover opacity-10" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${timeProfile.sky.from}66, #08060d 55%, #08060d)` }} />
        <div className="absolute right-0 top-20 h-96 w-96 rounded-full opacity-25 blur-[130px]" style={{ background: timeProfile.sky.glow }} />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <Link to="/characters" className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-neon">
            <ArrowLeft className="h-4 w-4" /> Character gallery
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className={`rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${reduced ? 'border-gold/40 bg-gold/10 text-gold' : 'border-white/10 bg-white/5 text-white/45'}`}
            >
              <Accessibility className="mr-1 inline h-3 w-3" /> Reduced motion {reduced ? 'on' : 'off'}
            </button>
            <button
              onClick={() => {
                if (!profile) openProfileDialog()
                else toggleFavorite(character.id)
              }}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${favorite ? 'border-neon/50 bg-neon/15 text-neon' : 'border-white/10 bg-white/5 text-white/50 hover:text-white'}`}
            >
              <Heart className={`h-3.5 w-3.5 ${favorite ? 'fill-neon' : ''}`} /> {favorite ? 'Favourited' : 'Favourite'}
            </button>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="mb-2 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              <span className="h-2 w-2 rounded-full" style={{ background: character.palette.accent }} />
              {character.personality} · {character.age} · 21+
            </div>
            <h1 className="font-display text-5xl font-bold sm:text-7xl">{character.name}</h1>
            <p className="mt-2 text-sm text-white/50">{character.role}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span
                className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/65"
                data-testid="character-period"
                data-period={period}
              >
                {timeProfile.label} · {timeProfile.environment[0]}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-semibold text-white/45">
                {styled.timeAware ? `Time look: ${selectedOutfit.name}` : `Wearing: ${selectedOutfit.name}`}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-white/35">Compatibility</p>
              <p className="font-display text-2xl font-bold text-white">{character.compatibility}%</p>
            </div>
            <div className="h-9 w-px bg-white/10" />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-white/35">Moods</p>
              <p className="font-display text-2xl font-bold text-white">4</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
          <div className="space-y-4">
            <div className="relative">
              <Suspense fallback={<div className="flex h-[560px] items-center justify-center rounded-[26px] border border-white/10 bg-[#08050d] text-sm text-white/40">Loading the Alive stage…</div>}>
                <CharacterStage
                  character={character}
                  outfit={selectedOutfit}
                  pose={pose}
                  reducedMotion={reduced}
                  period={period}
                  activity={periodActivitySentence(character, period)}
                  onInteract={() => setInteractionOpen((value) => !value)}
                  onOpenProfile={() => setProfileOpen(true)}
                  className="h-[500px] sm:h-[600px]"
                />
              </Suspense>

              <AnimatePresence>
                {bubble && (
                  <motion.div
                    key={bubble}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="pointer-events-none absolute inset-x-6 top-16 z-30 mx-auto max-w-md rounded-2xl border border-white/15 bg-black/70 px-4 py-3 text-center text-sm leading-relaxed text-white/85 shadow-soft backdrop-blur-md sm:inset-x-16"
                  >
                    <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-neon">{character.name.split(' ')[0]}</span>
                    {bubble}
                  </motion.div>
                )}
              </AnimatePresence>

              {flash && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.7, 0] }}
                  transition={{ duration: 0.8 }}
                  className="pointer-events-none absolute inset-0 z-30 rounded-[26px]"
                  style={{ background: `radial-gradient(circle, ${character.palette.accent}55, transparent 65%)` }}
                />
              )}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {poses.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setPose(item.id)}
                      className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition ${pose === item.id ? 'bg-white text-ink' : 'border border-white/10 bg-white/[0.03] text-white/50 hover:text-white'}`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setProfileOpen(true)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/50 hover:text-white"
                >
                  <Maximize2 className="mr-1 inline h-3 w-3" /> Full profile
                </button>
              </div>
              <p className="mt-3 flex items-center gap-2 text-[11px] text-white/35">
                <Wind className="h-3.5 w-3.5 text-gold" /> Move your cursor over the stage — the eyes and head track you. Click to interact. Double-click for the full profile.
              </p>
            </div>

            <AnimatePresence>
              {interactionOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-2xl border border-neon/20 bg-gradient-to-br from-neon/10 to-transparent p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <MessageCircle className="h-4 w-4 text-neon" />
                      <p className="font-display text-sm font-bold">Interaction panel</p>
                      <span className="ml-auto text-[9px] font-bold uppercase tracking-widest text-white/30">Scripted live reactions</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {interactionLabels.map((item) => (
                        <button key={item.id} onClick={() => interact(item.id)} className="rounded-full border border-white/15 bg-black/25 px-3 py-2 text-xs font-semibold text-white/70 hover:border-neon/50 hover:text-white">
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            <section className="glass rounded-[24px] p-6">
              <p className="font-serif text-xl italic leading-relaxed text-white/80">{character.quote}</p>
              <p className="mt-5 text-sm leading-relaxed text-white/55">{character.bio}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {character.traits.map((trait) => (
                  <span key={trait} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/55">{trait}</span>
                ))}
              </div>
              <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 text-xs sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-white/35">Style</p>
                  <p className="leading-relaxed text-white/60">{character.style}</p>
                </div>
                <div>
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-white/35">Likes</p>
                  <p className="leading-relaxed text-white/60">{character.likes.join(' · ')}</p>
                </div>
              </div>
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-gold/15 bg-gold/[0.05] p-3 text-[11px] leading-relaxed text-white/55">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" /> {character.boundaries}
              </div>
            </section>

            <section className="glass rounded-[24px] p-6" data-testid="character-activity">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold">Right now · {timeProfile.label}</h2>
                <span className="text-[9px] font-bold uppercase tracking-widest text-white/35">{timeProfile.clockRange}</span>
              </div>
              <p className="text-sm leading-relaxed text-white/65">{periodActivitySentence(character, period)}</p>
              <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 text-xs sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-white/35">Expression</p>
                  <p className="leading-relaxed text-white/55">{timeProfile.expression}</p>
                </div>
                <div>
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-white/35">Behaviour</p>
                  <p className="leading-relaxed text-white/55">{timeProfile.behaviour}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {timeProfile.environment.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white/40">{item}</span>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-2 text-[10px] text-white/30">
                <Sparkles className="h-3 w-3 text-gold" /> Styling and lighting follow your local clock, automatically.
              </p>
            </section>

            <section className="glass rounded-[24px] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold">Outfit collection</h2>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/35">{unlockedCount} achievements</span>
              </div>
              <p className="mb-3 text-[10px] leading-relaxed text-white/40">
                {styled.timeAware
                  ? `Signature is currently styled as ${selectedOutfit.name}. Choose another look to keep it on at every hour.`
                  : `${selectedOutfit.name} is pinned. Switch back to Signature to let the world clock dress them.`}
              </p>
              <div className="space-y-2">
                {outfits.map((outfit) => {
                  const locked = unlockedCount < outfit.requirement.achievements
                  const active = outfit.id === outfitId
                  return (
                    <button
                      key={outfit.id}
                      onClick={() => chooseOutfit(outfit.id)}
                      disabled={locked}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                        active ? 'border-neon/50 bg-neon/10' : locked ? 'cursor-not-allowed border-white/[0.06] bg-white/[0.015] opacity-50' : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10" style={{ background: `linear-gradient(135deg, ${outfit.primary}, ${outfit.secondary})` }}>
                        {active ? <Check className="h-4 w-4 text-white" /> : locked ? <LockKeyhole className="h-3.5 w-3.5 text-white/70" /> : <Sparkles className="h-3.5 w-3.5 text-white/70" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-sm font-bold text-white">{outfit.name}</span>
                        <span className="block truncate text-[10px] text-white/40">{locked ? outfit.requirement.label : outfit.description}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
              {!profile && (
                <button onClick={openProfileDialog} className="btn-gold mt-4 w-full text-sm">Create profile to unlock outfits</button>
              )}
            </section>

            <section className="glass rounded-[24px] p-6">
              <h2 className="mb-3 font-display text-sm font-bold">Appears in</h2>
              <div className="space-y-2">
                {storyLinks.map((link) => (
                  <Link key={link.label} to={link.to} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 text-sm text-white/65 hover:border-neon/40 hover:text-white">
                    {link.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
              {profile && Object.values(profile.saves).some((save) => save.characterId === character.id) && (
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/35"><Bookmark className="h-3 w-3 text-gold" /> Your history</p>
                  {Object.values(profile.saves).filter((save) => save.characterId === character.id).slice(0, 3).map((save) => (
                    <p key={save.storyId} className="text-xs text-white/45">{save.storyTitle} · {save.endingTitle ? `“${save.endingTitle}”` : `${save.history.length} choices`}</p>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.025] px-6 py-5">
          <p className="text-sm text-white/50">Want a different energy? Meet the rest of the cast.</p>
          <div className="flex flex-wrap gap-2">
            {characters.filter((item) => item.id !== character.id).slice(0, 4).map((item) => (
              <Link key={item.id} to={`/characters/${item.id}`} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1 pr-3 text-xs font-semibold text-white/60 hover:border-neon/40 hover:text-white">
                <img src={item.image} alt="" className="h-7 w-7 rounded-full object-cover" /> {item.name.split(' ')[0]}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {profileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] overflow-y-auto bg-black/85 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${character.name} full profile`}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setProfileOpen(false) }}
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              className="mx-auto grid min-h-[calc(100vh-48px)] max-w-6xl overflow-hidden rounded-[28px] border border-white/15 bg-[#0c0713] lg:grid-cols-[0.95fr_1.05fr]"
            >
              <div className="relative min-h-[420px]">
                <img src={character.image} alt={character.name} className="absolute inset-0 h-full w-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0713] via-transparent to-black/30 lg:bg-gradient-to-r" />
                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/70 backdrop-blur">
                  Adult character · {character.age}
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="eyebrow mb-2">Full profile</p>
                  <h2 className="font-display text-4xl font-bold sm:text-6xl">{character.name}</h2>
                  <p className="mt-1 text-sm text-white/60">{character.role}</p>
                </div>
              </div>
              <div className="relative p-6 sm:p-9">
                <button onClick={() => setProfileOpen(false)} className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/60 hover:text-white" aria-label="Close full profile">
                  <X className="h-4 w-4" />
                </button>
                <div className="mt-8 lg:mt-4">
                  <div className="mb-5 flex flex-wrap gap-2">
                    {character.traits.map((trait) => (
                      <span key={trait} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/55">{trait}</span>
                    ))}
                  </div>
                  <p className="font-serif text-2xl italic leading-relaxed text-gold/90">{character.quote}</p>
                  <p className="mt-5 text-sm leading-relaxed text-white/60">{character.bio}</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="mb-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-white/35"><Star className="h-3 w-3 text-gold" /> Personality</p>
                      <p className="text-sm text-white/65">{character.personality}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="mb-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-white/35"><Heart className="h-3 w-3 text-neon" /> Compatibility</p>
                      <p className="text-sm text-white/65">{character.compatibility}%</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="mb-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-white/35"><UserRound className="h-3 w-3 text-violet" /> Style</p>
                      <p className="text-sm text-white/65">{character.style}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="mb-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-white/35"><Info className="h-3 w-3 text-gold" /> Likes</p>
                      <p className="text-sm text-white/65">{character.likes.join(', ')}</p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl border border-gold/15 bg-gold/[0.05] p-4 text-xs leading-relaxed text-white/55">
                    <ShieldCheck className="mr-1 inline h-4 w-4 text-gold" /> {character.boundaries}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button onClick={() => { setProfileOpen(false); setPose('wave') }} className="btn-primary"><Play className="h-4 w-4 fill-white" /> Wave at them</button>
                    <button onClick={() => setProfileOpen(false)} className="btn-ghost"><RotateCcw className="h-4 w-4" /> Back to stage</button>
                  </div>
                  <p className="mt-5 flex items-center gap-2 text-[10px] text-white/30"><Sparkles className="h-3 w-3" /> Fictional adult · 21+ · all interactions consensual</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
