/*
 * Game illustrations for the game cards — each shows what the game is
 * actually about (cards, numbers, letters, hands, paint, puzzle pieces)
 * instead of a mascot. Shared 240x160 viewBox; parts bob gently via CSS.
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

/* ── Memory Card Match: face-down cards and a matched pair ── */
function CardBack({ x, y, rot = 0 }) {
  return (
    <g transform={`rotate(${rot} ${x + 22} ${y + 30})`}>
      <rect x={x} y={y} width="44" height="60" rx="9" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="3" />
      <rect x={x + 5} y={y + 5} width="34" height="50" rx="6" fill="none" stroke="#c4b5fd" strokeWidth="2" strokeDasharray="3 3" />
      <path d={`M${x + 22} ${y + 18} l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z`} fill="#fde68a" />
    </g>
  )
}

function CardFace({ x, y, rot = 0, children, glow }) {
  return (
    <g transform={`rotate(${rot} ${x + 22} ${y + 30})`}>
      {glow && <rect x={x - 4} y={y - 4} width="52" height="68" rx="12" fill="#4ade80" opacity="0.35" />}
      <rect x={x} y={y} width="44" height="60" rx="9" fill="#fff" stroke={glow ? '#16a34a' : INK} strokeWidth="3" />
      {children}
    </g>
  )
}

const HeartIcon = ({ cx, cy }) => (
  <path d={`M${cx} ${cy + 10} C${cx - 16} ${cy} ${cx - 14} ${cy - 14} ${cx} ${cy - 6} C${cx + 14} ${cy - 14} ${cx + 16} ${cy} ${cx} ${cy + 10}Z`} fill="#fb7185" stroke="#be123c" strokeWidth="2" />
)

function MemoryArt(props) {
  return (
    <Svg title="Memory match cards" {...props}>
      <CardBack x={20} y={78} rot={-8} />
      <CardBack x={176} y={80} rot={8} />
      <g {...bob(0, 4.5)}>
        <CardFace x={68} y={40} rot={-6} glow>
          <HeartIcon cx={90} cy={70} />
        </CardFace>
      </g>
      <g {...bob(0.8, 4.5)}>
        <CardFace x={128} y={40} rot={6} glow>
          <HeartIcon cx={150} cy={70} />
        </CardFace>
      </g>
      <g className="wk-flip">
        <CardBack x={98} y={90} />
      </g>
      <g {...bob(1.2, 3.5)}>
        <path d="M120 14 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fbbf24" />
        <path d="M60 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#f472b6" />
        <path d="M190 26 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#38bdf8" />
      </g>
    </Svg>
  )
}

/* ── Number Quiz: chalkboard sum, answer bubbles, stopwatch ── */
function NumberQuizArt(props) {
  return (
    <Svg title="Number quiz chalkboard" {...props}>
      <rect x="22" y="22" width="132" height="84" rx="10" fill="#c98a58" stroke="#7a4a2b" strokeWidth="3.5" />
      <rect x="30" y="30" width="116" height="68" rx="6" fill="#14532d" />
      <text x="88" y="74" textAnchor="middle" fontSize="28" fill="#f8fafc" style={label}>7 + 5 = ?</text>
      <path d="M40 88 h20" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <rect x="112" y="102" width="22" height="6" rx="2" fill="#f8fafc" />
      {[
        { x: 52, y: 132, n: '10', c: '#fda4af', s: '#be123c', d: 0.4 },
        { x: 100, y: 136, n: '12', c: '#86efac', s: '#15803d', d: 0, ok: true },
        { x: 148, y: 132, n: '13', c: '#93c5fd', s: '#1d4ed8', d: 0.8 },
      ].map((b) => (
        <g key={b.n} {...bob(b.d, 3.8)}>
          <circle cx={b.x} cy={b.y} r="16" fill={b.c} stroke={b.s} strokeWidth="3" />
          <text x={b.x} y={b.y + 7} textAnchor="middle" fontSize="18" fill={b.s} style={label}>{b.n}</text>
          {b.ok && <path d={`M${b.x + 10} ${b.y - 22} l5 5 10 -11`} stroke="#16a34a" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      ))}
      <g {...bob(0.6, 5)}>
        <circle cx="198" cy="66" r="28" fill="#fff" stroke={INK} strokeWidth="3.5" />
        <rect x="192" y="30" width="12" height="9" rx="3" fill="#fb7185" stroke={INK} strokeWidth="2.5" />
        <path d="M198 66 A20 20 0 0 1 198 46 V66Z" fill="#fde68a" />
        <path d="M198 66 V48" stroke={INK} strokeWidth="3" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" values="0 198 66;360 198 66" dur="6s" repeatCount="indefinite" />
        </path>
        <circle cx="198" cy="66" r="3" fill={INK} />
      </g>
      <text x="214" y="132" textAnchor="middle" fontSize="26" fill="#a78bfa" style={label}>×</text>
    </Svg>
  )
}

/* ── Word Guessing: letter tiles with blanks, balloons and keys ── */
function WordGuessArt(props) {
  const tiles = [
    { ch: 'S', on: true },
    { ch: 'U', on: true },
    { ch: '', on: false },
    { ch: 'N', on: true },
  ]
  return (
    <Svg title="Word guessing letter tiles" {...props}>
      {[['#fb7185', 26, 0], ['#fbbf24', 50, 0.6], ['#38bdf8', 190, 0.3], ['#a78bfa', 214, 0.9]].map(([c, x, d]) => (
        <g key={x} {...bob(d, 4)}>
          <path d={`M${x} 64 Q${x - 3} 76 ${x + 2} 90`} stroke={INK} strokeWidth="1.5" fill="none" opacity="0.5" />
          <ellipse cx={x} cy="40" rx="14" ry="18" fill={c} stroke={INK} strokeWidth="2" />
          <path d={`M${x - 3} 58 h6 l-3 5z`} fill={c} />
          <ellipse cx={x - 5} cy="33" rx="3.5" ry="6" fill="#fff" opacity="0.5" />
        </g>
      ))}
      {tiles.map((t, i) => (
        <g key={i} {...bob(i * 0.25, 3.6)}>
          <rect x={70 + i * 26} y="50" width="22" height="30" rx="6" fill={t.on ? '#fff' : '#ede9fe'} stroke={t.on ? '#16a34a' : '#a78bfa'} strokeWidth="2.5" />
          {t.on ? (
            <text x={81 + i * 26} y="72" textAnchor="middle" fontSize="18" fill={INK} style={label}>{t.ch}</text>
          ) : (
            <text x={81 + i * 26} y="72" textAnchor="middle" fontSize="18" fill="#a78bfa" style={label}>?</text>
          )}
        </g>
      ))}
      {['Q', 'W', 'E', 'R', 'T', 'Y'].map((k, i) => (
        <g key={k}>
          <rect x={46 + i * 25} y="104" width="22" height="20" rx="5" fill={k === 'E' ? '#e2e8f0' : '#fff'} stroke="#c4b5fd" strokeWidth="2" />
          <rect x={46 + i * 25} y="120" width="22" height="4" rx="2" fill="#ddd6fe" />
          <text x={57 + i * 25} y="119" textAnchor="middle" fontSize="12" fill={k === 'E' ? '#94a3b8' : INK} style={label}>{k}</text>
        </g>
      ))}
      {['A', 'S', 'D', 'F', 'G'].map((k, i) => (
        <g key={k}>
          <rect x={58 + i * 25} y="128" width="22" height="20" rx="5" fill={k === 'S' ? '#4ade80' : '#fff'} stroke={k === 'S' ? '#16a34a' : '#c4b5fd'} strokeWidth="2" />
          <text x={69 + i * 25} y="143" textAnchor="middle" fontSize="12" fill={k === 'S' ? '#fff' : INK} style={label}>{k}</text>
        </g>
      ))}
    </Svg>
  )
}

/* ── Rock Paper Scissors: the three objects in a cycle ── */
function RpsArt(props) {
  return (
    <Svg title="Rock, paper and scissors" {...props}>
      <path d="M86 46 Q120 18 154 46" stroke="#a78bfa" strokeWidth="3" fill="none" strokeDasharray="5 5" />
      <path d="M150 40 l6 7 -9 2" stroke="#a78bfa" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M176 104 Q164 144 120 146" stroke="#a78bfa" strokeWidth="3" fill="none" strokeDasharray="5 5" />
      <path d="M126 140 l-7 6 8 4" stroke="#a78bfa" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 104 Q60 80 70 66" stroke="#a78bfa" strokeWidth="3" fill="none" strokeDasharray="5 5" />
      {/* rock */}
      <g {...bob(0, 4)}>
        <path d="M28 124 C18 100 32 76 58 74 C84 72 100 92 96 114 C92 132 74 138 56 138 C42 138 32 134 28 124Z" fill="#a8a29e" stroke="#57534e" strokeWidth="3" />
        <path d="M38 116 C36 100 44 88 58 86" stroke="#e7e5e4" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="76" cy="96" r="4" fill="#78716c" />
        <circle cx="80" cy="120" r="3" fill="#78716c" />
      </g>
      {/* paper */}
      <g {...bob(0.7, 4)}>
        <g transform="rotate(-6 120 52)">
          <path d="M96 12 H132 L148 28 V92 H96Z" fill="#fff" stroke="#3b82f6" strokeWidth="3" strokeLinejoin="round" />
          <path d="M132 12 V28 H148" fill="#dbeafe" stroke="#3b82f6" strokeWidth="3" strokeLinejoin="round" />
          <path d="M104 44 H140 M104 56 H140 M104 68 H140 M104 80 H126" stroke="#bfdbfe" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
      {/* scissors */}
      <g {...bob(1.3, 4)}>
        <g transform="translate(186 96) rotate(-20)">
          <g>
            <animateTransform attributeName="transform" type="rotate" values="0;-9;0" dur="1.2s" repeatCount="indefinite" />
            <path d="M0 0 L-6 -46" stroke="#cbd5e1" strokeWidth="9" strokeLinecap="round" />
            <circle cx="-8" cy="22" r="13" fill="none" stroke="#f472b6" strokeWidth="7" />
          </g>
          <g>
            <animateTransform attributeName="transform" type="rotate" values="0;9;0" dur="1.2s" repeatCount="indefinite" />
            <path d="M0 0 L8 -46" stroke="#e2e8f0" strokeWidth="9" strokeLinecap="round" />
            <circle cx="12" cy="22" r="13" fill="none" stroke="#ec4899" strokeWidth="7" />
          </g>
          <circle cx="0" cy="0" r="4.5" fill="#64748b" />
        </g>
      </g>
    </Svg>
  )
}

/* ── Color Matching: palette, brush, splashes, swatches ── */
function ColorMatchArt(props) {
  const blobs = [['#ef4444', 70, 62], ['#facc15', 96, 50], ['#22c55e', 124, 54], ['#3b82f6', 146, 72], ['#a855f7', 140, 98]]
  return (
    <Svg title="Paint palette and colors" {...props}>
      <path d="M100 30 C150 26 176 56 170 92 C166 116 140 112 136 126 C132 142 110 146 88 140 C52 132 36 108 42 80 C48 50 70 32 100 30Z" fill="#f5d0a9" stroke="#92400e" strokeWidth="3.5" />
      <ellipse cx="72" cy="112" rx="11" ry="9" fill="#fff7ed" stroke="#92400e" strokeWidth="2.5" />
      {blobs.map(([c, x, y], i) => (
        <g key={c} {...bob(i * 0.3, 3.4)}>
          <circle cx={x} cy={y} r="11" fill={c} stroke="rgba(0,0,0,0.15)" strokeWidth="2" />
          <circle cx={x - 3} cy={y - 4} r="3" fill="#fff" opacity="0.6" />
        </g>
      ))}
      {/* brush */}
      <g {...bob(0.5, 4.5)}>
        <g transform="rotate(38 196 70)">
          <rect x="190" y="30" width="12" height="62" rx="6" fill="#fb923c" stroke={INK} strokeWidth="2.5" />
          <rect x="188" y="88" width="16" height="12" rx="2" fill="#cbd5e1" stroke={INK} strokeWidth="2.5" />
          <path d="M188 100 Q196 126 204 100Z" fill="#ec4899" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      </g>
      {/* splashes */}
      <g {...bob(1, 5)}>
        <path d="M208 120 c6 -10 18 -4 14 6 c8 2 6 14 -4 12 c-2 8 -14 6 -12 -2 c-8 -2 -6 -14 2 -16z" fill="#38bdf8" />
      </g>
      <g {...bob(1.6, 5)}>
        <path d="M22 40 c4 -8 14 -4 12 4 c6 2 4 12 -4 10 c-2 6 -12 4 -10 -2 c-6 -2 -4 -12 2 -12z" fill="#f472b6" />
      </g>
      {/* swatch strip */}
      {['#fb7185', '#fbbf24', '#4ade80', '#60a5fa'].map((c, i) => (
        <rect key={c} x={176 + i * 14} y="18" width="12" height="18" rx="3" fill={c} stroke="#fff" strokeWidth="2" />
      ))}
    </Svg>
  )
}

/* ── Jigsaw Puzzle: picture pieces snapping together ── */
const PIECE = 'M0 0 H16 C16 -9 30 -9 30 0 H46 V16 C55 16 55 30 46 30 V46 H30 C30 37 16 37 16 46 H0 V30 C9 30 9 16 0 16Z'

function Piece({ x, y, fill, stroke, rot = 0, children }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} 23 23)`}>
      <path d={PIECE} fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
      {children}
    </g>
  )
}

function JigsawArt(props) {
  return (
    <Svg title="Jigsaw puzzle pieces" {...props}>
      <rect x="40" y="26" width="104" height="104" rx="10" fill="#fff" stroke="#c4b5fd" strokeWidth="3" strokeDasharray="6 5" />
      <Piece x={46} y={32} fill="#7dd3fc" stroke="#0369a1">
        <circle cx="30" cy="18" r="9" fill="#fde047" />
      </Piece>
      <Piece x={92} y={32} fill="#7dd3fc" stroke="#0369a1">
        <ellipse cx="18" cy="22" rx="12" ry="7" fill="#fff" />
      </Piece>
      <Piece x={46} y={78} fill="#86efac" stroke="#15803d">
        <path d="M6 20 Q22 4 40 20" fill="#4ade80" />
        <circle cx="14" cy="34" r="4" fill="#f472b6" />
      </Piece>
      {/* floating last piece */}
      <g {...bob(0, 3.6)}>
        <Piece x={168} y={70} fill="#86efac" stroke="#15803d" rot={14}>
          <circle cx="24" cy="26" r="5" fill="#fbbf24" />
          <circle cx="24" cy="26" r="2" fill="#fff" />
        </Piece>
        <path d="M160 64 l-10 -8 M166 58 l-4 -12" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g {...bob(1, 4.5)}>
        <Piece x={180} y={14} fill="#fda4af" stroke="#be123c" rot={-18} />
      </g>
      <path d="M152 112 Q166 126 160 140" stroke="#a78bfa" strokeWidth="3" fill="none" strokeDasharray="4 5" strokeLinecap="round" />
    </Svg>
  )
}

const ART = {
  'memory-match': MemoryArt,
  'number-quiz': NumberQuizArt,
  'word-guess': WordGuessArt,
  'rock-paper-scissors': RpsArt,
  'color-match': ColorMatchArt,
  jigsaw: JigsawArt,
}

export function GameArt({ game, ...props }) {
  const A = ART[game] ?? MemoryArt
  return <A {...props} />
}
