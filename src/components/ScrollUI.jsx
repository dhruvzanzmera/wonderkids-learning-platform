import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

/* Thin gradient bar at the very top showing reading progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-orange-400 via-pink-500 to-violet-500"
    />
  )
}

/* Floating back-to-top button with a progress ring; appears after scrolling. */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const next = y > 700
    setShow((s) => (s === next ? s : next))
  })
  const C = 2 * Math.PI * 22
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
          className="group fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-white shadow-card ring-1 ring-violet-100 sm:bottom-8 sm:right-8"
          aria-label="Back to top"
        >
          <svg width="56" height="56" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r="22" fill="none" stroke="#ede9fe" strokeWidth="4" />
            <motion.circle cx="28" cy="28" r="22" fill="none" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" strokeDasharray={C} style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={20} className="relative text-ink transition group-hover:-translate-y-0.5 group-hover:text-pink-500" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
