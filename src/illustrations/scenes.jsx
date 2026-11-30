import { useId } from 'react'
import { Lion, Owl, Dino, Rabbit, Bear } from './characters'

/*
 * Full illustrated scenes drawn in a 300x300 coordinate space.
 * Each scene returns an SVG <g>, so it can be embedded in any <svg>
 * (the jigsaw game renders slices of it with a custom viewBox).
 */

function Cloudlet({ x, y, s = 1, o = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="#fff">
      <circle cx="0" cy="10" r="14" />
      <circle cx="18" cy="2" r="18" />
      <circle cx="38" cy="10" r="14" />
      <rect x="0" y="10" width="38" height="14" rx="7" />
    </g>
  )
}

function Twinkle({ x, y, r = 3, c = '#fef9c3' }) {
  return <path d={`M${x} ${y - r * 2} L${x + r * 0.6} ${y - r * 0.6} L${x + r * 2} ${y} L${x + r * 0.6} ${y + r * 0.6} L${x} ${y + r * 2} L${x - r * 0.6} ${y + r * 0.6} L${x - r * 2} ${y} L${x - r * 0.6} ${y - r * 0.6}Z`} fill={c} />
}

function SavannaScene() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <g>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd7a8" />
          <stop offset="1" stopColor="#ffe9c7" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#sky${id})`} />
      <circle cx="232" cy="74" r="40" fill="#fde047" />
      <circle cx="232" cy="74" r="52" fill="#fde047" opacity="0.3" />
      <Cloudlet x={30} y={50} s={1.2} />
      <Cloudlet x={150} y={110} s={0.8} o={0.9} />
      <path d="M0 210 Q80 160 160 200 T300 190 V300 H0Z" fill="#a3e635" />
      <path d="M0 240 Q100 200 200 236 T300 230 V300 H0Z" fill="#84cc16" />
      <g>
        <rect x="236" y="150" width="10" height="70" rx="4" fill="#92400e" />
        <ellipse cx="241" cy="148" rx="44" ry="14" fill="#65a30d" />
        <ellipse cx="241" cy="138" rx="30" ry="10" fill="#4d7c0f" />
      </g>
      <Lion x={46} y={118} size={170} />
      <g fill="#f472b6">
        <circle cx="30" cy="270" r="6" />
        <circle cx="262" cy="262" r="6" />
        <circle cx="220" cy="280" r="5" />
      </g>
      <g fill="#fde047">
        <circle cx="30" cy="270" r="2.5" />
        <circle cx="262" cy="262" r="2.5" />
        <circle cx="220" cy="280" r="2" />
      </g>
    </g>
  )
}

function NightOwlScene() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <g>
      <defs>
        <linearGradient id={`night${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#312e81" />
          <stop offset="1" stopColor="#6d28d9" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#night${id})`} />
      <path d="M232 30 A40 40 0 1 0 270 92 A32 32 0 1 1 232 30Z" fill="#fef3c7" />
      {[
        [30, 40], [90, 26], [150, 60], [60, 110], [190, 30], [280, 140], [20, 180], [120, 120],
      ].map(([x, y], i) => (
        <Twinkle key={i} x={x} y={y} r={i % 2 ? 2.5 : 3.5} />
      ))}
      <path d="M0 250 Q150 210 300 250 V300 H0Z" fill="#1e1b4b" />
      <path d="M-10 214 Q120 196 250 218 Q270 222 300 214" stroke="#78350f" strokeWidth="18" fill="none" strokeLinecap="round" />
      <ellipse cx="236" cy="200" rx="26" ry="12" fill="#15803d" transform="rotate(-20 236 200)" />
      <ellipse cx="60" cy="206" rx="22" ry="10" fill="#15803d" transform="rotate(16 60 206)" />
      <Owl x={78} y={70} size={150} />
      <circle cx="40" cy="270" r="3" fill="#fde047" />
      <circle cx="250" cy="275" r="3" fill="#fde047" />
    </g>
  )
}

function DinoValleyScene() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <g>
      <defs>
        <linearGradient id={`dv${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bae6fd" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#dv${id})`} />
      {/* volcano — its base runs down behind the hills so it sits firmly in the ground */}
      <path d="M116 236 L198 72 Q212 64 226 72 L316 236Z" fill="#a16207" />
      <path d="M212 68 Q220 66 226 72 L316 236 L246 236Z" fill="#854d0e" />
      <path d="M198 72 Q212 64 226 72 L230 82 Q212 88 194 82Z" fill="#f97316" />
      <path d="M200 82 Q194 100 201 112 Q207 100 208 84Z M219 84 Q226 104 220 122 Q213 106 214 85Z" fill="#fb923c" />
      <g fill="#e5e7eb" opacity="0.9">
        <circle cx="212" cy="56" r="9" />
        <circle cx="222" cy="44" r="11" />
        <circle cx="208" cy="34" r="8" />
      </g>
      <Cloudlet x={20} y={40} s={1} />
      <Cloudlet x={110} y={20} s={0.7} />
      <path d="M0 200 Q150 150 300 200 V300 H0Z" fill="#4ade80" />
      <path d="M0 250 Q150 220 300 250 V300 H0Z" fill="#22c55e" />
      <g>
        <path d="M44 250 Q40 190 52 150" stroke="#92400e" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M52 150 Q22 140 10 160 M52 150 Q80 134 96 152 M52 150 Q40 122 18 124 M52 150 Q66 124 88 120" stroke="#16a34a" strokeWidth="10" fill="none" strokeLinecap="round" />
      </g>
      <Dino x={100} y={118} size={160} />
      <g fill="#fde047">
        <circle cx="270" cy="270" r="5" />
        <circle cx="90" cy="282" r="4" />
      </g>
    </g>
  )
}

function MeadowScene() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <g>
      <defs>
        <linearGradient id={`md${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbcfe8" />
          <stop offset="1" stopColor="#fdf2f8" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#md${id})`} />
      {['#fb7185', '#fb923c', '#fde047', '#4ade80', '#60a5fa', '#a78bfa'].map((c, i) => {
        const r = 130 - i * 12
        return <path key={c} d={`M${150 - r} 220 A${r} ${r} 0 0 1 ${150 + r} 220`} stroke={c} strokeWidth="12" fill="none" opacity="0.75" />
      })}
      <path d="M0 220 Q150 190 300 220 V300 H0Z" fill="#86efac" />
      <Rabbit x={30} y={120} size={140} />
      <Bear x={150} y={124} size={130} />
      {[[40, 270], [130, 280], [260, 268]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="7" fill="#fff" />
          <circle cx={x} cy={y} r="3" fill="#fde047" />
        </g>
      ))}
    </g>
  )
}

function MoonGardenScene() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <g>
      <defs>
        <linearGradient id={`mg${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <radialGradient id={`mo${id}`}>
          <stop offset="0.6" stopColor="#fef3c7" />
          <stop offset="1" stopColor="#fef3c7" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#mg${id})`} />
      <circle cx="210" cy="78" r="70" fill={`url(#mo${id})`} opacity="0.5" />
      <circle cx="210" cy="78" r="40" fill="#fff7d6" />
      <circle cx="198" cy="66" r="7" fill="#fde68a" />
      <circle cx="222" cy="92" r="5" fill="#fde68a" />
      <circle cx="224" cy="62" r="3.5" fill="#fde68a" />
      {[[30, 40], [80, 22], [130, 64], [60, 120], [280, 150], [20, 160], [150, 20]].map(([x, y], i) => (
        <Twinkle key={i} x={x} y={y} r={i % 2 ? 2.2 : 3.2} />
      ))}
      <path d="M0 230 Q150 196 300 232 V300 H0Z" fill="#4c1d95" />
      <path d="M0 256 Q150 236 300 258 V300 H0Z" fill="#3b0764" />
      {[[40, 240], [250, 246], [270, 270], [24, 276]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y + 18} V${y}`} stroke="#22c55e" strokeWidth="3" />
          <circle cx={x} cy={y} r="7" fill={i % 2 ? '#f9a8d4' : '#fde68a'} />
        </g>
      ))}
      <Rabbit x={80} y={106} size={150} />
      <path d="M200 262 L224 240 L232 268Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" strokeLinejoin="round" />
      <path d="M222 242 Q218 230 226 228" stroke="#4ade80" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  )
}

function HoneyForestScene() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <g>
      <defs>
        <linearGradient id={`hf${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#fef9c3" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#hf${id})`} />
      <Cloudlet x={150} y={36} s={1} />
      <path d="M0 220 Q150 186 300 220 V300 H0Z" fill="#a3e635" />
      <path d="M0 250 Q150 230 300 252 V300 H0Z" fill="#65a30d" />
      <rect x="28" y="60" width="26" height="180" rx="10" fill="#92400e" />
      <circle cx="40" cy="60" r="52" fill="#4d7c0f" />
      <circle cx="70" cy="90" r="34" fill="#65a30d" />
      <circle cx="16" cy="96" r="30" fill="#65a30d" />
      <path d="M54 118 L58 118" stroke="#92400e" strokeWidth="6" />
      <g>
        <ellipse cx="76" cy="146" rx="20" ry="24" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
        <path d="M58 138 H94 M57 150 H95 M60 162 H92" stroke="#b45309" strokeWidth="2.5" />
        <ellipse cx="76" cy="158" rx="5" ry="4" fill="#78350f" />
      </g>
      {[[118, 120], [140, 104], [104, 96]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="6" ry="4.5" fill="#facc15" stroke="#3b2a5a" strokeWidth="1.5" />
          <path d={`M${x - 2} ${y - 4} v8 M${x + 2} ${y - 4} v8`} stroke="#3b2a5a" strokeWidth="1.5" />
          <ellipse cx={x - 1} cy={y - 6} rx="4" ry="3" fill="#fff" opacity="0.85" />
        </g>
      ))}
      <Bear x={120} y={112} size={170} />
      <g>
        <path d="M236 262 Q236 240 254 238 Q272 240 272 262 Q254 272 236 262Z" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
        <rect x="240" y="232" width="28" height="9" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
      </g>
    </g>
  )
}

export const SCENES = {
  savanna: { Component: SavannaScene, title: 'Savanna Sunrise' },
  night: { Component: NightOwlScene, title: 'Moonlit Owl' },
  dino: { Component: DinoValleyScene, title: 'Dino Valley' },
  meadow: { Component: MeadowScene, title: 'Rainbow Meadow' },
  moon: { Component: MoonGardenScene, title: 'Moon Garden' },
  honey: { Component: HoneyForestScene, title: 'Honey Forest' },
}

export function SceneArt({ scene = 'savanna', className = '', ...rest }) {
  const S = (SCENES[scene] ?? SCENES.savanna).Component
  return (
    <svg viewBox="0 0 300 300" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...rest}>
      <S />
    </svg>
  )
}
