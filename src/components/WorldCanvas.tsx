import React, { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { scrollState } from '../utils/scrollState'

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch() {
    // Graceful fallback: persistent cinematic video stage remains active.
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

/** Deterministic PRNG for repeatable atmospheric particle placement */
function seededRand(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const ACCENT_A = [
  new THREE.Color('#38bdf8'), // Home
  new THREE.Color('#22d3ee'), // About
  new THREE.Color('#a78bfa'), // Skills
  new THREE.Color('#818cf8'), // Projects
  new THREE.Color('#38bdf8'), // Experience
  new THREE.Color('#c084fc'), // Education
  new THREE.Color('#38bdf8'), // Certificates
  new THREE.Color('#7dd3fc'), // Contact
]

function lerpPalette(palette: THREE.Color[], t: number, out: THREE.Color) {
  const scaled = THREE.MathUtils.clamp(t, 0, 1) * (palette.length - 1)
  const i = Math.min(Math.floor(scaled), palette.length - 2)
  out.copy(palette[i]).lerp(palette[i + 1], scaled - i)
}

/** Subtle bioluminescent particle field layered transparently over the video world */
function AmbientParticles({ count, isMobile }: { count: number; isMobile: boolean }) {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => {
    const rand = seededRand(20251101)
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#7dd3fc'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#e2e8f0'),
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      pos[i3] = (rand() - 0.5) * 26
      pos[i3 + 1] = (rand() - 0.5) * 18
      pos[i3 + 2] = -2 - rand() * 24
      const c = palette[Math.floor(rand() * palette.length)]
      col[i3] = c.r
      col[i3 + 1] = c.g
      col[i3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame((_, delta) => {
    if (!pointsRef.current || scrollState.reducedMotion) return
    const p = scrollState.progress
    pointsRef.current.rotation.y += delta * (0.015 + Math.abs(scrollState.velocity) * 0.0018)
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      p * 0.32 + scrollState.pointerY * 0.05,
      0.04,
    )
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      p * 3.8 - 1.2,
      0.05,
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.08 : 0.065}
        vertexColors
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/** Delicate orbital halo rings tracking opposite the portrait composition */
function OrbitalHalo({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const ringAMat = useRef<THREE.MeshBasicMaterial>(null)
  const tmpColor = useMemo(() => new THREE.Color(), [])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const p = scrollState.progress
    const t = state.clock.elapsedTime

    // Follow the living portrait gracefully as an ethereal framing halo
    const xPath =
      p < 0.17
        ? THREE.MathUtils.lerp(1.4, -2.4, p / 0.17)
        : p < 0.34
          ? THREE.MathUtils.lerp(-2.4, 2.5, (p - 0.17) / 0.17)
          : p < 0.54
            ? THREE.MathUtils.lerp(2.5, 0, (p - 0.34) / 0.2)
            : p < 0.7
              ? THREE.MathUtils.lerp(0, -2.3, (p - 0.54) / 0.16)
              : p < 0.81
                ? THREE.MathUtils.lerp(-2.3, 2.4, (p - 0.7) / 0.11)
                : p < 0.9
                  ? THREE.MathUtils.lerp(2.4, 0, (p - 0.81) / 0.09)
                  : THREE.MathUtils.lerp(0, -1.6, (p - 0.9) / 0.1)

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      (isMobile ? 0 : xPath) + scrollState.pointerX * 0.4,
      0.045,
    )
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      scrollState.pointerY * 0.28 + Math.sin(p * Math.PI * 2) * 0.25,
      0.045,
    )

    if (!scrollState.reducedMotion) {
      if (ringARef.current) {
        ringARef.current.rotation.z += delta * 0.08
        ringARef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.22 + p * 3) * 0.14
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.z -= delta * 0.055
        ringBRef.current.rotation.y = Math.PI * 0.24 + Math.cos(t * 0.18 + p * 2) * 0.18
      }
    }

    if (ringAMat.current) {
      lerpPalette(ACCENT_A, p, tmpColor)
      ringAMat.current.color.lerp(tmpColor, 0.08)
    }
  })

  return (
    <group ref={groupRef} position={[1.4, 0, -4.6]} scale={isMobile ? 0.62 : 1}>
      <mesh ref={ringARef}>
        <torusGeometry args={[3.4, 0.01, 10, 128]} />
        <meshBasicMaterial ref={ringAMat} color="#38bdf8" transparent opacity={0.28} />
      </mesh>
      <mesh ref={ringBRef}>
        <torusGeometry args={[4.1, 0.008, 10, 128]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.18} />
      </mesh>
    </group>
  )
}

/** Sparse wireframe geometric accents orbiting around content transitions */
function TechSatellites({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  const nodes = useMemo(
    () => [
      { pos: [-5.8, 2.4, -7.2] as [number, number, number], s: 0.42, c: '#38bdf8' },
      { pos: [5.9, -2.1, -8.4] as [number, number, number], s: 0.52, c: '#a78bfa' },
      { pos: [-5.2, -2.9, -11.0] as [number, number, number], s: 0.36, c: '#22d3ee' },
      { pos: [5.4, 2.8, -12.6] as [number, number, number], s: 0.46, c: '#818cf8' },
    ],
    [],
  )

  useFrame((_, delta) => {
    if (!groupRef.current || scrollState.reducedMotion) return
    groupRef.current.rotation.y += delta * 0.035
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      (scrollState.progress - 0.5) * 3.8,
      0.04,
    )
  })

  if (isMobile) return null

  return (
    <group ref={groupRef}>
      {nodes.map((n, i) => (
        <Float key={i} speed={1.2 + i * 0.2} rotationIntensity={0.6} floatIntensity={0.6}>
          <mesh position={n.pos} scale={n.s}>
            {i % 2 === 0 ? <octahedronGeometry args={[1, 0]} /> : <icosahedronGeometry args={[0.9, 0]} />}
            <meshBasicMaterial color={n.c} wireframe transparent opacity={0.22} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function CameraRig() {
  const { camera } = useThree()
  useFrame(() => {
    const p = scrollState.progress
    const targetX = scrollState.pointerX * 0.4 + Math.sin(p * Math.PI * 2) * 0.35
    const targetY = scrollState.pointerY * 0.26 + Math.cos(p * Math.PI) * 0.2
    const targetZ = 7.4 - Math.sin(p * Math.PI) * 0.85
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.045)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.045)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.045)
    camera.lookAt(scrollState.pointerX * 0.1, scrollState.pointerY * 0.08, -3.5)
  })
  return null
}

/**
 * Transparent WebGL overlay floating over CinematicVideoStage.
 * Never sets an opaque scene background so the continuous video remains the hero visual floor.
 */
export function WorldCanvas() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] h-screen w-screen overflow-hidden"
      >
        <Canvas
          dpr={isMobile ? [1, 1.2] : [1, 1.6]}
          camera={{ position: [0, 0, 7.4], fov: 46, near: 0.1, far: 60 }}
          gl={{
            alpha: true,
            antialias: !isMobile,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          style={{ background: 'transparent' }}
        >
          <CameraRig />
          <OrbitalHalo isMobile={isMobile} />
          <TechSatellites isMobile={isMobile} />
          <AmbientParticles count={isMobile ? 260 : 720} isMobile={isMobile} />
          <Sparkles
            count={isMobile ? 24 : 52}
            scale={[16, 10, 12]}
            size={1.6}
            speed={scrollState.reducedMotion ? 0 : 0.24}
            opacity={0.34}
            color="#7dd3fc"
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  )
}
