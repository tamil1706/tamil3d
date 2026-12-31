import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { scrollState } from '../utils/scrollState'

interface KeyframePose {
  /** Document scroll progress [0..1] */
  p: number
  /** Desktop horizontal shift in vw-percent of frame width */
  x: number
  /** Vertical subtle drift in vh-percent */
  y: number
  /** Scale multiplier */
  scale: number
  /** Video focus opacity [0..1] */
  opacity: number
  /** Dark readability scrim left->right ratio: -1 = darken left, 0 = even/deep, +1 = darken right */
  bias: number
  /** Additional center darkness overlay [0..1] */
  dim: number
  /** Rim glow hue tint */
  glow: 'cyan' | 'violet' | 'indigo'
}

const POSES: KeyframePose[] = [
  // Home — heroic center-right framing, left side dark for monumental title
  { p: 0.0, x: 10, y: 0, scale: 1.05, opacity: 1.0, bias: -0.82, dim: 0.0, glow: 'cyan' },
  // About — portrait glides smoothly LEFT, right side opens for bio
  { p: 0.17, x: -20, y: 1, scale: 1.08, opacity: 1.0, bias: 0.85, dim: 0.04, glow: 'cyan' },
  // Skills — portrait glides RIGHT, left side hosts interactive 3D tech stack
  { p: 0.34, x: 22, y: -1, scale: 1.06, opacity: 1.0, bias: -0.88, dim: 0.04, glow: 'violet' },
  // Projects — atmospheric centered pullback behind foreground showcase
  { p: 0.54, x: 0, y: 0, scale: 1.12, opacity: 0.78, bias: 0.0, dim: 0.34, glow: 'indigo' },
  // Experience — portrait returns LEFT, luminous timeline flows on RIGHT
  { p: 0.7, x: -20, y: 1.5, scale: 1.07, opacity: 1.0, bias: 0.84, dim: 0.06, glow: 'cyan' },
  // Education — portrait glides RIGHT, academic milestones on LEFT
  { p: 0.81, x: 20, y: -1, scale: 1.06, opacity: 1.0, bias: -0.84, dim: 0.06, glow: 'violet' },
  // Certificates — calm centered depth behind floating certificate gallery
  { p: 0.9, x: 0, y: 0, scale: 1.1, opacity: 0.74, bias: 0.0, dim: 0.34, glow: 'indigo' },
  // Contact — heroic final frame shifted slightly LEFT for final reveal + form on RIGHT
  { p: 1.0, x: -12, y: 0, scale: 1.04, opacity: 1.0, bias: 0.65, dim: 0.02, glow: 'cyan' },
]

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function samplePose(progress: number) {
  const p = Math.min(1, Math.max(0, progress))
  let a = POSES[0]
  let b = POSES[POSES.length - 1]
  for (let i = 0; i < POSES.length - 1; i++) {
    if (p >= POSES[i].p && p <= POSES[i + 1].p) {
      a = POSES[i]
      b = POSES[i + 1]
      break
    }
  }
  const span = Math.max(0.0001, b.p - a.p)
  const raw = Math.min(1, Math.max(0, (p - a.p) / span))
  // Smoothstep easing between chapter poses
  const t = raw * raw * (3 - 2 * raw)
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    scale: lerp(a.scale, b.scale, t),
    opacity: lerp(a.opacity, b.opacity, t),
    bias: lerp(a.bias, b.bias, t),
    dim: lerp(a.dim, b.dim, t),
  }
}

const CHAPTER_LABELS: Record<string, string> = {
  home: '01 · INTRO',
  about: '02 · ABOUT',
  skills: '03 · SKILLS',
  projects: '04 · PROJECTS',
  experience: '05 · EXPERIENCE',
  education: '06 · EDUCATION',
  certificates: '07 · CREDENTIALS',
  contact: '08 · CONTACT',
}

function fmt(sec: number) {
  return sec.toFixed(2).padStart(5, '0')
}

export function CinematicVideoStage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const transformWrapRef = useRef<HTMLDivElement>(null)
  const leftScrimRef = useRef<HTMLDivElement>(null)
  const rightScrimRef = useRef<HTMLDivElement>(null)
  const dimLayerRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const timeTextRef = useRef<HTMLSpanElement>(null)

  const autoLoopRef = useRef(false)
  const smoothedProgressRef = useRef(0)
  const skillsFocusRef = useRef(0)
  const smoothedPtrXRef = useRef(0)
  const smoothedPtrYRef = useRef(0)

  const [autoLoop, setAutoLoop] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [duration, setDuration] = useState(8.04)
  const [chapterLabel, setChapterLabel] = useState('01 · INTRO')
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Toggle between continuous scroll-scrubbing and smooth looping
  useEffect(() => {
    autoLoopRef.current = autoLoop
    const v = videoRef.current
    if (!v || reducedMotion) return
    if (autoLoop) {
      const p = v.play()
      if (p && typeof p.catch === 'function') p.catch(() => setAutoLoop(false))
    } else {
      v.pause()
    }
  }, [autoLoop, reducedMotion])

  // Single persistent GPU-composited rAF engine driving BOTH video scrubbing & portrait choreography
  useEffect(() => {
    const video = videoRef.current
    let rafId = 0
    let lastChapter = ''
    let lastTimeUi = 0

    const onReady = () => {
      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        setDuration(video.duration)
        if (!autoLoopRef.current) {
          video.pause()
          try {
            video.currentTime = Math.max(0.01, scrollState.progress * (video.duration - 0.04))
          } catch {
            // Browser may defer seek until buffered
          }
        }
        setVideoReady(true)
      }
    }

    if (video) {
      if (video.readyState >= 1) onReady()
      video.addEventListener('loadedmetadata', onReady)
      video.addEventListener('canplay', onReady)
      video.addEventListener('loadeddata', onReady)
    }

    // Mobile iOS/Android decoder prime: silent play+pause once on load/first touch so scrubbed frames render crisply
    let primed = false
    const primeVideo = () => {
      if (primed || !video || autoLoopRef.current) return
      primed = true
      const p = video.play()
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (!autoLoopRef.current) {
            video.pause()
            setVideoReady(true)
          }
        }).catch(() => {
          primed = false
        })
      }
    }
    window.addEventListener('touchstart', primeVideo, { passive: true, once: true })
    window.addEventListener('pointerdown', primeVideo, { passive: true, once: true })
    if (video && window.innerWidth < 1024) {
      primeVideo()
    }

    const tick = (now: number) => {
      const isMobile = window.innerWidth < 1024
      const targetP = scrollState.progress

      // Smoothly damp global scroll progress so reverse/forward motion feels weighted and cinematic
      smoothedProgressRef.current += (targetP - smoothedProgressRef.current) * 0.1
      smoothedPtrXRef.current += (scrollState.pointerX - smoothedPtrXRef.current) * 0.08
      smoothedPtrYRef.current += (scrollState.pointerY - smoothedPtrYRef.current) * 0.08

      const sp = reducedMotion ? targetP : smoothedProgressRef.current
      const pose = samplePose(sp)

      // Guarantee the portrait sits cleanly on the opposite (RIGHT) side during Skills
      const skillsEl = document.getElementById('skills')
      let skillsTarget = 0
      if (skillsEl && !isMobile) {
        const rect = skillsEl.getBoundingClientRect()
        const vh = window.innerHeight
        const visiblePx = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0))
        const ratio = visiblePx / Math.max(1, Math.min(rect.height, vh))
        skillsTarget = ratio > 0.35 ? Math.min(1, (ratio - 0.35) / 0.35) : 0
      }
      skillsFocusRef.current += (skillsTarget - skillsFocusRef.current) * 0.12
      const sf = reducedMotion ? skillsTarget : skillsFocusRef.current

      const finalX = lerp(pose.x, 22, sf)
      const finalY = lerp(pose.y, -1, sf)
      const finalScale = lerp(pose.scale, 1.06, sf)
      const finalOpacity = lerp(pose.opacity, 1.0, sf)
      const finalBias = lerp(pose.bias, -0.88, sf)
      const finalDim = lerp(pose.dim, 0.04, sf)

      // Apply desktop asymmetric choreography; keep portrait clear and centered on mobile
      const mobileFactor = isMobile ? 0.06 : 1.0
      const parallaxX = isMobile || reducedMotion ? 0 : smoothedPtrXRef.current * -1.4
      const parallaxY = isMobile || reducedMotion ? 0 : smoothedPtrYRef.current * 1.1
      const tx = finalX * mobileFactor + parallaxX
      const ty = finalY * mobileFactor + parallaxY
      const sc = isMobile ? 1.0 : finalScale

      if (transformWrapRef.current) {
        transformWrapRef.current.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${sc.toFixed(4)})`
        transformWrapRef.current.style.opacity = (isMobile ? Math.max(0.84, finalOpacity) : finalOpacity).toFixed(3)
      }

      // Dynamic directional scrims: crisp clear portrait side, dark readable text side.
      // On mobile, disable double-stacked side scrims so the video shines through clearly!
      if (leftScrimRef.current) {
        const leftStrength = isMobile
          ? 0
          : Math.max(0.06, Math.min(0.86, 0.06 + Math.max(0, -finalBias) * 0.8))
        leftScrimRef.current.style.opacity = leftStrength.toFixed(3)
      }
      if (rightScrimRef.current) {
        const rightStrength = isMobile
          ? 0
          : Math.max(0.06, Math.min(0.86, 0.06 + Math.max(0, finalBias) * 0.8))
        rightScrimRef.current.style.opacity = rightStrength.toFixed(3)
      }
      if (dimLayerRef.current) {
        dimLayerRef.current.style.opacity = (isMobile ? Math.max(0.24, Math.min(0.42, finalDim + 0.18)) : finalDim).toFixed(3)
      }

      // Smooth damped HTML5 video scrubbing across the entire page (0% -> 100%)
      if (
        video &&
        !autoLoopRef.current &&
        !reducedMotion &&
        video.readyState >= 2 &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const maxTime = Math.max(0, video.duration - 0.04)
        const targetTime = Math.min(Math.max(targetP * maxTime, 0), maxTime)
        const diff = targetTime - video.currentTime
        if (Math.abs(diff) > 0.014 && !video.seeking) {
          const factor = Math.abs(diff) > 0.5 ? 0.35 : 0.16
          try {
            video.currentTime = Math.min(Math.max(video.currentTime + diff * factor, 0), maxTime)
          } catch {
            // Transient seeking guard
          }
        }
      }

      // Direct DOM updates for ultra-low-overhead telemetry bar
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.015, sp).toFixed(4)})`
      }
      if (now - lastTimeUi > 70) {
        lastTimeUi = now
        if (timeTextRef.current) {
          const curDur =
            video?.duration && Number.isFinite(video.duration) ? video.duration : 8.04
          const curTime = autoLoopRef.current && video ? video.currentTime : sp * curDur
          timeTextRef.current.textContent = `${fmt(curTime)}s / ${fmt(curDur)}s`
        }
        const nextLabel = CHAPTER_LABELS[scrollState.activeSection] ?? '01 · INTRO'
        if (nextLabel !== lastChapter) {
          lastChapter = nextLabel
          setChapterLabel(nextLabel)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('touchstart', primeVideo)
      window.removeEventListener('pointerdown', primeVideo)
      if (video) {
        video.removeEventListener('loadedmetadata', onReady)
        video.removeEventListener('canplay', onReady)
        video.removeEventListener('loadeddata', onReady)
      }
    }
  }, [reducedMotion])

  const showVideo = PROFILE.portraitVideoEnabled && !videoFailed && !reducedMotion

  return (
    <>
      {/* Persistent Full-Viewport Continuous Video Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03050c]"
      >
        {/* Ambient deep color floor blending video edges naturally into midnight obsidian */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_20%,rgba(14,165,233,0.14),transparent_52%),radial-gradient(ellipse_at_78%_72%,rgba(139,92,246,0.16),transparent_56%),linear-gradient(180deg,#03050c_0%,#050918_52%,#03050c_100%)]" />

        {/* Transformed portrait/video layer — moves seamlessly across the whole site */}
        <div
          ref={transformWrapRef}
          className="absolute inset-0 flex items-center justify-center will-change-transform"
          style={{ transform: 'translate3d(10%, 0%, 0) scale(1.08)', opacity: 0.96 }}
        >
          {/* Poster fallback underneath video */}
          <img
            src={PROFILE.portraitImage}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              showVideo && videoReady ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              filter: 'contrast(1.05) brightness(0.68) saturate(0.92)',
              maskImage:
                'radial-gradient(ellipse 78% 86% at 50% 48%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.0) 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 78% 86% at 50% 48%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.0) 100%)',
            }}
          />

          {/* Continuous Scroll-Scrubbed Google Flow MP4 Video */}
          {showVideo && (
            <video
              ref={videoRef}
              muted
              loop={autoLoop}
              playsInline
              preload="auto"
              poster={PROFILE.portraitImage}
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover object-center"
              style={{
                opacity: videoReady ? 1 : 0,
                transition: 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
                filter: 'contrast(1.06) saturate(1.04) brightness(1.03)',
                maskImage:
                  'radial-gradient(ellipse 96% 98% at 50% 48%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.22) 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 96% 98% at 50% 48%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.22) 100%)',
              }}
            >
              <source src={PROFILE.portraitVideoMp4} type="video/mp4" />
            </video>
          )}
        </div>

        {/* Directional readability scrims controlled per-section so the portrait side stays luminous */}
        <div
          ref={leftScrimRef}
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,5,12,0.92)_0%,rgba(3,5,12,0.68)_38%,rgba(3,5,12,0.08)_68%,transparent_100%)]"
          style={{ opacity: 0.72 }}
        />
        <div
          ref={rightScrimRef}
          className="absolute inset-0 bg-[linear-gradient(270deg,rgba(3,5,12,0.92)_0%,rgba(3,5,12,0.68)_38%,rgba(3,5,12,0.08)_68%,transparent_100%)]"
          style={{ opacity: 0.06 }}
        />
        {/* Uniform foreground readability dim for wide sections (Projects & Certificates) */}
        <div
          ref={dimLayerRef}
          className="absolute inset-0 bg-[#03050c]"
          style={{ opacity: 0.0 }}
        />
        {/* Subtle top/bottom edge fades only */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,12,0.42)_0%,transparent_18%,transparent_82%,rgba(3,5,12,0.62)_100%)]" />
      </div>

      {/* Minimal Floating Cinematic Chapter & Scrub Control HUD */}
      <div className="fixed bottom-3.5 left-3.5 z-40 flex items-center gap-2 rounded-full border border-white/15 bg-[#040712]/65 px-2.5 py-1.5 backdrop-blur-xl sm:bottom-5 sm:left-6 sm:gap-2.5 sm:px-3">
        {showVideo && (
          <button
            type="button"
            onClick={() => setAutoLoop((v) => !v)}
            aria-label={autoLoop ? 'Switch portrait video to scroll-scrubbing' : 'Play portrait video in continuous loop'}
            title={autoLoop ? 'Switch to Scroll-Scrub' : 'Loop Video'}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-500/10 text-cyan-200 transition-colors hover:border-cyan-300/70 hover:text-white"
          >
            {autoLoop ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5 translate-x-[0.5px]" />}
          </button>
        )}

        <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-cyan-200">
          {chapterLabel}
        </span>

        <div className="h-[2px] w-16 overflow-hidden rounded-full bg-white/15">
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500"
            style={{ transform: 'scaleX(0.02)' }}
          />
        </div>

        <span
          ref={timeTextRef}
          className="hidden font-mono text-[10px] tabular-nums text-slate-300 sm:inline"
        >
          00.00s / {fmt(duration)}s
        </span>
      </div>
    </>
  )
}
