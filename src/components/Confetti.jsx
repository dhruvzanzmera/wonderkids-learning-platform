import { useState } from 'react'
import { motion } from 'framer-motion'

const COLORS = ['#fb7185', '#fb923c', '#fde047', '#4ade80', '#60a5fa', '#a78bfa', '#f472b6']

/* Celebration confetti burst. Render it conditionally; it cleans up visually on its own. */
export default function Confetti({ count = 80, duration = 3.2 }) {
  const [pieces] = useState(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        drift: (Math.random() - 0.5) * 260,
        rotate: Math.random() * 720 - 360,
        size: 8 + Math.random() * 10,
        color: COLORS[i % COLORS.length],
        shape: i % 3,
        dur: duration * (0.75 + Math.random() * 0.5),
      })),
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.shape === 1 ? p.size * 0.45 : p.size,
            background: p.color,
            borderRadius: p.shape === 0 ? '50%' : p.shape === 1 ? '2px' : '3px',
          }}
          initial={{ y: -40, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: '105vh', x: p.drift, rotate: p.rotate, opacity: [1, 1, 0.9, 0] }}
          transition={{ duration: p.dur, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}
