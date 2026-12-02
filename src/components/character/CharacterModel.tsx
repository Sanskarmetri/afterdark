import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { Character } from '../../data/characters'
import { outfitForCharacter, type Outfit } from '../../data/outfits'
import { periodProfiles, type TimePeriod } from '../../data/dayCycle'

export type CharacterPose = 'idle' | 'wave' | 'dance' | 'walk' | 'run' | 'turn' | 'sit'

type Props = {
  character: Character
  outfit: Outfit
  pose: CharacterPose
  noticed: boolean
  reducedMotion: boolean
  period?: TimePeriod
  modelUrl?: string
}

const damp = THREE.MathUtils.damp
const clamp = THREE.MathUtils.clamp

export default function CharacterModel({
  character, outfit, pose, noticed, reducedMotion, period = 'night', modelUrl,
}: Props) {
  if (modelUrl) {
    return (
      <GltfBoundary fallback={<ProceduralModel character={character} outfit={outfit} pose={pose} noticed={noticed} reducedMotion={reducedMotion} period={period} />}>
        <Suspense fallback={<ProceduralModel character={character} outfit={outfit} pose={pose} noticed={noticed} reducedMotion={reducedMotion} period={period} />}>
          <GltfModel url={modelUrl} />
        </Suspense>
      </GltfBoundary>
    )
  }
  return <ProceduralModel character={character} outfit={outfit} pose={pose} noticed={noticed} reducedMotion={reducedMotion} period={period} />
}

function GltfModel({ url }: { url: string }) {
  const { scene } = useLoader(GLTFLoader, url)
  const clone = useMemo(() => scene.clone(true), [scene])
  return <primitive object={clone} position={[0, 0, 0]} />
}

class GltfBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function ProceduralModel({
  character, outfit, pose, noticed, reducedMotion, period,
}: Required<Pick<Props, 'character' | 'outfit' | 'pose' | 'noticed' | 'reducedMotion'>> & { period: TimePeriod }) {
  const time = periodProfiles[period]
  const root = useRef<THREE.Group>(null!)
  const hips = useRef<THREE.Group>(null!)
  const chest = useRef<THREE.Mesh>(null!)
  const head = useRef<THREE.Group>(null!)
  const hair = useRef<THREE.Group>(null!)
  const leftEye = useRef<THREE.Group>(null!)
  const rightEye = useRef<THREE.Group>(null!)
  const pupils = useRef<THREE.Group>(null!)
  const mouth = useRef<THREE.Mesh>(null!)
  const leftArm = useRef<THREE.Group>(null!)
  const rightArm = useRef<THREE.Group>(null!)
  const leftElbow = useRef<THREE.Group>(null!)
  const rightElbow = useRef<THREE.Group>(null!)
  const leftLeg = useRef<THREE.Group>(null!)
  const rightLeg = useRef<THREE.Group>(null!)
  const leftKnee = useRef<THREE.Group>(null!)
  const rightKnee = useRef<THREE.Group>(null!)
  const poseStart = useRef(0)
  const blinkClock = useRef(2.2)
  const blinkAmount = useRef(0)

  useEffect(() => {
    poseStart.current = performance.now() / 1000
  }, [pose])

  const style = outfitForCharacter(character.model.outfit, outfit)
  const palette = outfit.id === 'signature'
    ? { primary: character.palette.to, secondary: character.palette.from, accent: character.palette.accent }
    : { primary: outfit.primary, secondary: outfit.secondary, accent: outfit.accent }

  const skin = character.model.skin
  const hairColour = character.model.hair
  const isGown = style === 'gown'
  const isSuit = style === 'suit'
  const isFantasy = style === 'fantasy'
  const isCasual = style === 'casual'
  const isFeminine = character.gender === 'female'

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const t = state.clock.elapsedTime
    const pointer = state.pointer
    const motion = reducedMotion ? 0.15 : 1
    const poseAge = Math.max(0, t - poseStart.current)
    const breathSpeed = 1.25 + time.idleEnergy * 0.3
    const breath = Math.sin(t * breathSpeed) * 0.012 * motion
    if (chest.current) {
      chest.current.scale.set(1 + breath * 0.3, 1 + breath, 1 + breath * 0.3)
    }
    if (hips.current) {
      hips.current.position.y = damp(hips.current.position.y, pose === 'sit' ? -0.32 : 0, 7, delta)
    }
    if (root.current) {
      let targetY = 0
      let targetX = 0
      if (pose === 'run') {
        targetY = Math.abs(Math.sin(t * 9 * motion)) * 0.045 * motion
        targetX = Math.sin(t * 4.5 * motion) * 0.055 * motion
      } else if (pose === 'walk') {
        targetY = Math.abs(Math.sin(t * 4.5 * motion)) * 0.018 * motion
        targetX = Math.sin(t * 2.25 * motion) * 0.03 * motion
      } else if (pose === 'dance') {
        targetX = Math.sin(t * 2.1 * motion) * 0.035 * motion
      } else {
        targetX = Math.sin(t * (0.42 + time.idleEnergy * 0.16)) * 0.014 * time.idleEnergy * motion
      }
      root.current.position.y = damp(root.current.position.y, targetY, 8, delta)
      root.current.position.x = damp(root.current.position.x, targetX, 6, delta)
      const idleSway = pose === 'idle' || pose === 'walk' || pose === 'run'
        ? Math.sin(t * (0.34 + time.idleEnergy * 0.18)) * 0.012 * time.idleEnergy * motion
        : 0
      root.current.rotation.z = damp(root.current.rotation.z, idleSway, 4, delta)

      if (pose === 'turn') {
        root.current.rotation.y = clamp(poseAge / 2.35, 0, 1) * Math.PI * 2
      } else {
        const normalised = root.current.rotation.y % (Math.PI * 2)
        root.current.rotation.y = normalised > Math.PI ? normalised - Math.PI * 2 : normalised
        root.current.rotation.y = damp(root.current.rotation.y, 0, 8, delta)
      }
    }

    const headTargetY = pointer.x * 0.5 * motion
    const headTargetX = -pointer.y * 0.2 * motion
    if (head.current) {
      const timeTilt = period === 'morning' ? 0.022 : period === 'afternoon' ? -0.012 : period === 'evening' ? 0.035 : -0.022
      head.current.rotation.y = damp(head.current.rotation.y, headTargetY, 5.5, delta)
      head.current.rotation.x = damp(head.current.rotation.x, headTargetX + (noticed ? -0.015 : 0), 5.5, delta)
      head.current.rotation.z = damp(
        head.current.rotation.z,
        noticed ? -0.07 : Math.sin(t * 0.7) * 0.012 * motion + timeTilt,
        4,
        delta,
      )
      head.current.position.y = damp(
        head.current.position.y,
        1.635 + Math.sin(t * breathSpeed) * 0.004 * motion,
        6,
        delta,
      )
    }

    if (pupils.current) {
      pupils.current.position.x = damp(pupils.current.position.x, pointer.x * 0.011 * motion, 12, delta)
      pupils.current.position.y = damp(pupils.current.position.y, pointer.y * 0.006 * motion, 12, delta)
    }

    blinkClock.current -= delta
    if (blinkClock.current <= 0) {
      blinkClock.current = 2.2 + Math.random() * 3.6
      blinkAmount.current = 1
    }
    blinkAmount.current = damp(blinkAmount.current, 0, 13, delta)
    const eyeScale = 1 - blinkAmount.current * 0.92
    if (leftEye.current) leftEye.current.scale.y = eyeScale
    if (rightEye.current) rightEye.current.scale.y = eyeScale

    if (mouth.current) {
      const periodSmile = period === 'morning' ? 1.08 : period === 'afternoon' ? 1.26 : period === 'evening' ? 1.18 : 1.12
      const smile = noticed ? 1.3 : periodSmile
      mouth.current.scale.x = damp(mouth.current.scale.x, smile, 5, delta)
      mouth.current.scale.y = damp(mouth.current.scale.y, noticed ? 1.15 : period === 'morning' ? 0.9 : 0.96, 5, delta)
    }

    if (hair.current) {
      hair.current.rotation.z = damp(
        hair.current.rotation.z,
        -headTargetY * 0.14 + Math.sin(t * (0.9 + time.hairMotion * 0.3)) * 0.012 * time.hairMotion * motion,
        4,
        delta,
      )
      hair.current.rotation.x = damp(
        hair.current.rotation.x,
        pose === 'run' ? -0.13 * time.hairMotion * motion : pose === 'walk' ? -0.045 * time.hairMotion * motion : 0,
        4,
        delta,
      )
    }

    let lArmZ = -0.11 + Math.sin(t * 1.2) * 0.012 * motion
    let rArmZ = 0.11 + Math.sin(t * 1.2 + 1) * 0.012 * motion
    let lArmX = 0.02
    let rArmX = -0.02
    let lElbowZ = -0.06
    let rElbowZ = 0.06
    let lElbowX = 0
    let rElbowX = 0
    let lLegX = 0
    let rLegX = 0
    let lKneeX = 0
    let rKneeX = 0

    if (pose === 'idle') {
      if (noticed) {
        lArmZ = -0.35
        rArmZ = 0.38
        lElbowZ = -0.42
        rElbowZ = 0.42
      } else if (period === 'morning') {
        if (isFeminine) {
          lArmZ = -0.3
          lElbowZ = -0.52
          lElbowX = -0.18
          rArmZ = 0.14
        } else {
          lArmZ = -0.22
          lElbowX = -0.58
          rArmZ = 0.16
        }
      } else if (period === 'afternoon') {
        lArmZ = -0.17
        rArmZ = 0.26
        lElbowZ = -0.28
        rElbowZ = 0.34
        lElbowX = -0.12
        rElbowX = -0.1
      } else if (period === 'evening') {
        if (isFeminine) {
          lArmZ = -0.27
          lElbowZ = -0.36
          lElbowX = -0.2
          rArmZ = 0.12
        } else {
          lArmZ = -0.14
          rArmZ = 0.2
          rElbowX = -0.42
          rElbowZ = 0.28
        }
      } else {
        if (isFeminine) {
          lArmZ = -0.2
          rArmZ = 0.14
          lElbowZ = -0.26
          rElbowZ = 0.26
        } else {
          lArmZ = -0.1
          rArmZ = 0.1
          rElbowX = -0.22
          rElbowZ = 0.18
        }
      }
    } else if (pose === 'wave') {
      rArmZ = 2.05
      rElbowZ = 0.28 + Math.sin(t * 7 * motion) * 0.42
      lArmZ = -0.18
    } else if (pose === 'dance') {
      lArmZ = -1.18 + Math.sin(t * 3 * motion) * 0.42
      rArmZ = 1.18 - Math.sin(t * 3 * motion) * 0.42
      lElbowZ = -0.7
      rElbowZ = 0.7
      lLegX = Math.sin(t * 3 * motion) * 0.15
      rLegX = -Math.sin(t * 3 * motion) * 0.15
      if (hips.current) hips.current.rotation.z = Math.sin(t * 3 * motion) * 0.055
    } else if (pose === 'walk' || pose === 'run') {
      const speed = pose === 'run' ? 9 : 4.4
      const amount = pose === 'run' ? 0.72 : 0.34
      const phase = t * speed * motion
      lLegX = Math.sin(phase) * amount
      rLegX = -Math.sin(phase) * amount
      lKneeX = Math.max(0, -Math.sin(phase)) * (pose === 'run' ? 1.15 : 0.5)
      rKneeX = Math.max(0, Math.sin(phase)) * (pose === 'run' ? 1.15 : 0.5)
      lArmX = -Math.sin(phase) * (pose === 'run' ? 0.8 : 0.35)
      rArmX = Math.sin(phase) * (pose === 'run' ? 0.8 : 0.35)
      lElbowX = -0.5
      rElbowX = -0.5
      lArmZ = -0.08
      rArmZ = 0.08
    } else if (pose === 'sit') {
      lLegX = -1.2
      rLegX = -1.2
      lKneeX = 1.25
      rKneeX = 1.25
      lArmZ = -0.45
      rArmZ = 0.45
      lElbowX = -0.7
      rElbowX = -0.7
    }

    if (leftArm.current) {
      leftArm.current.rotation.z = damp(leftArm.current.rotation.z, lArmZ, 7, delta)
      leftArm.current.rotation.x = damp(leftArm.current.rotation.x, lArmX, 7, delta)
    }
    if (rightArm.current) {
      rightArm.current.rotation.z = damp(rightArm.current.rotation.z, rArmZ, 7, delta)
      rightArm.current.rotation.x = damp(rightArm.current.rotation.x, rArmX, 7, delta)
    }
    if (leftElbow.current) {
      leftElbow.current.rotation.z = damp(leftElbow.current.rotation.z, lElbowZ, 8, delta)
      leftElbow.current.rotation.x = damp(leftElbow.current.rotation.x, lElbowX, 8, delta)
    }
    if (rightElbow.current) {
      rightElbow.current.rotation.z = damp(rightElbow.current.rotation.z, rElbowZ, 8, delta)
      rightElbow.current.rotation.x = damp(rightElbow.current.rotation.x, rElbowX, 8, delta)
    }
    if (leftLeg.current) leftLeg.current.rotation.x = damp(leftLeg.current.rotation.x, lLegX, 8, delta)
    if (rightLeg.current) rightLeg.current.rotation.x = damp(rightLeg.current.rotation.x, rLegX, 8, delta)
    if (leftKnee.current) leftKnee.current.rotation.x = damp(leftKnee.current.rotation.x, lKneeX, 9, delta)
    if (rightKnee.current) rightKnee.current.rotation.x = damp(rightKnee.current.rotation.x, rKneeX, 9, delta)
    if (hips.current && pose !== 'dance') {
      hips.current.rotation.z = damp(hips.current.rotation.z, Math.sin(t * 0.75) * 0.005 * motion, 5, delta)
    }
  })

  const legCover = isSuit || isCasual ? palette.secondary : isFantasy ? '#1b1424' : skin
  const shoeColour = isFantasy ? '#3a2a1e' : '#120b12'

  return (
    <group ref={root}>
      <group ref={hips} position={[0, 0, 0]}>
        {/* Base body, always covered */}
        <mesh position={[0, 0.9, 0]} scale={[1, 0.8, 0.82]}>
          <sphereGeometry args={[0.26, 24, 18]} />
          <meshStandardMaterial color="#1a1020" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <capsuleGeometry args={[0.19, 0.25, 6, 18]} />
          <meshStandardMaterial color="#170e1e" roughness={0.85} />
        </mesh>

        {/* Legs */}
        <group ref={leftLeg} position={[-0.13, 0.82, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.075, 0.32, 5, 14]} />
            <meshStandardMaterial color={legCover} roughness={0.75} />
          </mesh>
          <group ref={leftKnee} position={[0, -0.42, 0]}>
            <mesh position={[0, -0.19, 0]}>
              <capsuleGeometry args={[0.06, 0.29, 5, 14]} />
              <meshStandardMaterial color={legCover} roughness={0.75} />
            </mesh>
            <mesh position={[0, -0.4, 0.035]} scale={[0.9, 0.55, 1.45]}>
              <sphereGeometry args={[0.085, 16, 12]} />
              <meshStandardMaterial color={shoeColour} roughness={0.5} metalness={0.15} />
            </mesh>
          </group>
        </group>
        <group ref={rightLeg} position={[0.13, 0.82, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.075, 0.32, 5, 14]} />
            <meshStandardMaterial color={legCover} roughness={0.75} />
          </mesh>
          <group ref={rightKnee} position={[0, -0.42, 0]}>
            <mesh position={[0, -0.19, 0]}>
              <capsuleGeometry args={[0.06, 0.29, 5, 14]} />
              <meshStandardMaterial color={legCover} roughness={0.75} />
            </mesh>
            <mesh position={[0, -0.4, 0.035]} scale={[0.9, 0.55, 1.45]}>
              <sphereGeometry args={[0.085, 16, 12]} />
              <meshStandardMaterial color={shoeColour} roughness={0.5} metalness={0.15} />
            </mesh>
          </group>
        </group>

        {/* Torso */}
        <mesh ref={chest} position={[0, 1.2, 0]} scale={[1, 1, 0.74]}>
          <capsuleGeometry args={[0.235, 0.3, 8, 20]} />
          <meshStandardMaterial color={palette.primary} roughness={0.58} metalness={isGown || isSuit ? 0.18 : 0.05} />
        </mesh>
        <mesh position={[0, 1.02, 0]} scale={[1, 0.85, 0.75]}>
          <capsuleGeometry args={[0.205, 0.16, 6, 18]} />
          <meshStandardMaterial color={palette.secondary} roughness={0.65} />
        </mesh>

        {/* Outfit layers */}
        {isGown && (
          <>
            <mesh position={[0, 0.7, 0]} rotation={[0, 0, 0]}>
              <cylinderGeometry args={[0.245, 0.66, 0.86, 36, 1, true]} />
              <meshStandardMaterial color={palette.primary} roughness={0.48} metalness={0.22} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 1.22, 0.02]} scale={[1.03, 1.03, 0.79]}>
              <capsuleGeometry args={[0.24, 0.29, 6, 22]} />
              <meshStandardMaterial color={palette.secondary} roughness={0.45} metalness={0.24} />
            </mesh>
            <mesh position={[0, 1.38, 0.15]} rotation={[0.1, 0, 0]}>
              <boxGeometry args={[0.25, 0.018, 0.02]} />
              <meshStandardMaterial color={palette.accent} metalness={0.8} roughness={0.25} />
            </mesh>
          </>
        )}
        {isSuit && (
          <>
            <mesh position={[0, 1.18, 0]} scale={[1.04, 1.04, 0.8]}>
              <capsuleGeometry args={[0.24, 0.3, 6, 20]} />
              <meshStandardMaterial color={palette.primary} roughness={0.55} metalness={0.12} />
            </mesh>
            <mesh position={[0, 1.02, 0]} rotation={[0, 0, 0]}>
              <cylinderGeometry args={[0.25, 0.31, 0.36, 26, 1, true]} />
              <meshStandardMaterial color={palette.primary} roughness={0.6} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 1.26, 0.17]} rotation={[0, 0, 0.78]}>
              <boxGeometry args={[0.055, 0.33, 0.018]} />
              <meshStandardMaterial color={palette.secondary} roughness={0.4} metalness={0.1} />
            </mesh>
            <mesh position={[0, 1.26, 0.18]} rotation={[0, 0, -0.78]}>
              <boxGeometry args={[0.055, 0.33, 0.018]} />
              <meshStandardMaterial color={palette.secondary} roughness={0.4} metalness={0.1} />
            </mesh>
            <mesh position={[0, 1.3, 0.19]}>
              <boxGeometry args={[0.06, 0.18, 0.012]} />
              <meshStandardMaterial color="#dcb68a" metalness={0.5} roughness={0.35} />
            </mesh>
          </>
        )}
        {isFantasy && (
          <>
            <mesh position={[0, 1.14, 0]} scale={[1.04, 1, 0.8]}>
              <capsuleGeometry args={[0.245, 0.3, 6, 20]} />
              <meshStandardMaterial color={palette.primary} roughness={0.55} metalness={0.12} />
            </mesh>
            <mesh position={[0, 0.92, 0]}>
              <cylinderGeometry args={[0.24, 0.4, 0.48, 28, 1, true]} />
              <meshStandardMaterial color={palette.secondary} roughness={0.6} metalness={0.1} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 1.2, -0.18]} rotation={[0.12, 0, 0]}>
              <planeGeometry args={[0.78, 1.25]} />
              <meshStandardMaterial color={palette.secondary} roughness={0.75} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 1.4, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.15, 0.012, 8, 28]} />
              <meshStandardMaterial color={palette.accent} metalness={0.85} roughness={0.2} emissive={palette.accent} emissiveIntensity={0.35} />
            </mesh>
          </>
        )}
        {isCasual && (
          <>
            <mesh position={[0, 1.17, 0]} scale={[1.02, 1.04, 0.82]}>
              <capsuleGeometry args={[0.245, 0.3, 6, 20]} />
              <meshStandardMaterial color={palette.primary} roughness={0.9} />
            </mesh>
            <mesh position={[0, 1.05, 0]}>
              <cylinderGeometry args={[0.22, 0.25, 0.2, 22]} />
              <meshStandardMaterial color={palette.secondary} roughness={0.95} />
            </mesh>
          </>
        )}

        {/* Arms */}
        <group ref={leftArm} position={[-0.315, 1.36, 0]}>
          <mesh position={[0, -0.16, 0]}>
            <capsuleGeometry args={[0.062, 0.2, 5, 12]} />
            <meshStandardMaterial color={isGown || isFantasy ? skin : palette.primary} roughness={0.65} />
          </mesh>
          <group ref={leftElbow} position={[0, -0.32, 0]}>
            <mesh position={[0, -0.15, 0]}>
              <capsuleGeometry args={[0.052, 0.2, 5, 12]} />
              <meshStandardMaterial color={isGown || isFantasy ? skin : palette.primary} roughness={0.65} />
            </mesh>
            <mesh position={[0, -0.32, 0.01]} scale={[0.8, 1, 0.72]}>
              <sphereGeometry args={[0.075, 14, 12]} />
              <meshStandardMaterial color={skin} roughness={0.7} />
            </mesh>
            {character.model.accessory === 'watch' && (
              <mesh position={[0, -0.26, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.06, 0.012, 6, 18]} />
                <meshStandardMaterial color={palette.accent} metalness={0.9} roughness={0.2} />
              </mesh>
            )}
          </group>
        </group>
        <group ref={rightArm} position={[0.315, 1.36, 0]}>
          <mesh position={[0, -0.16, 0]}>
            <capsuleGeometry args={[0.062, 0.2, 5, 12]} />
            <meshStandardMaterial color={isGown || isFantasy ? skin : palette.primary} roughness={0.65} />
          </mesh>
          <group ref={rightElbow} position={[0, -0.32, 0]}>
            <mesh position={[0, -0.15, 0]}>
              <capsuleGeometry args={[0.052, 0.2, 5, 12]} />
              <meshStandardMaterial color={isGown || isFantasy ? skin : palette.primary} roughness={0.65} />
            </mesh>
            <mesh position={[0, -0.32, 0.01]} scale={[0.8, 1, 0.72]}>
              <sphereGeometry args={[0.075, 14, 12]} />
              <meshStandardMaterial color={skin} roughness={0.7} />
            </mesh>
            {character.model.accessory === 'ring' && (
              <mesh position={[0.03, -0.33, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.022, 0.006, 5, 12]} />
                <meshStandardMaterial color="#d9c6ff" metalness={0.9} roughness={0.15} />
              </mesh>
            )}
          </group>
        </group>

        {/* Neck + head */}
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.075, 0.09, 0.14, 16]} />
          <meshStandardMaterial color={skin} roughness={0.62} />
        </mesh>
        <group ref={head} position={[0, 1.635, 0]}>
          <mesh scale={[0.9, 1.08, 0.94]}>
            <sphereGeometry args={[0.205, 28, 22]} />
            <meshStandardMaterial color={skin} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.125, 0.035]} scale={[0.78, 0.6, 0.82]}>
            <sphereGeometry args={[0.16, 20, 16]} />
            <meshStandardMaterial color={skin} roughness={0.58} />
          </mesh>
          <mesh position={[-0.196, -0.005, 0.01]} scale={[0.32, 0.55, 0.26]}>
            <sphereGeometry args={[0.075, 12, 10]} />
            <meshStandardMaterial color={skin} roughness={0.6} />
          </mesh>
          <mesh position={[0.196, -0.005, 0.01]} scale={[0.32, 0.55, 0.26]}>
            <sphereGeometry args={[0.075, 12, 10]} />
            <meshStandardMaterial color={skin} roughness={0.6} />
          </mesh>

          <mesh position={[0, -0.015, 0.195]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.028, 0.05, 12]} />
            <meshStandardMaterial color={skin} roughness={0.55} />
          </mesh>

          <group ref={pupils}>
            <group ref={leftEye} position={[-0.073, 0.025, 0.178]}>
              <mesh scale={[1, 0.62, 0.45]}>
                <sphereGeometry args={[0.042, 18, 12]} />
                <meshStandardMaterial color="#f7f1ef" roughness={0.25} />
              </mesh>
              <mesh position={[0, 0, 0.022]} scale={[1, 0.95, 0.45]}>
                <sphereGeometry args={[0.023, 16, 12]} />
                <meshStandardMaterial color={character.gender === 'female' ? '#4b261a' : '#243726'} roughness={0.18} metalness={0.1} />
              </mesh>
              <mesh position={[0, 0, 0.033]} scale={[1, 1, 0.5]}>
                <sphereGeometry args={[0.0105, 12, 10]} />
                <meshStandardMaterial color="#090607" roughness={0.2} />
              </mesh>
              <mesh position={[0.006, 0.006, 0.037]}>
                <sphereGeometry args={[0.0034, 8, 8]} />
                <meshBasicMaterial color="#fff" />
              </mesh>
            </group>
            <group ref={rightEye} position={[0.073, 0.025, 0.178]}>
              <mesh scale={[1, 0.62, 0.45]}>
                <sphereGeometry args={[0.042, 18, 12]} />
                <meshStandardMaterial color="#f7f1ef" roughness={0.25} />
              </mesh>
              <mesh position={[0, 0, 0.022]} scale={[1, 0.95, 0.45]}>
                <sphereGeometry args={[0.023, 16, 12]} />
                <meshStandardMaterial color={character.gender === 'female' ? '#4b261a' : '#243726'} roughness={0.18} metalness={0.1} />
              </mesh>
              <mesh position={[0, 0, 0.033]} scale={[1, 1, 0.5]}>
                <sphereGeometry args={[0.0105, 12, 10]} />
                <meshStandardMaterial color="#090607" roughness={0.2} />
              </mesh>
              <mesh position={[0.006, 0.006, 0.037]}>
                <sphereGeometry args={[0.0034, 8, 8]} />
                <meshBasicMaterial color="#fff" />
              </mesh>
            </group>
          </group>

          <mesh position={[-0.075, 0.09, 0.178]} rotation={[0, 0, -0.1]}>
            <boxGeometry args={[0.075, 0.012, 0.018]} />
            <meshStandardMaterial color={hairColour} roughness={0.7} />
          </mesh>
          <mesh position={[0.075, 0.09, 0.178]} rotation={[0, 0, 0.1]}>
            <boxGeometry args={[0.075, 0.012, 0.018]} />
            <meshStandardMaterial color={hairColour} roughness={0.7} />
          </mesh>

          <mesh ref={mouth} position={[0, -0.09, 0.19]} scale={[1, 0.93, 1]}>
            <sphereGeometry args={[0.041, 18, 10]} />
            <meshStandardMaterial color="#9f4057" roughness={0.32} />
          </mesh>
          <mesh position={[0, -0.075, 0.2]} scale={[1, 0.4, 0.4]}>
            <sphereGeometry args={[0.034, 14, 8]} />
            <meshStandardMaterial color="#b85b6a" roughness={0.34} />
          </mesh>

          {character.id === 'rowan' && (
            <group position={[0, 0.025, 0.2]}>
              <mesh position={[-0.073, 0, 0]}>
                <torusGeometry args={[0.047, 0.0045, 8, 24]} />
                <meshStandardMaterial color="#d7c4a3" metalness={0.5} roughness={0.35} />
              </mesh>
              <mesh position={[0.073, 0, 0]}>
                <torusGeometry args={[0.047, 0.0045, 8, 24]} />
                <meshStandardMaterial color="#d7c4a3" metalness={0.5} roughness={0.35} />
              </mesh>
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.055, 0.005, 0.005]} />
                <meshStandardMaterial color="#d7c4a3" metalness={0.5} roughness={0.35} />
              </mesh>
            </group>
          )}

          {/* Hair */}
          <group ref={hair}>
            <mesh position={[0, 0.055, -0.012]} rotation={[0, 0, 0]} scale={[1.07, 1.03, 1.05]}>
              <sphereGeometry args={[0.205, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
              <meshStandardMaterial color={hairColour} roughness={0.62} />
            </mesh>
            <mesh position={[-0.11, 0.08, 0.14]} rotation={[0.25, 0.2, -0.35]} scale={[1.1, 0.36, 0.6]}>
              <sphereGeometry args={[0.115, 16, 12]} />
              <meshStandardMaterial color={hairColour} roughness={0.62} />
            </mesh>
            <mesh position={[0.06, 0.105, 0.155]} rotation={[0.2, -0.2, 0.2]} scale={[1.35, 0.32, 0.55]}>
              <sphereGeometry args={[0.105, 16, 12]} />
              <meshStandardMaterial color={hairColour} roughness={0.62} />
            </mesh>

            {character.model.hairStyle === 'long' && (
              <>
                <mesh position={[0, -0.19, -0.075]} scale={[0.98, 1.65, 0.65]}>
                  <sphereGeometry args={[0.19, 20, 16]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
                <mesh position={[-0.18, -0.1, 0.015]} rotation={[0, 0, -0.08]}>
                  <capsuleGeometry args={[0.045, 0.32, 5, 12]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
                <mesh position={[0.18, -0.1, 0.015]} rotation={[0, 0, 0.08]}>
                  <capsuleGeometry args={[0.045, 0.32, 5, 12]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
              </>
            )}
            {character.model.hairStyle === 'wavy' && (
              <>
                <mesh position={[0, -0.12, -0.08]} scale={[0.95, 1.2, 0.7]}>
                  <sphereGeometry args={[0.19, 20, 16]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
                <mesh position={[-0.185, -0.08, 0.02]} rotation={[0, 0, -0.2]}>
                  <torusGeometry args={[0.07, 0.032, 8, 18, Math.PI * 1.5]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
                <mesh position={[0.185, -0.08, 0.02]} rotation={[0, 0, 0.2]}>
                  <torusGeometry args={[0.07, 0.032, 8, 18, Math.PI * 1.5]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
              </>
            )}
            {character.model.hairStyle === 'bob' && (
              <>
                <mesh position={[0, -0.055, -0.065]} scale={[1, 0.95, 0.7]}>
                  <sphereGeometry args={[0.195, 20, 16]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
                <mesh position={[-0.18, -0.06, 0.02]}>
                  <capsuleGeometry args={[0.04, 0.16, 5, 12]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
                <mesh position={[0.18, -0.06, 0.02]}>
                  <capsuleGeometry args={[0.04, 0.16, 5, 12]} />
                  <meshStandardMaterial color={hairColour} roughness={0.65} />
                </mesh>
              </>
            )}
            {character.model.hairStyle === 'short' && (
              <mesh position={[0, -0.04, -0.05]} scale={[1, 0.7, 0.7]}>
                <sphereGeometry args={[0.198, 20, 16]} />
                <meshStandardMaterial color={hairColour} roughness={0.68} />
              </mesh>
            )}
          </group>

          {character.model.accessory === 'earrings' && (
            <>
              <mesh position={[-0.19, -0.07, 0.02]}>
                <sphereGeometry args={[0.014, 10, 8]} />
                <meshStandardMaterial color={palette.accent} metalness={0.9} roughness={0.2} />
              </mesh>
              <mesh position={[0.19, -0.07, 0.02]}>
                <sphereGeometry args={[0.014, 10, 8]} />
                <meshStandardMaterial color={palette.accent} metalness={0.9} roughness={0.2} />
              </mesh>
            </>
          )}
          {character.model.accessory === 'necklace' && (
            <mesh position={[0, -0.37, 0.1]} rotation={[Math.PI / 2.2, 0, 0]}>
              <torusGeometry args={[0.11, 0.007, 6, 26]} />
              <meshStandardMaterial color={palette.accent} metalness={0.9} roughness={0.2} />
            </mesh>
          )}
        </group>
      </group>

      {isFeminine && style === 'gown' && (
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.34, 32]} />
          <meshStandardMaterial color={palette.accent} transparent opacity={0.07} />
        </mesh>
      )}
    </group>
  )
}
