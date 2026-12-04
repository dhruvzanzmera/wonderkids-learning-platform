import { useEffect, useRef, useState } from 'react'
import { observeOnce } from '../utils/viewport'

/* Counts from 0 to `value` once scrolled into view using a lightweight rAF loop. */
export default function CountUp({ value, duration = 1.1, suffix = '', className = '' }) {
  const ref = useRef(null)
  const target = Number(value) || 0
  const [reduce] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  const [n, setN] = useState(reduce ? target : 0)

  useEffect(() => {
    if (reduce) {
      setN(target)
      return
    }
    let raf = 0
    const stopObserve = observeOnce(ref.current, () => {
      const start = performance.now()
      const ms = duration * 1000
      const step = (now) => {
        const t = Math.min(1, (now - start) / ms)
        const eased = 1 - Math.pow(1 - t, 3)
        setN(Math.round(eased * target))
        if (t < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    })
    return () => {
      stopObserve()
      cancelAnimationFrame(raf)
    }
  }, [target, duration, reduce])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {n.toLocaleString()}
      {suffix}
    </span>
  )
}
