import { motion } from 'framer-motion'
import { Award, GraduationCap, MapPin } from 'lucide-react'
import { TIMELINE } from '../data/portfolio'

const EDUCATION_ITEMS = TIMELINE.filter((t) => t.type === 'education')
const ACHIEVEMENT_ITEMS = TIMELINE.filter((t) => t.type === 'achievement')

export function EducationSection() {
  return (
    <section
      id="education"
      aria-label="Education and Academic Achievements"
      className="relative flex min-h-[100svh] items-center px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Left-aligned academic column — persistent portrait shifts smoothly RIGHT */}
        <div className="lg:w-[54%]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-violet-300">
              <span className="h-[1px] w-10 bg-gradient-to-r from-violet-400 to-transparent" />
              <span>06 · Education</span>
            </div>

            <h2 className="mt-5 font-accent text-3xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl">
              Academic <span className="text-gradient-aurora">foundation</span>
            </h2>
          </motion.div>

          {/* Editorial hairline education rows */}
          <div className="mt-12 divide-y divide-white/12 border-y border-white/12">
            {EDUCATION_ITEMS.map((edu, i) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="py-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-violet-300">
                    <GraduationCap className="h-4 w-4" />
                    {edu.period}
                  </span>
                  {edu.badge && (
                    <span className="rounded-full border border-violet-400/35 bg-violet-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-violet-200">
                      {edu.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl">
                  {edu.title}
                </h3>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                  <span className="font-medium text-slate-100">{edu.organization}</span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <MapPin className="h-3 w-3 text-violet-400" />
                    {edu.location}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                  {edu.description}
                </p>
              </motion.article>
            ))}
          </div>

          {/* Highlighted Recognition */}
          {ACHIEVEMENT_ITEMS.map((ach) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-8 flex items-start gap-4 border-l-2 border-emerald-400/70 pl-5"
            >
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300">
                  Recognition · {ach.period}
                </p>
                <p className="mt-1 font-display text-base font-bold text-white">{ach.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{ach.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
