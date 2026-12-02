import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, Bookmark, Check, Compass, MapPin, ShieldCheck, Sparkles, UserRound, WandSparkles,
} from 'lucide-react'
import { fantasyStories } from '../../data/stories'
import { characterById } from '../../data/characters'
import StoryPlayer from '../../components/StoryPlayer'
import { useProfile } from '../../context/ProfileContext'

const fade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] as const } },
}

export default function FantasyRomance() {
  const [params] = useSearchParams()
  const route = params.get('route')
  const story = fantasyStories.find((item) => item.characterId === route)
  const { profile, openProfileDialog } = useProfile()

  if (story) {
    return <StoryPlayer story={story} backTo="/after-hours/fantasy-romance" backLabel="Fantasy Romance routes" />
  }

  const sanctumUnlocked = fantasyStories.some((item) => {
    const save = profile?.saves[item.id]
    return Boolean(save?.completedAt || save?.history.some((entry) => entry.sceneId === 'f3' || entry.sceneId === 'm3'))
  })

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img src="/scenes/enchanted-forest.jpg" alt="" className="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#2b7f78]/30 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <Link to="/after-hours" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-neon">
            <ArrowLeft className="h-4 w-4" /> All After Hours experiences
          </Link>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="chip chip-active">Fantasy romance</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/45">2 routes · 6 endings</span>
                <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gold">Custom persona</span>
              </div>
              <h1 className="font-display text-5xl font-bold leading-[0.95] sm:text-7xl">
                A crown made<br /><span className="gradient-text">of borrowed light.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
                Choose the cursed Ember Knight or the endangered Moon Queen. Customise your persona, unlock the Moonlit
                Sanctum and decide how much of your own heart belongs to the realm.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5 backdrop-blur">
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40"><UserRound className="h-3.5 w-3.5 text-gold" /> Your persona</p>
              {profile ? (
                <>
                  <p className="font-display text-2xl font-bold">{profile.persona.displayName}</p>
                  <p className="mt-1 text-sm text-white/45">{profile.persona.pronouns} · {profile.persona.vibe}</p>
                  <Link to="/library" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-neon">Customise persona <ArrowRight className="h-3.5 w-3.5" /></Link>
                </>
              ) : (
                <>
                  <p className="font-display text-xl font-bold">Traveller</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">A local profile lets you name your persona and save the realm you choose.</p>
                  <button onClick={openProfileDialog} className="btn-gold mt-4 text-sm">Create local profile</button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-7">
          <p className="eyebrow mb-2">Choose your realm</p>
          <h2 className="font-display text-3xl font-bold sm:text-5xl">Two ways to be changed.</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {fantasyStories.map((item, index) => {
            const character = characterById(item.characterId)
            if (!character) return null
            const save = profile?.saves[item.id]
            return (
              <motion.div key={item.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} transition={{ delay: index * 0.08 }}>
                <Link to={`?route=${character.id}`} className="group relative block h-[560px] overflow-hidden rounded-[28px] border border-white/10">
                  <img src={index === 0 ? '/characters/kai.jpg' : '/characters/aurora.jpg'} alt={`${character.name}, fictional adult character`} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-0 opacity-30 mix-blend-screen" style={{ background: `radial-gradient(circle at 70% 15%, ${character.palette.accent}66, transparent 55%)` }} />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur">{index === 0 ? 'The Ember Knight' : 'The Moon Queen'}</span>
                    {save && <span className="rounded-full border border-gold/30 bg-gold/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur">{save.completedAt ? <><Check className="mr-1 inline h-3 w-3" />Ending found</> : <><Bookmark className="mr-1 inline h-3 w-3" />In progress</>}</span>}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{item.title} · {character.age}</p>
                    <h3 className="font-display text-4xl font-bold">{character.name}</h3>
                    <p className="mt-1 text-sm text-white/55">{character.role}</p>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/60">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.contentNotes.map((note) => <span key={note} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-white/45">{note}</span>)}
                    </div>
                    <span className="btn-primary mt-5 !px-5 !py-2.5 text-sm">{save ? (save.completedAt ? 'Replay route' : 'Continue route') : 'Enter the realm'} <ArrowRight className="h-4 w-4" /></span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="neu rounded-[24px] p-6">
            <p className="eyebrow mb-3">Realm locations</p>
            <div className="space-y-2">
              {[
                { name: 'The Verdant Reach', note: 'A forest that rearranges itself around secrets.', unlocked: true },
                { name: 'The Moonlit Sanctum', note: 'Unlocked by reaching the third chapter of either route.', unlocked: sanctumUnlocked },
                { name: 'The Court of Borrowed Light', note: 'Aurora’s court. Accessible on the Moon Queen route.', unlocked: Boolean(profile?.saves['fantasy-moon-queen']) },
              ].map((location) => (
                <div key={location.name} className={`flex items-center gap-3 rounded-xl border p-3 ${location.unlocked ? 'border-white/10 bg-white/[0.03]' : 'border-white/[0.06] bg-white/[0.01] opacity-50'}`}>
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${location.unlocked ? 'bg-neon/15 text-neon' : 'bg-white/5 text-white/25'}`}><MapPin className="h-4 w-4" /></span>
                  <div>
                    <p className="text-sm font-semibold">{location.name}</p>
                    <p className="text-[10px] text-white/35">{location.note}</p>
                  </div>
                  {location.unlocked && <Check className="ml-auto h-4 w-4 text-gold" />}
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-[24px] p-6">
            <Compass className="mb-3 h-5 w-5 text-gold" />
            <h3 className="font-display text-xl font-bold">How the realm works</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/50">
              <li className="flex gap-2"><Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neon" /> Your persona name and vibe carry into the story.</li>
              <li className="flex gap-2"><WandSparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet" /> Three endings per route, gated by trust, affection and courage.</li>
              <li className="flex gap-2"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" /> Adult, consensual and non-explicit throughout.</li>
            </ul>
            {!profile && <button onClick={openProfileDialog} className="btn-ghost mt-5 text-sm">Create a profile to save</button>}
          </div>
        </div>
      </section>
    </div>
  )
}
