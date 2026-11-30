import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

/* Counts from 0 to `value` once the number scrolls into view. */
export default function CountUp({ value, duration = 1.4, suffix = '', className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const target = Number(value) || 0
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, target, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => controls.stop()
  }, [inView, target, duration, reduce])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {(reduce ? target : n).toLocaleString()}
      {suffix}
    </span>
  )
}
