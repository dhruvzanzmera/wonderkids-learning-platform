import { useState } from 'react'

const COLORS = ['#fb7185', '#fb923c', '#fde047', '#4ade80', '#60a5fa', '#a78bfa', '#f472b6']

/* GPU-composited CSS celebration confetti burst. */
export default function Confetti({ count = 64, duration = 3 }) {
  const [pieces] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.55,
      drift: (Math.random() - 0.5) * 240,
      rotate: Math.random() * 720 - 360,
      size: 8 + Math.random() * 9,
      color: COLORS[i % COLORS.length],
      shape: i % 3,
      dur: duration * (0.75 + Math.random() * 0.45),
    })),
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="wk-confetti-piece absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.shape === 1 ? p.size * 0.45 : p.size,
            background: p.color,
            borderRadius: p.shape === 0 ? '50%' : p.shape === 1 ? '2px' : '3px',
            '--delay': `${p.delay}s`,
            '--dur': `${p.dur}s`,
            '--drift': `${p.drift}px`,
            '--rot': `${p.rotate}deg`,
          }}
        />
      ))}
    </div>
  )
}
