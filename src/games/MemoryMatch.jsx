import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Footprints, Sparkles } from 'lucide-react'
import { Lion, Rabbit, Dino, Bear, Owl } from '../illustrations/characters'
import { Sun, Star, Heart, Rainbow, Balloon, Planet } from '../illustrations/decor'
import { shuffle } from '../utils/helpers'
import { sfx } from '../utils/sound'
import { Hud, LevelPicker } from './Hud'
import { useStopwatch, formatTime } from './useTimer'

const FACES = [
  { id: 'lion', bg: 'bg-amber-100', render: (s) => <Lion size={s} /> },
  { id: 'rabbit', bg: 'bg-pink-100', render: (s) => <Rabbit size={s} /> },
  { id: 'dino', bg: 'bg-emerald-100', render: (s) => <Dino size={s} /> },
  { id: 'bear', bg: 'bg-orange-100', render: (s) => <Bear size={s} /> },
  { id: 'owl', bg: 'bg-violet-100', render: (s) => <Owl size={s} /> },
  { id: 'sun', bg: 'bg-yellow-100', render: (s) => <Sun size={s} /> },
  { id: 'star', bg: 'bg-sky-100', render: (s) => <Star size={s * 0.8} face /> },
  { id: 'heart', bg: 'bg-rose-100', render: (s) => <Heart size={s * 0.75} /> },
  { id: 'rainbow', bg: 'bg-sky-50', render: (s) => <Rainbow size={s} /> },
  { id: 'balloon', bg: 'bg-indigo-100', render: (s) => <Balloon size={s * 0.45} color="#f472b6" /> },
  { id: 'planet', bg: 'bg-fuchsia-100', render: (s) => <Planet size={s * 0.85} /> },
]

const LEVELS = {
  easy: { pairs: 6, cols: 'grid-cols-3 sm:grid-cols-4', label: 'Easy' },
  medium: { pairs: 8, cols: 'grid-cols-4', label: 'Medium' },
  hard: { pairs: 10, cols: 'grid-cols-4 sm:grid-cols-5', label: 'Hard' },
}

function buildDeck(pairs) {
  const faces = shuffle(FACES).slice(0, pairs)
  return shuffle(faces.flatMap((f) => [{ key: f.id + '-a', face: f }, { key: f.id + '-b', face: f }]))
}

export default function MemoryMatch({ onComplete }) {
  const [level, setLevel] = useState(null)
  const [deck, setDeck] = useState([])
  const [open, setOpen] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [lock, setLock] = useState(false)
  const [finished, setFinished] = useState(false)
  const [seconds] = useStopwatch(!!level && !finished)

  const pick = (lv) => {
    setLevel(lv)
    setDeck(buildDeck(LEVELS[lv].pairs))
  }

  const flip = (i) => {
    if (lock || open.includes(i) || matched.includes(deck[i].face.id)) return
    sfx.pop()
    const next = [...open, i]
    setOpen(next)
    if (next.length === 2) {
      setMoves((m) => m + 1)
      const [a, b] = next
      if (deck[a].face.id === deck[b].face.id) {
        setTimeout(() => {
          sfx.correct()
          setMatched((m) => [...m, deck[a].face.id])
          setOpen([])
        }, 350)
      } else {
        setLock(true)
        setTimeout(() => {
          setOpen([])
          setLock(false)
        }, 850)
      }
    }
  }

  useEffect(() => {
    if (!level || finished || matched.length !== LEVELS[level].pairs) return
    const pairs = LEVELS[level].pairs
    const extraMoves = Math.max(0, moves - pairs)
    const base = pairs * 120
    const score = Math.max(60, base - extraMoves * 15 + Math.max(0, pairs * 12 - seconds) * 3)
    const t = setTimeout(() => {
      setFinished(true)
      onComplete(score, { message: `You matched all ${pairs} pairs in ${moves} moves and ${formatTime(seconds)}!` })
    }, 400)
    return () => clearTimeout(t)
  }, [matched, level, moves, seconds, finished, onComplete])

  if (!level) {
    return (
      <LevelPicker
        options={[
          { value: 'easy', label: 'Easy', desc: '6 pairs · 12 cards', gradient: 'from-emerald-200 to-lime-200' },
          { value: 'medium', label: 'Medium', desc: '8 pairs · 16 cards', gradient: 'from-sky-200 to-indigo-200' },
          { value: 'hard', label: 'Hard', desc: '10 pairs · 20 cards', gradient: 'from-pink-200 to-violet-300' },
        ]}
        onPick={pick}
      />
    )
  }

  return (
    <div>
      <Hud
        items={[
          { label: 'Pairs', value: `${matched.length}/${LEVELS[level].pairs}`, icon: Sparkles, color: 'bg-pink-100 text-pink-700' },
          { label: 'Moves', value: moves, icon: Footprints },
          { label: 'Time', value: formatTime(seconds), icon: Clock, color: 'bg-sky-100 text-sky-700' },
        ]}
      />
      <div className={`mx-auto grid max-w-3xl gap-2.5 sm:gap-4 ${LEVELS[level].cols}`}>
        {deck.map((card, i) => {
          const isOpen = open.includes(i) || matched.includes(card.face.id)
          const isMatched = matched.includes(card.face.id)
          return (
            <motion.button
              key={card.key}
              onClick={() => flip(i)}
              className="perspective aspect-square w-full"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              whileHover={!isOpen ? { scale: 1.05 } : {}}
              aria-label={isOpen ? card.face.id : 'Hidden card'}
            >
              <motion.div className="preserve-3d relative h-full w-full" animate={{ rotateY: isOpen ? 180 : 0 }} transition={{ duration: 0.45, type: 'spring', stiffness: 200, damping: 20 }}>
                <div className="backface-hidden absolute inset-0 grid place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet-400 to-pink-400 shadow-[0_5px_0_0_#7e22ce] sm:rounded-3xl">
                  <div className="grid h-1/2 w-1/2 place-items-center rounded-full bg-white/25 p-1.5 [&_svg]:h-full [&_svg]:w-full">
                    <Star size={36} color="#fff" />
                  </div>
                </div>
                <div
                  className={`backface-hidden absolute inset-0 grid place-items-center overflow-hidden rounded-2xl ring-4 sm:rounded-3xl ${card.face.bg} ${isMatched ? 'ring-emerald-400' : 'ring-white'}`}
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <motion.div animate={isMatched ? { scale: [1, 1.15, 1] } : {}} transition={{ duration: 0.4 }} className="grid h-full w-full place-items-center p-1 [&_svg]:max-h-full [&_svg]:max-w-full">
                    {card.face.render(72)}
                  </motion.div>
                </div>
              </motion.div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
