import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { TIMELINE } from '../data/portfolio'

const EXPERIENCE_ITEMS = TIMELINE.filter((t) => t.type === 'experience')

export function ExperienceSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 78%', 'end 62%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <section
      id="experience"
      aria-label="Professional Experience"
      className="relative flex min-h-[100svh] items-center px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Right-aligned experience flow — persistent portrait sits gracefully on the LEFT */}
        <div className="lg:ml-auto lg:w-[54%]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
              <span className="h-[1px] w-10 bg-gradient-to-r from-cyan-400 to-transparent" />
              <span>05 · Professional Experience</span>
            </div>

            <h2 className="mt-5 font-accent text-3xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl">
              Internships &amp; <span className="text-gradient-aurora">real delivery</span>
            </h2>
          </motion.div>

          <div ref={trackRef} className="relative mt-12 pl-8 sm:pl-10">
            {/* Hairline scroll-drawn spine */}
            <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-1 w-[1px] bg-white/15" />
            <motion.div
              aria-hidden="true"
              style={{ scaleY }}
              className="absolute bottom-0 left-[7px] top-1 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_14px_rgba(56,189,248,0.85)]"
            />

            <div className="space-y-10">
              {EXPERIENCE_ITEMS.map((item, i) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative border-b border-white/10 pb-8 last:border-b-0 last:pb-0"
                >
                  {/* Luminous node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border border-cyan-300 bg-[#040712] shadow-[0_0_14px_#38bdf8] sm:-left-[37px]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-wide text-cyan-300">
                      {item.period}
                    </span>
                    {item.badge && (
                      <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-200">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                    <span className="font-medium text-slate-100">{item.organization}</span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <MapPin className="h-3 w-3 text-cyan-400" />
                      {item.location}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                    {item.description}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
