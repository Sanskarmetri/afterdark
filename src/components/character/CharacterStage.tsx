import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { Character } from '../../data/characters'
import type { Outfit } from '../../data/outfits'
import { periodActivity, periodProfiles, type TimePeriod } from '../../data/dayCycle'
import CharacterModel, { type CharacterPose } from './CharacterModel'

type Props = {
  character: Character
  outfit: Outfit
  pose: CharacterPose
  reducedMotion: boolean
  period?: TimePeriod
  activity?: string
  onInteract?: () => void
  onOpenProfile?: () => void
  className?: string
}

function CameraRig() {
  const { camera } = useThree()
  useEffect(() => {
    camera.lookAt(0, 1.02, 0)
    camera.updateProjectionMatrix()
  }, [camera])
  return null
}

function Dust({ colour, animated }: { colour: string; animated: boolean }) {
  const group = useRef<THREE.Group>(null!)
  const positions = useMemo(() => Array.from({ length: 26 }).map((_, index) => {
    const angle = index * 2.399
    const radius = 0.45 + ((index * 37) % 100) / 70
    return [
      Math.cos(angle) * radius,
      0.15 + ((index * 53) % 170) / 100,
      Math.sin(angle) * radius - 0.3,
    ] as [number, number, number]
  }), [])

  useFrame((_, delta) => {
    if (animated && group.current) group.current.rotation.y += delta * 0.028
  })

  return (
    <group ref={group}>
      {positions.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.006 + (index % 3) * 0.002, 6, 6]} />
          <meshBasicMaterial color={colour} transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  )
}

function StageScene({ character, outfit, pose, reducedMotion, period = 'night', noticed }: Omit<Props, 'onInteract' | 'onOpenProfile' | 'className' | 'activity'> & { noticed: boolean }) {
  const time = periodProfiles[period]
  const light = time.lighting
  return (
    <>
      <color attach="background" args={[light.background]} />
      <fog attach="fog" args={[light.fog, 3.6, 7]} />
      <ambientLight intensity={light.ambient} />
      <directionalLight position={[2.5, 3.8, 4]} intensity={light.keyIntensity} color={light.keyColor} />
      <pointLight position={[-2.2, 2, 1.8]} intensity={light.fillIntensity} color={light.fillColor} distance={6} />
      <pointLight position={[1.7, 1.2, 2.2]} intensity={light.fillIntensity * 0.72} color={character.palette.accent} distance={5} />
      <directionalLight position={[0, 2, -3]} intensity={light.rimIntensity} color={light.rimColor} />

      <mesh position={[0, 1.1, -1.65]}>
        <planeGeometry args={[7, 4.5]} />
        <meshStandardMaterial color={light.background} emissive={time.sky.via} emissiveIntensity={0.35} roughness={1} />
      </mesh>
      <mesh position={[0, 1.05, -1.25]}>
        <torusGeometry args={[1.48, 0.009, 8, 90]} />
        <meshBasicMaterial color={time.sky.glow} transparent opacity={0.42} />
      </mesh>
      <mesh position={[0, 1.05, -1.32]} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[1.15, 0.004, 8, 80]} />
        <meshBasicMaterial color={character.palette.from} transparent opacity={0.55} />
      </mesh>

      <mesh position={[0, -0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.8, 64]} />
        <meshStandardMaterial color={light.background} roughness={0.42} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.82, 0.008, 8, 70]} />
        <meshBasicMaterial color={time.sky.glow} transparent opacity={0.6} />
      </mesh>

      <Dust colour={time.sky.glow} animated={!reducedMotion} />
      <Aura character={character} noticed={noticed} animated={!reducedMotion} />
      <CharacterModel
        character={character}
        outfit={outfit}
        pose={pose}
        noticed={noticed}
        reducedMotion={reducedMotion}
        period={period}
        modelUrl={character.modelUrl}
      />
    </>
  )
}

function Aura({ character, noticed, animated }: { character: Character; noticed: boolean; animated: boolean }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((_, delta) => {
    if (!ref.current || !animated) return
    const target = noticed ? 1.25 : 1
    ref.current.scale.x = THREE.MathUtils.damp(ref.current.scale.x, target, 4, delta)
    ref.current.scale.y = THREE.MathUtils.damp(ref.current.scale.y, target, 4, delta)
  })
  return (
    <mesh ref={ref} position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.84, 0.92, 64]} />
      <meshBasicMaterial color={character.palette.accent} transparent opacity={0.16} side={THREE.DoubleSide} />
    </mesh>
  )
}

export default function CharacterStage({
  character, outfit, pose, reducedMotion, period = 'night', activity, onInteract, onOpenProfile, className = '',
}: Props) {
  const [noticed, setNoticed] = useState(false)
  const time = periodProfiles[period]
  const currentActivity = activity ?? periodActivity(character, period)

  return (
    <div
      className={`group relative isolate touch-manipulation overflow-hidden rounded-[26px] border border-white/10 bg-[#08050d] ${className}`}
      onPointerEnter={() => setNoticed(true)}
      onPointerLeave={() => setNoticed(false)}
      onClick={onInteract}
      onDoubleClick={onOpenProfile}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onInteract?.()
      }}
      role="button"
      tabIndex={0}
      aria-label={`Interactive 3D character stage: ${character.name}. ${time.label}. Press Enter to interact. Use the separate profile control for more details.`}
      data-testid="character-stage"
      data-period={period}
      data-outfit={outfit.id}
    >
      <div className="absolute inset-0 z-0">
        <Canvas
          dpr={[1, 1.65]}
          camera={{ position: [0, 1.25, 3.55], fov: 37, near: 0.1, far: 20 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
        >
          <Suspense fallback={null}>
            <CameraRig />
            <StageScene character={character} outfit={outfit} pose={pose} reducedMotion={reducedMotion} period={period} noticed={noticed} />
          </Suspense>
        </Canvas>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_38%,transparent_20%,rgba(8,5,13,0.55)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#08050d] to-transparent" />

      <div className="pointer-events-none absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: time.sky.glow }} /> {time.label} · Alive 3D
      </div>
      <div className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45 backdrop-blur">
        {time.environment[0]}
      </div>

      <div className={`pointer-events-none absolute inset-x-0 bottom-5 z-20 flex flex-col items-center gap-2 px-4 text-center transition-opacity duration-500 ${noticed ? 'opacity-100' : 'opacity-80'}`}>
        <span className="max-w-[92%] rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[10px] font-semibold text-white/70 backdrop-blur">
          {noticed ? `${character.name.split(' ')[0]} noticed you` : currentActivity}
        </span>
        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/30">Click to interact · double-click for full profile</span>
      </div>
    </div>
  )
}


