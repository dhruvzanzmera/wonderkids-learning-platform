import { motion, useScroll, useTransform } from 'framer-motion'
import { Balloon, Cloud, Sparkle, Star } from '../illustrations/decor'
import { Bird } from '../illustrations/characters'
import Floating from './Floating'

/*
 * Fixed, softly animated sky behind every page. Three depth layers move at
 * different speeds while scrolling (parallax); clouds drift, stars twinkle,
 * balloons bob and a little bird glides across now and then.
 */
const CLOUDS = [
  { top: '7%', size: 170, dur: 95, delay: -10, opacity: 0.95 },
  { top: '26%', size: 110, dur: 130, delay: -70, opacity: 0.7 },
  { top: '52%', size: 200, dur: 150, delay: -35, opacity: 0.6 },
  { top: '78%', size: 130, dur: 115, delay: -90, opacity: 0.55 },
]

const STARS = [
  { top: '14%', left: '5%', size: 20, color: '#ffd166' },
  { top: '33%', left: '94%', size: 16, color: '#ff9ecb' },
  { top: '61%', left: '3%', size: 14, color: '#a78bfa' },
  { top: '84%', left: '90%', size: 22, color: '#7cc8ff' },
  { top: '44%', left: '48%', size: 11, color: '#ffd166' },
]

export default function SkyBackground() {
  const { scrollY } = useScroll()
  const far = useTransform(scrollY, [0, 3000], [0, -150])
  const mid = useTransform(scrollY, [0, 3000], [0, -380])
  const near = useTransform(scrollY, [0, 3000], [0, -650])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* soft color blobs */}
      <motion.div style={{ y: far }} className="absolute inset-0">
        <div className="wk-blob absolute -left-32 top-[12%] h-96 w-96 bg-pink-200/40 blur-3xl" />
        <div className="wk-blob absolute -right-24 top-[45%] h-[28rem] w-[28rem] bg-sky-200/40 blur-3xl" style={{ animationDelay: '-6s' }} />
        <div className="wk-blob absolute bottom-[-10%] left-1/3 h-96 w-96 bg-lime-200/40 blur-3xl" style={{ animationDelay: '-11s' }} />
      </motion.div>

      <motion.div style={{ y: mid }} className="absolute inset-0">
        {CLOUDS.map((c, i) => (
          <div key={i} className="absolute left-0 animate-drift" style={{ top: c.top, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s`, opacity: c.opacity }}>
            <Cloud size={c.size} />
          </div>
        ))}
        {STARS.map((s, i) => (
          <div key={i} className="absolute animate-twinkle" style={{ top: s.top, left: s.left, animationDuration: `${3 + i * 0.6}s` }}>
            {i % 2 ? <Sparkle size={s.size} color={s.color} /> : <Star size={s.size} color={s.color} />}
          </div>
        ))}
      </motion.div>

      <motion.div style={{ y: near }} className="absolute inset-0 hidden md:block">
        <Floating className="absolute left-[3%] top-[70%] opacity-70" amplitude={24} duration={7} rotate={4}>
          <Balloon size={34} color="#ff9ecb" />
        </Floating>
        <Floating className="absolute right-[4%] top-[120%] opacity-70" amplitude={30} duration={8} rotate={4} delay={-3}>
          <Balloon size={30} color="#ffd166" />
        </Floating>
      </motion.div>

      {/* a bird glides across the sky now and then (CSS keyframes) */}
      <div className="wk-glide absolute top-[18%] hidden lg:block">
        <Bird size={54} color="coral" style={{ transform: 'scaleX(-1)' }} />
      </div>
    </div>
  )
}
