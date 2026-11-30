import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/games', label: 'All games' },
  { to: '/multiplayer', label: 'Game night' },
  { to: '/how-to-play', label: 'How to play' },
  { to: '/responsible-play', label: 'Safety' },
]

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label="AFTERDARK home">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-neon via-violet to-[#4c1d95] shadow-glow">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
          <path d="M15.9 3.2A8.6 8.6 0 1 0 20.8 15a7 7 0 0 1-4.9-11.8Z" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_#e8c47a]" />
      </span>
      <span className="font-display text-lg font-bold tracking-[0.16em] text-white transition group-hover:text-neon sm:text-xl">
        AFTER<span className="text-neon">DARK</span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-ink/85 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(0,0,0,.9)]' : ''}`}>
      <div className={`hairline ${scrolled ? 'opacity-100' : 'opacity-40'}`} />
      <nav className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold ${
                  isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link to="/games" className="btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            <Sparkles className="h-4 w-4" /> Play now
          </Link>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0c0816]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 font-semibold ${isActive ? 'bg-neon/15 text-neon' : 'text-white/70'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link to="/games" className="btn-primary mt-3 justify-center">
                <Sparkles className="h-4 w-4" /> Play now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
