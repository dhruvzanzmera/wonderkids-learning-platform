/*
 * Activity illustrations for the activity cards — each shows the activity
 * itself (easel, coloring page, quiz card, sliding tiles, storybook,
 * xylophone) instead of a mascot. Shared 240x160 viewBox.
 */

const INK = '#3b2a5a'
const label = { fontFamily: 'Fredoka, ui-rounded, sans-serif', fontWeight: 700 }
const bob = (delay = 0, dur = 4) => ({ className: 'animate-float', style: { animationDelay: `${delay}s`, animationDuration: `${dur}s` } })

function Svg({ children, title, ...rest }) {
  return (
    <svg viewBox="0 0 240 160" role="img" aria-label={title} {...rest}>
      <title>{title}</title>
      <ellipse cx="120" cy="151" rx="90" ry="7" fill={INK} opacity="0.08" />
      {children}
    </svg>
  )
}

const Note = ({ x, y, color }) => (
  <g fill={color}>
    <ellipse cx={x} cy={y} rx="6" ry="4.5" transform={`rotate(-20 ${x} ${y})`} />
    <rect x={x + 4} y={y - 22} width="3" height="22" rx="1.5" />
    <path d={`M${x + 5.5} ${y - 22} q10 4 8 14 q-2 -7 -8 -8z`} />
  </g>
)

/* ── Drawing Studio: easel with a painting, brush and paint pots ── */
function DrawingArt(props) {
  return (
    <Svg title="Drawing easel with a painting" {...props}>
      {/* easel legs */}
      <path d="M86 140 L104 30 M154 140 L136 30 M120 30 V146" stroke="#a16207" strokeWidth="6" strokeLinecap="round" />
      <rect x="80" y="104" width="80" height="7" rx="3" fill="#ca8a04" stroke="#854d0e" strokeWidth="2" />
      {/* canvas */}
      <rect x="70" y="18" width="100" height="86" rx="6" fill="#fff" stroke={INK} strokeWidth="3.5" />
      {['#fb7185', '#fbbf24', '#4ade80', '#60a5fa'].map((c, i) => (
        <path key={c} d={`M${86 + i * 6} 92 A${34 - i * 6} ${34 - i * 6} 0 0 1 ${154 - i * 6} 92`} stroke={c} strokeWidth="5" fill="none" strokeLinecap="round" className="wk-draw" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      <circle cx="148" cy="36" r="9" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
      <path d="M82 40 q6 -8 12 0 q6 -8 12 0" stroke="#94a3b8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* brush */}
      <g {...bob(0.3, 4)}>
        <g transform="rotate(30 200 70)">
          <rect x="194" y="26" width="12" height="60" rx="6" fill="#a78bfa" stroke={INK} strokeWidth="2.5" />
          <rect x="192" y="82" width="16" height="12" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2.5" />
          <path d="M192 94 Q200 120 208 94Z" fill="#fb7185" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      </g>
      {/* paint pots */}
      {[['#fb7185', 22], ['#38bdf8', 46]].map(([c, x], i) => (
        <g key={c} {...bob(i * 0.6, 4.5)}>
          <path d={`M${x} 122 h20 l-2 22 h-16z`} fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx={x + 10} cy="122" rx="10" ry="4" fill={c} stroke={INK} strokeWidth="2.5" />
        </g>
      ))}
      <path d="M196 138 c4 -8 14 -4 12 4 c6 2 4 12 -4 10 c-2 6 -12 4 -10 -2 c-6 -2 -4 -12 2 -12z" fill="#fbbf24" />
    </Svg>
  )
}

/* ── Coloring Book: a flower page half colored in, with crayons ── */
function Crayon({ x, y, color, rot }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <rect x={x} y={y} width="52" height="12" rx="3" fill={color} stroke={INK} strokeWidth="2.2" />
      <rect x={x + 10} y={y} width="6" height="12" fill="#fff" opacity="0.45" />
      <path d={`M${x + 52} ${y} l12 6 -12 6z`} fill={color} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </g>
  )
}

function ColoringArt(props) {
  const petal = (a, fill) => {
    const r = (a * Math.PI) / 180
    const cx = 92 + Math.cos(r) * 18
    const cy = 72 + Math.sin(r) * 18
    return <ellipse key={a} cx={cx} cy={cy} rx="13" ry="9" transform={`rotate(${a} ${cx} ${cy})`} fill={fill} stroke={INK} strokeWidth="2.5" />
  }
  return (
    <Svg title="Coloring page with crayons" {...props}>
      {/* page */}
      <g transform="rotate(-4 92 80)">
        <rect x="34" y="14" width="116" height="132" rx="8" fill="#fff" stroke={INK} strokeWidth="3.5" />
        <path d="M92 90 Q88 116 92 134" stroke={INK} strokeWidth="3" fill="#4ade80" />
        <path d="M92 116 Q72 104 66 118 Q80 126 92 118Z" fill="#4ade80" stroke={INK} strokeWidth="2.5" />
        <path d="M92 110 Q112 98 118 112 Q104 120 92 112Z" fill="#fff" stroke={INK} strokeWidth="2.5" />
        {[0, 72, 144, 216, 288].map((a, i) => petal(a - 90, i < 3 ? ['#f472b6', '#fb7185', '#f9a8d4'][i] : '#fff'))}
        <circle cx="92" cy="72" r="10" fill="#fde047" stroke={INK} strokeWidth="2.5" />
        <path d="M112 30 a10 10 0 1 1 0.1 0" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <path d="M44 140 h96" stroke={INK} strokeWidth="2.5" />
      </g>
      {/* crayons */}
      <g {...bob(0, 4)}>
        <Crayon x={160} y={40} color="#fb7185" rot={-24} />
      </g>
      <g {...bob(0.7, 4)}>
        <Crayon x={166} y={76} color="#fbbf24" rot={-12} />
      </g>
      <g {...bob(1.4, 4)}>
        <Crayon x={162} y={112} color="#38bdf8" rot={-30} />
      </g>
    </Svg>
  )
}

/* ── Brainy Quiz: question card with answer buttons and a trophy ── */
function BrainQuizArt(props) {
  const opts = [
    { t: 'A', c: '#fff', s: '#c4b5fd' },
    { t: 'B', c: '#bbf7d0', s: '#16a34a', ok: true },
    { t: 'C', c: '#fff', s: '#c4b5fd' },
  ]
  return (
    <Svg title="Quiz card with answers" {...props}>
      <rect x="28" y="16" width="124" height="128" rx="14" fill="#fff" stroke={INK} strokeWidth="3.5" />
      <rect x="28" y="16" width="124" height="38" rx="14" fill="#8b5cf6" />
      <rect x="28" y="40" width="124" height="14" fill="#8b5cf6" />
      <circle cx="52" cy="35" r="11" fill="#fff" />
      <text x="52" y="41" textAnchor="middle" fontSize="16" fill="#8b5cf6" style={label}>?</text>
      <rect x="70" y="28" width="66" height="6" rx="3" fill="#ddd6fe" />
      <rect x="70" y="38" width="44" height="6" rx="3" fill="#ddd6fe" />
      {opts.map((o, i) => (
        <g key={o.t}>
          <rect x="40" y={64 + i * 26} width="100" height="20" rx="8" fill={o.c} stroke={o.s} strokeWidth="2.5" />
          <text x="54" y={79 + i * 26} textAnchor="middle" fontSize="13" fill={o.ok ? '#16a34a' : '#7c3aed'} style={label}>{o.t}</text>
          <rect x="66" y={71 + i * 26} width={o.ok ? 46 : 54} height="6" rx="3" fill={o.ok ? '#86efac' : '#ede9fe'} />
          {o.ok && <path d={`M122 ${74 + i * 26} l5 5 9 -10`} stroke="#16a34a" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      ))}
      {/* trophy */}
      <g {...bob(0.4, 4)}>
        <path d="M172 40 h44 v18 a22 22 0 0 1 -44 0z" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
        <path d="M172 46 h-10 a10 10 0 0 0 12 16 M216 46 h10 a10 10 0 0 1 -12 16" stroke="#b45309" strokeWidth="3" fill="none" />
        <rect x="188" y="78" width="12" height="14" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
        <rect x="178" y="92" width="32" height="10" rx="3" fill="#a16207" stroke="#713f12" strokeWidth="2.5" />
        <path d="M194 48 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1z" fill="#fff" />
      </g>
      <g {...bob(1.2, 3.5)}>
        <path d="M206 120 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#f472b6" />
        <path d="M168 128 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#38bdf8" />
      </g>
    </Svg>
  )
}

/* ── Sliding Puzzle: 3x3 number tiles with one sliding into the gap ── */
function SlidePuzzleArt(props) {
  const colors = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#2dd4bf', '#38bdf8', '#818cf8', '#e879f9']
  const order = [1, 2, 3, 4, 5, 6, 7, null, 8]
  return (
    <Svg title="Sliding number puzzle" {...props}>
      <rect x="64" y="10" width="112" height="134" rx="16" fill="#fff" stroke={INK} strokeWidth="3.5" />
      <rect x="72" y="20" width="96" height="116" rx="10" fill="#ede9fe" />
      {order.map((n, i) => {
        if (!n) return null
        const col = i % 3
        const row = Math.floor(i / 3)
        const x = 76 + col * 31
        const y = 24 + row * 37
        const sliding = n === 8
        return (
          <g key={n} className={sliding ? 'wk-slide' : undefined}>
            <rect x={x} y={y} width="27" height="33" rx="6" fill={colors[n - 1]} stroke="rgba(0,0,0,0.2)" strokeWidth="2" />
            <rect x={x + 3} y={y + 3} width="21" height="8" rx="3" fill="#fff" opacity="0.3" />
            <text x={x + 13.5} y={y + 24} textAnchor="middle" fontSize="17" fill="#fff" style={label}>{n}</text>
          </g>
        )
      })}
      <path d="M184 116 h24 m-8 -7 l8 7 -8 7" stroke="#a78bfa" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="rotate(180 196 116)" />
      <g {...bob(0.5, 4.5)}>
        <path d="M30 40 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fbbf24" />
      </g>
      <g {...bob(1.1, 4.5)}>
        <circle cx="206" cy="40" r="12" fill="#34d399" />
        <path d="M200 40 l4 4 8 -8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Svg>
  )
}

/* ── Story Maker: a magical open book with sparkles and a wand ── */
function StoryMakerArt(props) {
  return (
    <Svg title="Magic storybook and wand" {...props}>
      {/* magic swirl */}
      <path d="M120 80 C100 50 130 30 120 12" stroke="#c4b5fd" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="2 8" className="wk-dash" />
      {[[104, 34, '#fbbf24', 0], [136, 22, '#f472b6', 0.5], [118, 6, '#38bdf8', 1]].map(([x, y, c, d]) => (
        <path key={c} d={`M${x} ${y - 7} l2.5 5 5 2 -5 2 -2.5 5 -2.5 -5 -5 -2 5 -2z`} fill={c} className="wk-twinkle-s" style={{ animationDelay: `${d}s` }} />
      ))}
      {/* book */}
      <path d="M120 76 Q86 62 44 70 V138 Q86 130 120 144Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M120 76 Q154 62 196 70 V138 Q154 130 120 144Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M120 76 V144" stroke={INK} strokeWidth="2.5" />
      <path d="M44 138 Q86 130 120 144 Q154 130 196 138 V146 Q154 138 120 152 Q86 138 44 146Z" fill="#38bdf8" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {/* left page: tiny picture */}
      <rect x="58" y="80" width="46" height="30" rx="4" fill="#bae6fd" />
      <path d="M58 104 Q72 92 84 102 T104 100 V110 H58Z" fill="#86efac" />
      <circle cx="94" cy="88" r="5" fill="#fde047" />
      <path d="M60 120 Q80 116 104 122 M60 128 Q78 124 98 129" stroke="#c4b5fd" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* right page: text lines */}
      {[86, 96, 106, 116, 126].map((y) => (
        <path key={y} d={`M134 ${y + 2} Q160 ${y - 3} ${y === 126 ? 166 : 184} ${y}`} stroke="#c4b5fd" strokeWidth="3" fill="none" strokeLinecap="round" />
      ))}
      {/* wand */}
      <g {...bob(0.3, 4)}>
        <g transform="rotate(-35 196 44)">
          <rect x="190" y="30" width="8" height="52" rx="4" fill={INK} />
          <rect x="190" y="30" width="8" height="10" rx="2" fill="#fff" />
        </g>
        <path d="M212 20 l4 9 10 1.5 -7.5 6.5 2 10 -8.5 -5 -8.5 5 2 -10 -7.5 -6.5 10 -1.5z" fill="#fde047" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <g {...bob(1, 5)}>
        <path d="M28 46 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#a78bfa" />
      </g>
    </Svg>
  )
}

/* ── Rainbow Xylophone: colored bars, mallets and floating notes ── */
function MusicArt(props) {
  const bars = ['#ef4444', '#fb923c', '#facc15', '#4ade80', '#2dd4bf', '#3b82f6', '#8b5cf6']
  return (
    <Svg title="Rainbow xylophone with music notes" {...props}>
      <path d="M30 96 L208 80 M30 136 L208 120" stroke="#a16207" strokeWidth="7" strokeLinecap="round" />
      {bars.map((c, i) => {
        const x = 38 + i * 24
        const h = 66 - i * 5
        const y = 116 - h / 2 - i * 1.6
        return (
          <g key={c} className={i === 2 ? 'wk-ding' : undefined}>
            <rect x={x} y={y} width="19" height={h} rx="6" fill={c} stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
            <rect x={x + 3} y={y + 4} width="5" height={h - 8} rx="2.5" fill="#fff" opacity="0.3" />
            <circle cx={x + 9.5} cy={y + 8} r="2.5" fill="#fff" opacity="0.8" />
            <circle cx={x + 9.5} cy={y + h - 8} r="2.5" fill="#fff" opacity="0.8" />
          </g>
        )
      })}
      {/* mallets */}
      <g className="wk-mallet">
        <path d="M150 10 L102 66" stroke="#a16207" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="70" r="9" fill="#f472b6" stroke={INK} strokeWidth="2.5" />
      </g>
      <path d="M214 30 L190 92" stroke="#a16207" strokeWidth="5" strokeLinecap="round" />
      <circle cx="188" cy="96" r="9" fill="#38bdf8" stroke={INK} strokeWidth="2.5" />
      {/* notes */}
      <g {...bob(0, 3.5)}>
        <Note x={40} y={40} color="#8b5cf6" />
      </g>
      <g {...bob(0.8, 3.5)}>
        <Note x={182} y={40} color="#f472b6" />
      </g>
      <g {...bob(1.5, 3.5)}>
        <Note x={64} y={18} color="#fb923c" />
      </g>
    </Svg>
  )
}

const ART = {
  drawing: DrawingArt,
  coloring: ColoringArt,
  'brain-quiz': BrainQuizArt,
  'slide-puzzle': SlidePuzzleArt,
  'story-maker': StoryMakerArt,
  music: MusicArt,
}

export function ActivityArt({ activity, ...props }) {
  const A = ART[activity] ?? DrawingArt
  return <A {...props} />
}
