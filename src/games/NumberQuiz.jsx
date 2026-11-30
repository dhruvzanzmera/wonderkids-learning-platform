import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Flame, Star as StarIcon, Timer, X } from 'lucide-react'
import { Star, Heart, Balloon } from '../illustrations/decor'
import { randInt, shuffle, pick } from '../utils/helpers'
import { sfx } from '../utils/sound'
import { Hud, LevelPicker } from './Hud'

const TOTAL = 10
const TIME = 15

function makeOptions(answer, spread = 4) {
  const set = new Set([answer])
  while (set.size < 4) {
    const v = answer + randInt(-spread, spread)
    if (v >= 0 && v !== answer) set.add(v)
  }
  return shuffle([...set])
}

function makeQuestion(level) {
  if (level === 'count') {
    const n = randInt(2, 10)
    const kind = pick(['star', 'heart', 'balloon'])
    return { kind: 'count', n, item: kind, text: `How many ${kind}s can you count?`, answer: n, options: makeOptions(n, 3) }
  }
  if (level === 'plus') {
    const add = Math.random() > 0.4
    let a = randInt(1, 15)
    let b = randInt(1, 10)
    if (!add && b > a) [a, b] = [b, a]
    const answer = add ? a + b : a - b
    return { kind: 'math', text: `${a} ${add ? '+' : '−'} ${b} = ?`, answer, options: makeOptions(answer) }
  }
  const a = randInt(2, 10)
  const b = randInt(1, 10)
  return { kind: 'math', text: `${a} × ${b} = ?`, answer: a * b, options: makeOptions(a * b, 8) }
}

function CountPicture({ n, item }) {
  const C = item === 'heart' ? Heart : item === 'balloon' ? Balloon : Star
  const colors = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#60a5fa', '#a78bfa']
  return (
    <div className="mx-auto flex max-w-md flex-wrap justify-center gap-3">
      {Array.from({ length: n }, (_, i) => (
        <motion.div key={i} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: i * 0.06, type: 'spring' }}>
          <C size={item === 'balloon' ? 26 : 46} color={colors[i % colors.length]} />
        </motion.div>
      ))}
    </div>
  )
}

export default function NumberQuiz({ onComplete }) {
  const [level, setLevel] = useState(null)
  const [index, setIndex] = useState(0)
  const [question, setQuestion] = useState(null)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [streak, setStreak] = useState(0)
  const [time, setTime] = useState(TIME)
  const finishedRef = useRef(false)

  const begin = (lv) => {
    setLevel(lv)
    setQuestion(makeQuestion(lv))
    setTime(TIME)
  }

  const answer = useCallback(
    (value) => {
      if (picked !== null || !question) return
      setPicked(value)
      if (value === question.answer) {
        sfx.correct()
        const newStreak = streak + 1
        const gained = 50 + time * 3 + (newStreak >= 3 ? 25 : 0)
        setStreak(newStreak)
        setCorrect((c) => c + 1)
        setScore((s) => s + gained)
      } else {
        sfx.wrong()
        setStreak(0)
      }
    },
    [picked, question, streak, time],
  )

  // countdown per question
  useEffect(() => {
    if (!question || picked !== null) return
    if (time <= 0) {
      answer('timeout')
      return
    }
    const t = setTimeout(() => setTime((v) => v - 1), 1000)
    return () => clearTimeout(t)
  }, [time, question, picked, answer])

  // move to next question after feedback
  useEffect(() => {
    if (picked === null) return
    const t = setTimeout(() => {
      if (index + 1 >= TOTAL) {
        if (finishedRef.current) return
        finishedRef.current = true
        onComplete(score, {
          won: correct >= 5,
          title: correct >= 8 ? 'Number Superstar!' : correct >= 5 ? 'Great counting!' : 'Keep practising!',
          message: `You answered ${correct} of ${TOTAL} questions correctly.`,
        })
        return
      }
      setIndex((i) => i + 1)
      setQuestion(makeQuestion(level))
      setPicked(null)
      setTime(TIME)
    }, 1100)
    return () => clearTimeout(t)
  }, [picked, index, level, score, correct, onComplete])

  if (!level) {
    return (
      <LevelPicker
        options={[
          { value: 'count', label: 'Little Counter', desc: 'Count the pictures · Ages 4–6', gradient: 'from-yellow-200 to-amber-200' },
          { value: 'plus', label: 'Plus & Minus', desc: 'Add and take away · Ages 6–8', gradient: 'from-sky-200 to-cyan-200' },
          { value: 'times', label: 'Times Tables', desc: 'Multiply up to 10 × 10 · Ages 8–12', gradient: 'from-violet-200 to-fuchsia-200' },
        ]}
        onPick={begin}
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Hud
        items={[
          { label: 'Question', value: `${index + 1}/${TOTAL}` },
          { label: 'Score', value: score, icon: StarIcon, color: 'bg-amber-100 text-amber-700' },
          { label: 'Streak', value: streak, icon: Flame, color: 'bg-rose-100 text-rose-700' },
        ]}
      />
      <div className="mb-6 flex items-center gap-3">
        <Timer size={20} className={time <= 5 ? 'text-rose-500' : 'text-sky-500'} />
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-sky-100">
          <motion.div className={`h-full rounded-full ${time <= 5 ? 'bg-rose-400' : 'bg-sky-400'}`} animate={{ width: `${(time / TIME) * 100}%` }} transition={{ duration: 0.9, ease: 'linear' }} />
        </div>
        <span className="w-8 text-right font-display text-lg font-bold">{time}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={index} initial={{ opacity: 0, y: 30, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -30 }} className="rounded-[32px] bg-gradient-to-br from-sky-50 to-violet-50 p-6 text-center ring-2 ring-white sm:p-10">
          {question.kind === 'count' && <CountPicture n={question.n} item={question.item} />}
          <h2 className={`font-bold ${question.kind === 'count' ? 'mt-6 text-2xl sm:text-3xl' : 'text-5xl sm:text-7xl'}`}>{question.text}</h2>
        </motion.div>
      </AnimatePresence>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {question.options.map((opt) => {
          const right = picked !== null && opt === question.answer
          const wrong = picked === opt && opt !== question.answer
          return (
            <motion.button
              key={`${index}-${opt}`}
              onClick={() => answer(opt)}
              disabled={picked !== null}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              animate={wrong ? { x: [0, -10, 10, -6, 6, 0] } : right ? { scale: [1, 1.1, 1] } : {}}
              className={`relative rounded-3xl py-5 font-display text-3xl font-bold ring-4 transition ${right ? 'bg-emerald-400 text-white ring-emerald-200' : wrong ? 'bg-rose-400 text-white ring-rose-200' : 'bg-white text-ink ring-violet-100 shadow-[0_6px_0_0_#ddd6fe]'}`}
            >
              {opt}
              {right && <Check className="absolute right-3 top-3" size={20} />}
              {wrong && <X className="absolute right-3 top-3" size={20} />}
            </motion.button>
          )
        })}
      </div>
      <AnimatePresence>
        {picked !== null && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-5 text-center font-display text-2xl ${picked === question.answer ? 'text-emerald-600' : 'text-rose-500'}`}>
            {picked === question.answer ? (streak >= 3 ? `Amazing! ${streak} in a row!` : 'Correct!') : picked === 'timeout' ? `Time’s up! It was ${question.answer}.` : `Not quite — it was ${question.answer}.`}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
