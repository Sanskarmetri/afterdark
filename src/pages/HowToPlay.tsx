import { Link } from 'react-router-dom'
import { Users, SlidersHorizontal, Sparkles, Heart, ArrowRight, MessageCircleQuestion, Dices, Trophy, Radio } from 'lucide-react'
import { games } from '../data/games'

const steps = [
  { icon: Users, title: 'Gather your people', text: 'Two is enough; twelve is a party. Add names in any game, or share one screen and pass it around.' },
  { icon: SlidersHorizontal, title: 'Set the mood', text: 'Choose a category and an intensity: Light, Bold or Wild. You can change them at any time.' },
  { icon: Sparkles, title: 'Draw a prompt', text: 'Hit Next for a fresh question, dilemma, challenge or quiz. Every game has genuinely different content.' },
  { icon: Heart, title: 'Keep it consensual', text: 'Skip anything with one tap. No player is ever required to answer, perform or share a story.' },
]

export default function HowToPlay() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <section className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#2a0b46] via-[#150c28] to-[#0b0714] px-6 py-16 text-center sm:px-12 sm:py-24">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/20 blur-[100px]" />
        <div className="relative">
          <p className="eyebrow mb-4">The simple version</p>
          <h1 className="font-display text-5xl font-bold sm:text-7xl">How to <span className="gradient-text">play</span></h1>
          <p className="mx-auto mt-5 max-w-2xl text-white/60">AFTERDARK is a browser-based party game collection for adults. No downloads, accounts or equipment — just people willing to be a little bit silly.</p>
          <Link to="/games" className="btn-primary mt-8">Browse the games <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <div key={step.title} className="neu rounded-[22px] p-6">
            <div className="mb-5 flex items-start justify-between">
              <step.icon className="h-7 w-7 text-neon" />
              <span className="font-display text-3xl font-bold text-white/10">0{i + 1}</span>
            </div>
            <h2 className="font-display text-lg font-bold">{step.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/50">{step.text}</p>
          </div>
        ))}
      </section>

      <section className="mt-20">
        <h2 className="mb-8 font-display text-3xl font-bold sm:text-5xl">The games, <span className="gradient-text">explained</span></h2>
        <div className="grid gap-4 md:grid-cols-2">
          {games.map((g) => (
            <Link key={g.slug} to={`/games/${g.slug}`} className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-neon/40 hover:bg-white/[0.06]">
              <img src={g.image} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-bold">{g.name}</h3>
                  <ArrowRight className="h-4 w-4 text-neon opacity-0 transition group-hover:opacity-100" />
                </div>
                <p className="mt-1 text-sm text-white/50">{g.description}</p>
                <p className="mt-2 text-[11px] font-bold text-gold">{g.players} · {g.time}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-5 md:grid-cols-3">
        {[
          { icon: MessageCircleQuestion, t: 'Truth or Dare', d: 'Pick a category, pick truth or dare, then answer or perform. One point per completed prompt.' },
          { icon: Dices, t: 'Would You Rather', d: 'Choose an option and defend it. The room tally shows which side is winning.' },
          { icon: Trophy, t: 'Most Likely To', d: 'Everyone taps the name that fits the prompt. Highest crown count at the end wins.' },
          { icon: Radio, t: 'Game night hub', d: 'A local room code and shared scoreboard for people on one screen or in one browser.' },
          { icon: Sparkles, t: 'Random challenges', d: 'Filter by category and intensity, then generate as many safe challenges as you like.' },
          { icon: Heart, t: 'Couples', d: 'Answer separately, compare playfully, and keep anything private you want to keep private.' },
        ].map((item) => (
          <div key={item.t} className="glass rounded-2xl p-6">
            <item.icon className="mb-4 h-6 w-6 text-gold" />
            <h3 className="font-display font-bold">{item.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/50">{item.d}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
