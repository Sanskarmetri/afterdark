import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, Sparkles } from 'lucide-react'
import type { Character } from '../data/characters'
import { periodActivity } from '../data/dayCycle'
import { useProfile } from '../context/ProfileContext'
import { useTimeOfDay } from '../context/TimeOfDayContext'

type Props = {
  character: Character
  index?: number
  compact?: boolean
}

export default function CharacterCard({ character, index = 0, compact = false }: Props) {
  const { profile, toggleFavorite, openProfileDialog } = useProfile()
  const { period, profile: timeProfile } = useTimeOfDay()
  const favorite = profile?.favorites.includes(character.id) ?? false

  const onFavorite = (event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    if (!profile) {
      openProfileDialog()
      return
    }
    toggleFavorite(character.id)
  }

  return (
    <Link
      to={`/characters/${character.id}`}
      className={`group relative block overflow-hidden rounded-[26px] border border-white/10 bg-[#100818] transition duration-500 hover:-translate-y-1.5 hover:border-white/25 ${compact ? 'min-w-[240px]' : ''}`}
      data-period={period}
      data-testid="character-card"
    >
      <div className={`relative overflow-hidden ${compact ? 'h-56' : 'h-[340px] sm:h-[420px]'}`}>
        <img
          src={character.image}
          alt={`${character.name}, fictional adult character`}
          loading={index < 3 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-top opacity-90 transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0611] via-[#0b0611]/20 to-transparent" />
        <div
          className="absolute inset-0 opacity-25 mix-blend-screen transition duration-700 group-hover:opacity-45"
          style={{ background: `radial-gradient(circle at 70% 15%, ${character.palette.accent}55, transparent 48%)` }}
        />
        <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: `linear-gradient(90deg, ${character.palette.accent}, transparent)` }} />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
            21+
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/35 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/55 backdrop-blur" data-testid="character-card-period">
            <span className="h-1 w-1 rounded-full" style={{ background: timeProfile.sky.glow }} /> {timeProfile.label}
          </span>
        </div>
        <button
          onClick={onFavorite}
          aria-label={favorite ? `Remove ${character.name} from favourites` : `Favourite ${character.name}`}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition ${
            favorite
              ? 'border-neon/60 bg-neon/25 text-white'
              : 'border-white/15 bg-black/35 text-white/65 hover:border-neon/50 hover:text-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${favorite ? 'fill-white' : ''}`} />
        </button>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: character.palette.accent }} />
            {character.personality}
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-bold leading-tight text-white">{character.name}</h3>
              <p className="mt-1 truncate text-xs text-white/55">{character.age} · {character.role}</p>
            </div>
            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur">
              <span className="font-display text-sm font-bold text-white">{character.compatibility}%</span>
              <span className="text-[7px] font-bold uppercase tracking-wider text-white/40">match</span>
            </div>
          </div>
          {!compact && (
            <p className="mt-2 line-clamp-1 text-[10px] font-semibold text-white/45" data-testid="character-card-activity">
              <Sparkles className="mr-1 inline h-3 w-3 text-gold" /> {periodActivity(character, period)}
            </p>
          )}
          {!compact && (
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/50">{character.tagline}</p>
          )}
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
              <Sparkles className="h-3 w-3 text-gold" /> Interactive 3D
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-neon">
              Meet <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
