import { useId } from 'react'

/*
 * WonderPals — original WonderKids cartoon characters.
 *
 * Every character shares one illustration style: chibi proportions (big head,
 * small body), 3.5px tinted outlines, soft radial shading, glossy eyes and
 * rosy cheeks. All use a 200x200 viewBox so they can be swapped freely and
 * nested inside SVG scenes (pass x / y / size).
 *
 * Props shared by every character:
 *   size      – pixel size (default 160)
 *   mood      – 'smile' (default) | 'happy' (closed happy eyes) | 'wow' | 'cover' (paws over eyes)
 *   crop      – true to frame just the head (used by avatars)
 *   animated  – false to disable idle animations (blink, wave, tilt…)
 */

const INK = '#2d1f4e'

function useGid() {
  return useId().replace(/[^a-zA-Z0-9_-]/g, '')
}

function Svg({ size = 160, title, head, crop, animated = true, className = '', children, ...rest }) {
  return (
    <svg
      viewBox={crop ? head : '0 0 200 200'}
      width={size}
      height={size}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
      className={`wk-char ${animated ? 'wk-anim' : ''} ${className}`}
      overflow="visible"
      {...rest}
    >
      <title>{title}</title>
      {children}
    </svg>
  )
}

const Shadow = () => <ellipse cx="100" cy="193" rx="50" ry="6" fill={INK} opacity="0.1" />

/* A capsule-shaped limb with an outline, drawn as two stroked paths. */
function Limb({ d, fill, line, w = 16 }) {
  return (
    <g>
      <path d={d} stroke={line} strokeWidth={w + 7} strokeLinecap="round" fill="none" />
      <path d={d} stroke={fill} strokeWidth={w} strokeLinecap="round" fill="none" />
    </g>
  )
}

function Paw({ cx, cy, r = 9, fill, line, pad }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={line} strokeWidth="3" />
      {pad && <ellipse cx={cx} cy={cy + r * 0.15} rx={r * 0.45} ry={r * 0.35} fill={pad} />}
    </g>
  )
}

function Foot({ cx, cy, fill, line, pad }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx="16" ry="8.5" fill={fill} stroke={line} strokeWidth="3.5" />
      {pad ? (
        <ellipse cx={cx} cy={cy + 1} rx="7" ry="4" fill={pad} />
      ) : (
        <path d={`M${cx - 5} ${cy - 2} v4 M${cx + 5} ${cy - 2} v4`} stroke={line} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      )}
    </g>
  )
}

/* Glossy cartoon eye with blink + mood variants. */
function Eye({ cx, cy, rx = 8, ry = 9.5, mood, color = INK, iris = '#7656c2', lid = INK }) {
  if (mood === 'happy') {
    return <path d={`M${cx - rx} ${cy + 2} Q${cx} ${cy - ry * 1.1} ${cx + rx} ${cy + 2}`} stroke={lid} strokeWidth="4" fill="none" strokeLinecap="round" />
  }
  const s = mood === 'wow' ? 1.2 : 1
  return (
    <g className="wk-blink">
      <ellipse cx={cx} cy={cy} rx={rx * s} ry={ry * s} fill={color} />
      <ellipse cx={cx} cy={cy + ry * 0.42 * s} rx={rx * 0.68 * s} ry={ry * 0.4 * s} fill={iris} opacity="0.85" />
      <circle cx={cx + rx * 0.3 * s} cy={cy - ry * 0.33 * s} r={rx * 0.42 * s} fill="#fff" />
      <circle cx={cx - rx * 0.36 * s} cy={cy + ry * 0.36 * s} r={rx * 0.17 * s} fill="#fff" opacity="0.9" />
    </g>
  )
}

const Cheeks = ({ l, r, y, color = '#ff8fab', rx = 8.5 }) => (
  <g opacity="0.55">
    <ellipse cx={l} cy={y} rx={rx} ry={rx * 0.62} fill={color} />
    <ellipse cx={r} cy={y} rx={rx} ry={rx * 0.62} fill={color} />
  </g>
)

/* Two arms reaching up to hide the eyes (used while typing passwords). */
function CoverPaws({ sl, sr, el, er, fill, line, w = 15, r = 12, pad }) {
  return (
    <g className="wk-peek">
      <Limb d={`M${sl[0]} ${sl[1]} Q${sl[0] - 8} ${(sl[1] + el[1]) / 2} ${el[0]} ${el[1] + 4}`} fill={fill} line={line} w={w} />
      <Limb d={`M${sr[0]} ${sr[1]} Q${sr[0] + 8} ${(sr[1] + er[1]) / 2} ${er[0]} ${er[1] + 4}`} fill={fill} line={line} w={w} />
      <Paw cx={el[0]} cy={el[1]} r={r} fill={fill} line={line} pad={pad} />
      <Paw cx={er[0]} cy={er[1]} r={r} fill={fill} line={line} pad={pad} />
    </g>
  )
}

function Mouth({ mood, x = 100, y, line = INK }) {
  if (mood === 'wow') return <ellipse cx={x} cy={y + 4} rx="5.5" ry="7" fill="#7a2338" stroke={line} strokeWidth="2" />
  return (
    <g>
      <path d={`M${x - 9} ${y} Q${x} ${y + 13} ${x + 9} ${y} Q${x} ${y + 4} ${x - 9} ${y}Z`} fill="#e2546b" stroke={line} strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx={x} cy={y + 6.5} rx="3.6" ry="2" fill="#ff9aa9" />
    </g>
  )
}

function scallop(cx, cy, R, n) {
  const r = (R * Math.sin(Math.PI / n) * 1.18).toFixed(1)
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    const x = (cx + Math.cos(a) * R).toFixed(1)
    const y = (cy + Math.sin(a) * R).toFixed(1)
    d += i === 0 ? `M${x} ${y}` : ` A${r} ${r} 0 0 1 ${x} ${y}`
  }
  return d + 'Z'
}

const BODY = 'M100 120 C76 120 66 146 68 168 C70 184 84 189 100 189 C116 189 130 184 132 168 C134 146 124 120 100 120Z'

/* ───────────────────────────── Leo the Lion ───────────────────────────── */
export function Lion({ mood, ...rest }) {
  const g = useGid()
  const O = '#b4601d'
  const fur = '#fbc94f'
  return (
    <Svg title="Leo the Lion" head="36 12 128 128" {...rest}>
      <defs>
        <radialGradient id={`f${g}`} cx="40%" cy="32%" r="75%">
          <stop offset="0" stopColor="#fff0b8" />
          <stop offset="1" stopColor="#fbc64a" />
        </radialGradient>
        <radialGradient id={`m${g}`} cx="45%" cy="40%" r="62%">
          <stop offset="0.55" stopColor="#ff9c3d" />
          <stop offset="1" stopColor="#ee6a1f" />
        </radialGradient>
        <linearGradient id={`b${g}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdd56c" />
          <stop offset="1" stopColor="#f2ae3a" />
        </linearGradient>
      </defs>
      <Shadow />
      <g className="wk-tail" style={{ transformOrigin: '0% 100%' }}>
        <path d="M126 172 C150 174 166 160 166 140" stroke={O} strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M126 172 C150 174 166 160 166 140" stroke={fur} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d={scallop(167, 133, 9, 7)} fill={`url(#m${g})`} stroke={O} strokeWidth="3" />
      </g>
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <path d={BODY} fill={`url(#b${g})`} stroke={O} strokeWidth="3.5" />
        <ellipse cx="100" cy="164" rx="19" ry="17" fill="#fff4d6" />
      </g>
      <Foot cx={84} cy={186} fill={fur} line={O} pad="#ffd9a0" />
      <Foot cx={116} cy={186} fill={fur} line={O} pad="#ffd9a0" />

      <g className="wk-head" style={{ transformOrigin: '50% 92%' }}>
        <path d={scallop(100, 80, 57, 14)} fill={`url(#m${g})`} stroke={O} strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="64" cy="42" r="14" fill={`url(#f${g})`} stroke={O} strokeWidth="3" />
        <circle cx="64" cy="42" r="7" fill="#ffb3a4" />
        <circle cx="136" cy="42" r="14" fill={`url(#f${g})`} stroke={O} strokeWidth="3" />
        <circle cx="136" cy="42" r="7" fill="#ffb3a4" />
        <ellipse cx="100" cy="85" rx="43" ry="39" fill={`url(#f${g})`} stroke={O} strokeWidth="3" />
        <path d="M90 49 Q99 36 108 50 Q100 45 90 49Z" fill="#ff9c3d" stroke={O} strokeWidth="2" strokeLinejoin="round" />
        <path d="M75 67 Q82 62 90 66 M110 66 Q118 62 125 67" stroke={O} strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.55" />
        <Eye cx={84} cy={81} mood={mood} iris="#8a5a2b" />
        <Eye cx={116} cy={81} mood={mood} iris="#8a5a2b" />
        <Cheeks l={69} r={131} y={98} />
        <ellipse cx="91" cy="101" rx="12.5" ry="9.5" fill="#fff4d6" />
        <ellipse cx="109" cy="101" rx="12.5" ry="9.5" fill="#fff4d6" />
        <path d="M92 92 Q100 88 108 92 Q107 98 100 100 Q93 98 92 92Z" fill="#8a3b1f" />
        <ellipse cx="97.5" cy="92.5" rx="2.6" ry="1.3" fill="#fff" opacity="0.7" />
        <Mouth mood={mood} y={105} line="#7a2b1f" />
        <g fill="#d39a5b">
          <circle cx="85" cy="103" r="1.5" />
          <circle cx="81" cy="99" r="1.5" />
          <circle cx="115" cy="103" r="1.5" />
          <circle cx="119" cy="99" r="1.5" />
        </g>
      </g>

      {mood === 'cover' ? (
        <CoverPaws sl={[76, 136]} sr={[124, 136]} el={[84, 82]} er={[116, 82]} fill={fur} line={O} pad="#ffd9a0" />
      ) : (
        <>
          <Limb d="M77 136 Q67 150 70 166" fill={fur} line={O} />
          <Paw cx={70} cy={168} fill={fur} line={O} pad="#ffd9a0" />
          <g className="wk-wave" style={{ transformOrigin: '0% 100%' }}>
            <Limb d="M123 136 Q140 126 150 106" fill={fur} line={O} />
            <Paw cx={151} cy={103} r={10} fill={fur} line={O} pad="#ffd9a0" />
          </g>
        </>
      )}
    </Svg>
  )
}

/* ──────────────────────────── Bella the Bunny ─────────────────────────── */
export function Rabbit({ mood, ...rest }) {
  const g = useGid()
  const O = '#a48bd0'
  const fur = '#fbf8ff'
  return (
    <Svg title="Bella the Bunny" head="38 8 124 124" {...rest}>
      <defs>
        <radialGradient id={`f${g}`} cx="40%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ece2fb" />
        </radialGradient>
      </defs>
      <Shadow />
      <circle cx="134" cy="172" r="12" fill={`url(#f${g})`} stroke={O} strokeWidth="3" />
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <path d={BODY} fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <path d="M84 132 Q100 142 116 132 L118 150 Q100 158 82 150Z" fill="#ffc2dc" stroke="#e58bb5" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="100" cy="168" rx="16" ry="14" fill="#fff" />
      </g>
      <Foot cx={84} cy={186} fill={fur} line={O} pad="#ffc2dc" />
      <Foot cx={116} cy={186} fill={fur} line={O} pad="#ffc2dc" />

      <g className="wk-head" style={{ transformOrigin: '50% 92%' }}>
        <g className="wk-ear" style={{ transformOrigin: '60% 100%' }}>
          <path d="M80 66 C64 42 64 10 80 6 C95 3 98 40 92 66Z" fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
          <path d="M81 58 C72 40 72 20 80 15 C88 15 89 40 87 58Z" fill="#ffb8d6" />
        </g>
        <g className="wk-ear-r" style={{ transformOrigin: '20% 100%' }}>
          <path d="M110 64 C108 36 118 12 134 10 C148 10 152 22 141 30 C130 38 126 50 125 66Z" fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M114 58 C114 38 122 22 133 18 C139 18 139 25 133 29 C124 35 121 46 120 58Z" fill="#ffb8d6" />
        </g>
        <ellipse cx="100" cy="92" rx="44" ry="38" fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <path d="M88 58 L74 49 L75 68Z M88 58 L102 49 L101 68Z" fill="#ff6fae" stroke="#d94a8c" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="88" cy="58" r="4.5" fill="#ff8fc0" stroke="#d94a8c" strokeWidth="2" />
        <Eye cx={84} cy={90} mood={mood} iris="#b85a96" />
        <Eye cx={116} cy={90} mood={mood} iris="#b85a96" />
        <Cheeks l={71} r={129} y={105} />
        <path d="M95.5 101 Q100 98 104.5 101 Q103 106 100 107 Q97 106 95.5 101Z" fill="#ff6fae" />
        {mood === 'wow' ? (
          <ellipse cx="100" cy="114" rx="4.5" ry="5.5" fill="#7a2338" />
        ) : (
          <>
            <path d="M100 107 Q100 112 94 113 M100 107 Q100 112 106 113" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <rect x="97" y="112" width="6" height="5.5" rx="1.5" fill="#fff" stroke={O} strokeWidth="1.5" />
          </>
        )}
        <path d="M62 100 L46 97 M62 106 L46 108 M138 100 L154 97 M138 106 L154 108" stroke="#cdbbe8" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {mood === 'cover' ? (
        <CoverPaws sl={[78, 138]} sr={[122, 138]} el={[84, 91]} er={[116, 91]} fill={fur} line={O} pad="#ffc2dc" />
      ) : (
        <>
          <g>
            <path d="M60 146 Q73 143 82 150 L69 180Z" fill="#ff9a3c" stroke="#d9671c" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M67 160 l7 -2 M70 170 l5 -1.5" stroke="#d9671c" strokeWidth="2" strokeLinecap="round" />
            <path d="M68 146 Q61 132 67 127 M73 146 Q75 131 82 131" stroke="#4cc46b" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          </g>
          <Limb d="M80 138 Q72 146 74 154" fill={fur} line={O} w={14} />
          <Paw cx={74} cy={156} r={8.5} fill={fur} line={O} />
          <g className="wk-wave" style={{ transformOrigin: '0% 100%' }}>
            <Limb d="M120 138 Q136 130 143 112" fill={fur} line={O} w={14} />
            <Paw cx={144} cy={109} r={9} fill={fur} line={O} pad="#ffc2dc" />
          </g>
        </>
      )}
    </Svg>
  )
}

/* ────────────────────────────── Dex the Dino ──────────────────────────── */
export function Dino({ mood, ...rest }) {
  const g = useGid()
  const O = '#1f8a52'
  const skin = '#5fe09a'
  const spike = '#ffb547'
  return (
    <Svg title="Dex the Dino" head="34 6 132 132" {...rest}>
      <defs>
        <radialGradient id={`s${g}`} cx="40%" cy="30%" r="75%">
          <stop offset="0" stopColor="#a6f5c6" />
          <stop offset="1" stopColor="#3fcf82" />
        </radialGradient>
      </defs>
      <Shadow />
      <g className="wk-tail" style={{ transformOrigin: '0% 50%' }}>
        <path d="M122 166 C148 178 172 170 182 146 C170 158 150 160 128 150Z" fill={`url(#s${g})`} stroke={O} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M150 162 L157 150 L162 163Z M166 156 L174 146 L176 158Z" fill={spike} stroke="#e08a1e" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <path d={BODY} fill={`url(#s${g})`} stroke={O} strokeWidth="3.5" />
        <ellipse cx="100" cy="164" rx="21" ry="21" fill="#fff1b8" />
        <path d="M85 154 H115 M81 164 H119 M85 174 H115" stroke="#efd27a" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <Foot cx={84} cy={186} fill={skin} line={O} />
      <Foot cx={116} cy={186} fill={skin} line={O} />
      <g fill="#fff">
        <circle cx="76" cy="188" r="2.2" />
        <circle cx="84" cy="190" r="2.2" />
        <circle cx="116" cy="190" r="2.2" />
        <circle cx="124" cy="188" r="2.2" />
      </g>

      <g className="wk-head" style={{ transformOrigin: '50% 95%' }}>
        <path d="M68 46 L77 20 L90 40 L100 10 L110 40 L123 20 L132 46Z" fill={spike} stroke="#e08a1e" strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 30 C138 30 154 56 152 84 C150 112 128 125 100 125 C72 125 50 112 48 84 C46 56 62 30 100 30Z" fill={`url(#s${g})`} stroke={O} strokeWidth="3.5" />
        <ellipse cx="100" cy="104" rx="34" ry="18" fill="#b6f6cf" />
        <g fill="#2fb36d">
          <circle cx="62" cy="68" r="5" />
          <circle cx="139" cy="62" r="6" />
          <circle cx="129" cy="47" r="3.5" />
          <circle cx="70" cy="51" r="3" />
        </g>
        {mood === 'happy' ? (
          <>
            <Eye cx={80} cy={78} mood="happy" lid={O} />
            <Eye cx={120} cy={78} mood="happy" lid={O} />
          </>
        ) : (
          <>
            <circle cx="80" cy="76" r="15" fill="#fff" stroke={O} strokeWidth="2.5" />
            <circle cx="120" cy="76" r="15" fill="#fff" stroke={O} strokeWidth="2.5" />
            <Eye cx={82} cy={78} rx={8} ry={9} mood={mood} iris="#3e8f66" />
            <Eye cx={118} cy={78} rx={8} ry={9} mood={mood} iris="#3e8f66" />
          </>
        )}
        <ellipse cx="92" cy="98" rx="2.5" ry="3.2" fill={O} />
        <ellipse cx="108" cy="98" rx="2.5" ry="3.2" fill={O} />
        {mood === 'wow' ? (
          <ellipse cx="100" cy="112" rx="7" ry="7.5" fill="#7a2338" stroke={O} strokeWidth="2" />
        ) : (
          <>
            <path d="M80 107 Q100 125 120 107 Q100 115 80 107Z" fill="#e2546b" stroke={O} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M88 110 L91 116 L94 111.5Z" fill="#fff" />
          </>
        )}
        <Cheeks l={64} r={136} y={98} />
      </g>

      {mood === 'cover' ? (
        <CoverPaws sl={[78, 138]} sr={[122, 138]} el={[80, 78]} er={[120, 78]} fill={skin} line={O} r={13} />
      ) : (
        <>
          <Limb d="M77 138 Q69 146 70 154" fill={skin} line={O} w={13} />
          <Paw cx={70} cy={156} r={7.5} fill={skin} line={O} />
          <g className="wk-wave" style={{ transformOrigin: '0% 100%' }}>
            <Limb d="M123 138 Q134 132 139 120" fill={skin} line={O} w={13} />
            <Paw cx={140} cy={117} r={8} fill={skin} line={O} />
          </g>
        </>
      )}
    </Svg>
  )
}

/* ──────────────────────────── Bruno the Teddy ─────────────────────────── */
export function Bear({ mood, ...rest }) {
  const g = useGid()
  const O = '#7a4a2b'
  const fur = '#c98a58'
  return (
    <Svg title="Bruno the Bear" head="34 10 132 132" {...rest}>
      <defs>
        <radialGradient id={`f${g}`} cx="40%" cy="30%" r="75%">
          <stop offset="0" stopColor="#e6b486" />
          <stop offset="1" stopColor="#b87a48" />
        </radialGradient>
      </defs>
      <Shadow />
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <path d={BODY} fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <ellipse cx="100" cy="162" rx="20" ry="18" fill="#f3d2ad" stroke="#b07a50" strokeWidth="2" strokeDasharray="3 3" />
      </g>
      <Foot cx={84} cy={186} fill={fur} line={O} pad="#f3c3a0" />
      <Foot cx={116} cy={186} fill={fur} line={O} pad="#f3c3a0" />

      <g className="wk-head" style={{ transformOrigin: '50% 95%' }}>
        <circle cx="58" cy="46" r="19" fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <circle cx="58" cy="46" r="9.5" fill="#f3c3a0" />
        <circle cx="142" cy="46" r="19" fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <circle cx="142" cy="46" r="9.5" fill="#f3c3a0" />
        <ellipse cx="100" cy="84" rx="48" ry="42" fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <path d="M100 43 V56" stroke="#9c6640" strokeWidth="2" strokeDasharray="3 3" />
        <ellipse cx="100" cy="103" rx="23" ry="16.5" fill="#f7e0c4" />
        <Eye cx={80} cy={82} rx={7.5} ry={9} mood={mood} iris="#6b4426" />
        <Eye cx={120} cy={82} rx={7.5} ry={9} mood={mood} iris="#6b4426" />
        <Cheeks l={66} r={134} y={100} />
        <ellipse cx="100" cy="95" rx="9.5" ry="6.5" fill="#4a2a18" />
        <ellipse cx="97" cy="93" rx="3" ry="1.6" fill="#fff" opacity="0.7" />
        {mood === 'wow' ? (
          <ellipse cx="100" cy="110" rx="5" ry="6" fill="#7a2338" />
        ) : (
          <path d="M100 101 V105 M91 106 Q100 115 109 106" stroke="#4a2a18" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        )}
      </g>
      <path d="M100 124 L84 116 L84 133Z M100 124 L116 116 L116 133Z" fill="#ff5d73" stroke="#d63a55" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="100" cy="124.5" r="5" fill="#ff8090" stroke="#d63a55" strokeWidth="2" />

      {mood === 'cover' ? (
        <CoverPaws sl={[76, 138]} sr={[124, 138]} el={[80, 84]} er={[120, 84]} fill={fur} line={O} pad="#f3c3a0" />
      ) : (
        <>
          <Limb d="M76 138 Q66 152 68 166" fill={fur} line={O} />
          <Paw cx={68} cy={168} r={10} fill={fur} line={O} pad="#f3c3a0" />
          <g className="wk-wave" style={{ transformOrigin: '0% 100%' }}>
            <Limb d="M124 138 Q141 128 149 108" fill={fur} line={O} />
            <Paw cx={150} cy={105} r={10} fill={fur} line={O} pad="#f3c3a0" />
          </g>
        </>
      )}
    </Svg>
  )
}

/* ─────────────────────────── Ollie the Magic Owl ──────────────────────── */
export function Owl({ mood, ...rest }) {
  const g = useGid()
  const O = '#5a3db0'
  const wing = '#8a68ec'
  return (
    <Svg title="Ollie the Owl" head="34 14 132 132" {...rest}>
      <defs>
        <radialGradient id={`f${g}`} cx="40%" cy="28%" r="78%">
          <stop offset="0" stopColor="#d6c9ff" />
          <stop offset="1" stopColor="#9374f2" />
        </radialGradient>
      </defs>
      <Shadow />
      <g className="wk-twinkle" fill="#ffd166">
        <path d="M164 36 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z" />
        <path d="M34 66 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z" />
      </g>
      <path d="M58 60 L46 26 L86 46Z" fill="#9374f2" stroke={O} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M142 60 L154 26 L114 46Z" fill="#9374f2" stroke={O} strokeWidth="3.5" strokeLinejoin="round" />
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <path d="M100 40 C146 40 160 78 158 112 C156 156 132 186 100 186 C68 186 44 156 42 112 C40 78 54 40 100 40Z" fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <ellipse cx="100" cy="148" rx="34" ry="32" fill="#efe9ff" />
        <path d="M84 136 q6 6 12 0 M104 136 q6 6 12 0 M94 150 q6 6 12 0 M84 164 q6 6 12 0 M104 164 q6 6 12 0" stroke="#c6b6f5" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </g>
      <g fill="#ffa23a" stroke="#d9771a" strokeWidth="1.5">
        <circle cx="82" cy="187" r="5" />
        <circle cx="90" cy="189" r="5" />
        <circle cx="110" cy="189" r="5" />
        <circle cx="118" cy="187" r="5" />
      </g>

      <g className="wk-head" style={{ transformOrigin: '50% 100%' }}>
        <circle cx="78" cy="86" r="26" fill="#f6f2ff" stroke="#b9a6f0" strokeWidth="2.5" />
        <circle cx="122" cy="86" r="26" fill="#f6f2ff" stroke="#b9a6f0" strokeWidth="2.5" />
        <path d="M60 64 Q78 56 96 70 M140 64 Q122 56 104 70" stroke={O} strokeWidth="3" fill="none" strokeLinecap="round" />
        {mood === 'happy' ? (
          <>
            <Eye cx={78} cy={88} mood="happy" lid={O} />
            <Eye cx={122} cy={88} mood="happy" lid={O} />
          </>
        ) : (
          <>
            <circle cx="78" cy="86" r="16.5" fill="#ffd166" />
            <circle cx="122" cy="86" r="16.5" fill="#ffd166" />
            <Eye cx={79} cy={87} rx={10} ry={11} mood={mood} iris="#5b3fb0" />
            <Eye cx={121} cy={87} rx={10} ry={11} mood={mood} iris="#5b3fb0" />
          </>
        )}
        <path d="M92 102 L100 97 L108 102 L100 116Z" fill="#ffa23a" stroke="#d9771a" strokeWidth="2.2" strokeLinejoin="round" />
        <Cheeks l={58} r={142} y={108} rx={7} />
      </g>

      {mood === 'cover' ? (
        <CoverPaws sl={[52, 120]} sr={[148, 120]} el={[79, 88]} er={[121, 88]} fill={wing} line={O} r={15} w={17} />
      ) : (
        <>
          <path d="M46 100 C28 118 30 150 52 162 C56 140 58 118 46 100Z" fill={wing} stroke={O} strokeWidth="3.5" strokeLinejoin="round" />
          <g className="wk-wave" style={{ transformOrigin: '0% 100%' }}>
            <path d="M152 112 C172 98 180 74 170 58 C158 70 150 92 146 110Z" fill={wing} stroke={O} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M168 62 L180 38" stroke={O} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M181 26 l3.2 6.8 7.3 1 -5.3 5 1.3 7.3 -6.5 -3.5 -6.5 3.5 1.3 -7.3 -5.3 -5 7.3 -1z" fill="#ffd166" stroke="#e8a317" strokeWidth="1.8" strokeLinejoin="round" />
          </g>
        </>
      )}
    </Svg>
  )
}

/* ──────────────────────────── Pip the Panda ───────────────────────────── */
export function Panda({ mood, ...rest }) {
  const g = useGid()
  const O = '#2e2a45'
  const black = '#3a3552'
  return (
    <Svg title="Pip the Panda" head="34 10 132 132" {...rest}>
      <defs>
        <radialGradient id={`f${g}`} cx="40%" cy="28%" r="78%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6e8f1" />
        </radialGradient>
      </defs>
      <Shadow />
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <path d={BODY} fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <path d="M70 140 Q100 132 130 140 L131 152 Q100 144 69 152Z" fill={black} />
      </g>
      <Foot cx={84} cy={186} fill={black} line={O} pad="#ffb8c8" />
      <Foot cx={116} cy={186} fill={black} line={O} pad="#ffb8c8" />

      <g className="wk-head" style={{ transformOrigin: '50% 95%' }}>
        <circle cx="60" cy="46" r="17" fill={black} stroke={O} strokeWidth="3" />
        <circle cx="140" cy="46" r="17" fill={black} stroke={O} strokeWidth="3" />
        <ellipse cx="100" cy="84" rx="48" ry="42" fill={`url(#f${g})`} stroke={O} strokeWidth="3.5" />
        <ellipse cx="80" cy="84" rx="13" ry="16.5" fill={black} transform="rotate(-28 80 84)" />
        <ellipse cx="120" cy="84" rx="13" ry="16.5" fill={black} transform="rotate(28 120 84)" />
        {mood === 'happy' ? (
          <>
            <Eye cx={81} cy={84} rx={6} mood="happy" lid="#fff" />
            <Eye cx={119} cy={84} rx={6} mood="happy" lid="#fff" />
          </>
        ) : (
          <g className="wk-blink">
            <circle cx="82" cy="83" r={mood === 'wow' ? 9 : 7.5} fill="#fff" />
            <circle cx="118" cy="83" r={mood === 'wow' ? 9 : 7.5} fill="#fff" />
            <circle cx="83" cy="84" r="5" fill={INK} />
            <circle cx="117" cy="84" r="5" fill={INK} />
            <circle cx="85" cy="81.5" r="2" fill="#fff" />
            <circle cx="119" cy="81.5" r="2" fill="#fff" />
          </g>
        )}
        <Cheeks l={64} r={136} y={102} />
        <ellipse cx="100" cy="100" rx="7.5" ry="5.2" fill={black} />
        <ellipse cx="98" cy="98.5" rx="2.4" ry="1.2" fill="#fff" opacity="0.6" />
        {mood === 'wow' ? (
          <ellipse cx="100" cy="112" rx="4.5" ry="5.5" fill="#7a2338" />
        ) : (
          <path d="M100 105 Q94 112 89 107 M100 105 Q106 112 111 107" stroke={O} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        )}
      </g>

      {mood === 'cover' ? (
        <CoverPaws sl={[76, 138]} sr={[124, 138]} el={[82, 85]} er={[118, 85]} fill={black} line={O} pad="#ffb8c8" />
      ) : (
        <>
          <g>
            <path d="M58 118 V188" stroke="#5cc35a" strokeWidth="8" strokeLinecap="round" />
            <path d="M54 140 H62 M54 164 H62" stroke="#3e9b3c" strokeWidth="2.5" />
            <path d="M58 128 Q44 120 40 106 Q54 110 58 126Z M58 150 Q72 144 78 132 Q64 134 58 148Z" fill="#7bd36b" stroke="#3e9b3c" strokeWidth="1.8" />
          </g>
          <Limb d="M77 138 Q66 146 62 154" fill={black} line={O} />
          <Paw cx={61} cy={156} r={9.5} fill={black} line={O} />
          <g className="wk-wave" style={{ transformOrigin: '0% 100%' }}>
            <Limb d="M123 138 Q140 128 148 108" fill={black} line={O} />
            <Paw cx={149} cy={105} r={10} fill={black} line={O} pad="#ffb8c8" />
          </g>
        </>
      )}
    </Svg>
  )
}

/* ──────────────────────────── Kiki the Songbird ───────────────────────── */
const BIRD_COLORS = {
  sky: { main: '#5ab8ff', light: '#b9e2ff', line: '#2f7fd1', wing: '#3f9cf0' },
  coral: { main: '#ff8a7a', light: '#ffd0c7', line: '#d9544a', wing: '#ff6f61' },
  sun: { main: '#ffcd3c', light: '#fff0b0', line: '#d99a12', wing: '#ffb31a' },
  mint: { main: '#4fd8b4', light: '#bdf5e5', line: '#1f9c7b', wing: '#2fc49d' },
}

export function Bird({ mood, color = 'sky', ...rest }) {
  const g = useGid()
  const c = BIRD_COLORS[color] ?? BIRD_COLORS.sky
  return (
    <Svg title="Kiki the Bird" head="38 36 124 124" {...rest}>
      <defs>
        <radialGradient id={`f${g}`} cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor={c.light} />
          <stop offset="1" stopColor={c.main} />
        </radialGradient>
      </defs>
      <Shadow />
      <g className="wk-tail" style={{ transformOrigin: '0% 50%' }}>
        <ellipse cx="160" cy="128" rx="24" ry="8" fill="#ff7eb6" stroke={c.line} strokeWidth="2.5" transform="rotate(-28 160 128)" />
        <ellipse cx="164" cy="142" rx="24" ry="8" fill="#ffd166" stroke={c.line} strokeWidth="2.5" />
        <ellipse cx="160" cy="156" rx="24" ry="8" fill={c.wing} stroke={c.line} strokeWidth="2.5" transform="rotate(28 160 156)" />
      </g>
      <path d="M90 166 L88 186 M110 166 L112 186 M82 188 H96 M104 188 H118" stroke="#ffa62b" strokeWidth="4.5" strokeLinecap="round" />
      <g className="wk-ear" style={{ transformOrigin: '50% 100%' }}>
        <path d="M95 60 C88 42 94 30 103 34 C99 42 101 50 100 60Z M102 60 C104 40 116 34 120 42 C112 46 108 52 106 62Z" fill="#ff7eb6" stroke={c.line} strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <circle cx="100" cy="112" r="56" fill={`url(#f${g})`} stroke={c.line} strokeWidth="3.5" />
        <ellipse cx="100" cy="136" rx="34" ry="27" fill="#fff6d6" />
      </g>
      <g className="wk-head" style={{ transformOrigin: '50% 100%' }}>
        <Eye cx={82} cy={100} mood={mood === 'cover' ? 'happy' : mood} lid={c.line} iris={c.wing} />
        <Eye cx={118} cy={100} mood={mood === 'cover' ? 'happy' : mood} lid={c.line} iris={c.wing} />
        <path d="M91 112 L100 107 L109 112 L100 125Z" fill="#ffb020" stroke="#d9861a" strokeWidth="2.2" strokeLinejoin="round" />
        <Cheeks l={68} r={132} y={116} rx={7} />
      </g>
      <path d="M48 110 C30 124 34 150 58 158 C58 140 58 124 48 110Z" fill={c.wing} stroke={c.line} strokeWidth="3.5" strokeLinejoin="round" />
      <g className="wk-flap" style={{ transformOrigin: '0% 0%' }}>
        <path d="M152 108 C172 116 174 146 146 158 C148 140 148 124 152 108Z" fill={c.wing} stroke={c.line} strokeWidth="3.5" strokeLinejoin="round" />
      </g>
    </Svg>
  )
}

/* ─────────────────────────── Sam the Explorer (boy) ────────────────────── */
export function Boy({ mood, ...rest }) {
  const g = useGid()
  const O = '#8a5236'
  const skin = '#f3c29b'
  const hair = '#4a2c1d'
  const shirt = '#4f9dff'
  return (
    <Svg title="Sam the Explorer" head="34 10 132 132" {...rest}>
      <defs>
        <radialGradient id={`s${g}`} cx="40%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffe3cc" />
          <stop offset="1" stopColor="#efb287" />
        </radialGradient>
        <linearGradient id={`t${g}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#80bbff" />
          <stop offset="1" stopColor="#3d8bf2" />
        </linearGradient>
      </defs>
      <Shadow />
      <Limb d="M89 166 V180" fill={skin} line={O} w={12} />
      <Limb d="M111 166 V180" fill={skin} line={O} w={12} />
      {/* sneakers */}
      <path d="M72 189 Q72 178 86 178 Q97 178 98 189Z" fill="#ff5d73" stroke="#b91c3c" strokeWidth="3" strokeLinejoin="round" />
      <path d="M102 189 Q103 178 114 178 Q128 178 128 189Z" fill="#ff5d73" stroke="#b91c3c" strokeWidth="3" strokeLinejoin="round" />
      <rect x="70" y="187" width="30" height="6" rx="3" fill="#fff" stroke="#b91c3c" strokeWidth="2" />
      <rect x="100" y="187" width="30" height="6" rx="3" fill="#fff" stroke="#b91c3c" strokeWidth="2" />
      {/* shorts */}
      <path d="M72 150 H128 L131 172 H106 L100 163 L94 172 H69Z" fill="#ff9f43" stroke="#c2620f" strokeWidth="3" strokeLinejoin="round" />
      {/* t-shirt */}
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <path d="M73 126 Q100 114 127 126 L131 157 Q100 164 69 157Z" fill={`url(#t${g})`} stroke="#1f5fbf" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M91 120 Q100 130 109 120" fill="#fff" stroke="#1f5fbf" strokeWidth="2.5" />
        <path d="M100 133 l3 6.4 7 1 -5 4.9 1.2 7 -6.2 -3.3 -6.2 3.3 1.2 -7 -5 -4.9 7 -1z" fill="#ffd166" stroke="#e8a317" strokeWidth="1.5" strokeLinejoin="round" />
      </g>

      <g className="wk-head" style={{ transformOrigin: '50% 95%' }}>
        <circle cx="60" cy="86" r="9" fill={`url(#s${g})`} stroke={O} strokeWidth="3" />
        <circle cx="140" cy="86" r="9" fill={`url(#s${g})`} stroke={O} strokeWidth="3" />
        <path d="M58 88 q3 -4 5 0 M142 88 q-3 -4 -5 0" stroke={O} strokeWidth="2" fill="none" strokeLinecap="round" />
        <ellipse cx="100" cy="84" rx="40" ry="38" fill={`url(#s${g})`} stroke={O} strokeWidth="3.5" />
        <path d="M60 84 C54 46 78 30 102 30 C128 30 150 46 140 86 C138 72 130 62 120 58 C114 66 100 68 90 60 C84 68 72 74 60 84Z" fill={hair} stroke="#2a170e" strokeWidth="3" strokeLinejoin="round" />
        <path d="M88 34 L95 15 L104 30 L116 18 L118 36Z" fill={hair} stroke="#2a170e" strokeWidth="3" strokeLinejoin="round" />
        <path d="M76 46 Q86 38 98 40" stroke="#7a4a2b" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M76 75 Q84 71 92 75 M108 75 Q116 71 124 75" stroke={hair} strokeWidth="3" fill="none" strokeLinecap="round" />
        <Eye cx={84} cy={88} rx={6.5} ry={8} mood={mood} iris="#6b4426" />
        <Eye cx={116} cy={88} rx={6.5} ry={8} mood={mood} iris="#6b4426" />
        <Cheeks l={71} r={129} y={102} color="#ff8f8f" />
        <path d="M97 97 Q100 100 103 97" stroke={O} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <Mouth mood={mood} y={105} line={O} />
        <g fill="#c98a5e" opacity="0.6">
          <circle cx="74" cy="96" r="1.3" />
          <circle cx="78" cy="99" r="1.3" />
          <circle cx="126" cy="96" r="1.3" />
          <circle cx="122" cy="99" r="1.3" />
        </g>
      </g>

      {mood === 'cover' ? (
        <CoverPaws sl={[76, 132]} sr={[124, 132]} el={[84, 88]} er={[116, 88]} fill={skin} line={O} r={10} w={12} />
      ) : (
        <>
          <Limb d="M75 136 Q66 148 68 160" fill={skin} line={O} w={12} />
          <Paw cx={68} cy={162} r={7.5} fill={skin} line={O} />
          <path d="M84 124 Q72 124 70 134 Q70 141 78 141 L86 138Z" fill={shirt} stroke="#1f5fbf" strokeWidth="3" strokeLinejoin="round" />
          <g className="wk-wave" style={{ transformOrigin: '0% 100%' }}>
            <Limb d="M125 135 Q141 125 146 106" fill={skin} line={O} w={12} />
            <Paw cx={147} cy={103} r={8.5} fill={skin} line={O} />
          </g>
          <path d="M116 124 Q128 124 130 134 Q130 141 122 141 L114 138Z" fill={shirt} stroke="#1f5fbf" strokeWidth="3" strokeLinejoin="round" />
        </>
      )}
    </Svg>
  )
}

/* ─────────────────────────── Lily the Inventor (girl) ─────────────────── */
export function Girl({ mood, ...rest }) {
  const g = useGid()
  const O = '#6e3f26'
  const skin = '#c98a5e'
  const hair = '#2b1a14'
  const dressLine = '#b8327a'
  return (
    <Svg title="Lily the Inventor" head="34 10 132 132" {...rest}>
      <defs>
        <radialGradient id={`s${g}`} cx="40%" cy="32%" r="75%">
          <stop offset="0" stopColor="#e6b088" />
          <stop offset="1" stopColor="#b97a50" />
        </radialGradient>
        <linearGradient id={`d${g}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9ccd" />
          <stop offset="1" stopColor="#ee5a9f" />
        </linearGradient>
      </defs>
      <Shadow />
      <Limb d="M91 166 V180" fill={skin} line={O} w={11} />
      <Limb d="M109 166 V180" fill={skin} line={O} w={11} />
      {/* shoes */}
      <ellipse cx="88" cy="187" rx="13" ry="6.5" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="3" />
      <ellipse cx="112" cy="187" rx="13" ry="6.5" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="3" />
      <path d="M84 183 h8 M108 183 h8" stroke="#ddd6fe" strokeWidth="2.5" strokeLinecap="round" />
      {/* dress */}
      <g className="wk-breathe" style={{ transformOrigin: '50% 100%' }}>
        <path d="M78 124 Q100 115 122 124 L137 168 Q100 177 63 168Z" fill={`url(#d${g})`} stroke={dressLine} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M66 162 Q100 170 134 162" stroke="#fff" strokeWidth="3" fill="none" strokeDasharray="1 6" strokeLinecap="round" />
        <path d="M88 121 Q93 133 100 124 Q107 133 112 121" fill="#fff" stroke={dressLine} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M100 152 C88 144 90 134 100 140 C110 134 112 144 100 152Z" fill="#fff" opacity="0.9" />
      </g>

      <g className="wk-head" style={{ transformOrigin: '50% 95%' }}>
        {/* pigtail puffs */}
        <g className="wk-ear" style={{ transformOrigin: '100% 60%' }}>
          <circle cx="46" cy="62" r="17" fill={hair} stroke="#140b08" strokeWidth="3" />
          <circle cx="60" cy="70" r="6" fill="#ff6fae" stroke="#c2185b" strokeWidth="2" />
        </g>
        <g className="wk-ear-r" style={{ transformOrigin: '0% 60%' }}>
          <circle cx="154" cy="62" r="17" fill={hair} stroke="#140b08" strokeWidth="3" />
          <circle cx="140" cy="70" r="6" fill="#ff6fae" stroke="#c2185b" strokeWidth="2" />
        </g>
        <path d="M56 92 C48 46 76 28 100 28 C124 28 152 46 144 92 Q140 104 128 106 H72 Q60 104 56 92Z" fill={hair} stroke="#140b08" strokeWidth="3" />
        <ellipse cx="100" cy="86" rx="38" ry="36" fill={`url(#s${g})`} stroke={O} strokeWidth="3.5" />
        <path d="M62 78 C64 48 86 40 100 46 C114 40 136 48 138 78 C128 64 116 60 108 62 C104 56 96 56 92 62 C84 60 72 64 62 78Z" fill={hair} stroke="#140b08" strokeWidth="3" strokeLinejoin="round" />
        <path d="M80 50 Q90 44 100 46" stroke="#5a3a2c" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
        <path d="M126 46 l2.6 5.4 6 0.8 -4.3 4.1 1 6 -5.3 -2.8 -5.3 2.8 1 -6 -4.3 -4.1 6 -0.8z" fill="#ffd166" stroke="#e8a317" strokeWidth="1.6" strokeLinejoin="round" />
        <Eye cx={84} cy={89} rx={7} ry={8.5} mood={mood} iris="#7a4a2a" />
        <Eye cx={116} cy={89} rx={7} ry={8.5} mood={mood} iris="#7a4a2a" />
        {mood !== 'happy' && <path d="M77 84 l-5 -3.5 M76.5 88 l-5.5 -1 M123 84 l5 -3.5 M123.5 88 l5.5 -1" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />}
        <Cheeks l={71} r={129} y={102} color="#ff7aa2" />
        <path d="M97 98 Q100 101 103 98" stroke={O} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <Mouth mood={mood} y={106} line={O} />
      </g>

      {mood === 'cover' ? (
        <CoverPaws sl={[78, 132]} sr={[122, 132]} el={[84, 89]} er={[116, 89]} fill={skin} line={O} r={10} w={11} />
      ) : (
        <>
          <Limb d="M77 136 Q68 148 70 160" fill={skin} line={O} w={11} />
          <Paw cx={70} cy={162} r={7.5} fill={skin} line={O} />
          <circle cx="79" cy="131" r="9.5" fill="#ff9ccd" stroke={dressLine} strokeWidth="3" />
          <g className="wk-wave" style={{ transformOrigin: '0% 100%' }}>
            <Limb d="M123 135 Q139 125 144 106" fill={skin} line={O} w={11} />
            <Paw cx={145} cy={103} r={8.5} fill={skin} line={O} />
          </g>
          <circle cx="121" cy="131" r="9.5" fill="#ff9ccd" stroke={dressLine} strokeWidth="3" />
        </>
      )}
    </Svg>
  )
}

export const CHARACTERS = {
  boy: { Component: Boy, name: 'Sam', species: 'Young Explorer', color: '#4f9dff', bg: 'from-sky-200 to-blue-300', role: 'The Adventure Buddy' },
  girl: { Component: Girl, name: 'Lily', species: 'Little Inventor', color: '#f472b6', bg: 'from-pink-200 to-fuchsia-300', role: 'The Big Thinker' },
  lion: { Component: Lion, name: 'Leo', species: 'Lion', color: '#fb923c', bg: 'from-amber-200 to-orange-300', role: 'The Brave Leader' },
  rabbit: { Component: Rabbit, name: 'Bella', species: 'Bunny', color: '#f472b6', bg: 'from-pink-200 to-rose-300', role: 'The Creative Artist' },
  dino: { Component: Dino, name: 'Dex', species: 'Dino', color: '#4ade80', bg: 'from-emerald-200 to-lime-300', role: 'The Curious Scientist' },
  bear: { Component: Bear, name: 'Bruno', species: 'Teddy Bear', color: '#c08457', bg: 'from-orange-100 to-amber-300', role: 'The Kind Friend' },
  owl: { Component: Owl, name: 'Ollie', species: 'Owl', color: '#a78bfa', bg: 'from-violet-200 to-indigo-300', role: 'The Wise Wizard' },
  panda: { Component: Panda, name: 'Pip', species: 'Panda', color: '#3a3552', bg: 'from-emerald-100 to-teal-200', role: 'The Calm Explorer' },
  bird: { Component: Bird, name: 'Kiki', species: 'Songbird', color: '#5ab8ff', bg: 'from-sky-200 to-cyan-300', role: 'The Music Maker' },
}

export const CHARACTER_KEYS = Object.keys(CHARACTERS)

export function Character({ name = 'lion', size = 160, ...rest }) {
  const entry = CHARACTERS[name] ?? CHARACTERS.lion
  const C = entry.Component
  return <C size={size} {...rest} />
}
