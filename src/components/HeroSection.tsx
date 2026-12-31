import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

interface HeroSectionProps {
  onNavigate: (id: string) => void
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="home"
      aria-label="Cinematic introduction"
      className="relative flex min-h-screen w-full items-center px-6 pb-20 pt-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Left editorial anchor — right viewport remains clear for the living portrait video */}
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300"
          >
            <span className="h-[1px] w-10 bg-gradient-to-r from-cyan-400 to-transparent" />
            <span> Portfolio</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-col items-start overflow-visible font-accent text-[clamp(1.6rem,3.35vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-white"
          >
            <span className="inline-block whitespace-nowrap pr-4 pb-0.5 text-gradient-chrome">
              MUTHU
            </span>
            <span className="mt-0.5 inline-block whitespace-nowrap pr-4 pb-1 text-gradient-aurora">
              TAMILARASAN
            </span>
          </motion.h1>

          {/* Editorial role line */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-l border-cyan-400/45 pl-4 font-display text-base font-medium sm:text-lg"
          >
            {PROFILE.roles.map((role, idx) => (
              <span
                key={role}
                className={`transition-all duration-500 ${
                  idx === roleIndex
                    ? 'text-white drop-shadow-[0_0_20px_rgba(56,189,248,0.65)]'
                    : 'text-slate-400'
                }`}
              >
                {role}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-lg text-base font-light leading-relaxed text-slate-200/90 sm:text-lg"
          >
            &ldquo;{PROFILE.tagline}&rdquo;
          </motion.p>

          {/* Primary actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="btn-aurora inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
            >
              View My Work
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Muthu-Tamilarasan-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0a1228]/80 px-6 py-3.5 text-sm font-medium text-slate-100 transition-all hover:border-cyan-400/55 hover:bg-cyan-400/15"
            >
              <Download className="h-4 w-4 text-cyan-300" />
              Resume
            </a>
          </motion.div>

          {/* Social row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.56 }}
            className="mt-10 flex items-center gap-5 text-slate-300"
          >
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muthu Tamilarasan on LinkedIn"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wide transition-colors hover:text-cyan-300"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span className="h-3.5 w-[1px] bg-white/20" aria-hidden="true" />
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muthu Tamilarasan on GitHub"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wide transition-colors hover:text-violet-300"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll-to-begin cue */}
      <motion.button
        type="button"
        onClick={() => onNavigate('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        aria-label="Scroll to begin story"
        className="absolute bottom-6 right-6 hidden items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-slate-300 transition-colors hover:text-cyan-300 sm:flex sm:right-10"
      >
        <span>Scroll to Scrub Journey</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-md"
        >
          <ArrowDown className="h-3.5 w-3.5 text-cyan-300" />
        </motion.span>
      </motion.button>
    </section>
  )
}
