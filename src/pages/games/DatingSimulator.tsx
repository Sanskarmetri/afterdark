import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Bookmark, Check, Heart, Sparkles, UserRound, WandSparkles } from 'lucide-react'
import { datingStories } from '../../data/stories'
import { characterById } from '../../data/characters'
import StoryPlayer from '../../components/StoryPlayer'
import { useProfile } from '../../context/ProfileContext'

const fade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] as const } },
}

export default function DatingSimulator() {
  const [params] = useSearchParams()
  const route = params.get('route')
  const story = datingStories.find((item) => item.characterId === route)
  const { profile, openProfileDialog } = useProfile()

  if (story) {
    return <StoryPlayer story={story} backTo="/after-hours/dating-simulator" backLabel="Dating Simulator routes" />
  }

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img src="/scenes/rooftop-evening.jpg" alt="" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-neon/15 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <Link to="/after-hours" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-neon">
            <ArrowLeft className="h-4 w-4" /> All After Hours experiences
          </Link>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="chip chip-active">Dating simulator</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/45">4 routes · 12 endings</span>
                <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gold">18+ · non-explicit</span>
              </div>
              <h1 className="font-display text-5xl font-bold leading-[0.95] sm:text-7xl">
                Four people.<br /><span className="gradient-text">One city after dark.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
                Each route is a complete short romance with three endings shaped by attraction, trust, tension and courage.
                Choose carefully. The characters remember what you do.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5 backdrop-blur">
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40"><UserRound className="h-3.5 w-3.5 text-gold" /> Playing as</p>
              {profile ? (
                <>
                  <p className="font-display text-2xl font-bold">{profile.persona.displayName}</p>
                  <p className="mt-1 text-sm text-white/45">{profile.persona.pronouns} · {profile.persona.vibe} · {profile.persona.intensity}</p>
                  <Link to="/library" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-neon">Edit persona <ArrowRight className="h-3.5 w-3.5" /></Link>
                </>
              ) : (
                <>
                  <p className="font-display text-xl font-bold">Guest persona</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">Create a free local profile to name your persona, save routes and keep endings.</p>
                  <button onClick={openProfileDialog} className="btn-gold mt-4 text-sm">Create local profile</button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Choose your route</p>
            <h2 className="font-display text-3xl font-bold sm:text-5xl">Who are you meeting?</h2>
          </div>
          <p className="max-w-md text-sm text-white/45">Two women, two men. Every route has three endings and a different relationship rhythm. Play them in any order.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {datingStories.map((item, index) => {
            const character = characterById(item.characterId)
            if (!character) return null
            const save = profile?.saves[item.id]
            return (
              <motion.div key={item.id} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} variants={fade} transition={{ delay: index * 0.07 }}>
                <Link to={`?route=${character.id}`} className="group relative block h-[520px] overflow-hidden rounded-[28px] border border-white/10">
                  <img src={character.image} alt={`${character.name}, fictional adult character`} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                  <div className="absolute inset-0 opacity-25 mix-blend-screen" style={{ background: `radial-gradient(circle at 75% 20%, ${character.palette.accent}66, transparent 55%)` }} />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur">{character.personality}</span>
                    {save && (
                      <span className="rounded-full border border-gold/30 bg-gold/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur">
                        {save.completedAt ? <><Check className="mr-1 inline h-3 w-3" />Ending found</> : <><Bookmark className="mr-1 inline h-3 w-3" />In progress</>}
                      </span>
                    )}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{item.title} · {character.age}</p>
                    <h3 className="font-display text-4xl font-bold">{character.name}</h3>
                    <p className="mt-1 text-sm text-white/55">{character.role}</p>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/60">{item.description}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {item.contentNotes.slice(0, 3).map((note) => (
                        <span key={note} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-white/45">{note}</span>
                      ))}
                    </div>
                    <span className="btn-primary mt-5 !px-5 !py-2.5 text-sm">
                      {save ? (save.completedAt ? 'Replay route' : 'Continue route') : 'Begin route'} <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Heart, title: 'Four stat system', body: 'Attraction, trust, tension and courage change your options.' },
            { icon: WandSparkles, title: 'Three endings each', body: 'Tender, electric or bittersweet. All exits are valid stories.' },
            { icon: Sparkles, title: 'Consent-first', body: 'Every romantic beat is voluntary, adult and non-explicit.' },
          ].map((item) => (
            <div key={item.title} className="neu rounded-2xl p-5">
              <item.icon className="mb-3 h-5 w-5 text-neon" />
              <p className="font-display font-bold">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/45">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
