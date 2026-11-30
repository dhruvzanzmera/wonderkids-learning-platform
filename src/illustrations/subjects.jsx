/*
 * Subject illustrations for the learning-world cards.
 * Each one draws objects that belong to the subject (no mascot characters),
 * in the same outlined, softly shaded cartoon style as the rest of the site.
 * All share a 240x160 viewBox; small parts bob gently via CSS.
 */

const INK = '#3b2a5a'
const bob = (delay = 0, dur = 4) => ({ className: 'animate-float', style: { animationDelay: `${delay}s`, animationDuration: `${dur}s` } })

function Svg({ children, title, className = '', ...rest }) {
  return (
    <svg viewBox="0 0 240 160" className={className} role="img" aria-label={title} {...rest}>
      <title>{title}</title>
      <ellipse cx="120" cy="150" rx="88" ry="7" fill={INK} opacity="0.08" />
      {children}
    </svg>
  )
}

const label = { fontFamily: 'Fredoka, ui-rounded, sans-serif', fontWeight: 700 }

/* ── Mathematics: abacus, number tiles, shapes and signs ── */
function MathArt(props) {
  const beads = [
    { y: 52, colors: ['#fb7185', '#fb7185', '#fb7185', '#fda4af', '#fda4af'] },
    { y: 78, colors: ['#fbbf24', '#fbbf24', '#fde68a', '#fde68a', '#fde68a'] },
    { y: 104, colors: ['#34d399', '#34d399', '#34d399', '#34d399', '#a7f3d0'] },
  ]
  return (
    <Svg title="Maths: abacus, numbers and shapes" {...props}>
      {/* abacus */}
      <rect x="18" y="30" width="104" height="110" rx="10" fill="#c98a58" stroke="#7a4a2b" strokeWidth="3.5" />
      <rect x="28" y="40" width="84" height="90" rx="5" fill="#fff7ed" stroke="#7a4a2b" strokeWidth="2.5" />
      {beads.map((row, r) => (
        <g key={r}>
          <line x1="28" y1={row.y} x2="112" y2={row.y} stroke="#a16207" strokeWidth="3" />
          {row.colors.map((c, i) => (
            <ellipse key={i} cx={38 + i * 12 + (i > 2 ? 20 : 0)} cy={row.y} rx="6.5" ry="8.5" fill={c} stroke={INK} strokeWidth="2" />
          ))}
        </g>
      ))}
      <rect x="22" y="136" width="10" height="10" rx="3" fill="#7a4a2b" />
      <rect x="108" y="136" width="10" height="10" rx="3" fill="#7a4a2b" />
      {/* number tiles */}
      <g {...bob(0)}>
        <rect x="136" y="22" width="36" height="36" rx="10" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="3" />
        <text x="154" y="50" textAnchor="middle" fontSize="26" fill="#fff" style={label}>1</text>
      </g>
      <g {...bob(0.6)}>
        <rect x="180" y="40" width="36" height="36" rx="10" fill="#f472b6" stroke="#be185d" strokeWidth="3" />
        <text x="198" y="68" textAnchor="middle" fontSize="26" fill="#fff" style={label}>2</text>
      </g>
      <g {...bob(1.2)}>
        <rect x="148" y="84" width="36" height="36" rx="10" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
        <text x="166" y="112" textAnchor="middle" fontSize="26" fill="#fff" style={label}>3</text>
      </g>
      {/* signs and shapes */}
      <g {...bob(0.3, 5)}>
        <text x="200" y="118" textAnchor="middle" fontSize="30" fill="#7c3aed" style={label}>+</text>
      </g>
      <g {...bob(1.5, 5)}>
        <text x="222" y="30" textAnchor="middle" fontSize="24" fill="#10b981" style={label}>×</text>
      </g>
      <g {...bob(0.9, 4.5)}>
        <path d="M200 128 L214 152 L186 152Z" fill="#a78bfa" stroke="#6d28d9" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <circle cx="136" cy="140" r="8" fill="#5eead4" stroke="#0f766e" strokeWidth="2.5" />
    </Svg>
  )
}

/* ── Science: bubbling flask, test tube, atom, magnifier ── */
function ScienceArt(props) {
  return (
    <Svg title="Science: flask, atom and test tube" {...props}>
      {/* atom */}
      <g transform="translate(184 52)">
        <g className="wk-spin">
          <ellipse rx="40" ry="14" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <ellipse rx="40" ry="14" fill="none" stroke="#a78bfa" strokeWidth="3" transform="rotate(60)" />
          <ellipse rx="40" ry="14" fill="none" stroke="#f472b6" strokeWidth="3" transform="rotate(-60)" />
          <circle cx="40" cy="0" r="5" fill="#38bdf8" />
          <circle cx="-20" cy="34.6" r="5" fill="#a78bfa" />
          <circle cx="-20" cy="-34.6" r="5" fill="#f472b6" />
        </g>
        <circle r="10" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
      </g>
      {/* flask */}
      <path d="M66 22 H94 M70 22 V62 L38 128 Q34 142 50 142 H110 Q126 142 122 128 L90 62 V22" fill="#ffffff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M52 108 H108 L118 128 Q121 138 110 138 H50 Q39 138 42 128Z" fill="#4ade80" />
      <path d="M52 108 Q66 102 80 108 T108 108" fill="none" stroke="#86efac" strokeWidth="3" />
      <path d="M78 30 V60" stroke="#e0e7ff" strokeWidth="5" strokeLinecap="round" />
      {[[62, 124, 0], [82, 118, 0.7], [98, 128, 1.4], [74, 96, 2]].map(([x, y, d], i) => (
        <circle key={i} cx={x} cy={y} r={i === 3 ? 5 : 4} fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.5" className="wk-rise" style={{ animationDelay: `${d}s` }} />
      ))}
      {/* test tube */}
      <g {...bob(0.5, 5)}>
        <g transform="rotate(16 150 110)">
          <rect x="140" y="70" width="20" height="68" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
          <path d="M143 104 H157 V128 A7 7 0 0 1 143 128Z" fill="#f472b6" />
          <rect x="136" y="66" width="28" height="8" rx="4" fill="#c4b5fd" stroke={INK} strokeWidth="2.5" />
        </g>
      </g>
      {/* magnifier */}
      <g {...bob(1.2, 4.5)}>
        <circle cx="206" cy="122" r="16" fill="#e0f2fe" stroke={INK} strokeWidth="3.5" />
        <path d="M200 116 Q204 112 210 114" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M218 134 L230 148" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
      </g>
    </Svg>
  )
}

/* ── English: ABC blocks, open book, pencil ── */
function Block({ x, y, letter, front, top, side, line }) {
  return (
    <g>
      <path d={`M${x} ${y} l10 -10 h40 l-10 10Z`} fill={top} stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
      <path d={`M${x + 40} ${y} l10 -10 v40 l-10 10Z`} fill={side} stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x={x} y={y} width="40" height="40" rx="4" fill={front} stroke={line} strokeWidth="2.5" />
      <rect x={x + 5} y={y + 5} width="30" height="30" rx="4" fill="#fff" opacity="0.9" />
      <text x={x + 20} y={y + 31} textAnchor="middle" fontSize="26" fill={line} style={label}>{letter}</text>
    </g>
  )
}

function EnglishArt(props) {
  return (
    <Svg title="English: ABC blocks, book and pencil" {...props}>
      {/* open book */}
      <g>
        <path d="M120 64 Q90 52 54 58 V140 Q90 134 120 146Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M120 64 Q150 52 186 58 V140 Q150 134 120 146Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M120 64 V146" stroke={INK} strokeWidth="2.5" />
        {[78, 92, 106, 120].map((y) => (
          <g key={y} stroke="#c4b5fd" strokeWidth="3" strokeLinecap="round">
            <path d={`M66 ${y} Q88 ${y - 4} 110 ${y + 2}`} fill="none" />
            <path d={`M130 ${y + 2} Q152 ${y - 4} 174 ${y}`} fill="none" />
          </g>
        ))}
        <path d="M54 140 Q90 134 120 146 Q150 134 186 140 V146 Q150 140 120 152 Q90 140 54 146Z" fill="#f472b6" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      {/* ABC blocks */}
      <g {...bob(0, 4.5)}>
        <Block x={14} y={98} letter="A" front="#fb7185" top="#fda4af" side="#e11d48" line="#9f1239" />
      </g>
      <g {...bob(0.7, 4.5)}>
        <Block x={22} y={46} letter="B" front="#38bdf8" top="#7dd3fc" side="#0284c7" line="#075985" />
      </g>
      <g {...bob(1.4, 4.5)}>
        <Block x={182} y={92} letter="C" front="#fbbf24" top="#fde68a" side="#d97706" line="#92400e" />
      </g>
      {/* pencil */}
      <g {...bob(0.4, 5)}>
        <g transform="rotate(-35 180 40)">
          <rect x="140" y="32" width="70" height="16" rx="3" fill="#facc15" stroke={INK} strokeWidth="2.5" />
          <rect x="204" y="32" width="12" height="16" rx="3" fill="#f9a8d4" stroke={INK} strokeWidth="2.5" />
          <path d="M140 32 L124 40 L140 48Z" fill="#fde7c4" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M129 37.5 L124 40 L129 42.5Z" fill={INK} />
        </g>
      </g>
    </Svg>
  )
}

/* ── Animals: paw prints, butterfly, fish, leaves (no mascot characters) ── */
function Paw({ x, y, r = 1, rot = 0, color = '#c2410c' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r})`} fill={color}>
      <ellipse cx="0" cy="6" rx="9" ry="8" />
      <ellipse cx="-10" cy="-6" rx="4" ry="5" />
      <ellipse cx="-3.5" cy="-11" rx="4" ry="5" />
      <ellipse cx="3.5" cy="-11" rx="4" ry="5" />
      <ellipse cx="10" cy="-6" rx="4" ry="5" />
    </g>
  )
}

function AnimalsArt(props) {
  return (
    <Svg title="Animals: paw prints, butterfly, fish and leaves" {...props}>
      {/* leafy bush */}
      <g>
        <path d="M18 146 Q14 100 52 92 Q60 64 90 74 Q112 60 124 88 Q150 92 140 146Z" fill="#4ade80" stroke="#15803d" strokeWidth="3" strokeLinejoin="round" />
        <path d="M44 118 Q60 108 74 120 M88 100 Q100 92 112 104 M98 128 Q110 120 122 130" stroke="#15803d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="62" cy="96" r="5" fill="#fb7185" />
        <circle cx="114" cy="84" r="5" fill="#fbbf24" />
      </g>
      {/* paw-print trail */}
      <Paw x={150} y={138} r={0.8} rot={-20} />
      <Paw x={172} y={118} r={0.8} rot={10} />
      <Paw x={190} y={138} r={0.8} rot={-20} color="#ea580c" />
      {/* butterfly */}
      <g {...bob(0, 3.5)}>
        <g transform="translate(176 46)">
          <g className="wk-flutter">
            <path d="M0 0 C-18 -26 -38 -12 -30 4 C-38 18 -16 26 0 6Z" fill="#a78bfa" stroke="#6d28d9" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M0 0 C18 -26 38 -12 30 4 C38 18 16 26 0 6Z" fill="#f472b6" stroke="#be185d" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="-18" cy="-6" r="4" fill="#fde68a" />
            <circle cx="18" cy="-6" r="4" fill="#fde68a" />
          </g>
          <rect x="-3" y="-12" width="6" height="26" rx="3" fill={INK} />
          <path d="M-2 -12 Q-8 -22 -12 -22 M2 -12 Q8 -22 12 -22" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </g>
      {/* fish */}
      <g {...bob(1, 4.5)}>
        <g transform="translate(70 36)">
          <path d="M18 0 L32 -10 L30 0 L32 10Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="0" cy="0" rx="22" ry="13" fill="#7dd3fc" stroke="#0369a1" strokeWidth="2.5" />
          <path d="M-2 -12 Q4 0 -2 12" stroke="#0369a1" strokeWidth="2" fill="none" />
          <circle cx="-11" cy="-3" r="3" fill={INK} />
        </g>
        <circle cx="40" cy="26" r="3.5" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="34" cy="16" r="2.5" fill="none" stroke="#38bdf8" strokeWidth="2" />
      </g>
      {/* feather */}
      <g {...bob(1.6, 5)}>
        <path d="M222 70 Q196 92 206 126 Q232 104 222 70Z" fill="#fde68a" stroke="#d97706" strokeWidth="2.5" />
        <path d="M222 72 L206 126" stroke="#d97706" strokeWidth="2" />
      </g>
    </Svg>
  )
}

/* ── Geography: globe on stand, folded map, compass, mountains ── */
function GeographyArt(props) {
  return (
    <Svg title="Geography: globe, map and compass" {...props}>
      {/* mountains */}
      <path d="M150 146 L184 88 L204 118 L214 104 L238 146Z" fill="#a3e635" stroke="#4d7c0f" strokeWidth="3" strokeLinejoin="round" />
      <path d="M184 88 L194 105 L186 100 L178 106Z" fill="#fff" />
      {/* globe */}
      <g>
        <path d="M78 140 H118 M98 140 V126" stroke="#7a4a2b" strokeWidth="6" strokeLinecap="round" />
        <path d="M58 64 A44 44 0 0 0 128 116" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
        <circle cx="98" cy="78" r="40" fill="#38bdf8" stroke="#0369a1" strokeWidth="3.5" />
        <g className="wk-globe" style={{ transformOrigin: '98px 78px' }}>
          <path d="M72 58 Q82 50 92 58 Q100 66 92 74 Q84 82 76 76 Q66 68 72 58Z" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
          <path d="M104 86 Q116 80 124 90 Q126 104 114 110 Q104 104 104 86Z" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
          <path d="M100 46 Q110 44 116 52 Q110 58 102 54Z" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
          <path d="M76 94 Q84 92 88 100 Q82 106 76 100Z" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        </g>
        <ellipse cx="84" cy="60" rx="10" ry="6" fill="#fff" opacity="0.45" transform="rotate(-30 84 60)" />
      </g>
      {/* folded map with route */}
      <g {...bob(0.5, 5)}>
        <path d="M150 20 L172 28 L194 20 L216 28 V74 L194 66 L172 74 L150 66Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M172 28 V74 M194 20 V66" stroke="#b45309" strokeWidth="1.5" opacity="0.6" />
        <path d="M158 58 Q170 40 184 50 T208 36" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 4" fill="none" strokeLinecap="round" />
        <path d="M208 28 a6 6 0 1 1 0.1 0 M208 40 l-4 -6 h8Z" fill="#ef4444" />
      </g>
      {/* compass */}
      <g {...bob(1.2, 4.5)}>
        <circle cx="30" cy="42" r="20" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d="M30 26 L35 42 L30 58 L25 42Z" fill="#ef4444" />
        <path d="M30 42 L35 42 L30 58 L25 42Z" fill="#94a3b8" />
        <circle cx="30" cy="42" r="2.5" fill={INK} />
        <text x="30" y="21" textAnchor="middle" fontSize="8" fill={INK} style={label}>N</text>
      </g>
    </Svg>
  )
}

/* ── General Knowledge: glowing lightbulb, books, rocket, question marks ── */
function GkArt(props) {
  return (
    <Svg title="General knowledge: lightbulb, books and rocket" {...props}>
      {/* books stack */}
      <g>
        <rect x="14" y="118" width="88" height="24" rx="5" fill="#fb7185" stroke="#9f1239" strokeWidth="3" />
        <rect x="22" y="94" width="76" height="24" rx="5" fill="#60a5fa" stroke="#1e40af" strokeWidth="3" />
        <rect x="18" y="70" width="80" height="24" rx="5" fill="#fbbf24" stroke="#92400e" strokeWidth="3" />
        <path d="M90 122 V138 M90 98 V114 M90 74 V90" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <path d="M30 130 H70 M36 106 H72 M30 82 H66" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
      {/* lightbulb */}
      <g>
        <g className="wk-glow" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round">
          <path d="M132 14 V4 M168 26 L176 18 M96 26 L88 18 M180 58 H190 M84 58 H74" />
        </g>
        <path d="M132 22 C108 22 98 42 104 62 C108 74 118 78 120 92 H144 C146 78 156 74 160 62 C166 42 156 22 132 22Z" fill="#fde047" stroke="#a16207" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M124 92 V70 Q132 60 140 70 V92" stroke="#ca8a04" strokeWidth="2.5" fill="none" />
        <ellipse cx="118" cy="44" rx="6" ry="10" fill="#fff" opacity="0.6" transform="rotate(25 118 44)" />
        <rect x="120" y="92" width="24" height="9" rx="3" fill="#94a3b8" stroke={INK} strokeWidth="2.5" />
        <rect x="122" y="101" width="20" height="8" rx="3" fill="#cbd5e1" stroke={INK} strokeWidth="2.5" />
      </g>
      {/* rocket */}
      <g {...bob(0.3, 3.5)}>
        <g transform="rotate(30 204 86)">
          <path d="M204 42 C220 56 222 90 214 112 H194 C186 90 188 56 204 42Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M204 42 C212 48 216 56 218 64 H190 C192 56 196 48 204 42Z" fill="#f472b6" />
          <circle cx="204" cy="80" r="7" fill="#7dd3fc" stroke={INK} strokeWidth="2.5" />
          <path d="M194 98 L182 116 L196 112Z M214 98 L226 116 L212 112Z" fill="#a78bfa" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M198 114 Q204 132 210 114" fill="#fb923c" stroke="#ea580c" strokeWidth="2" className="wk-flame" />
        </g>
      </g>
      {/* question bubbles */}
      <g {...bob(1, 4.5)}>
        <circle cx="178" cy="136" r="13" fill="#a78bfa" />
        <text x="178" y="143" textAnchor="middle" fontSize="18" fill="#fff" style={label}>?</text>
      </g>
      <g {...bob(1.8, 5)}>
        <circle cx="222" cy="20" r="10" fill="#34d399" />
        <text x="222" y="26" textAnchor="middle" fontSize="14" fill="#fff" style={label}>!</text>
      </g>
    </Svg>
  )
}

const ART = {
  math: MathArt,
  science: ScienceArt,
  english: EnglishArt,
  animals: AnimalsArt,
  geography: GeographyArt,
  gk: GkArt,
}

export function SubjectArt({ subject, ...props }) {
  const A = ART[subject] ?? GkArt
  return <A {...props} />
}
