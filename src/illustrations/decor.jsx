/* Decorative original SVG elements: clouds, stars, sun, rainbow and friends. */

const INK = '#3b2a5a'

export function Cloud({ size = 140, color = '#ffffff', ...rest }) {
  return (
    <svg viewBox="0 0 200 110" width={size} height={size * 0.55} aria-hidden="true" {...rest}>
      <path
        d="M40 98 C16 98 6 80 14 64 C20 50 36 46 46 50 C50 26 74 12 98 18 C116 22 128 34 132 48 C150 38 176 46 182 66 C192 86 176 98 158 98Z"
        fill={color}
      />
      <path d="M40 98 C16 98 6 80 14 64" stroke="#000" strokeOpacity="0.04" strokeWidth="6" fill="none" />
    </svg>
  )
}

export function Star({ size = 40, color = '#ffd166', face = false, ...rest }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" {...rest}>
      <path
        d="M50 8 L62 36 L92 38 L69 58 L77 88 L50 72 L23 88 L31 58 L8 38 L38 36Z"
        fill={color}
        stroke={color}
        strokeWidth="8"
        strokeLinejoin="round"
      />
      {face && (
        <g>
          <circle cx="41" cy="50" r="4" fill={INK} />
          <circle cx="59" cy="50" r="4" fill={INK} />
          <path d="M42 60 Q50 67 58 60" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}

export function Sparkle({ size = 24, color = '#ffffff', ...rest }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" {...rest}>
      <path d="M20 2 C22 14 26 18 38 20 C26 22 22 26 20 38 C18 26 14 22 2 20 C14 18 18 14 20 2Z" fill={color} />
    </svg>
  )
}

export function Sun({ size = 120, face = true, ...rest }) {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} aria-hidden="true" {...rest}>
      <g>
        {rays.map((deg) => (
          <rect key={deg} x="94" y="6" width="12" height="34" rx="6" fill="#fdba74" transform={`rotate(${deg} 100 100)`} />
        ))}
      </g>
      <circle cx="100" cy="100" r="56" fill="#fde047" />
      <circle cx="100" cy="100" r="56" fill="none" stroke="#facc15" strokeWidth="6" />
      {face && (
        <g>
          <g className="wk-blink">
            <ellipse cx="80" cy="94" rx="6" ry="8" fill={INK} />
            <ellipse cx="120" cy="94" rx="6" ry="8" fill={INK} />
          </g>
          <circle cx="70" cy="114" r="8" fill="#fb7185" opacity="0.4" />
          <circle cx="130" cy="114" r="8" fill="#fb7185" opacity="0.4" />
          <path d="M84 116 Q100 132 116 116" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}

export function Moon({ size = 100, ...rest }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" {...rest}>
      <path d="M64 8 A42 42 0 1 0 92 70 A34 34 0 1 1 64 8Z" fill="#fef3c7" />
      <circle cx="40" cy="58" r="5" fill="#fde68a" />
      <circle cx="30" cy="38" r="3.5" fill="#fde68a" />
    </svg>
  )
}

export function Rainbow({ size = 220, ...rest }) {
  const bands = ['#fb7185', '#fb923c', '#fde047', '#4ade80', '#60a5fa', '#a78bfa']
  return (
    <svg viewBox="0 0 240 140" width={size} height={size * 0.58} aria-hidden="true" {...rest}>
      {bands.map((c, i) => {
        const r = 100 - i * 11
        return <path key={c} d={`M${120 - r} 124 A${r} ${r} 0 0 1 ${120 + r} 124`} stroke={c} strokeWidth="11" fill="none" strokeLinecap="round" />
      })}
      <g fill="#fff">
        <circle cx="24" cy="122" r="16" />
        <circle cx="42" cy="116" r="18" />
        <circle cx="58" cy="126" r="12" />
        <circle cx="216" cy="122" r="16" />
        <circle cx="198" cy="116" r="18" />
        <circle cx="182" cy="126" r="12" />
      </g>
    </svg>
  )
}

export function Heart({ size = 40, color = '#fb7185', ...rest }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" {...rest}>
      <path d="M50 88 C20 66 6 50 6 32 C6 18 18 8 31 8 C40 8 46 13 50 20 C54 13 60 8 69 8 C82 8 94 18 94 32 C94 50 80 66 50 88Z" fill={color} />
      <ellipse cx="30" cy="30" rx="8" ry="5" fill="#fff" opacity="0.5" transform="rotate(-30 30 30)" />
    </svg>
  )
}

export function Balloon({ size = 60, color = '#7cc8ff', ...rest }) {
  return (
    <svg viewBox="0 0 60 120" width={size} height={size * 2} aria-hidden="true" {...rest}>
      <path d="M30 76 C30 90 22 98 30 118" stroke={INK} strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
      <ellipse cx="30" cy="36" rx="26" ry="32" fill={color} />
      <path d="M26 68 L34 68 L30 76Z" fill={color} />
      <ellipse cx="20" cy="24" rx="6" ry="10" fill="#fff" opacity="0.45" transform="rotate(-20 20 24)" />
    </svg>
  )
}

export function Planet({ size = 80, ...rest }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" {...rest}>
      <circle cx="60" cy="60" r="32" fill="#f9a8d4" />
      <path d="M36 50 Q60 44 84 56" stroke="#f472b6" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="64" rx="56" ry="14" fill="none" stroke="#a78bfa" strokeWidth="7" transform="rotate(-16 60 64)" />
    </svg>
  )
}

export function Logo({ size = 44, ...rest }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" {...rest}>
      <rect width="64" height="64" rx="20" fill="#ff8a65" />
      <rect width="64" height="64" rx="20" fill="#ec4899" opacity="0.45" />
      <circle cx="50" cy="14" r="10" fill="#ffd166" opacity="0.6" />
      <path d="M32 11l5.8 11.8 13 1.9-9.4 9.2 2.2 13L32 40.7l-11.6 6.2 2.2-13-9.4-9.2 13-1.9z" fill="#fff7d6" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="27.5" cy="29.5" r="2.2" fill={INK} />
      <circle cx="36.5" cy="29.5" r="2.2" fill={INK} />
      <path d="M28 34.5q4 3.5 8 0" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/* Rock, Paper & Scissors buddies for the RPS game */
export function RockBuddy({ size = 120, ...rest }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" {...rest}>
      <path d="M20 84 C10 60 24 30 52 24 C80 18 106 36 104 66 C102 92 82 102 58 102 C38 102 26 96 20 84Z" fill="#a8a29e" />
      <path d="M30 80 C26 62 36 40 56 36" stroke="#d6d3d1" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="74" cy="48" r="5" fill="#78716c" />
      <circle cx="88" cy="74" r="3.5" fill="#78716c" />
      <circle cx="50" cy="64" r="5" fill={INK} />
      <circle cx="74" cy="64" r="5" fill={INK} />
      <path d="M54 76 Q62 82 70 76" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function PaperBuddy({ size = 120, ...rest }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" {...rest}>
      <path d="M26 14 H78 L98 34 V104 H26Z" fill="#fff" stroke="#93c5fd" strokeWidth="5" strokeLinejoin="round" />
      <path d="M78 14 V34 H98" fill="#dbeafe" stroke="#93c5fd" strokeWidth="5" strokeLinejoin="round" />
      <path d="M38 82 H86 M38 92 H72" stroke="#bfdbfe" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="56" r="5" fill={INK} />
      <circle cx="74" cy="56" r="5" fill={INK} />
      <path d="M54 66 Q62 72 70 66" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function ScissorsBuddy({ size = 120, ...rest }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" {...rest}>
      <path d="M58 62 L30 10" stroke="#cbd5e1" strokeWidth="12" strokeLinecap="round" />
      <path d="M62 62 L90 10" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round" />
      <circle cx="60" cy="62" r="6" fill="#64748b" />
      <circle cx="40" cy="88" r="20" fill="none" stroke="#f472b6" strokeWidth="10" />
      <circle cx="80" cy="88" r="20" fill="none" stroke="#f472b6" strokeWidth="10" />
      <circle cx="52" cy="38" r="3.5" fill={INK} />
      <circle cx="68" cy="38" r="3.5" fill={INK} />
      <path d="M55 46 Q60 50 65 46" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/* Layered rolling-hills landscape with trees and flowers (full width). */
export function Landscape({ className = '', variant = 'day', ...rest }) {
  const night = variant === 'night'
  const layers = night ? ['#4c3a8f', '#3b2d75', '#2c2160'] : ['#c7f2a4', '#8fdc7a', '#5cc46a']
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className={className} aria-hidden="true" {...rest}>
      <path d="M0 120 C180 60 360 70 520 110 C700 150 860 60 1040 70 C1220 80 1320 120 1440 100 V220 H0Z" fill={layers[0]} />
      <path d="M0 150 C200 110 380 130 560 160 C760 190 900 110 1100 120 C1260 128 1360 160 1440 150 V220 H0Z" fill={layers[1]} />
      <path d="M0 185 C240 160 420 175 640 190 C860 205 1020 165 1240 170 C1340 172 1400 180 1440 178 V220 H0Z" fill={layers[2]} />
      {!night && (
        <g>
          {[[140, 112], [1120, 104], [1290, 116]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 4} y={y} width="8" height="30" rx="4" fill="#a8743f" />
              <circle cx={x} cy={y - 6} r="20" fill="#6fd17a" />
              <circle cx={x - 8} cy={y - 12} r="8" fill="#a4ec9d" opacity="0.7" />
            </g>
          ))}
          {[[300, 176], [360, 184], [820, 186], [980, 176], [1380, 176], [60, 190]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="6" fill={['#ff7eb6', '#ffd166', '#fff', '#a78bfa'][i % 4]} />
              <circle cx={x} cy={y} r="2.4" fill="#ffb020" />
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}

/* Soft wavy divider between sections. `flip` turns it upside down. */
export function WaveDivider({ color = '#fff', flip = false, className = '' }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-10 w-full sm:h-16 ${flip ? 'rotate-180' : ''} ${className}`} aria-hidden="true">
      <path d="M0 40 C240 90 480 0 720 36 C960 72 1200 10 1440 44 V80 H0Z" fill={color} />
    </svg>
  )
}

/* Rosette medal with ribbons, used for achievement badges. */
export function Medal({ size = 72, colors = ['#ffd166', '#ff9f43'], locked = false, children, ...rest }) {
  const [a, b] = locked ? ['#e5e7eb', '#cbd5e1'] : colors
  const petals = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <svg viewBox="0 0 100 110" width={size} height={size * 1.1} aria-hidden="true" {...rest}>
      <path d="M34 62 L22 104 L36 96 L44 108 L52 70Z" fill={locked ? '#cbd5e1' : '#ff6f91'} />
      <path d="M66 62 L78 104 L64 96 L56 108 L48 70Z" fill={locked ? '#94a3b8' : '#7c5cff'} />
      <g transform="translate(50 46)">
        {petals.map((d) => (
          <circle key={d} cx="0" cy="-34" r="10" fill={b} transform={`rotate(${d})`} />
        ))}
        <circle r="33" fill={a} stroke={b} strokeWidth="4" />
        <circle r="25" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="3 4" />
        <ellipse cx="-11" cy="-14" rx="9" ry="5" fill="#fff" opacity="0.45" transform="rotate(-30 -11 -14)" />
      </g>
      {children && (
        <foreignObject x="25" y="21" width="50" height="50">
          <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center', color: locked ? '#94a3b8' : '#3b2a5a' }}>{children}</div>
        </foreignObject>
      )}
    </svg>
  )
}
