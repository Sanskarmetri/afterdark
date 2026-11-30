import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowDown, Sparkles, MessageCircleQuestion, Heart, Dices,
  Users, Trophy, Flame, Route, Radio, ShieldCheck, ChevronDown, Play,
} from 'lucide-react'
import { games, type GameMeta } from '../data/games'

const iconFor: Record<string, typeof Sparkles> = {
  'truth-or-dare': MessageCircleQuestion,
  'never-have-i-ever': Flame,
  'would-you-rather': Dices,
  'most-likely-to': Trophy,
  'spin-the-bottle': Route,
  'couple-challenges': Heart,
  'challenge-generator': Sparkles,
  'adult-quiz': Users,
}

const fade = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as const } },
}

function GameTile({ game, index }: { game: GameMeta; index: number }) {
  const Icon = iconFor[game.slug]
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={fade} transition={{ delay: index * 0.06 }}>
      <Link to={`/games/${game.slug}`} className="group relative block overflow-hidden rounded-[22px] border border-white/10 bg-[#100b1c]">
        <div className="card-art h-56 sm:h-64">
          <img src={game.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-75" />
        </div>
        <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${game.art}`} />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${game.art} shadow-lg`}>
              <Icon className="h-5 w-5 text-white" />
            </span>
            <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/70 backdrop-blur">
              {game.vibe}
            </span>
          </div>
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{game.name}</h3>
          <p className="mt-1 line-clamp-2 text-xs text-white/60">{game.short}</p>
          <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-white/45">
            <span>{game.players} · {game.time}</span>
            <ArrowRight className="h-4 w-4 text-neon transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

const faqs = [
  { q: 'Do I need to download anything?', a: 'No. AFTERDARK runs entirely in your browser. Open it on a laptop, tablet or phone and pass the screen around.' },
  { q: 'Is this real online multiplayer?', a: 'The games are local, pass-the-device party games. The Game Night hub generates a room code for people sharing your screen or the same browser session. It does not connect players over the internet.' },
  { q: 'What if I do not want to do a prompt?', a: 'Skip it. Every prompt is optional, every round is voluntary, and there is never a penalty for passing. Set your own boundaries before you start.' },
  { q: 'Is alcohol required?', a: 'Absolutely not. Water, soda, tea — anything works. Play wherever you feel comfortable.' },
  { q: 'How adult is this, exactly?', a: 'Flirty, cheeky and occasionally spicy, but never explicit. No dangerous dares, forced physical contact or non-consensual scenarios. Everyone here is a consenting adult by self-declaration.' },
  { q: 'Do you store my data?', a: 'Your age confirmation, players and preferences are saved in your browser’s local storage only. No account, no server, no tracking.' },
]

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const featured = [games[0], games[1], games[5]]

  return (
    <div>
      {/* HERO */}
      <section className="grain relative min-h-[min(880px,94vh)] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-party.jpg" alt="Friends celebrating together at night" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
          <div className="absolute right-0 top-0 h-full w-2/3 bg-gradient-to-l from-[#3b0a52]/35 to-transparent mix-blend-screen" />
        </div>

        <div className="relative mx-auto flex min-h-[min(880px,94vh)] max-w-7xl flex-col justify-center px-5 pb-20 pt-24 sm:px-8">
          <motion.div initial="hidden" animate="visible" variants={fade} className="max-w-3xl">
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-neon backdrop-blur">
                <span className="h-2 w-2 animate-pulse rounded-full bg-neon" /> 18+ only
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white/70 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-gold" /> 8 original games
              </span>
            </div>
            <h1 className="font-display text-[clamp(3rem,8.5vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.055em]">
              Good friends.
              <br />
              <span className="gradient-text">Bad decisions.</span>
              <br />
              <span className="font-serif font-semibold italic tracking-normal text-white/90">Great stories.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              The adults-only party game collection that turns a normal night into the story everyone retells.
              No downloads, no awkward silence, no rules you cannot bend.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/games" className="btn-primary !px-8 !py-4 text-base">
                Enter the Afterdark <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/how-to-play" className="btn-ghost !px-7 !py-4">
                <Play className="h-4 w-4" /> How it works
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="glass absolute bottom-16 right-6 hidden w-72 rounded-2xl p-5 xl:block"
          >
            <p className="eyebrow mb-4">Tonight’s lineup</p>
            {games.slice(0, 4).map((g, i) => (
              <Link key={g.slug} to={`/games/${g.slug}`} className="group flex items-center justify-between border-b border-white/10 py-2.5 last:border-0">
                <span className="flex items-center gap-2 text-sm font-semibold text-white/80 group-hover:text-white">
                  <span className="font-display text-xs text-neon">0{i + 1}</span> {g.name}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-white/30 group-hover:translate-x-1 group-hover:text-neon" />
              </Link>
            ))}
          </motion.div>

          <a href="#featured" className="absolute bottom-7 left-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-white sm:left-8">
            Scroll to explore <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-white/10 bg-neon/5 py-3.5">
        <div className="marquee-track gap-10 whitespace-nowrap text-xs font-bold uppercase tracking-[0.3em] text-white/35">
          {Array.from({ length: 2 }).map((_, idx) => (
            <span key={idx} className="flex gap-10">
              {['Self-declared 18+', 'Good friends', 'Bad decisions', 'Great stories', 'Skip anything', 'Play voluntarily', 'No dangerous dares'].map((t) => (
                <span key={t} className="flex items-center gap-10"><span className="h-1.5 w-1.5 rounded-full bg-neon" />{t}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* FEATURED */}
      <section id="featured" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-3">Start here</p>
            <h2 className="font-display text-4xl font-bold sm:text-6xl">Featured <span className="gradient-text">games</span></h2>
          </div>
          <Link to="/games" className="btn-ghost self-start sm:self-auto">See all 8 games <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-5">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} className="lg:col-span-3">
            <Link to={`/games/${featured[0].slug}`} className="group relative block h-[420px] overflow-hidden rounded-[26px] border border-white/10 sm:h-[540px]">
              <img src={featured[0].image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-neon via-violet to-gold" />
              <div className="absolute bottom-0 left-0 p-7 sm:p-10">
                <span className="chip chip-active mb-4">Most played</span>
                <h3 className="font-display text-4xl font-bold sm:text-5xl">{featured[0].name}</h3>
                <p className="mt-3 max-w-md text-sm text-white/70 sm:text-base">{featured[0].description}</p>
                <span className="btn-primary mt-6">Play this game <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {featured.slice(1).map((g, i) => (
              <motion.div key={g.slug} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} transition={{ delay: 0.15 + i * 0.1 }}>
                <Link to={`/games/${g.slug}`} className="group relative block h-[250px] overflow-hidden rounded-[26px] border border-white/10 lg:h-[260px]">
                  <img src={g.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${g.art}`} />
                  <div className="absolute bottom-0 p-6">
                    <h3 className="font-display text-2xl font-bold sm:text-3xl">{g.name}</h3>
                    <p className="mt-1 text-xs text-white/65">{g.short}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-neon">Play now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES / ALL GAMES */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="mb-11">
          <p className="eyebrow mb-3">The collection</p>
          <h2 className="font-display text-4xl font-bold sm:text-6xl">Pick your <span className="gradient-text">poison</span></h2>
          <p className="mt-3 max-w-xl text-white/55">Eight game formats. Hundreds of original prompts. One very good excuse to get everyone off their phones.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((game, i) => <GameTile key={game.slug} game={game} index={i} />)}
        </div>
      </section>

      {/* TRENDING */}
      <section className="relative my-20 overflow-hidden border-y border-white/10 bg-[#0d0818] py-20 sm:my-28">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-neon/10 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow mb-3">Group favourites</p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Trending <span className="font-serif italic text-gold">tonight</span></h2>
            <p className="mt-5 max-w-sm text-white/55">The games people open first when the snacks arrive and the music goes on.</p>
            <div className="mt-8 neu inline-flex items-center gap-3 rounded-2xl px-5 py-4">
              <Flame className="h-6 w-6 text-neon" />
              <div><p className="font-display font-bold">290+ prompts</p><p className="text-xs text-white/45">Original, safe, genuinely playable</p></div>
            </div>
          </div>
          <div className="space-y-3">
            {[games[0], games[4], games[2], games[7]].map((g, i) => (
              <Link key={g.slug} to={`/games/${g.slug}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-3 transition hover:border-neon/40 hover:bg-white/[0.06] sm:gap-6 sm:p-4">
                <span className="font-display text-3xl font-bold text-white/15 sm:text-4xl">0{i + 1}</span>
                <img src={g.image} alt="" loading="lazy" className="h-16 w-16 rounded-xl object-cover sm:h-20 sm:w-24" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-lg font-bold sm:text-xl">{g.name}</h3>
                  <p className="truncate text-xs text-white/45">{g.short}</p>
                </div>
                <span className="hidden rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/50 sm:block">{g.vibe}</span>
                <ArrowRight className="h-5 w-5 shrink-0 text-white/30 transition group-hover:translate-x-1 group-hover:text-neon" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO PLAY */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-11 text-center">
          <p className="eyebrow mb-3">Zero setup, maximum chaos</p>
          <h2 className="font-display text-4xl font-bold sm:text-6xl">How to <span className="gradient-text">play</span></h2>
        </div>
        <div className="grid gap-5 md:grid-cols-4">
          {[
            { n: '01', icon: Users, t: 'Gather the crew', d: 'Two people or twelve. Add players in any game, or just pass one device around the room.' },
            { n: '02', icon: Trophy, t: 'Choose your game', d: 'Pick a format, a category and an intensity. Light and funny, or bold and wild.' },
            { n: '03', icon: Sparkles, t: 'Hit next', d: 'A fresh prompt appears. Everyone answers, votes, dares or confesses — your call.' },
            { n: '04', icon: Heart, t: 'Set the boundaries', d: 'Skip anything, anytime. Nobody has to do a prompt. The fun is voluntary.' },
          ].map((step) => (
            <div key={step.n} className="neu group rounded-[22px] p-6 transition hover:-translate-y-1.5">
              <div className="mb-6 flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-neon/30 to-violet/20 text-neon"><step.icon className="h-6 w-6" /></span>
                <span className="font-display text-3xl font-bold text-white/10">{step.n}</span>
              </div>
              <h3 className="font-display text-lg font-bold">{step.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{step.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MULTIPLAYER */}
      <section className="relative mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[30px] border border-white/10">
          <img src="/images/dance-floor.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#12081f] via-[#12081f]/90 to-[#12081f]/30" />
          <div className="relative grid gap-8 px-7 py-14 sm:px-14 sm:py-20 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow mb-4 inline-flex items-center gap-2"><Radio className="h-4 w-4" /> Game night hub</span>
              <h2 className="font-display text-4xl font-bold sm:text-5xl">One screen.<br /><span className="gradient-text">Everyone in.</span></h2>
              <p className="mt-5 max-w-md text-white/60">Create a room code, add your players and keep score together. Built for a shared screen or a shared browser — local by design, never pretending to be online.</p>
              <Link to="/multiplayer" className="btn-primary mt-7">Open game night <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="glass mx-auto w-full max-w-md rounded-2xl p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-white/45">Room preview</span>
                <span className="flex items-center gap-2 text-xs font-bold text-neon"><span className="h-2 w-2 animate-pulse rounded-full bg-neon" /> Live locally</span>
              </div>
              <div className="mb-5 rounded-2xl border border-dashed border-neon/40 bg-neon/5 py-6 text-center">
                <p className="text-xs text-white/40">Your room code</p>
                <p className="font-display text-4xl font-bold tracking-[0.28em] text-white">AD–NIGHT</p>
              </div>
              <div className="space-y-2.5">
                {['Alex', 'Sam', 'Riley', 'Jordan'].map((p, i) => (
                  <div key={p} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2.5 text-sm">
                    <span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${i === 0 ? 'bg-neon' : 'bg-white/20'}`} />{p}</span>
                    <span className="font-display text-sm text-gold">{i === 0 ? '12' : i === 1 ? '9' : '—'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
        <div className="mb-10 text-center">
          <p className="eyebrow mb-3">Good to know</p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Questions, <span className="gradient-text">answered</span></h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="neu overflow-hidden rounded-2xl">
              <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display font-semibold" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                {faq.q}
                <ChevronDown className={`h-5 w-5 shrink-0 text-neon transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="px-5 pb-5 text-sm leading-relaxed text-white/55">{faq.a}</motion.p>}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grain relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#2a0b46] via-[#140b26] to-[#0b0714] px-6 py-20 text-center sm:px-10">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/20 blur-[110px]" />
          <div className="relative">
            <ShieldCheck className="mx-auto mb-5 h-8 w-8 text-gold" />
            <h2 className="font-display text-4xl font-bold sm:text-6xl">Your night starts <span className="gradient-text">here.</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-white/60">Eight games, hundreds of prompts, and absolutely no obligation to be sensible.</p>
            <Link to="/games" className="btn-primary mt-8 !px-9 !py-4 text-base">Enter the Afterdark <ArrowRight className="h-5 w-5" /></Link>
            <p className="mt-5 text-xs text-white/35">18+ self-declared · Play voluntarily · Skip anything</p>
          </div>
        </div>
      </section>
    </div>
  )
}
