import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowRight, Check, RotateCcw, Trophy, X } from 'lucide-react'
import Button from './Button'
import Confetti from './Confetti'
import ProgressBar from './ProgressBar'
import { sfx } from '../utils/sound'
import { shuffle } from '../utils/helpers'
import { Character } from '../illustrations/characters'

/*
 * Multiple-choice quiz used by Learn subjects and the Brainy Quiz activity.
 * questions: [{ q, options: [], answer: index }]
 */
export default function QuizRunner({ questions, title, character = 'owl', onFinish, shuffleQuestions = true }) {
  const order = () => (shuffleQuestions ? shuffle(questions) : questions)
  const [round, setRound] = useState(0)
  const [qs, setQs] = useState(order)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correct, setCorrect] = useState(0)
  const [done, setDone] = useState(false)
  const [result, setResult] = useState(null)

  const current = qs[index]

  const choose = (i) => {
    if (picked !== null) return
    setPicked(i)
    if (i === current.answer) {
      setCorrect((c) => c + 1)
      sfx.correct()
    } else sfx.wrong()
  }

  const next = () => {
    if (index + 1 < qs.length) {
      setIndex(index + 1)
      setPicked(null)
    } else {
      setDone(true)
      if (correct >= Math.ceil(qs.length / 2)) sfx.win()
      setResult(onFinish?.(correct, qs.length) ?? null)
    }
  }

  const restart = () => {
    setRound((r) => r + 1)
    setQs(order())
    setIndex(0)
    setPicked(null)
    setCorrect(0)
    setDone(false)
    setResult(null)
  }

  if (done) {
    const perfect = correct === qs.length
    const stars = correct === qs.length ? 3 : correct >= qs.length * 0.6 ? 2 : correct > 0 ? 1 : 0
    return (
      <MotionConfig reducedMotion="user">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative text-center">
        {stars >= 2 && <Confetti count={perfect ? 120 : 60} />}
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="mx-auto w-fit">
          <Character name={character} size={140} />
        </motion.div>
        <h3 className="mt-2 text-3xl font-bold">{perfect ? 'Perfect score!' : stars >= 2 ? 'Great job!' : 'Nice try!'}</h3>
        <p className="mt-1 font-semibold text-ink-soft">
          You got <span className="font-extrabold text-pink-500">{correct}</span> out of {qs.length} right{title ? ` in ${title}` : ''}.
        </p>
        <div className="my-4 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span key={i} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.2 + i * 0.15, type: 'spring' }}>
              <Trophy size={40} className={i < stars ? 'fill-amber-300 text-amber-500' : 'text-violet-200'} />
            </motion.span>
          ))}
        </div>
        {result?.message && <p className="mb-4 text-sm font-bold text-violet-600">{result.message}</p>}
        <Button onClick={restart} variant="secondary">
          <RotateCcw size={18} /> Try again
        </Button>
      </motion.div>
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
    <div>
      <div className="mb-4 flex items-center justify-between text-sm font-extrabold text-ink-soft">
        <span>Question {index + 1} of {qs.length}</span>
        <span className="chip-k bg-emerald-50 text-emerald-600">
          <Check size={12} /> {correct} correct
        </span>
      </div>
      <ProgressBar value={(index / qs.length) * 100} className="mb-6" />
      <AnimatePresence mode="wait">
        <motion.div key={`${round}-${index}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
          <h3 className="mb-5 text-2xl font-semibold sm:text-3xl">{current.q}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {current.options.map((opt, i) => {
              const isAnswer = i === current.answer
              const isPicked = i === picked
              let cls = 'bg-white ring-violet-100 hover:ring-violet-300 hover:-translate-y-0.5'
              if (picked !== null && isAnswer) cls = 'bg-emerald-50 ring-emerald-400 text-emerald-700'
              else if (isPicked) cls = 'bg-rose-50 ring-rose-400 text-rose-700'
              else if (picked !== null) cls = 'bg-white ring-violet-100 opacity-60'
              return (
                <motion.button
                  key={opt}
                  onClick={() => choose(i)}
                  disabled={picked !== null}
                  animate={isPicked && !isAnswer ? { x: [0, -8, 8, -6, 6, 0] } : isPicked ? { scale: [1, 1.06, 1] } : {}}
                  className={`flex items-center justify-between rounded-2xl px-5 py-4 text-left font-display text-lg font-medium ring-2 transition ${cls}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-violet-100 text-sm font-bold text-violet-600">{String.fromCharCode(65 + i)}</span>
                    <span className="break-words">{opt}</span>
                  </span>
                  {picked !== null && isAnswer && <Check className="text-emerald-500" />}
                  {isPicked && !isAnswer && <X className="text-rose-500" />}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-6 flex min-h-12 items-center justify-between gap-3">
        <AnimatePresence>
          {picked !== null && (
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`font-display text-lg ${picked === current.answer ? 'text-emerald-600' : 'text-rose-500'}`}>
              {picked === current.answer ? 'Correct! Brilliant!' : `Oops! It was “${current.options[current.answer]}”.`}
            </motion.p>
          )}
        </AnimatePresence>
        {picked !== null && (
          <Button onClick={next} className="ml-auto">
            {index + 1 < qs.length ? 'Next' : 'See results'} <ArrowRight size={18} />
          </Button>
        )}
      </div>
    </div>
    </MotionConfig>
  )
}
