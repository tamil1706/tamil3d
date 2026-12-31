import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { PROFILE } from '../data/portfolio'

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    const duration = reduced ? 1 : 1050
    let rafId = 0

    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(eased * value))
      if (t < 1) rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Muthu Tamilarasan"
      className="relative flex min-h-[100svh] items-center px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Right-aligned editorial flow so the persistent portrait glides smoothly into the LEFT half */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:ml-auto lg:w-[54%]"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
            <span className="h-[1px] w-10 bg-gradient-to-r from-cyan-400 to-transparent" />
            <span>02 · About Me</span>
          </div>

          <h2 className="mt-5 font-accent text-3xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl">
            Engineering digital products with{' '}
            <span className="text-gradient-aurora">clarity &amp; depth</span>
          </h2>

          <p className="mt-6 text-base font-medium leading-relaxed text-slate-100 sm:text-lg">
            {PROFILE.aboutLead}
          </p>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300/90 sm:text-[0.97rem]">
            {PROFILE.aboutParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Hairline editorial specialties list (no boxed dashboard grid) */}
          <div className="mt-9 border-t border-white/12 pt-6">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-slate-400">
              Core Capabilities
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5">
              {PROFILE.specialties.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-100"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Minimal hairline metrics row */}
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/12 pt-8 sm:grid-cols-4">
            {PROFILE.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-accent text-2xl font-bold text-gradient-aurora sm:text-3xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Quiet personal footer line */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-slate-400">
            <span>
              <strong className="text-slate-200">Location:</strong> Thoothukudi, Tamil Nadu
            </span>
            <span>
              <strong className="text-slate-200">Languages:</strong> {PROFILE.languages.join(' / ')}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
