import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Sparkles, X } from 'lucide-react'
import { GithubIcon } from './SocialIcons'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EXTRA_PROJECT_IMAGES, PROJECTS, type ProjectItem } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

const FILTERS = [
  'All',
  'Web & eCommerce',
  'AI & Software',
  'IoT & Hardware',
  'Mobile & Tracking',
] as const

type FilterType = (typeof FILTERS)[number]

function TiltProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem
  onSelect: (p: ProjectItem) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(1000px) rotateY(${px * 9}deg) rotateX(${-py * 7}deg) translateZ(6px)`
  }

  const handleLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)'
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="glass-panel group relative flex h-full w-full flex-col overflow-hidden rounded-[1.8rem] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-cyan-400/45 hover:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9),0_0_45px_-18px_rgba(56,189,248,0.45)]"
      style={{ willChange: 'transform' }}
    >
      {/* Preview image */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#050914] text-left focus:outline-none"
        aria-label={`Open case study for ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b18] via-[#060b18]/25 to-transparent" />

        {/* Index & status */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span
            className="rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md"
            style={{
              borderColor: `${project.accent}66`,
              backgroundColor: 'rgba(5, 8, 20, 0.72)',
              color: project.accent,
            }}
          >
            {project.index} · {project.category}
          </span>
          {project.isRealCapture && (
            <span className="rounded-full border border-emerald-400/40 bg-emerald-950/75 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-200 backdrop-blur-md">
              Real Photo
            </span>
          )}
        </div>

        {/* Hover preview prompt */}
        <div className="absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1 rounded-full border border-white/20 bg-[#050914]/80 px-3 py-1 font-mono text-[10px] text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Inspect <ArrowUpRight className="h-3 w-3 text-cyan-300" />
        </div>
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-cyan-200 sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] text-slate-400">{project.subtitle}</p>
          </div>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300/85">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-200"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="rounded-md border border-white/10 bg-white/[0.02] px-2 py-1 font-mono text-[10px] text-slate-400">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Footer actions */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-400/25 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/45 hover:text-violet-200"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                {project.status}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300 transition-colors hover:text-white"
          >
            Details <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterType>('All')
  const [selected, setSelected] = useState<ProjectItem | null>(null)
  const [extraIndex, setExtraIndex] = useState(0)
  const showcaseRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    if (filter === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === filter)
  }, [filter])

  // Featured horizontal GSAP scroll gallery on large viewports (only for "All")
  const featured = useMemo(() => PROJECTS.slice(0, 6), [])

  useEffect(() => {
    if (filter !== 'All') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current
        const wrapper = showcaseRef.current
        if (!track || !wrapper) return

        const getScrollDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth + 48)

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 90px',
            end: () => `+=${Math.max(900, getScrollDistance() * 1.15)}`,
            scrub: 0.9,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      })
    }, showcaseRef)

    return () => ctx.revert()
  }, [filter])

  // Keyboard Esc close for modal
  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <section
      id="projects"
      aria-label="Immersive 3D Project Showcase"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
              <span className="h-[1px] w-10 bg-gradient-to-r from-cyan-400 to-transparent" />
              <span>04 · Featured Projects</span>
            </div>
            <h2 className="mt-4 font-accent text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Selected <span className="text-gradient-aurora">Works</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Client eCommerce storefronts, AI document mapping, institutional software, mobile
            tracking apps, and custom-built IoT hardware systems.
          </p>
        </motion.div>

        {/* Filter pills */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {FILTERS.map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all duration-250 ${
                  active
                    ? 'border border-cyan-400/60 bg-gradient-to-r from-sky-500/25 to-violet-500/25 text-white shadow-[0_0_24px_-8px_rgba(56,189,248,0.6)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/35 hover:text-white'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* Pinned Horizontal Gallery for Featured Builds on Desktop ("All" view) */}
      {filter === 'All' && (
        <div ref={showcaseRef} className="hidden overflow-hidden lg:block">
          <div className="mx-auto mb-4 flex max-w-6xl items-center justify-between px-12">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
             
            </span>
            <span className="font-mono text-[11px] text-slate-400">Keep scrolling to glide →</span>
          </div>
          <div ref={trackRef} className="flex gap-7 px-12 pb-6 will-change-transform">
            {featured.map((project) => (
              <div key={project.id} className="w-[460px] shrink-0 xl:w-[500px]">
                <TiltProjectCard project={project} onSelect={setSelected} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full Responsive Grid (All remaining builds or filtered results) */}
      <div className="mx-auto mt-14 max-w-6xl px-5 sm:px-8 lg:px-12">
        {filter === 'All' && (
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              <span className="hidden lg:inline">More Projects &amp; Hardware Prototypes</span>
              <span className="lg:hidden">All Projects ({PROJECTS.length})</span>
            </h3>
            <span className="font-mono text-xs text-slate-400">
              <span className="hidden lg:inline">{PROJECTS.length - featured.length} builds</span>
              <span className="lg:hidden">{PROJECTS.length} builds</span>
            </span>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(filter === 'All' ? PROJECTS : filtered).map((project, idx) => {
            const isFeaturedDesktop = filter === 'All' && idx < featured.length
            return (
              <div key={project.id} className={isFeaturedDesktop ? 'lg:hidden' : ''}>
                <TiltProjectCard project={project} onSelect={setSelected} />
              </div>
            )
          })}
        </div>

        {/* Extra Authentic Hardware & Mobile Captures Strip */}
        {filter === 'All' && (
          <div className="mt-16">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-300">
                  Hardware &amp; App Gallery
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-white">
                  Original Prototype Captures
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setExtraIndex((i) => (i - 1 + EXTRA_PROJECT_IMAGES.length) % EXTRA_PROJECT_IMAGES.length)
                  }
                  aria-label="Previous capture"
                  className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-200 hover:border-cyan-400/50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setExtraIndex((i) => (i + 1) % EXTRA_PROJECT_IMAGES.length)}
                  aria-label="Next capture"
                  className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-200 hover:border-cyan-400/50"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {EXTRA_PROJECT_IMAGES.map((cap, idx) => (
                <div
                  key={cap.label}
                  className={`glass-panel overflow-hidden rounded-2xl p-2 transition-all duration-300 ${
                    idx === extraIndex ? 'border-cyan-400/60 shadow-[0_0_28px_-10px_rgba(56,189,248,0.5)]' : ''
                  }`}
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#050814]">
                    <img
                      src={cap.src}
                      alt={cap.label}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 truncate px-1 font-mono text-[11px] text-slate-300">
                    {cap.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#03050c]/88 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050814]/80 text-white backdrop-blur-md transition-colors hover:border-cyan-400/60"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050814]">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{
                      borderColor: `${selected.accent}66`,
                      color: selected.accent,
                      backgroundColor: `${selected.accent}18`,
                    }}
                  >
                    {selected.category}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] text-slate-300">
                    {selected.status}
                  </span>
                </div>

                <h3 className="mt-4 font-accent text-2xl font-bold text-white sm:text-3xl">
                  {selected.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-cyan-300">{selected.subtitle}</p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selected.description}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                    Key Highlights
                  </p>
                  <ul className="mt-3 space-y-2">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {(selected.liveUrl || selected.githubUrl) && (
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-aurora inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Visit Live Demo
                      </a>
                    )}
                    {selected.githubUrl && (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-violet-400/50"
                      >
                        <GithubIcon className="h-4 w-4 text-violet-300" />
                        View Source on GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
