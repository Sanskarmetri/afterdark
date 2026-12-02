import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { periodOrder, periodProfiles, type TimePeriod } from '../data/dayCycle'
import { useTimeOfDay } from '../context/TimeOfDayContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

const stars = Array.from({ length: 44 }).map((_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 62}%`,
  size: index % 7 === 0 ? 3 : index % 3 === 0 ? 2 : 1,
  delay: `${(index % 11) * 0.37}s`,
}))

const birds = [
  { left: '18%', top: '26%', delay: '0s', scale: 1 },
  { left: '27%', top: '21%', delay: '1.1s', scale: 0.72 },
  { left: '67%', top: '19%', delay: '2.2s', scale: 0.85 },
]

function Celestial({ period, glow }: { period: TimePeriod; glow: string }) {
  if (period === 'night') {
    return (
      <>
        <div
          className="absolute right-[14%] top-[12%] h-16 w-16 rounded-full sm:h-20 sm:w-20"
          data-env-marker="moon"
          style={{
            background: `radial-gradient(circle at 36% 34%, #fff9ec, ${glow} 38%, ${glow}33 62%, transparent 72%)`,
            boxShadow: `0 0 60px 10px ${glow}44`,
          }}
        />
        <div className="absolute inset-0" data-env-marker="stars">
          {stars.map((star, index) => (
            <span
              key={index}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                opacity: 0.35 + (index % 4) * 0.14,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      </>
    )
  }

  const top = period === 'morning' ? '18%' : period === 'afternoon' ? '8%' : '22%'
  const right = period === 'morning' ? '15%' : period === 'afternoon' ? '13%' : '17%'
  return (
    <div
      className="absolute rounded-full animate-sunGlow"
      data-env-marker="sun"
      style={{
        top,
        right,
        width: period === 'afternoon' ? 130 : 96,
        height: period === 'afternoon' ? 130 : 96,
        background: `radial-gradient(circle at 42% 40%, #fffdf2, ${glow} 34%, ${glow}55 55%, transparent 70%)`,
        boxShadow: `0 0 90px 30px ${glow}33`,
      }}
    />
  )
}

function PeriodLayer({ period }: { period: TimePeriod }) {
  const profile = periodProfiles[period]
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 72% 16%, ${profile.sky.glow}2e, transparent 46%), radial-gradient(circle at 18% 72%, ${profile.sky.haze}1f, transparent 50%), linear-gradient(180deg, ${profile.sky.from} 0%, ${profile.sky.via} 46%, ${profile.sky.to} 100%)`,
        }}
      />
      <Celestial period={period} glow={profile.sky.glow} />

      {period === 'morning' && (
        <>
          <div className="absolute inset-x-0 bottom-0 h-1/2" data-env-marker="fog">
            <div className="absolute inset-x-[-20%] bottom-[12%] h-28 rounded-full bg-white/10 blur-3xl animate-mistDrift" />
            <div className="absolute inset-x-[-10%] bottom-[2%] h-36 rounded-full bg-white/[0.07] blur-3xl animate-mistDrift" style={{ animationDelay: '-5s' }} />
          </div>
          {birds.map((bird) => (
            <span
              key={bird.left}
              className="absolute select-none text-white/45 animate-birdGlide"
              data-env-marker="birds"
              style={{ left: bird.left, top: bird.top, animationDelay: bird.delay, fontSize: `${11 * bird.scale}px` }}
            >
              ⌄⌄
            </span>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b12] via-transparent to-transparent" />
        </>
      )}

      {period === 'afternoon' && (
        <>
          <div className="absolute inset-x-0 bottom-0 h-2/3" data-env-marker="green-shade">
            <div className="absolute bottom-0 left-[-8%] h-64 w-[55%] rounded-[100%] bg-[#1f6b55]/22 blur-[60px]" />
            <div className="absolute bottom-[-4rem] right-[-6%] h-72 w-[50%] rounded-[100%] bg-[#2b8a72]/18 blur-[70px]" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(118deg,transparent_30%,rgba(255,240,190,0.09)_46%,transparent_62%)]" data-env-marker="sun-rays" />
        </>
      )}

      {period === 'evening' && (
        <>
          <div className="absolute inset-x-0 bottom-0 h-[58%]" data-env-marker="golden-hour">
            <div className="absolute inset-x-[-10%] bottom-0 h-full bg-gradient-to-t from-[#ff7a3a]/18 via-[#ffb36a]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d0710] to-transparent" />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,158,122,0.18),transparent_62%)]" />
        </>
      )}

      {period === 'night' && (
        <>
          <div className="absolute inset-x-0 bottom-0 h-[52%]" data-env-marker="neon-skyline">
            <div className="absolute bottom-16 left-[8%] h-24 w-16 border-t border-white/10 bg-[#140b22]/80" />
            <div className="absolute bottom-16 left-[22%] h-36 w-20 border-t border-white/10 bg-[#100818]/90" />
            <div className="absolute bottom-16 left-[40%] h-20 w-24 border-t border-white/10 bg-[#150a21]/80" />
            <div className="absolute bottom-16 right-[24%] h-32 w-16 border-t border-white/10 bg-[#0f0818]/90" />
            <div className="absolute bottom-16 right-[8%] h-24 w-20 border-t border-white/10 bg-[#140b22]/80" />
            <div className="absolute bottom-0 h-24 w-full bg-gradient-to-t from-[#08050d] to-transparent" />
            <div className="absolute bottom-[6.6rem] left-[23%] h-1.5 w-1.5 animate-pulse rounded-full bg-neon/80 shadow-[0_0_12px_#ff3d9a]" />
            <div className="absolute bottom-[9.5rem] left-[44%] h-1 w-1 animate-pulse rounded-full bg-violet/80" />
            <div className="absolute bottom-[8.2rem] right-[25%] h-1.5 w-1.5 animate-pulse rounded-full bg-gold/70" />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,rgba(255,61,154,0.14),transparent_58%)]" />
        </>
      )}
    </>
  )
}

export default function Ambient() {
  const { period } = useTimeOfDay()
  const { reduced } = useReducedMotion()
  const layerRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    periodOrder.forEach((option) => {
      const layer = layerRefs.current[option]
      if (!layer) return
      gsap.to(layer, {
        autoAlpha: option === period ? 1 : 0,
        duration: reduced ? 0 : 1.5,
        ease: 'power2.out',
        overwrite: true,
      })
    })
  }, [period, reduced])

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
      data-testid="ambient-world"
      data-period={period}
    >
      {periodOrder.map((option) => (
        <div
          key={option}
          ref={(element) => { layerRefs.current[option] = element }}
          className="absolute inset-0"
          data-env={option}
          style={{ opacity: option === period ? 1 : 0, visibility: option === period ? 'visible' : 'hidden' }}
        >
          <PeriodLayer period={option} />
        </div>
      ))}

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'linear-gradient(to bottom, black, transparent 75%)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,transparent_35%,rgba(5,3,9,0.35)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,6,13,0)_55%,rgba(8,6,13,0.55)_100%)]" />
    </div>
  )
}
