import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Bookmark, Check, Clock, Moon, Sparkles, Stars } from 'lucide-react'
import { midnightStories } from '../../data/stories'
import { characterById } from '../../data/characters'
import StoryPlayer from '../../components/StoryPlayer'
import { useProfile } from '../../context/ProfileContext'

const fade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] as const } },
}

export default function MidnightStories() {
  const [params] = useSearchParams()
  const id = params.get('story')
  const story = midnightStories.find((item) => item.id === id)
  const { profile, openProfileDialog } = useProfile()

  if (story) {
    return <StoryPlayer story={story} backTo="/after-hours/midnight-stories" backLabel="Midnight Stories" />
  }

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img src="/scenes/city-night.jpg" alt="" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <Link to="/after-hours" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-neon">
            <ArrowLeft className="h-4 w-4" /> All After Hours experiences
          </Link>
          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="chip chip-active">Midnight Stories</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/45">Anthology · 2 stories</span>
              <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gold">10–15 min each</span>
            </div>
            <h1 className="font-display text-5xl font-bold leading-[0.95] sm:text-7xl">
              Two nights.<br /><span className="gradient-text">No easy exits.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
              An anthology of short, cinematic romance stories. Miss the last train with Sienna, or share a blackout with
              Rowan and discover what he has been building all along.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-2">
          {midnightStories.map((item, index) => {
            const character = characterById(item.characterId)
            if (!character) return null
            const save = profile?.saves[item.id]
            return (
              <motion.div key={item.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} transition={{ delay: index * 0.08 }}>
                <Link to={`?story=${item.id}`} className="group relative block h-[500px] overflow-hidden rounded-[28px] border border-white/10">
                  <img src={character.image} alt={`${character.name}, fictional adult character`} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                  <div className="absolute inset-0 opacity-25 mix-blend-screen" style={{ background: `radial-gradient(circle at 70% 20%, ${character.palette.accent}66, transparent 55%)` }} />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur"><Moon className="mr-1 inline h-3 w-3" /> {item.title}</span>
                    {save && <span className="rounded-full border border-gold/30 bg-gold/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur">{save.completedAt ? <><Check className="mr-1 inline h-3 w-3" />Ending found</> : <><Bookmark className="mr-1 inline h-3 w-3" />In progress</>}</span>}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{item.subtitle} · {character.age}</p>
                    <h3 className="font-display text-4xl font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm text-white/55">with {character.name}</p>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/60">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.contentNotes.slice(0, 3).map((note) => <span key={note} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-white/45">{note}</span>)}
                    </div>
                    <span className="btn-primary mt-5 !px-5 !py-2.5 text-sm">{save ? (save.completedAt ? 'Replay story' : 'Continue story') : 'Read this story'} <ArrowRight className="h-4 w-4" /></span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Clock, title: 'Short and complete', body: 'Each story is a full arc with two endings, designed for one sitting.' },
            { icon: Stars, title: 'Two perspectives', body: 'One story with Sienna, one with Rowan. Different rhythms, same honesty.' },
            { icon: Sparkles, title: 'Memory aware', body: 'Your choices and endings are saved to your local profile.' },
          ].map((item) => (
            <div key={item.title} className="neu rounded-2xl p-5">
              <item.icon className="mb-3 h-5 w-5 text-gold" />
              <p className="font-display font-bold">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/45">{item.body}</p>
            </div>
          ))}
        </div>

        {!profile && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold/20 bg-gold/[0.06] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display font-bold">Keep the endings.</p>
              <p className="text-xs text-white/45">Create a local profile to save progress, collect both endings and track your history.</p>
            </div>
            <button onClick={openProfileDialog} className="btn-gold shrink-0">Create profile</button>
          </div>
        )}
      </section>
    </div>
  )
}
