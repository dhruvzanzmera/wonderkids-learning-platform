import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { BookOpen, Gamepad2, GraduationCap, Play, ShieldCheck, Sparkles, Star as StarIcon } from 'lucide-react'
import { Character, CHARACTERS, Owl, Bird } from '../illustrations/characters'
import { Cloud, Rainbow, Sun, Medal, Heart } from '../illustrations/decor'
import Button from './Button'
import Floating from './Floating'
import SpeechBubble from './SpeechBubble'
import CountUp from './CountUp'
import { useAuth } from '../context/AuthContext'
import { sfx } from '../utils/sound'
import { GAMES } from '../data/games'
import { STORIES } from '../data/stories'
import { TOTAL_LESSONS } from '../data/subjects'

const LEO_LINES = ['Hi there! I’m Leo!', 'Wanna play a game?', 'Let’s learn something new!', 'Tap me again! Hehe!', 'You are awesome!']

/*
 * The storybook world inside the arch. Everything that must touch the
 * ground is drawn in one SVG coordinate space (500 x 560) so feet always
 * sit exactly on the hills. Characters that react to taps are HTML overlays
 * positioned in percentages of the same box.
 */
function WorldScene({ far }) {
  return (
    <svg viewBox="0 0 500 560" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe3ff" />
          <stop offset="0.6" stopColor="#e9e4ff" />
          <stop offset="1" stopColor="#ffe4f1" />
        </linearGradient>
      </defs>
      <rect width="500" height="560" fill="url(#hero-sky)" />

      {/* sky layer (mouse parallax) */}
      <motion.g style={far}>
        <g className="wk-spin-slow">
          <Sun x={350} y={46} size={112} />
        </g>
        <g className="wk-cloud-a">
          <Cloud x={20} y={70} size={130} />
        </g>
        <g className="wk-cloud-b">
          <Cloud x={250} y={150} size={92} color="#ffffff" opacity="0.9" />
        </g>
        {[[150, 60], [300, 40], [460, 210], [40, 200]].map(([x, y], i) => (
          <path key={i} className="wk-twinkle-s" style={{ animationDelay: `${i * 0.5}s` }} d={`M${x} ${y - 7} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z`} fill="#fff" />
        ))}
      </motion.g>

      {/* rainbow sits behind the hills */}
      <Rainbow x={110} y={232} size={300} />

      {/* back hill with the owl's tree */}
      <path d="M0 384 C110 340 240 356 350 336 C420 324 470 334 500 342 V560 H0Z" fill="#b5ec9c" />
      <g>
        <rect x="84" y="244" width="18" height="140" rx="9" fill="#a16207" />
        <path d="M98 300 Q138 290 178 297" stroke="#a16207" strokeWidth="11" fill="none" strokeLinecap="round" />
        <circle cx="94" cy="226" r="58" fill="#5cc46a" />
        <circle cx="56" cy="256" r="34" fill="#4fb55e" />
        <circle cx="132" cy="248" r="36" fill="#6fd17a" />
        <circle cx="78" cy="204" r="18" fill="#8fe39a" opacity="0.7" />
        {[[70, 236], [112, 222], [96, 262], [52, 252]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#ff7eb6" />
        ))}
      </g>
      {/* Ollie perched on the branch — feet on the branch line */}
      <Owl x={112} y={218} size={84} />

      {/* middle + front hills */}
      <path d="M0 430 C110 404 210 420 300 410 C390 400 450 416 500 408 V560 H0Z" fill="#8fdc7a" />
      <path d="M0 470 C140 450 360 450 500 470 V560 H0Z" fill="#5cc46a" />
      <path d="M0 470 C140 450 360 450 500 470" stroke="#7ad987" strokeWidth="4" fill="none" opacity="0.7" />
      {[[30, 500, '#ffd166'], [90, 528, '#fff'], [205, 540, '#ff7eb6'], [300, 522, '#ffd166'], [410, 534, '#fff'], [470, 506, '#a78bfa']].map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill={c} />
          <circle cx={x} cy={y} r="2.4" fill="#ffb020" />
        </g>
      ))}
    </svg>
  )
}

function FloatCard({ className = '', delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 20 }}
      className={`absolute z-30 ${className}`}
    >
      <Floating amplitude={8} duration={5 + delay * 2} delay={-delay * 3} rotate={1}>
        <div className="flex items-center gap-3 rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-card ring-1 ring-white backdrop-blur">{children}</div>
      </Floating>
    </motion.div>
  )
}

export default function HomeHero() {
  const { user } = useAuth()
  const [line, setLine] = useState(0)
  const [mood, setMood] = useState('smile')
  const [jump, setJump] = useState(0)

  // gentle mouse parallax (motion values only — no React re-renders)
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const far = { x: useTransform(mx, (v) => v * -14), y: useTransform(my, (v) => v * -10) }
  const near = { x: useTransform(mx, (v) => v * 18), y: useTransform(my, (v) => v * 12) }

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const pokeLeo = () => {
    sfx.pop()
    setLine((l) => (l + 1) % LEO_LINES.length)
    setMood('happy')
    setJump((j) => j + 1)
    setTimeout(() => setMood('smile'), 1000)
  }

  const greeting = user && line === 0 ? `Welcome back, ${user.name.split(' ')[0]}!` : LEO_LINES[line]

  return (
    <section
      className="relative pb-6 pt-6 sm:pt-10 lg:pt-14"
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      {/* soft background shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="wk-blob absolute -left-24 top-10 h-[28rem] w-[28rem] bg-pink-200/50 blur-2xl" />
        <div className="wk-blob absolute -right-20 top-0 h-[34rem] w-[34rem] bg-sky-200/50 blur-2xl" style={{ animationDelay: '-6s' }} />
        <div className="wk-dots absolute inset-x-0 top-0 h-[80%] opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <div className="container-k grid items-center gap-14 lg:grid-cols-[1fr_1.02fr] lg:gap-10">
        {/* ── Copy ── */}
        <div className="text-center lg:text-left">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="chip-k bg-white py-1.5 text-sm text-pink-500 shadow-soft ring-1 ring-pink-100">
            <Sparkles size={16} /> <span className="sm:hidden">For curious kids aged 3–12</span><span className="hidden sm:inline">The magical learning world for kids aged 3–12</span>
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[3.1rem] font-bold leading-[1.02] tracking-tight text-ink sm:text-7xl xl:text-[5.4rem]"
          >
            Play, Learn
            <br />& <span className="relative inline-block text-gradient">
              Explore!
              <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 200 16" aria-hidden="true">
                <motion.path d="M4 10 Q50 0 100 8 T196 6" stroke="#ff7eb6" strokeWidth="6" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.9 }} />
              </svg>
            </span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mx-auto mt-7 max-w-xl text-lg font-semibold leading-relaxed text-ink-soft sm:text-xl lg:mx-0">
            Games, read-aloud stories, bite-size lessons and creative activities — with Sam, Lily, Leo and the WonderPals cheering you on every step of the way.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38 }} className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button to="/games" size="lg" className="wk-shine">
              <Play size={20} className="fill-white" /> Start playing
            </Button>
            <Button to="/learn" variant="secondary" size="lg">
              <GraduationCap size={20} /> Explore lessons
            </Button>
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            {[
              { icon: Gamepad2, n: GAMES.length, l: 'fun games', c: 'text-pink-500' },
              { icon: GraduationCap, n: TOTAL_LESSONS, l: 'lessons', c: 'text-sky-500' },
              { icon: BookOpen, n: STORIES.length, l: 'storybooks', c: 'text-amber-500' },
            ].map((f) => (
              <li key={f.l} className="flex items-center gap-2 rounded-full bg-white/80 py-1.5 pl-2 pr-3.5 text-sm font-extrabold shadow-soft ring-1 ring-white">
                <span className={`grid h-7 w-7 place-items-center rounded-full bg-violet-50 ${f.c}`}>
                  <f.icon size={15} />
                </span>
                <CountUp value={f.n} /> {f.l}
              </li>
            ))}
          </motion.ul>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <div className="flex -space-x-3">
              {['girl', 'boy', 'panda', 'rabbit'].map((c) => (
                <span key={c} className={`grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-gradient-to-br ring-4 ring-white ${CHARACTERS[c].bg}`}>
                  <Character name={c} size={44} crop animated={false} />
                </span>
              ))}
            </div>
            <div className="text-left">
              <div className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm font-bold text-ink-soft">
                {user ? (
                  <>You have <span className="text-amber-600">{user.progress.points} stars</span> — keep going!</>
                ) : (
                  <>Loved by young explorers & parents</>
                )}
              </p>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-100 sm:flex">
              <ShieldCheck size={14} /> Safe · Ad-free · 100% free
            </span>
          </motion.div>
        </div>

        {/* ── Storybook world ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[500px]"
        >
          {/* Kiki perched on top of the arch */}
          <div className="absolute left-1/2 top-0 z-20 w-[15%] -translate-x-1/2 -translate-y-[88%]">
            <Bird size="100%" color="sun" />
          </div>

          <div className="relative aspect-[500/560] w-full overflow-hidden rounded-b-[48px] rounded-t-[999px] shadow-[0_40px_80px_-30px_rgb(59_42_90/0.45)] ring-[10px] ring-white">
            <WorldScene far={far} />

            {/* Lily, Leo and Sam stand on the front hill (feet on the grass line) */}
            <div className="absolute bottom-[17%] left-[3%] z-10 aspect-square w-[29%]">
              <Character name="girl" size="100%" />
            </div>
            <div className="absolute bottom-[17%] right-[3%] z-10 aspect-square w-[29%]" style={{ transform: 'scaleX(-1)' }}>
              <Character name="boy" size="100%" />
            </div>
            <div className="absolute bottom-[16.5%] left-[29%] z-20 aspect-square w-[42%]">
              <motion.button
                type="button"
                key={jump}
                onClick={pokeLeo}
                animate={jump ? { y: ['0%', '-22%', '0%', '-6%', '0%'] } : {}}
                transition={{ duration: 0.8 }}
                className="block h-full w-full cursor-pointer"
                aria-label="Say hi to Leo"
              >
                <Character name="lion" size="100%" mood={mood} />
              </motion.button>
            </div>
            <div className="absolute bottom-[56%] left-1/2 z-30 -translate-x-[15%]">
              <SpeechBubble text={greeting} />
            </div>
          </div>

          {/* floating product cards */}
          <motion.div style={near} className="pointer-events-none absolute inset-0">
            <FloatCard className="-left-4 top-[22%] sm:-left-12" delay={0.6}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-sky-600">
                <GraduationCap size={20} />
              </span>
              <span>
                <span className="block text-[11px] font-extrabold uppercase tracking-wide text-ink-soft">Lesson complete</span>
                <span className="flex items-center gap-1 font-display text-lg font-semibold leading-tight text-ink">
                  +20 <StarIcon size={15} className="fill-amber-400 text-amber-400" />
                </span>
              </span>
            </FloatCard>
            <FloatCard className="-right-3 top-[44%] hidden sm:block sm:-right-14" delay={0.8}>
              <Medal size={40}>
                <StarIcon size={14} />
              </Medal>
              <span>
                <span className="block text-[11px] font-extrabold uppercase tracking-wide text-ink-soft">Badge unlocked</span>
                <span className="block font-display text-base font-semibold leading-tight text-violet-600">Super Learner</span>
              </span>
            </FloatCard>
            <FloatCard className="-left-6 -bottom-4 hidden sm:block sm:-left-16" delay={1}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-pink-100">
                <Heart size={22} />
              </span>
              <span>
                <span className="block text-[11px] font-extrabold uppercase tracking-wide text-ink-soft">Memory Match</span>
                <span className="block font-display text-base font-semibold leading-tight text-ink">New best: 820</span>
              </span>
            </FloatCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
