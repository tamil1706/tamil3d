import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { SKILL_CATEGORIES, SKILLS, type SkillCategory, type SkillItem } from '../data/portfolio'

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All')
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[3]) // React default

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return SKILLS
    return SKILLS.filter((s) => s.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative flex min-h-[100svh] items-center px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Left-aligned composition — persistent portrait glides gracefully to the RIGHT half */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:w-[58%]"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-violet-300">
            <span className="h-[1px] w-10 bg-gradient-to-r from-violet-400 to-transparent" />
            <span>03 · Technical Skills</span>
          </div>

          <h2 className="mt-5 font-accent text-3xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl">
            Full-stack craft, <span className="text-gradient-aurora">end to end</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
            Select a domain or hover any technology to inspect how I apply it across web platforms,
            APIs, databases, mobile apps, deployment, AI, IoT, and cybersecurity.
          </p>

          {/* Editorial Domain Selector */}
          <div className="mt-8 flex flex-wrap gap-2">
            {(['All', ...SKILL_CATEGORIES.map((c) => c.id)] as const).map((cat) => {
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat)
                    const next = cat === 'All' ? SKILLS[3] : SKILLS.find((s) => s.category === cat)
                    if (next) setSelectedSkill(next)
                  }}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all duration-250 ${
                    active
                      ? 'border border-cyan-400/60 bg-cyan-400/15 text-white shadow-[0_0_22px_-8px_rgba(56,189,248,0.65)]'
                      : 'border border-white/12 bg-white/[0.03] text-slate-300 hover:border-violet-400/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Live Spotlight Readout (minimal frosted bar, not a heavy dashboard) */}
          <motion.div
            key={selectedSkill.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-7 border-y border-white/12 py-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span
                  className="font-accent text-2xl font-bold sm:text-3xl"
                  style={{ color: selectedSkill.color }}
                >
                  {selectedSkill.name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  {selectedSkill.category}
                </span>
              </div>
              <span
                className="font-mono text-xs font-semibold tabular-nums"
                style={{ color: selectedSkill.color }}
              >
                {selectedSkill.level}%
              </span>
            </div>
            <p className="mt-2 max-w-xl text-sm text-slate-200/90">{selectedSkill.description}</p>
            <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: selectedSkill.level / 100 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left"
                style={{
                  background: `linear-gradient(90deg, ${selectedSkill.color}, #a78bfa)`,
                }}
              />
            </div>
          </motion.div>

          {/* Interactive floating technology pills */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {filteredSkills.map((skill) => {
              const active = selectedSkill.name === skill.name
              return (
                <button
                  key={skill.name}
                  type="button"
                  onMouseEnter={() => setSelectedSkill(skill)}
                  onFocus={() => setSelectedSkill(skill)}
                  onClick={() => setSelectedSkill(skill)}
                  className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition-all duration-250 ${
                    active
                      ? 'scale-[1.04] bg-white/[0.1] text-white'
                      : 'border-white/12 bg-black/30 text-slate-200 hover:-translate-y-0.5 hover:bg-white/[0.07]'
                  }`}
                  style={{
                    borderColor: active ? `${skill.color}aa` : undefined,
                    boxShadow: active ? `0 0 24px -8px ${skill.color}99` : undefined,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-transform duration-200 group-hover:scale-150"
                    style={{ backgroundColor: skill.color }}
                  />
                  <span>{skill.name}</span>
                </button>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
