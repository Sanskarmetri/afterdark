import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, ShieldCheck } from 'lucide-react'
import { Logo } from './Navbar'

export default function Footer({ onExit }: { onExit: () => void }) {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/10 bg-[#0a0712]">
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-violet/20 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs font-serif text-lg italic leading-relaxed text-white/55">
              Party games for the group. Slow-burn stories for after.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/35">
              AFTERDARK is an adults-only entertainment space for consenting adults. Party play and romantic stories are
              voluntary, self-declared and entirely at your own discretion. All fictional characters are 21+.
            </p>
          </div>
          <div>
            <h4 className="eyebrow mb-5">After Hours</h4>
            <ul className="space-y-3 text-sm text-white/55">
              <li><Link className="hover:text-neon" to="/after-hours">The collection</Link></li>
              <li><Link className="hover:text-neon" to="/after-hours/dating-simulator">Dating Simulator</Link></li>
              <li><Link className="hover:text-neon" to="/after-hours/secret-desires">Secret Desires</Link></li>
              <li><Link className="hover:text-neon" to="/after-hours/fantasy-romance">Fantasy Romance</Link></li>
              <li><Link className="hover:text-neon" to="/after-hours/virtual-companion">Virtual Companion</Link></li>
              <li><Link className="hover:text-neon" to="/after-hours/midnight-stories">Midnight Stories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow mb-5">Play</h4>
            <ul className="space-y-3 text-sm text-white/55">
              <li><Link className="hover:text-neon" to="/characters">Characters</Link></li>
              <li><Link className="hover:text-neon" to="/library">My library</Link></li>
              <li><Link className="hover:text-neon" to="/games">All party games</Link></li>
              <li><Link className="hover:text-neon" to="/multiplayer">Game night hub</Link></li>
              <li><Link className="hover:text-neon" to="/how-to-play">How to play</Link></li>
            </ul>
          </div>
          <div className="neu rounded-2xl p-5">
            <div className="mb-3 flex items-center gap-2 text-gold">
              <ShieldCheck className="h-5 w-5" />
              <span className="font-display font-bold">Play safe, play smart</span>
            </div>
            <p className="text-xs leading-relaxed text-white/50">
              Everything is optional. Skip any prompt, set your own boundaries, and never pressure anyone to
              participate. Romance is fictional, consensual and non-explicit. Alcohol is never required.
            </p>
            <Link to="/responsible-play" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-neon">
              Read our safety notes <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button className="mt-4 block text-xs text-white/35 hover:text-white" onClick={onExit}>Exit site</button>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AFTERDARK. An independent adults-only entertainment experience.</p>
          <p className="flex items-center gap-1.5">Made for good nights <Heart className="h-3.5 w-3.5 fill-neon text-neon" /> 18+ only · Self-declared age check</p>
        </div>
      </div>
    </footer>
  )
}
