import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Copy, Plus, Minus, Users, Link as LinkIcon, Shuffle, ShieldCheck, Trophy } from 'lucide-react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { games } from '../data/games'

type RoomPlayer = { name: string; score: number }

const generateCode = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('')

export default function Multiplayer() {
  const [code, setCode] = useLocalStorage('ad-room-code', generateCode())
  const [players, setPlayers] = useLocalStorage<RoomPlayer[]>('ad-room-players', [])
  const [name, setName] = useState('')
  const [copied, setCopied] = useState<'code' | 'link' | null>(null)
  const [joinCode, setJoinCode] = useState('')

  useEffect(() => {
    const room = new URLSearchParams(window.location.search).get('room')
    if (room) setCode(room.toUpperCase().slice(0, 8))
  }, [setCode])

  const copy = async (text: string, kind: 'code' | 'link') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(kind)
      window.setTimeout(() => setCopied(null), 1800)
    } catch {
      setCopied(null)
    }
  }

  const add = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = name.trim().slice(0, 18)
    if (clean && !players.some((p) => p.name.toLowerCase() === clean.toLowerCase()) && players.length < 12) {
      setPlayers([...players, { name: clean, score: 0 }])
      setName('')
    }
  }
  const score = (player: string, delta: number) =>
    setPlayers(players.map((p) => p.name === player ? { ...p, score: Math.max(0, p.score + delta) } : p))

  const link = `${window.location.origin}/multiplayer?room=${code}`
  const leader = [...players].sort((a, b) => b.score - a.score)[0]

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10">
        <p className="eyebrow mb-3">Game night hub</p>
        <h1 className="font-display text-5xl font-bold sm:text-7xl">Your room, <span className="gradient-text">your rules</span></h1>
        <p className="mt-4 max-w-2xl text-white/55">A shared scoreboard and room code for everyone on the same screen or in the same browser. Pick a game, pass the device, keep the tally.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-[26px] p-6 sm:p-9">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Room code</p>
              <p className="font-display text-4xl font-bold tracking-[0.22em] text-white sm:text-5xl">AD–{code}</p>
            </div>
            <button className="btn-ghost !px-4 !py-2 text-xs" onClick={() => setCode(generateCode())}><Shuffle className="h-4 w-4" /> New code</button>
          </div>
          <div className="mb-8 flex flex-wrap gap-3">
            <button className="btn-primary !py-2.5 text-sm" onClick={() => copy(code, 'code')}><Copy className="h-4 w-4" /> {copied === 'code' ? 'Copied!' : 'Copy code'}</button>
            <button className="btn-ghost !py-2.5 text-sm" onClick={() => copy(link, 'link')}><LinkIcon className="h-4 w-4" /> {copied === 'link' ? 'Copied!' : 'Copy room link'}</button>
          </div>

          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold"><Users className="h-5 w-5 text-neon" /> Players</h2>
            <span className="text-xs text-white/35">{players.length}/12</span>
          </div>
          <form onSubmit={add} className="flex gap-2">
            <input className="input-field" placeholder="Add a name to the room…" value={name} maxLength={18} onChange={(e) => setName(e.target.value)} />
            <button className="btn-primary !h-11 !w-11 !rounded-xl !p-0" aria-label="Add player" type="submit"><Plus className="h-4 w-4" /></button>
          </form>

          <div className="mt-5 space-y-2">
            {players.map((p, i) => (
              <motion.div key={p.name} layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-neon to-violet font-display text-xs font-bold">{i + 1}</span>
                  <span className="truncate font-semibold">{p.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/60 hover:bg-neon/20 hover:text-white" onClick={() => score(p.name, -1)} aria-label={`Subtract point from ${p.name}`}><Minus className="h-3.5 w-3.5" /></button>
                  <span className="w-8 text-center font-display text-lg font-bold text-gold">{p.score}</span>
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/60 hover:bg-neon/20 hover:text-white" onClick={() => score(p.name, 1)} aria-label={`Add point to ${p.name}`}><Plus className="h-3.5 w-3.5" /></button>
                  <button className="ml-1 text-xs text-white/25 hover:text-neon" onClick={() => setPlayers(players.filter((x) => x.name !== p.name))}>remove</button>
                </div>
              </motion.div>
            ))}
            {!players.length && <p className="rounded-xl border border-dashed border-white/15 p-6 text-center text-sm text-white/35">No players yet. Add the first one above.</p>}
          </div>
          {leader && <p className="mt-5 flex items-center gap-2 text-sm text-gold"><Trophy className="h-4 w-4" /> Leading: {leader.name} with {leader.score} points</p>}
        </div>

        <div className="space-y-6">
          <section className="neu rounded-[26px] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold">Join another room</h2>
            <p className="mt-2 text-sm text-white/50">Enter a code from a room on this device or browser.</p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (joinCode.trim()) setCode(joinCode.trim().toUpperCase().slice(0, 8)) }}>
              <input className="input-field font-display tracking-widest" placeholder="ABC123" value={joinCode} maxLength={8} onChange={(e) => setJoinCode(e.target.value)} />
              <button className="btn-ghost !px-4" type="submit">Join</button>
            </form>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-white/40"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> Room codes are local. This hub does not connect separate devices over the internet — if friends are remote, share your screen on a call.</p>
          </section>

          <section className="glass rounded-[26px] p-6 sm:p-8">
            <h2 className="mb-2 font-display text-xl font-bold">Pick the game</h2>
            <p className="mb-5 text-sm text-white/50">Every game has its own rules, categories and controls.</p>
            <div className="grid grid-cols-2 gap-2">
              {games.map((g) => (
                <Link key={g.slug} to={`/games/${g.slug}`} className="group rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-xs font-semibold text-white/65 hover:border-neon/50 hover:text-white">
                  {g.name} <span className="block text-[10px] font-normal text-white/30 group-hover:text-neon">{g.players}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-[26px] border border-gold/20 bg-gold/5 p-6">
            <h3 className="font-display text-lg font-bold text-gold">House rules</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/55">
              <li>• Skip any prompt, no questions asked.</li>
              <li>• Points are for fun — never for pressure.</li>
              <li>• No challenge requires physical contact.</li>
              <li>• Everyone playing is 18+ by self-declaration.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
