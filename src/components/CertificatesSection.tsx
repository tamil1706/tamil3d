import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { CERTIFICATES, type CertificateItem } from '../data/portfolio'

const CERT_FILTERS = ['All', 'Internship', 'Cybersecurity', 'AI & Tools'] as const

function CertificateCard({
  cert,
  onOpen,
}: {
  cert: CertificateItem
  onOpen: (c: CertificateItem) => void
}) {
  const ref = useRef<HTMLButtonElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * 12}deg) rotateX(${-py * 10}deg) translateY(-4px)`
  }

  const handleLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)'
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(cert)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="glass-panel group flex h-full flex-col overflow-hidden rounded-[1.6rem] p-3 text-left transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-cyan-400/50 hover:shadow-[0_28px_65px_-20px_rgba(0,0,0,0.85),0_0_40px_-15px_rgba(139,92,246,0.45)] focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
      style={{ willChange: 'transform' }}
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-white/5">
        <img
          src={cert.image}
          alt={`${cert.title} — ${cert.issuer}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/85 via-transparent to-transparent" />
        <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#050814]/75 text-cyan-300 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
        <span className="absolute bottom-2.5 left-2.5 rounded-full border border-cyan-300/35 bg-[#050814]/80 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
          {cert.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-3.5">
        <h3 className="font-display text-sm font-bold leading-snug text-white transition-colors group-hover:text-cyan-200 sm:text-[0.98rem]">
          {cert.title}
        </h3>
        <p className="mt-1 text-xs text-slate-300">{cert.issuer}</p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[10px] text-slate-400">
          <span>{cert.date}</span>
          {cert.credentialId && <span className="truncate text-violet-300">{cert.credentialId}</span>}
        </div>
      </div>
    </button>
  )
}

export function CertificatesSection() {
  const [filter, setFilter] = useState<(typeof CERT_FILTERS)[number]>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const list = useMemo(() => {
    if (filter === 'All') return CERTIFICATES
    return CERTIFICATES.filter((c) => c.category === filter)
  }, [filter])

  const activeCert = activeIndex !== null ? list[activeIndex] ?? null : null

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % list.length))
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? null : (i - 1 + list.length) % list.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, list.length])

  return (
    <section
      id="certificates"
      aria-label="Certificates and Achievements Gallery"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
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
              <span>07 · Credentials</span>
            </div>
            <h2 className="mt-4 font-accent text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Certificates &amp; <span className="text-gradient-aurora">Achievements</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Original verified certificates from Corizo, Postulate Info Tech, EC-Council, Tech
            Mahindra Foundation, Nikistian Media, and Skill Nation. Click any card to inspect.
          </p>
        </motion.div>

        {/* Highlight Banner for 1st Prize Paper Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="glass-panel-strong mb-10 flex flex-col items-start justify-between gap-4 rounded-3xl border-emerald-400/25 p-5 sm:flex-row sm:items-center sm:px-7"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
              <Award className="h-6 w-6" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300">
                Highlighted Achievement · 18 Oct 2023
              </p>
              <p className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">
                1st Prize — Technical Paper Presentation
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-200">
            Winner
          </span>
        </motion.div>

        {/* Filter pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CERT_FILTERS.map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat)
                  setActiveIndex(null)
                }}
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

        {/* 3D floating cards grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((cert, idx) => (
            <CertificateCard key={cert.id} cert={cert} onOpen={() => setActiveIndex(idx)} />
          ))}
        </div>
      </div>

      {/* Lightbox preview modal */}
      <AnimatePresence>
        {activeCert && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#03050c]/92 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                    {activeCert.issuer} · {activeCert.date}
                  </p>
                  <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">
                    {activeCert.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex - 1 + list.length) % list.length)}
                    aria-label="Previous certificate"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-cyan-400/60"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % list.length)}
                    aria-label="Next certificate"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-cyan-400/60"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-rose-400/60"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-[#060912] p-4 sm:p-6">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="mx-auto max-h-[65vh] w-auto rounded-xl border border-white/10 object-contain shadow-2xl"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-xs text-slate-300 sm:px-6">
                <span>{activeCert.summary}</span>
                {activeCert.credentialId && (
                  <span className="font-mono text-[11px] text-cyan-300">
                    {activeCert.credentialId}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
