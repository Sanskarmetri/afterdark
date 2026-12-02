import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, LockKeyhole, ShieldCheck, UserRound, X } from 'lucide-react'
import { useProfile } from '../context/ProfileContext'

export default function ProfileDialog() {
  const { dialogOpen, closeProfileDialog, signup, login, profiles } = useProfile()
  const [mode, setMode] = useState<'login' | 'create'>('create')
  const [name, setName] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!dialogOpen) {
      setError(null)
      setBusy(false)
      setPin('')
    }
  }, [dialogOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeProfileDialog()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeProfileDialog])

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError(null)
    const result = mode === 'create' ? await signup(name, pin) : await login(name, pin)
    setBusy(false)
    if (result) setError(result)
    else {
      setName('')
      setPin('')
    }
  }

  return (
    <AnimatePresence>
      {dialogOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 px-5 py-10 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Local profile"
          onMouseDown={(event) => { if (event.target === event.currentTarget) closeProfileDialog() }}
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            className="glass-strong relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/15 p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-neon/25 blur-[80px]" />
            <button
              onClick={closeProfileDialog}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-white"
              aria-label="Close profile dialog"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-neon to-violet shadow-glow">
                <UserRound className="h-5 w-5" />
              </span>
              <p className="eyebrow mb-2">Your private corner</p>
              <h2 className="font-display text-3xl font-bold">
                {mode === 'create' ? 'Create a local profile' : 'Welcome back'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                Save story progress, favourite characters and unlock outfits. Profiles live in this browser only —
                nothing is sent to a server.
              </p>

              <div className="mt-6 grid grid-cols-2 rounded-xl border border-white/10 bg-black/25 p-1">
                <button
                  type="button"
                  className={`rounded-lg px-3 py-2 text-sm font-bold ${mode === 'create' ? 'bg-white/12 text-white' : 'text-white/45'}`}
                  onClick={() => { setMode('create'); setError(null) }}
                >
                  Create
                </button>
                <button
                  type="button"
                  className={`rounded-lg px-3 py-2 text-sm font-bold ${mode === 'login' ? 'bg-white/12 text-white' : 'text-white/45'}`}
                  onClick={() => { setMode('login'); setError(null) }}
                >
                  Sign in
                </button>
              </div>

              <form className="mt-5 space-y-3" onSubmit={submit}>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-white/45">Profile name</span>
                  <input
                    className="input-field"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Night Owl"
                    autoComplete="username"
                    maxLength={30}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-white/45">
                    PIN or passphrase
                  </span>
                  <input
                    className="input-field"
                    type="password"
                    value={pin}
                    onChange={(event) => setPin(event.target.value)}
                    placeholder="At least 4 characters"
                    autoComplete={mode === 'create' ? 'new-password' : 'current-password'}
                    minLength={4}
                  />
                </label>
                {error && <p className="rounded-xl border border-neon/30 bg-neon/10 px-3 py-2 text-xs text-neon">{error}</p>}
                <button type="submit" className="btn-primary w-full" disabled={busy}>
                  {busy ? 'One moment…' : mode === 'create' ? 'Create profile' : 'Sign in'}
                  {!busy && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>

              {mode === 'login' && profiles.length === 0 && (
                <p className="mt-4 text-center text-xs text-white/35">No profiles on this device yet. Create one above.</p>
              )}

              <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-white/35">
                <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                Local profiles are a convenience, not a secure cloud account. Do not reuse an important password.
              </p>
              <p className="mt-2 flex items-start gap-2 text-[11px] leading-relaxed text-white/35">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                Stored only in localStorage. Clear your browser data to erase everything.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
