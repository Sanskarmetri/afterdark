import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Search, Sparkles, Shuffle } from 'lucide-react'
import { games } from '../data/games'

const vibes = ['All', ...Array.from(new Set(games.map((g) => g.vibe)))]

export default function Games() {
  const [vibe, setVibe] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => games.filter((g) =>
    (vibe === 'All' || g.vibe === vibe) &&
    `${g.name} ${g.description} ${g.short}`.toLowerCase().includes(query.toLowerCase()),
  ), [vibe, query])

  const randomGame = () => {
    const pick = games[Math.floor(Math.random() * games.length)]
    window.location.href = `/games/${pick.slug}`
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow mb-3">The full collection</p>
          <h1 className="font-display text-5xl font-bold sm:text-7xl">Choose your <span className="gradient-text">game</span></h1>
          <p className="mt-4 max-w-xl text-white/55">Every game is playable right now. Pick a vibe, gather your people, and let the night take it from there.</p>
        </div>
        <button className="btn-gold self-start lg:self-auto" onClick={randomGame}><Shuffle className="h-4 w-4" /> Surprise me</button>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {vibes.map((v) => (
            <button key={v} className={`chip capitalize ${vibe === v ? 'chip-active' : ''}`} onClick={() => setVibe(v)}>{v}</button>
          ))}
        </div>
        <label className="relative block w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input className="input-field !pl-10 text-sm" placeholder="Search games…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      {filtered.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((game, i) => (
            <motion.div key={game.slug} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={`/games/${game.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#100b1c] transition hover:-translate-y-1.5 hover:border-neon/40">
                <div className="relative h-48 overflow-hidden">
                  <img src={game.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105" />
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${game.art}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100b1c] to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/75 backdrop-blur">{game.vibe}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-2xl font-bold">{game.name}</h2>
                  <p className="mt-2 flex-1 text-sm text-white/50">{game.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/40">
                    <span>{game.players} · {game.time}</span>
                    <span className="flex items-center gap-1 font-bold text-neon">Play <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="neu rounded-3xl py-20 text-center">
          <Sparkles className="mx-auto mb-4 h-8 w-8 text-neon" />
          <h3 className="font-display text-2xl font-bold">Nothing matches that.</h3>
          <p className="mt-2 text-sm text-white/50">Try a different search or vibe.</p>
          <button className="btn-ghost mt-6" onClick={() => { setQuery(''); setVibe('All') }}>Clear filters</button>
        </div>
      )}
    </div>
  )
}
