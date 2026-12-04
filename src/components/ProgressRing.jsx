import { useEffect, useId, useRef, useState } from 'react'
import { observeOnce } from '../utils/viewport'

/* Circular progress indicator with a CSS-animated gradient stroke. */
export default function ProgressRing({ value = 0, size = 96, stroke = 10, from = '#fb923c', to = '#ec4899', children, track = '#ede9fe' }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ref = useRef(null)
  const [ready, setReady] = useState(false)
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(100, value))

  useEffect(() => observeOnce(ref.current, () => setReady(true)), [])

  return (
    <div
      ref={ref}
      className="relative inline-grid place-items-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={Math.round(v)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={`pr${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={`url(#pr${id})`}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={ready ? c - (v / 100) * c : c}
          style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  )
}
