import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'

interface NavbarProps {
  activeSection: string
  scrollProgress: number
  onNavigate: (id: string) => void
}

export function Navbar({ activeSection, scrollProgress, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (id: string) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4 sm:px-6 sm:pt-5">
        <div
          className={`relative flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? 'glass-panel-strong border-cyan-400/20'
              : 'border border-white/10 bg-[#050814]/45 backdrop-blur-md'
          }`}
        >
          {/* Scroll progress hairline */}
          <div className="pointer-events-none absolute inset-x-6 bottom-0 h-[1px] overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>

          {/* Brand monogram */}
          <button
            type="button"
            onClick={() => handleLink('home')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
            aria-label="Scroll to top"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/35 bg-gradient-to-br from-sky-500/20 to-violet-600/25 font-mono text-xs font-bold tracking-wider text-cyan-200 transition-transform duration-300 group-hover:scale-105">
              MT
              <span className="absolute inset-0 rounded-full bg-cyan-400/20 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-slate-100 sm:inline">
              Muthu <span className="text-cyan-300">Tamilarasan</span>
            </span>
          </button>

          {/* Desktop floating nav pills */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className={`relative rounded-full px-3 py-1.5 text-[11px] font-medium tracking-wide transition-colors duration-200 xl:px-3.5 xl:text-xs ${
                    isActive ? 'text-white' : 'text-slate-300/80 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/40 bg-gradient-to-r from-sky-500/25 to-violet-500/25 shadow-[0_0_20px_-6px_rgba(56,189,248,0.5)]"
                    />
                  )}
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download="Muthu-Tamilarasan-Resume.pdf"
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-100 transition-all hover:border-cyan-400/45 hover:bg-cyan-400/10 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-cyan-300" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-100 transition-colors hover:border-cyan-400/50 lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#04060d]/92 backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex h-full flex-col items-center justify-center gap-4 px-6"
            >
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: index * 0.04, duration: 0.3 }}
                    onClick={() => handleLink(item.id)}
                    className={`flex items-center gap-3 font-display text-2xl font-semibold tracking-tight transition-colors ${
                      isActive ? 'text-cyan-300' : 'text-slate-200 hover:text-cyan-200'
                    }`}
                  >
                    <span className="font-mono text-xs text-slate-500">0{index + 1}</span>
                    {item.label}
                  </motion.button>
                )
              })}

              <motion.a
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.32 }}
                href={PROFILE.resumeUrl}
                download="Muthu-Tamilarasan-Resume.pdf"
                className="btn-aurora mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
