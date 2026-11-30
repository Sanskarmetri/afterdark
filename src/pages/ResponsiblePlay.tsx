import { useOutletContext } from 'react-router-dom'
import { ShieldCheck, Heart, SkipForward, LockKeyhole, MessageCircle, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const principles = [
  { icon: SkipForward, title: 'Everything is voluntary', text: 'Every prompt has a Skip button. Nobody owes the room an answer, a dare or an explanation.' },
  { icon: Heart, title: 'Boundaries come first', text: 'Agree on what is off-limits before you start. No challenge involves dangerous actions or forced physical contact.' },
  { icon: MessageCircle, title: 'Consent is continuous', text: 'Anyone can stop, pause or change their mind at any moment. Check in with each other, especially in a mixed group.' },
  { icon: ShieldCheck, title: 'Adults only', text: 'Entry is by self-declaration that everyone playing is 18 or older. No ID is collected, stored or verified.' },
]

export default function ResponsiblePlay() {
  const { onExit } = useOutletContext<{ onExit: () => void }>()
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-neon"><ArrowLeft className="h-4 w-4" /> Back home</Link>
      <div className="mb-12">
        <p className="eyebrow mb-3">Our house rules</p>
        <h1 className="font-display text-5xl font-bold sm:text-7xl">Play <span className="gradient-text">safe.</span></h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60">AFTERDARK is designed for laughter, not pressure. The games are cheeky and occasionally spicy, but they are never explicit, dangerous or coercive.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {principles.map((p) => (
          <div key={p.title} className="neu rounded-[22px] p-7">
            <p.icon className="mb-5 h-7 w-7 text-neon" />
            <h2 className="font-display text-xl font-bold">{p.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/55">{p.text}</p>
          </div>
        ))}
      </div>

      <section className="glass mt-10 rounded-[26px] p-7 sm:p-10">
        <div className="mb-4 flex items-center gap-3"><LockKeyhole className="h-6 w-6 text-gold" /><h2 className="font-display text-2xl font-bold">About age verification</h2></div>
        <p className="text-sm leading-relaxed text-white/60">This site uses a self-declared age gate. We do not verify identity, collect personal information or track you. The age confirmation is stored only in your browser’s local storage so you do not have to answer every visit. It is not a verified ID check, and it is not intended for anyone under 18.</p>
      </section>

      <section className="mt-10 rounded-[26px] border border-gold/20 bg-gold/5 p-7 sm:p-10">
        <h2 className="font-display text-2xl font-bold text-gold">Need to leave?</h2>
        <p className="mt-3 text-sm text-white/55">You can exit and reset the age gate at any time. Your saved players and preferences stay in your browser until you clear them yourself.</p>
        <button className="btn-ghost mt-6" onClick={onExit}>Exit AFTERDARK <ArrowLeft className="h-4 w-4" /></button>
      </section>
    </div>
  )
}
