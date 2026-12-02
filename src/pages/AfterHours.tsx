import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Bookmark, Compass, Heart, Play, ShieldCheck, Sparkles, Users, WandSparkles,
} from 'lucide-react'
import { afterHoursGames } from '../data/afterHours'
import { characters } from '../data/characters'
import { periodActivitySentence } from '../data/dayCycle'
import { useTimeOfDay } from '../context/TimeOfDayContext'

const fade = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] as const } },
}

const cast = [characters[0], characters[6], characters[1], characters[7]]

export default function AfterHours() {
  const [featured, ...rest] = afterHoursGames
  const { period, profile: timeProfile } = useTimeOfDay()

  return (
    <div>
      <section className="grain relative min-h-[min(820px,92vh)] overflow-hidden">
        <div className="absolute inset-0">
          <img src={timeProfile.scene} alt={timeProfile.sceneAlt} className="h-full w-full object-cover object-center opacity-55" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${timeProfile.sky.to}f2 0%, ${timeProfile.sky.to}cc 46%, ${timeProfile.sky.from}44 100%)` }} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
          <div className="absolute right-0 top-0 h-full w-2/3 mix-blend-screen" style={{ background: `linear-gradient(90deg, transparent, ${timeProfile.sky.via}66)` }} />
        </div>

        <div className="relative mx-auto flex min-h-[min(820px,92vh)] max-w-7xl items-center px-5 pb-20 pt-20 sm:px-8">
          <motion.div initial="hidden" animate="visible" variants={fade} className="max-w-2xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-neon backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" /> After Hours
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/65 backdrop-blur">
                <WandSparkles className="h-3.5 w-3.5 text-gold" /> 5 interactive experiences
              </span>
              <span
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/65 backdrop-blur"
                data-testid="after-hours-period"
                data-period={period}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: timeProfile.sky.glow }} /> {timeProfile.label} · {timeProfile.environment[0]}
              </span>
            </div>
            <h1 className="font-display text-[clamp(3.3rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.055em]">
              The city
              <br />
              <span className="gradient-text">after midnight.</span>
              <br />
              <span className="font-serif font-semibold italic tracking-normal text-white/90">The people in it.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              Cinematic romance games for adults. Build attraction and trust, make choices that follow you, and meet
              characters who remember what you said. All fictional adults are 21+.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to={`/after-hours/${featured.slug}`} className="btn-primary !px-8 !py-4">
                <Play className="h-4 w-4 fill-white" /> Start with Dating Simulator
              </Link>
              <Link to="/characters" className="btn-ghost !px-7 !py-4">
                <Users className="h-4 w-4" /> Meet the cast
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white/35">
              <span className="flex items-center gap-2"><Heart className="h-3.5 w-3.5 text-neon" /> Consent-first</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-gold" /> Non-explicit</span>
              <span className="flex items-center gap-2"><Bookmark className="h-3.5 w-3.5 text-violet" /> Local saves</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
            className="pointer-events-none absolute bottom-16 right-8 hidden h-[470px] w-[420px] xl:block"
          >
            <div className="absolute inset-0 rounded-full bg-neon/20 blur-[100px]" />
            {cast.map((character, index) => (
              <div
                key={character.id}
                className="absolute overflow-hidden rounded-[26px] border border-white/15 shadow-soft"
                style={{
                  width: index === 0 ? 205 : 165,
                  height: index === 0 ? 290 : 230,
                  left: [20, 240, 60, 250][index],
                  top: [140, 40, 340, 300][index],
                  transform: `rotate(${[-6, 5, 4, -5][index]}deg)`,
                  zIndex: index === 0 ? 3 : index === 1 ? 2 : 1,
                }}
              >
                <img src={character.image} alt={character.name} className="h-full w-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 font-display text-sm font-bold">{character.name}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 bg-neon/5 py-3.5">
        <div className="marquee-track gap-10 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.3em] text-white/35">
          {Array.from({ length: 2 }).map((_, idx) => (
            <span key={idx} className="flex gap-10">
              {['21+ characters', 'Consent-first romance', 'Multiple endings', 'Save your progress', 'Male & female leads', 'Interactive 3D', 'No explicit content'].map((item) => (
                <span key={item} className="flex items-center gap-10"><span className="h-1.5 w-1.5 rounded-full bg-neon" />{item}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-3">The After Hours collection</p>
            <h2 className="font-display text-4xl font-bold sm:text-6xl">Choose your <span className="gradient-text">story</span></h2>
            <p className="mt-3 max-w-xl text-white/55">Five complete experiences — not demos. Every path saves, every route ends, every character can tell you no.</p>
          </div>
          <Link to="/characters" className="btn-ghost self-start sm:self-auto">All 12 characters <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-5">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} className="lg:col-span-3">
            <Link to={`/after-hours/${featured.slug}`} className="group relative block h-[520px] overflow-hidden rounded-[28px] border border-white/12">
              <img src={featured.image} alt="" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${featured.accent}, #ff3d9a, transparent)` }} />
              <div className="absolute bottom-0 p-7 sm:p-10">
                <span className="chip chip-active mb-4">Flagship experience</span>
                <h3 className="font-display text-3xl font-bold sm:text-5xl">{featured.title}</h3>
                <p className="mt-2 max-w-lg font-serif text-lg italic text-gold/90">{featured.kicker}</p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/65">{featured.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-white/40">
                  <span>{featured.format}</span><span>·</span><span>{featured.time}</span>
                </div>
                <span className="btn-primary mt-6">Play now <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {rest.slice(0, 2).map((game, index) => (
              <motion.div key={game.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} transition={{ delay: 0.1 + index * 0.08 }}>
                <Link to={`/after-hours/${game.slug}`} className="group relative block h-[250px] overflow-hidden rounded-[26px] border border-white/10">
                  <img src={game.image} alt="" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
                  <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${game.accent}, transparent)` }} />
                  <div className="absolute bottom-0 p-6">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">{game.format} · {game.time}</p>
                    <h3 className="font-display text-2xl font-bold">{game.title}</h3>
                    <p className="mt-1 text-xs text-white/55">{game.kicker}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-neon">Enter <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {rest.slice(2).map((game, index) => (
            <motion.div key={game.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} transition={{ delay: index * 0.08 }}>
              <Link to={`/after-hours/${game.slug}`} className="group relative block h-[280px] overflow-hidden rounded-[26px] border border-white/10">
                <img src={game.image} alt="" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${game.accent}, transparent)` }} />
                <div className="absolute inset-0 flex max-w-md flex-col justify-center p-7">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">{game.format}</p>
                  <h3 className="font-display text-3xl font-bold">{game.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{game.kicker}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-neon">Open experience <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/10 bg-[#0d0715] py-20 sm:py-24">
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-violet/15 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3">How it works</p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Not a visual novel.<br /><span className="gradient-text">A night out.</span></h2>
            <p className="mt-5 max-w-md text-white/55">Four systems run underneath every story: attraction, trust, tension and courage. They change the choices you unlock and the ending you earn.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/after-hours/dating-simulator" className="btn-primary">Play Dating Simulator <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/library" className="btn-ghost"><Bookmark className="h-4 w-4" /> My library</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Compass, title: 'Choose a route', body: 'Pick a character and a story. Male and female leads get equal screen time.' },
              { icon: Sparkles, title: 'Make it personal', body: 'Customise your name, pronouns, vibe and intensity before you start.' },
              { icon: Heart, title: 'Build the bond', body: 'Attraction, trust, tension and courage shift with every choice.' },
              { icon: WandSparkles, title: 'Earn an ending', body: 'Find up to three endings per route. Your history and endings stay saved.' },
            ].map((item, i) => (
              <div key={item.title} className="neu rounded-[22px] p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-neon/25 to-violet/20 text-neon"><item.icon className="h-5 w-5" /></span>
                  <span className="font-display text-3xl font-bold text-white/10">0{i + 1}</span>
                </div>
                <h3 className="font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-8 rounded-[32px] border border-white/10 bg-gradient-to-br from-[#220b1c] via-[#120915] to-[#0a0610] p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <span className="eyebrow">Alive character stage</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">They look back.</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/50">{periodActivitySentence(characters[0], period)}</p>
            <p className="mt-4 max-w-md text-white/60">Move your cursor. The eyes track you, the head turns, the hair follows, and the smile arrives a beat later. Built with real-time 3D, not a GIF.</p>
            <ul className="mt-5 space-y-2 text-sm text-white/55">
              {['Eye tracking and natural blinking', 'Idle breathing, hair sway and poses', 'Seven animations: wave, dance, run, sit and more', 'Outfit collections with cinematic transitions'].map((item) => (
                <li key={item} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> {item}</li>
              ))}
            </ul>
            <Link to="/characters/aurora" className="btn-primary mt-7">Meet Aurora in 3D <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="relative">
            <img src="/characters/aurora.jpg" alt="Aurora Vale, fictional adult character" className="h-[420px] w-full rounded-[26px] object-cover object-top opacity-80" />
            <div className="absolute inset-0 rounded-[26px] bg-gradient-to-t from-[#0a0610] via-transparent to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur">21+ · fictional character</span>
            <span className="absolute bottom-5 left-5 rounded-full border border-neon/40 bg-neon/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">Click to interact</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">The cast</p>
            <h2 className="font-display text-3xl font-bold sm:text-5xl">Six of each. <span className="gradient-text">No side characters.</span></h2>
          </div>
          <Link to="/characters" className="hidden text-sm font-bold text-neon sm:block">View all <ArrowRight className="inline h-4 w-4" /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[characters[0], characters[6], characters[1], characters[7]].map((character) => (
            <Link key={character.id} to={`/characters/${character.id}`} className="group relative h-64 overflow-hidden rounded-[22px] border border-white/10">
              <img src={character.image} alt={character.name} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/45">{character.personality}</p>
                <p className="font-display text-lg font-bold">{character.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
