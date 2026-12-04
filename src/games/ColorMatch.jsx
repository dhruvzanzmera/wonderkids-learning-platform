import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Flame, Plus, Star as StarIcon, Volume2 } from 'lucide-react'
import { Balloon, Heart, Star } from '../illustrations/decor'
import { pick, shuffle } from '../utils/helpers'
import { sfx, speak } from '../utils/sound'
import { Hud } from './Hud'

const COLORS = {
  red: '#ef4444',
  orange: '#fb923c',
  yellow: '#facc15',
  green: '#22c55e',
  blue: '#3b82f6',
  purple: '#a855f7',
  pink: '#f472b6',
  brown: '#a16207',
  gray: '#9ca3af',
}
const EXTRA = { white: '#ffffff', black: '#1f2937' }
const MIXES = [
  ['red', 'yellow', 'orange'],
  ['blue', 'yellow', 'green'],
  ['red', 'blue', 'purple'],
  ['red', 'white', 'pink'],
  ['black', 'white', 'gray'],
]
const ROUNDS = 12

function Blob({ color, size = 96 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <path
        d="M52 6 C70 4 90 16 93 36 C96 52 88 60 92 74 C96 90 78 98 62 94 C50 91 42 98 28 94 C12 90 4 76 8 60 C11 48 4 40 8 28 C12 14 34 8 52 6Z"
        fill={color}
        stroke={color === '#ffffff' ? '#e5e7eb' : 'rgba(0,0,0,0.08)'}
        strokeWidth="3"
      />
      <ellipse cx="34" cy="30" rx="10" ry="6" fill="#fff" opacity="0.45" transform="rotate(-30 34 30)" />
    </svg>
  )
}

function Thing({ color }) {
  const [kind] = useState(() => pick(['balloon', 'heart', 'star', 'blob']))
  if (kind === 'balloon') return <Balloon size={70} color={color} />
  if (kind === 'heart') return <Heart size={130} color={color} />
  if (kind === 'star') return <Star size={140} color={color} />
  return <Blob color={color} size={140} />
}

function makeRound(i) {
  const type = i % 3 === 0 ? 'find' : i % 3 === 1 ? 'name' : 'mix'
  if (type === 'mix') {
    const [a, b, answer] = pick(MIXES)
    const options = shuffle([answer, ...shuffle(Object.keys(COLORS).filter((c) => c !== answer)).slice(0, 3)])
    return { type, a, b, answer, options, prompt: `What color do ${a} and ${b} make?` }
  }
  const answer = pick(Object.keys(COLORS))
  const options = shuffle([answer, ...shuffle(Object.keys(COLORS).filter((c) => c !== answer)).slice(0, 3)])
  return type === 'find'
    ? { type, answer, options, prompt: `Tap the ${answer} paint!` }
    : { type, answer, options, prompt: 'What color is this?' }
}

export default function ColorMatch({ onComplete }) {
  const [rounds] = useState(() => Array.from({ length: ROUNDS }, (_, i) => makeRound(i)))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [streak, setStreak] = useState(0)
  const finished = useRef(false)
  const r = rounds[index]

  const choose = (c) => {
    if (picked) return
    setPicked(c)
    if (c === r.answer) {
      sfx.correct()
      setStreak((s) => s + 1)
      setCorrect((n) => n + 1)
      setScore((s) => s + 50 + streak * 10)
    } else {
      sfx.wrong()
      setStreak(0)
    }
  }

  useEffect(() => {
    if (!picked) return
    const t = setTimeout(() => {
      if (index + 1 >= ROUNDS) {
        if (finished.current) return
        finished.current = true
        onComplete(score, {
          won: correct >= 6,
          title: correct >= 10 ? 'Color Champion!' : correct >= 6 ? 'Colorful work!' : 'Keep exploring colors!',
          message: `You got ${correct} of ${ROUNDS} color questions right.`,
        })
        return
      }
      setIndex((i) => i + 1)
      setPicked(null)
    }, 1000)
    return () => clearTimeout(t)
  }, [picked, index, score, correct, onComplete])

  const hex = (c) => COLORS[c] ?? EXTRA[c]

  return (
    <div className="mx-auto max-w-3xl text-center">
      <Hud
        items={[
          { label: 'Round', value: `${index + 1}/${ROUNDS}` },
          { label: 'Score', value: score, icon: StarIcon, color: 'bg-amber-100 text-amber-700' },
          { label: 'Streak', value: streak, icon: Flame, color: 'bg-rose-100 text-rose-700' },
        ]}
      />
      <AnimatePresence mode="wait">
        <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
          <div className="flex items-center justify-center gap-3">
            <h2 className="text-3xl font-bold sm:text-4xl">{r.prompt}</h2>
            <button onClick={() => speak(r.prompt)} className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sky-100 text-sky-600 transition hover:bg-sky-200" aria-label="Read the question aloud">
              <Volume2 size={20} />
            </button>
          </div>

          <div className="my-6 flex min-h-36 flex-wrap items-center justify-center gap-2 sm:my-8 sm:min-h-40 sm:gap-4">
            {r.type === 'name' && (
              <motion.div animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }} transition={{ repeat: Infinity, duration: 2.4 }}>
                <Thing color={hex(r.answer)} />
              </motion.div>
            )}
            {r.type === 'mix' && (
              <>
                <motion.div initial={{ x: -40 }} animate={{ x: 0 }} className="[&_svg]:h-16 [&_svg]:w-16 sm:[&_svg]:h-28 sm:[&_svg]:w-28"><Blob color={hex(r.a)} size={110} /></motion.div>
                <Plus size={28} className="shrink-0 text-ink-soft sm:h-10 sm:w-10" />
                <motion.div initial={{ x: 40 }} animate={{ x: 0 }} className="[&_svg]:h-16 [&_svg]:w-16 sm:[&_svg]:h-28 sm:[&_svg]:w-28"><Blob color={hex(r.b)} size={110} /></motion.div>
                <span className="font-display text-3xl text-ink-soft sm:text-5xl">=</span>
                <div className="grid h-20 w-20 place-items-center rounded-full border-4 border-dashed border-violet-200 sm:h-28 sm:w-28 [&_svg]:h-16 [&_svg]:w-16 sm:[&_svg]:h-[90px] sm:[&_svg]:w-[90px]">
                  {picked ? <Blob color={hex(r.answer)} size={90} /> : <span className="font-display text-4xl text-violet-300 sm:text-5xl">?</span>}
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {r.options.map((c) => {
              const isRight = picked && c === r.answer
              const isWrong = picked === c && c !== r.answer
              return (
                <motion.button
                  key={c}
                  onClick={() => choose(c)}
                  disabled={!!picked}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.92 }}
                  animate={isWrong ? { x: [0, -10, 10, -6, 6, 0] } : isRight ? { scale: [1, 1.12, 1] } : {}}
                  className={`flex flex-col items-center gap-1 rounded-[28px] bg-white p-3 ring-4 transition ${isRight ? 'ring-emerald-400' : isWrong ? 'ring-rose-400' : 'ring-violet-100 shadow-[0_6px_0_0_#ede9fe]'} ${picked && !isRight && !isWrong ? 'opacity-50' : ''}`}
                  aria-label={c}
                >
                  {r.type === 'name' ? (
                    <span className="py-6 font-display text-2xl font-bold capitalize" style={{ color: hex(c) === '#facc15' ? '#ca8a04' : hex(c) }}>
                      {c}
                    </span>
                  ) : (
                    <>
                      <Blob color={hex(c)} size={80} />
                      {r.type === 'mix' && <span className="font-display font-semibold capitalize">{c}</span>}
                    </>
                  )}
                </motion.button>
              )
            })}
          </div>
          <p className={`mt-5 h-8 font-display text-2xl ${picked === r.answer ? 'text-emerald-600' : 'text-rose-500'}`}>
            {picked && (picked === r.answer ? 'Yes! Wonderful!' : `Oops — that was ${r.answer}!`)}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
