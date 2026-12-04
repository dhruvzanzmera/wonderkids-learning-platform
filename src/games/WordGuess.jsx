import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Lightbulb, Star as StarIcon, BookOpen } from 'lucide-react'
import { Rabbit } from '../illustrations/characters'
import { Balloon } from '../illustrations/decor'
import { shuffle } from '../utils/helpers'
import { sfx } from '../utils/sound'
import { Hud } from './Hud'
import Button from '../components/Button'

const WORDS = [
  { word: 'APPLE', category: 'Food', hint: 'A crunchy red or green fruit.' },
  { word: 'TIGER', category: 'Animals', hint: 'A big orange cat with black stripes.' },
  { word: 'ROCKET', category: 'Space', hint: 'It zooms astronauts into space.' },
  { word: 'RAINBOW', category: 'Nature', hint: 'Seven colors in the sky after rain.' },
  { word: 'PENCIL', category: 'School', hint: 'You write and draw with it.' },
  { word: 'GIRAFFE', category: 'Animals', hint: 'The animal with the longest neck.' },
  { word: 'BANANA', category: 'Food', hint: 'A yellow fruit monkeys love.' },
  { word: 'PLANET', category: 'Space', hint: 'Earth and Mars are both one of these.' },
  { word: 'FLOWER', category: 'Nature', hint: 'It blooms in the garden and smells nice.' },
  { word: 'TEACHER', category: 'School', hint: 'The grown-up who helps you learn in class.' },
  { word: 'DOLPHIN', category: 'Animals', hint: 'A clever, friendly sea animal that clicks.' },
  { word: 'CASTLE', category: 'Places', hint: 'Kings and queens live in one.' },
  { word: 'PIZZA', category: 'Food', hint: 'A round, cheesy dish cut into slices.' },
  { word: 'MOON', category: 'Space', hint: 'It shines in the night sky.' },
  { word: 'GUITAR', category: 'Music', hint: 'An instrument with strings that you strum.' },
  { word: 'TURTLE', category: 'Animals', hint: 'A slow animal that carries its home.' },
]

const ROUND = 5
const LIVES = 6
const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']
const BALLOON_COLORS = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#60a5fa', '#a78bfa']

export default function WordGuess({ onComplete }) {
  const [words] = useState(() => shuffle(WORDS).slice(0, ROUND))
  const [index, setIndex] = useState(0)
  const [guessed, setGuessed] = useState([])
  const [score, setScore] = useState(0)
  const [solved, setSolved] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [status, setStatus] = useState('playing') // playing | won | lost
  const finished = useRef(false)

  const current = words[index]
  const letters = current.word.split('')
  const wrong = guessed.filter((l) => !current.word.includes(l))
  const lives = LIVES - wrong.length

  const guess = useCallback(
    (letter) => {
      if (status !== 'playing' || guessed.includes(letter)) return
      const next = [...guessed, letter]
      setGuessed(next)
      if (current.word.includes(letter)) {
        sfx.pop()
        if (current.word.split('').every((l) => next.includes(l))) {
          sfx.correct()
          const wrongCount = next.filter((l) => !current.word.includes(l)).length
          setScore((s) => s + 100 + (LIVES - wrongCount) * 20 - (showHint ? 20 : 0))
          setSolved((n) => n + 1)
          setStatus('won')
        }
      } else {
        sfx.wrong()
        if (next.filter((l) => !current.word.includes(l)).length >= LIVES) setStatus('lost')
      }
    },
    [status, guessed, current, showHint],
  )

  useEffect(() => {
    const onKey = (e) => {
      const k = e.key.toUpperCase()
      if (/^[A-Z]$/.test(k)) guess(k)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [guess])

  const nextWord = () => {
    if (index + 1 >= ROUND) {
      if (finished.current) return
      finished.current = true
      onComplete(score, {
        won: solved >= 3,
        title: solved === ROUND ? 'Word Wizard!' : solved >= 3 ? 'Super speller!' : 'Nice try!',
        message: `You solved ${solved} of ${ROUND} secret words.`,
      })
      return
    }
    setIndex(index + 1)
    setGuessed([])
    setShowHint(false)
    setStatus('playing')
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Hud
        items={[
          { label: 'Word', value: `${index + 1}/${ROUND}`, icon: BookOpen },
          { label: 'Score', value: score, icon: StarIcon, color: 'bg-amber-100 text-amber-700' },
          { label: 'Solved', value: solved, color: 'bg-emerald-100 text-emerald-700' },
        ]}
      />
      <div className="grid items-center gap-6 md:grid-cols-[220px_1fr]">
        <div className="relative mx-auto h-64 w-52">
          <div className="absolute inset-x-0 top-0 flex h-32 justify-center">
            <AnimatePresence>
              {Array.from({ length: lives }, (_, i) => (
                <motion.div
                  key={`${index}-${i}`}
                  className="-mx-1"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: [0, -6, 0], opacity: 1, rotate: (i - 2.5) * 7 }}
                  exit={{ y: -400, opacity: 0, rotate: 30, transition: { duration: 1.4 } }}
                  transition={{ y: { repeat: Infinity, duration: 2 + i * 0.2 } }}
                  style={{ transformOrigin: 'bottom center' }}
                >
                  <Balloon size={36} color={BALLOON_COLORS[i]} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
            <motion.div animate={status === 'lost' ? { rotate: [0, -6, 6, 0] } : status === 'won' ? { y: [0, -16, 0] } : {}} transition={{ repeat: status === 'playing' ? 0 : 2, duration: 0.5 }}>
              <Rabbit size={150} />
            </motion.div>
          </div>
        </div>

        <div className="text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <span className="chip-k bg-pink-100 text-pink-700">Category: {current.category}</span>
            <span className="chip-k bg-sky-100 text-sky-700">{letters.length} letters</span>
            <span className="chip-k bg-rose-100 text-rose-700">{lives} balloons left</span>
          </div>
          <div className="my-6 flex flex-wrap justify-center gap-1.5 sm:gap-2 md:justify-start">
            {letters.map((l, i) => {
              const shown = guessed.includes(l) || status === 'lost'
              return (
                <motion.div
                  key={`${index}-${i}`}
                  className={`grid h-12 w-9 place-items-center rounded-2xl font-display text-2xl font-bold sm:h-16 sm:w-14 sm:text-3xl ${shown ? (guessed.includes(l) ? 'bg-white text-ink ring-4 ring-emerald-200' : 'bg-rose-100 text-rose-500') : 'bg-violet-100 text-transparent'}`}
                  animate={shown ? { rotateX: [90, 0] } : {}}
                >
                  {shown ? l : '_'}
                </motion.div>
              )
            })}
          </div>
          {showHint ? (
            <p className="flex items-center justify-center gap-2 rounded-2xl bg-amber-50 px-4 py-3 font-bold text-amber-700 md:justify-start">
              <Lightbulb size={18} /> {current.hint}
            </p>
          ) : (
            <Button variant="yellow" size="sm" onClick={() => setShowHint(true)} disabled={status !== 'playing'}>
              <Lightbulb size={16} /> Show clue (−20 points)
            </Button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {status === 'playing' ? (
          <motion.div key="kb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8 space-y-2">
            {ROWS.map((row) => (
              <div key={row} className="mx-auto flex max-w-xl justify-center gap-1 sm:gap-2">
                {row.split('').map((k) => {
                  const used = guessed.includes(k)
                  const good = used && current.word.includes(k)
                  return (
                    <motion.button
                      key={k}
                      onClick={() => guess(k)}
                      disabled={used}
                      whileTap={{ scale: 0.85 }}
                      className={`h-11 min-w-0 flex-1 max-w-10 rounded-xl px-0 font-display text-base font-bold transition sm:h-14 sm:max-w-12 sm:text-xl ${used ? (good ? 'bg-emerald-400 text-white' : 'bg-slate-200 text-slate-400') : 'bg-white text-ink shadow-[0_4px_0_0_#ddd6fe] ring-2 ring-violet-100 hover:-translate-y-0.5 hover:ring-pink-300'}`}
                    >
                      {k}
                    </motion.button>
                  )
                })}
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div key="res" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className={`mt-8 flex flex-col items-center gap-4 rounded-3xl p-6 text-center ${status === 'won' ? 'bg-emerald-50' : 'bg-rose-50'}`}>
            <p className="font-display text-3xl font-bold">{status === 'won' ? 'Hooray! You found it!' : `The word was ${current.word}`}</p>
            <Button onClick={nextWord}>
              {index + 1 >= ROUND ? 'See my score' : 'Next word'} <ArrowRight size={18} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
