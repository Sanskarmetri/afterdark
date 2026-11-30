import { useState } from 'react'
import { Plus, Users, X, Crown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

type Props = {
  players: string[]
  turn: number
  onAdd: (name: string) => void
  onRemove: (name: string) => void
  onSelect?: (index: number) => void
  label?: string
}

export default function PlayerManager({ players, turn, onAdd, onRemove, onSelect, label = 'Players' }: Props) {
  const [name, setName] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd(name)
    setName('')
  }

  return (
    <section className="neu rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wide text-white/90">
          <Users className="h-4 w-4 text-neon" /> {label}
        </h3>
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-white/45">{players.length}/12</span>
      </div>
      <form onSubmit={submit} className="flex gap-2">
        <input
          className="input-field !py-2 text-sm"
          placeholder="Add a player…"
          value={name}
          maxLength={18}
          onChange={(e) => setName(e.target.value)}
          aria-label="Player name"
        />
        <button className="btn-primary !h-10 !w-10 !rounded-xl !p-0" type="submit" aria-label="Add player" disabled={!name.trim()}>
          <Plus className="h-4 w-4" />
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {players.map((player, i) => (
            <motion.div
              key={player}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`group flex items-center gap-1.5 rounded-full border py-1.5 pl-3 pr-1.5 text-xs font-semibold ${
                i === turn
                  ? 'border-neon/60 bg-neon/15 text-white shadow-[0_0_20px_-6px_rgba(255,61,154,.7)]'
                  : 'border-white/10 bg-white/5 text-white/60'
              }`}
            >
              <button type="button" onClick={() => onSelect?.(i)} className="flex items-center gap-1.5">
                {i === turn && <Crown className="h-3.5 w-3.5 text-gold" />}
                {player}
              </button>
              <button
                type="button"
                onClick={() => onRemove(player)}
                className="rounded-full p-0.5 text-white/30 hover:bg-white/10 hover:text-neon"
                aria-label={`Remove ${player}`}
              >
                <X className="h-3 w-3" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {!players.length && <p className="text-xs text-white/35">Add at least two players to start.</p>}
      </div>
      {players.length > 0 && (
        <p className="mt-4 text-[11px] text-white/40">
          Up next: <span className="font-bold text-gold">{players[turn] ?? '—'}</span>
        </p>
      )}
    </section>
  )
}
