import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, Search, Sparkles, UserRound, Users, WandSparkles } from 'lucide-react'
import CharacterCard from '../components/CharacterCard'
import { characters, type Gender } from '../data/characters'
import { periodActivitySentence, periodOrder, periodProfiles } from '../data/dayCycle'
import { useProfile } from '../context/ProfileContext'
import { useTimeOfDay } from '../context/TimeOfDayContext'

const personalities = ['All', ...Array.from(new Set(characters.map((character) => character.personality)))]

export default function Characters() {
  const [gender, setGender] = useState<'all' | Gender>('all')
  const [personality, setPersonality] = useState('All')
  const [query, setQuery] = useState('')
  const { profile, openProfileDialog } = useProfile()
  const { period, profile: timeProfile } = useTimeOfDay()

  const filtered = useMemo(() => characters.filter((character) => {
    if (gender !== 'all' && character.gender !== gender) return false
    if (personality !== 'All' && character.personality !== personality) return false
    const haystack = `${character.name} ${character.role} ${character.personality} ${character.traits.join(' ')} ${character.bio}`.toLowerCase()
    return haystack.includes(query.toLowerCase())
  }), [gender, personality, query])

  const women = characters.filter((character) => character.gender === 'female').length
  const men = characters.filter((character) => character.gender === 'male').length
  const discovered = profile?.discovered.length ?? 0
  const favorites = profile?.favorites.length ?? 0

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img src={timeProfile.scene} alt={timeProfile.sceneAlt} className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${timeProfile.sky.to} 0%, ${timeProfile.sky.to}f2 46%, ${timeProfile.sky.from}55 100%)` }} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3">Character gallery · all 21+</p>
            <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl">
              Meet the <span className="gradient-text">cast</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Six women. Six men. Twelve distinct personalities, each with their own style, boundaries, chemistry and
              interactive 3D stage. Every character is a fictional adult.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/70 backdrop-blur" data-testid="characters-period" data-period={period}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: timeProfile.sky.glow }} /> {timeProfile.label} · {timeProfile.environment[0]}
              </span>
              <span className="rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-[10px] font-semibold text-white/45 backdrop-blur">
                Outfits & lighting follow your clock
              </span>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/characters/aurora" className="btn-primary"><WandSparkles className="h-4 w-4" /> Try the Alive stage</Link>
              <Link to="/after-hours" className="btn-ghost"><Sparkles className="h-4 w-4" /> Browse stories</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
              <span className="flex items-center gap-2"><Users className="h-4 w-4 text-neon" /> {women} women · {men} men</span>
              <span className="flex items-center gap-2"><Heart className="h-4 w-4 text-neon" /> {favorites} favourites</span>
              <span className="flex items-center gap-2"><UserRound className="h-4 w-4 text-gold" /> {discovered}/12 discovered</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[characters[0], characters[1], characters[2], characters[6], characters[7], characters[8]].map((character, index) => (
              <motion.div
                key={character.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className={`overflow-hidden rounded-2xl border border-white/10 ${index === 0 ? 'row-span-2' : ''}`}
              >
                <img
                  src={character.image}
                  alt={character.name}
                  className={`w-full object-cover object-top ${index === 0 ? 'h-full min-h-[260px]' : 'h-[130px] sm:h-[150px]'}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <div className="grid gap-5 rounded-[24px] border border-white/10 bg-white/[0.025] p-5 sm:p-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow mb-2">The world right now</p>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {timeProfile.label} in your timezone. <span className="font-serif italic text-gold">{timeProfile.environment[0].toLowerCase()}.</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/50">
              {periodActivitySentence(characters[0], period)} Everyone in the cast has their own version of this hour — and their look, lighting and behaviour change with it.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {periodOrder.map((option) => {
              const optionProfile = periodProfiles[option]
              const active = option === period
              return (
                <div
                  key={option}
                  className={`rounded-xl border px-3 py-2.5 ${active ? 'border-white/25 bg-white/10' : 'border-white/10 bg-white/[0.02]'}`}
                >
                  <p className={`text-[9px] font-bold uppercase tracking-wider ${active ? 'text-white/80' : 'text-white/35'}`}>{optionProfile.label}</p>
                  <p className="mt-0.5 text-[10px] text-white/45">{optionProfile.clockRange}</p>
                  <p className="mt-1 truncate text-[9px] text-white/30">{optionProfile.environment[0]}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {!profile && (
        <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold/20 bg-gold/[0.06] p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold"><Heart className="h-4 w-4" /></span>
              <div>
                <p className="font-display font-bold">Keep a collection</p>
                <p className="text-xs text-white/50">Create a local profile to favourite characters, save endings and unlock outfits.</p>
              </div>
            </div>
            <button onClick={openProfileDialog} className="btn-gold shrink-0">Create profile</button>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-7 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['all', 'female', 'male'] as const).map((option) => (
              <button
                key={option}
                className={`chip capitalize ${gender === option ? 'chip-active' : ''}`}
                onClick={() => setGender(option)}
              >
                {option === 'all' ? 'Everyone' : option === 'female' ? 'Women' : 'Men'}
              </button>
            ))}
            <span className="mx-1 h-8 w-px self-center bg-white/10" />
            {personalities.slice(0, 5).map((option) => (
              <button key={option} className={`chip ${personality === option ? 'chip-active' : ''}`} onClick={() => setPersonality(option)}>
                {option}
              </button>
            ))}
          </div>
          <label className="relative block w-full xl:w-72">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
            <input className="input-field !pl-10 text-sm" placeholder="Search names, traits, styles…" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((character, index) => (
              <motion.div key={character.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * 0.035, 0.3) }}>
                <CharacterCard character={character} index={index} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="neu rounded-3xl py-20 text-center">
            <Sparkles className="mx-auto mb-4 h-8 w-8 text-neon" />
            <h2 className="font-display text-2xl font-bold">No one matches that yet.</h2>
            <p className="mt-2 text-sm text-white/50">Try a different filter or a broader search.</p>
            <button className="btn-ghost mt-6" onClick={() => { setGender('all'); setPersonality('All'); setQuery('') }}>Reset filters</button>
          </div>
        )}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.025] p-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-xl font-bold">Every character has a full 3D stage.</p>
            <p className="mt-1 text-sm text-white/45">Eye tracking, breathing, hair physics, seven poses and five unlockable outfits.</p>
          </div>
          <Link to="/characters/aurora" className="btn-primary shrink-0">See it in motion <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  )
}
