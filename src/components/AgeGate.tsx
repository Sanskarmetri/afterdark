import { useState } from 'react'
import { ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type Props = { onConfirm: () => void }

export default function AgeGate({ onConfirm }: Props) {
  const [underage, setUnderage] = useState(false)

  return (
    <div className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-y-auto bg-ink px-5 py-10">
      <div className="absolute inset-0 -z-10">
        <img src="/images/hero-party.jpg" alt="" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/90 to-ink" />
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/20 blur-[120px]" />
      </div>

      <AnimatePresence mode="wait">
        {!underage ? (
          <motion.div
            key="gate"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6 }}
            className="glass w-full max-w-xl rounded-[28px] p-7 text-center sm:p-12"
          >
            <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neon to-violet shadow-glow">
              <LockKeyhole className="h-6 w-6 text-white" />
            </div>
            <p className="eyebrow mb-3">Members only · 18+</p>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Welcome to <span className="gradient-text">AFTERDARK.</span>
            </h1>
            <p className="mt-4 font-serif text-xl italic text-white/70 sm:text-2xl">Party games. Slow-burn romance. After midnight.</p>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/55">
              This site contains adult-oriented party games, romantic storylines, language and themes. Fictional
              characters are 21+. Entry is by self-declaration only — no ID is collected or verified. By entering you
              confirm you are at least 18 and agree to play responsibly, consensually and within your own boundaries.
              Romance is suggestive, never explicit.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button className="btn-primary flex-1 sm:flex-none" onClick={onConfirm}>
                I am 18 or older <ArrowRight className="h-4 w-4" />
              </button>
              <button className="btn-ghost flex-1 sm:flex-none" onClick={() => setUnderage(true)}>
                I am under 18
              </button>
            </div>
            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-white/40">
              <ShieldCheck className="h-4 w-4 text-gold" /> Local profiles only. Your data stays in this browser.
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="exit"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass w-full max-w-lg rounded-[28px] p-9 text-center sm:p-12"
          >
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
              <ShieldCheck className="h-6 w-6 text-gold" />
            </div>
            <h2 className="font-display text-3xl font-bold">That’s the right call.</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              AFTERDARK is strictly for adults. Come back when you are 18 — we will still be here, and the games will
              be even better.
            </p>
            <a className="btn-ghost mt-8" href="https://www.google.com" rel="noreferrer">
              Leave this site <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
