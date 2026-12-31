import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function Preloader() {
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!visible) return

    const start = performance.now()
    const duration = 900
    let rafId = 0

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setVisible(false), 180)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04060d]"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-sky-500/15 via-transparent to-violet-600/20 shadow-[0_0_50px_-10px_rgba(56,189,248,0.45)]"
            >
              <span className="font-accent text-2xl font-bold tracking-wider text-gradient-aurora">
                MT
              </span>
              <span className="animate-pulse-ring absolute -inset-3 rounded-3xl border border-cyan-400/20" />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex w-48 items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                <span>Initializing 3D World</span>
                <span className="text-cyan-300">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
