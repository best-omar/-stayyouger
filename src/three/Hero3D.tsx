import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, Environment, ContactShadows, useTexture } from '@react-three/drei'
import * as THREE from 'three'

import logoUrl from '@/assets/brand/omarsoft-logo.jpg'
import oroUrl from '@/assets/products/oro-stem-serum.jpg'
import skiUrl from '@/assets/products/ski-collagen.jpg'
import slmUrl from '@/assets/products/slm.jpg'

// ─────────────────────────────────────────────────────────────────────────
// Signature hero object: a stylised gold serum bottle (the ORO STEM icon of
// the whole catalogue) floating above a soft contact shadow. It is orbited
// by four textured "balloons" drifting through the scene like the products
// themselves were set loose in zero gravity — three carry real product
// photography (ORO, SKI, SLM) and one carries the OmarSoft mark, tying the
// whole composition back to the brand. Kept to simple primitives + image
// textures (no external GLB assets) so the project stays fast to build.
// ─────────────────────────────────────────────────────────────────────────

function GoldBottle() {
  const group = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.15
  })

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.9}>
      <group ref={group} position={[0, 0.2, 0]}>
        {/* bottle body */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.55, 0.5, 1.7, 48]} />
          <meshPhysicalMaterial
            color="#d4af62"
            metalness={0.85}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
        {/* neck */}
        <mesh position={[0, 1.0, 0]}>
          <cylinderGeometry args={[0.22, 0.3, 0.35, 32]} />
          <meshPhysicalMaterial color="#c9a24b" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* cap */}
        <mesh position={[0, 1.28, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.4, 32]} />
          <meshPhysicalMaterial color="#0b0f1a" metalness={0.4} roughness={0.35} />
        </mesh>
        {/* dropper tip accent */}
        <mesh position={[0, 1.55, 0]}>
          <coneGeometry args={[0.05, 0.18, 16]} />
          <meshStandardMaterial color="#1f7a6c" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  )
}

/** A textured "balloon" — a round, gently-lit disc carrying a product photo
 * or the OmarSoft mark — drifting and slowly tumbling through the scene. */
function ImageBalloon({
  position,
  textureUrl,
  size = 0.62,
  ribbon = true,
}: {
  position: [number, number, number]
  textureUrl: string
  size?: number
  ribbon?: boolean
}) {
  const texture = useTexture(textureUrl)
  texture.colorSpace = THREE.SRGBColorSpace
  const group = useRef<THREE.Group>(null)
  const speed = useMemo(() => 0.22 + Math.random() * 0.22, [])
  const phase = useMemo(() => Math.random() * Math.PI * 2, [])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime * speed + phase
    group.current.position.y = position[1] + Math.sin(t) * 0.4
    group.current.position.x = position[0] + Math.cos(t * 0.6) * 0.18
    group.current.rotation.y = Math.sin(t * 0.5) * 0.6
    group.current.rotation.z = Math.sin(t * 0.35) * 0.12
  })

  return (
    <group ref={group} position={position}>
      {/* balloon disc, textured front + subtle emissive back */}
      <mesh castShadow>
        <circleGeometry args={[size, 48]} />
        <meshPhysicalMaterial
          map={texture}
          roughness={0.35}
          metalness={0.05}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* rim highlight ring so the disc reads as a glossy balloon, not a flat photo */}
      <mesh position={[0, 0, 0.002]}>
        <ringGeometry args={[size * 0.97, size * 1.03, 48]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {ribbon && (
        <mesh position={[0, -size - 0.34, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.55, 6]} />
          <meshStandardMaterial color="#eac877" metalness={0.3} roughness={0.5} />
        </mesh>
      )}
    </group>
  )
}

function Scene({ compact }: { compact: boolean }) {
  // On narrow portrait phones the horizontal field of view at a fixed camera
  // distance is much tighter than on desktop, so the outer balloons would
  // otherwise clip off-screen. Pull them inward (and shrink slightly) rather
  // than pulling the whole camera back, which would shrink the hero bottle.
  const spread = compact ? 0.62 : 1
  const sizeScale = compact ? 0.85 : 1

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 2]} intensity={1.4} castShadow color="#fff4da" />
      <pointLight position={[-3, -1, -2]} intensity={0.6} color="#1f7a6c" />

      <GoldBottle />

      <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.6}>
        <ImageBalloon position={[-2.15 * spread, 0.55, -0.6]} textureUrl={oroUrl} size={0.6 * sizeScale} />
      </Float>
      <Float speed={0.9} rotationIntensity={0.15} floatIntensity={0.6}>
        <ImageBalloon position={[2.05 * spread, -0.25, -0.4]} textureUrl={skiUrl} size={0.55 * sizeScale} />
      </Float>
      <Float speed={1.25} rotationIntensity={0.15} floatIntensity={0.6}>
        <ImageBalloon position={[1.3 * spread, 1.35, -1.1]} textureUrl={slmUrl} size={0.5 * sizeScale} />
      </Float>
      <Float speed={1.0} rotationIntensity={0.15} floatIntensity={0.6}>
        <ImageBalloon position={[-1.5 * spread, -1.15, -0.9]} textureUrl={logoUrl} size={0.52 * sizeScale} ribbon={false} />
      </Float>

      <Sparkles count={compact ? 28 : 60} scale={[6, 4, 4]} size={2.5} speed={0.3} color="#eac877" opacity={0.6} />

      <ContactShadows position={[0, -1.15, 0]} opacity={0.35} scale={6} blur={2.6} far={2} />
      <Environment preset="city" />
    </>
  )
}

/** Tracks whether the viewport is a narrow (portrait phone) breakpoint, so
 * the scene can reduce spread/complexity accordingly. */
function useCompactViewport() {
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const handler = (e: MediaQueryListEvent) => setCompact(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return compact
}

export default function Hero3D() {
  const compact = useCompactViewport()

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        shadows
        dpr={compact ? [1, 1.4] : [1, 1.75]}
        camera={{ position: [0, 0.4, compact ? 6.1 : 5.2], fov: compact ? 46 : 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene compact={compact} />
        </Suspense>
      </Canvas>
    </div>
  )
}
