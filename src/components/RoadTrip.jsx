import { useEffect, useRef, useState } from 'react'
import { Character } from '../illustrations/characters'
import { Rainbow } from '../illustrations/decor'

/*
 * The WonderKids school bus: drives in, stops in the middle to honk,
 * then drives away — on a loop. Pure CSS animation (see .wk-drive in
 * index.css); paused automatically while the road is off-screen.
 */

function Wheel({ cx }) {
  return (
    <g>
      <circle cx={cx} cy="86" r="16" fill="#2d2440" />
      <g className="wk-wheel">
        <circle cx={cx} cy="86" r="8" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
        <path d={`M${cx - 8} 86 H${cx + 8} M${cx} 78 V94`} stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <circle cx={cx} cy="86" r="2.5" fill="#475569" />
    </g>
  )
}

function Window({ x, w = 34, kid }) {
  return (
    <g>
      <rect x={x} y="28" width={w} height="28" rx="7" fill="#c9ecff" stroke="#b7791f" strokeWidth="3" />
      {kid && <Character name={kid} crop animated={false} size={30} x={x + (w - 30) / 2} y={28} />}
      <path d={`M${x + 5} 33 l7 0`} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </g>
  )
}

export function SchoolBus(props) {
  return (
    <svg viewBox="0 0 240 110" width="240" height="110" overflow="visible" aria-hidden="true" {...props}>
      <ellipse cx="115" cy="102" rx="100" ry="6" fill="#000" opacity="0.18" />
      {/* exhaust puffs */}
      <g fill="#e9e5ff">
        <circle className="wk-puff" cx="6" cy="80" r="7" />
        <circle className="wk-puff" style={{ animationDelay: '0.35s' }} cx="6" cy="80" r="6" />
        <circle className="wk-puff" style={{ animationDelay: '0.7s' }} cx="6" cy="80" r="5" />
      </g>
      <g className="wk-bump">
        {/* body */}
        <path d="M14 30 Q14 16 30 16 H176 Q192 16 198 30 L206 48 Q226 50 228 66 V80 Q228 88 220 88 H20 Q14 88 14 80Z" fill="#ffcd3c" stroke="#b7791f" strokeWidth="3.5" strokeLinejoin="round" />
        <rect x="14" y="62" width="214" height="7" fill="#ff7a59" />
        <path d="M24 20 H170" stroke="#fff3b0" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        {/* passenger windows with friends */}
        <Window x={26} kid="girl" />
        <Window x={66} kid="lion" />
        <Window x={106} kid="boy" />
        <Window x={146} kid="panda" />
        {/* windshield + driver */}
        <path d="M186 28 H196 L206 50 H186Z" fill="#c9ecff" stroke="#b7791f" strokeWidth="3" strokeLinejoin="round" />
        {/* headlight + beam */}
        <circle cx="222" cy="62" r="5" fill="#fffbe0" stroke="#b7791f" strokeWidth="2" />
        <path className="wk-beam" d="M226 60 L262 50 L262 76Z" fill="#fff6b8" opacity="0.5" />
        {/* side sign */}
        <text x="104" y="82" textAnchor="middle" fontSize="11" fill="#7c4a03" style={{ fontFamily: 'Fredoka, ui-rounded, sans-serif', fontWeight: 700, letterSpacing: 1 }}>
          WONDERKIDS
        </text>
        <rect x="8" y="70" width="10" height="8" rx="2" fill="#ff5d73" stroke="#b91c3c" strokeWidth="1.5" />
      </g>
      <Wheel cx={56} />
      <Wheel cx={186} />
    </svg>
  )
}

export default function RoadTrip() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`wk-road relative h-44 overflow-hidden ${visible ? '' : 'wk-paused'}`} aria-hidden="true">
      {/* rainbow behind the road */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-90">
        <Rainbow size={300} />
      </div>
      {/* grass bank */}
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-9 h-10 w-full">
        <path d="M0 30 C240 8 480 40 720 22 C960 6 1200 36 1440 18 V60 H0Z" fill="#8fdc7a" />
        <path d="M0 44 C300 30 600 52 900 40 C1150 30 1300 46 1440 38 V60 H0Z" fill="#5cc46a" />
      </svg>
      {/* road */}
      <div className="absolute inset-x-0 bottom-0 h-10 bg-[#3b3470]">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#ffd166_0_28px,transparent_28px_56px)] opacity-80" />
      </div>
      {/* the bus */}
      <div className="wk-drive absolute bottom-3 left-0 z-10">
        <div className="wk-honk absolute -top-9 right-6 rounded-2xl bg-white px-3 py-1 font-display text-sm font-semibold text-ink shadow-soft">
          Beep beep!
        </div>
        <SchoolBus className="h-auto w-[180px] sm:w-[220px]" />
      </div>
    </div>
  )
}
