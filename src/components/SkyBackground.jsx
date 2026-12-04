import { Cloud, Sparkle, Star } from '../illustrations/decor'

/*
 * Fixed, softly animated sky behind every page.
 * Uses pure radial-gradient ambient glows (zero filter: blur() repaints)
 * and compositor-only cloud/star drift inside an isolated containment layer.
 */
const CLOUDS = [
  { top: '8%', size: 160, dur: 95, delay: -12, opacity: 0.85 },
  { top: '34%', size: 115, dur: 130, delay: -68, opacity: 0.65 },
  { top: '68%', size: 175, dur: 145, delay: -38, opacity: 0.55 },
]

const STARS = [
  { top: '14%', left: '5%', size: 20, color: '#ffd166' },
  { top: '33%', left: '94%', size: 16, color: '#ff9ecb' },
  { top: '61%', left: '3%', size: 14, color: '#a78bfa' },
  { top: '84%', left: '90%', size: 22, color: '#7cc8ff' },
]

export default function SkyBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [contain:strict]"
      aria-hidden="true"
    >
      {/* Zero-blur radial ambient glows */}
      <div
        className="absolute -left-32 top-[8%] h-[28rem] w-[28rem] rounded-full opacity-55"
        style={{ background: 'radial-gradient(circle, #fbcfe8 0%, transparent 70%)' }}
      />
      <div
        className="absolute -right-28 top-[42%] h-[32rem] w-[32rem] rounded-full opacity-55"
        style={{ background: 'radial-gradient(circle, #bae6fd 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-12%] left-1/3 h-[26rem] w-[26rem] rounded-full opacity-50"
        style={{ background: 'radial-gradient(circle, #d9f99d 0%, transparent 70%)' }}
      />

      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className="absolute left-0 animate-drift"
          style={{ top: c.top, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s`, opacity: c.opacity }}
        >
          <Cloud size={c.size} />
        </div>
      ))}
      {STARS.map((s, i) => (
        <div key={i} className="absolute animate-twinkle" style={{ top: s.top, left: s.left, animationDuration: `${3 + i * 0.6}s` }}>
          {i % 2 ? <Sparkle size={s.size} color={s.color} /> : <Star size={s.size} color={s.color} />}
        </div>
      ))}
    </div>
  )
}
