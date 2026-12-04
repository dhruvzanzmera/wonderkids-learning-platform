import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/* Thin gradient bar at the very top showing reading progress (zero React re-renders). */
export function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = barRef.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${pct})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{ transform: 'scaleX(0)' }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-orange-400 via-pink-500 to-violet-500"
    />
  )
}

/* Floating back-to-top button with a progress ring; appears after scrolling. */
export function BackToTop() {
  const [show, setShow] = useState(false)
  const ringRef = useRef(null)
  const C = 2 * Math.PI * 22

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      setShow((s) => (s === (y > 700) ? s : y > 700))
      if (ringRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
        ringRef.current.style.strokeDashoffset = String(C * (1 - pct))
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [C])

  if (!show) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="wk-pop-in group fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-white shadow-card ring-1 ring-violet-100 transition-transform duration-150 hover:-translate-y-1 active:scale-90 sm:bottom-8 sm:right-8"
      aria-label="Back to top"
    >
      <svg width="56" height="56" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="28" cy="28" r="22" fill="none" stroke="#ede9fe" strokeWidth="4" />
        <circle
          ref={ringRef}
          cx="28"
          cy="28"
          r="22"
          fill="none"
          stroke="#ec4899"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C}
        />
      </svg>
      <ArrowUp size={20} className="relative text-ink transition group-hover:-translate-y-0.5 group-hover:text-pink-500" />
    </button>
  )
}
