import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { NAV_ITEMS } from './data/portfolio'
import { scrollState } from './utils/scrollState'
import { Preloader } from './components/Preloader'
import { CustomCursor } from './components/CustomCursor'
import { CinematicVideoStage } from './components/CinematicVideoStage'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { EducationSection } from './components/EducationSection'
import { CertificatesSection } from './components/CertificatesSection'
import { ContactSection } from './components/ContactSection'

gsap.registerPlugin(ScrollTrigger)

// Lazy-load the transparent Three.js layer so initial UI paints instantly
const WorldCanvas = lazy(() =>
  import('./components/WorldCanvas').then((m) => ({ default: m.WorldCanvas })),
)

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollState.reducedMotion = prefersReduced

    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const p = Math.min(1, Math.max(0, window.scrollY / max))
      scrollState.progress = p
      setScrollProgress(p)
    }

    let lenis: Lenis | null = null
    let tickerFn: ((time: number) => void) | null = null

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.35,
      })
      lenisRef.current = lenis

      lenis.on('scroll', (e: { velocity?: number }) => {
        scrollState.velocity = e.velocity ?? 0
        ScrollTrigger.update()
        updateScroll()
      })

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(tickerFn)
      gsap.ticker.lagSmoothing(0)
    } else {
      window.addEventListener('scroll', updateScroll, { passive: true })
    }

    // Track active section across all 8 chapters
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
          scrollState.activeSection = visible[0].target.id
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.05, 0.2, 0.45] },
    )

    sections.forEach((sec) => observer.observe(sec))
    updateScroll()

    return () => {
      observer.disconnect()
      if (tickerFn) gsap.ticker.remove(tickerFn)
      lenis?.destroy()
      lenisRef.current = null
      window.removeEventListener('scroll', updateScroll)
    }
  }, [])

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'home' ? 0 : -40 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <CustomCursor />

      {/* Layer 0: Single persistent scroll-scrubbed Google Flow video stage across the entire site */}
      <CinematicVideoStage />

      {/* Layer 1: Transparent Three.js orbital halos, satellites & particles */}
      <Suspense fallback={null}>
        <WorldCanvas />
      </Suspense>

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      {/* Layer 10: Foreground editorial storytelling flowing asymmetrically around the living portrait */}
      <main className="relative z-10 overflow-x-clip">
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificatesSection />
        <ContactSection onNavigate={handleNavigate} />
      </main>
    </MotionConfig>
  )
}

export default App
