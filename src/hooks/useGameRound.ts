import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Difficulty } from '../data/games'
import { useLocalStorage } from './useLocalStorage'

type Identified = { id: string; intensity: Difficulty; category: string }

/**
 * Shared engine for prompt-based games. Filters by category + intensity,
 * avoids immediate repeats, and guarantees a prompt is always available.
 */
export function useGameRound<T extends Identified>(pool: T[], category: string, intensity: Difficulty) {
  const [seen, setSeen] = useState<string[]>([])
  const [current, setCurrent] = useState<T | null>(null)
  const [rounds, setRounds] = useState(0)
  const [skips, setSkips] = useState(0)

  const exact = useMemo(
    () => pool.filter((p) => (category === 'Everything' || p.category === category) && p.intensity === intensity),
    [pool, category, intensity],
  )
  const sameCategory = useMemo(
    () => pool.filter((p) => category === 'Everything' || p.category === category),
    [pool, category],
  )
  const available = exact.length ? exact : sameCategory.length ? sameCategory : pool
  // A content signature keeps the draw effect stable even when a page builds a
  // filtered array inline on every render.
  const signature = useMemo(() => pool.map((p) => p.id).join('|'), [pool])

  const draw = useCallback((list: T[], used: string[]): T => {
    const fresh = list.filter((p) => !used.includes(p.id))
    const source = fresh.length ? fresh : list
    return source[Math.floor(Math.random() * source.length)]
  }, [])

  useEffect(() => {
    const next = draw(available, seen)
    setCurrent(next)
    setSeen((prev) => [...prev.slice(-45), next.id])
    // Only re-draw when the filters change; `seen` is intentionally excluded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, intensity, signature])

  const next = useCallback(() => {
    if (!available.length) return
    const picked = draw(available, seen)
    setCurrent(picked)
    setSeen((prev) => [...prev.slice(-45), picked.id])
    setRounds((n) => n + 1)
  }, [available, draw, seen])

  const skip = useCallback(() => {
    next()
    setSkips((n) => n + 1)
  }, [next])

  const restart = useCallback(() => {
    setSeen([])
    setRounds(0)
    setSkips(0)
    const picked = draw(available, [])
    setCurrent(picked)
    setSeen([picked.id])
  }, [available, draw])

  return { current, next, skip, restart, rounds, skips }
}

/** Player list shared by games and persisted between visits. */
export function usePlayers(storageKey = 'ad-players') {
  const [players, setPlayers] = useLocalStorage<string[]>(storageKey, ['Alex', 'Sam', 'Riley'])
  const [turn, setTurn] = useState(0)

  const add = (name: string) => {
    const clean = name.trim()
    if (clean && !players.some((p) => p.toLowerCase() === clean.toLowerCase()) && players.length < 12) {
      setPlayers([...players, clean.slice(0, 18)])
    }
  }
  const remove = (name: string) => {
    const nextPlayers = players.filter((p) => p !== name)
    setPlayers(nextPlayers)
    setTurn((t) => Math.min(t, Math.max(0, nextPlayers.length - 1)))
  }
  const advance = () => setTurn((t) => (players.length ? (t + 1) % players.length : 0))
  const setCurrentPlayer = (index: number) => setTurn(Math.max(0, Math.min(index, players.length - 1)))

  return { players, add, remove, advance, turn, setCurrentPlayer, currentPlayer: players[turn] ?? '' }
}
