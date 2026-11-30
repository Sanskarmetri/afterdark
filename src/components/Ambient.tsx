export default function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-40 -left-40 h-[38rem] w-[38rem] rounded-full bg-[#6d28d9]/20 blur-[130px] animate-pulseSlow" />
      <div className="absolute top-1/3 -right-52 h-[42rem] w-[42rem] rounded-full bg-[#ff3d9a]/12 blur-[150px] animate-pulseSlow" />
      <div className="absolute bottom-[-20rem] left-1/4 h-[36rem] w-[36rem] rounded-full bg-[#4c1d95]/25 blur-[140px]" />
      <div
        className="absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'linear-gradient(to bottom, black, transparent 75%)',
        }}
      />
    </div>
  )
}
