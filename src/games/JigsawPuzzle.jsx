import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Eye, EyeOff, Footprints, Puzzle } from 'lucide-react'
import { SCENES } from '../illustrations/scenes'
import { shuffle } from '../utils/helpers'
import { sfx } from '../utils/sound'
import { Hud } from './Hud'
import { useStopwatch, formatTime } from './useTimer'
import Button from '../components/Button'

const SIZES = [
  { n: 3, label: '3 × 3', desc: '9 pieces · Ages 4+' },
  { n: 4, label: '4 × 4', desc: '16 pieces · Ages 7+' },
]

function scramble(count) {
  let order
  do {
    order = shuffle(Array.from({ length: count }, (_, i) => i))
  } while (order.filter((p, i) => p === i).length > Math.floor(count / 4))
  return order
}

function Piece({ scene, index, n }) {
  const S = SCENES[scene].Component
  const w = 300 / n
  const col = index % n
  const row = Math.floor(index / n)
  return (
    <svg viewBox={`${col * w} ${row * w} ${w} ${w}`} className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <S />
    </svg>
  )
}

export default function JigsawPuzzle({ onComplete }) {
  const [scene, setScene] = useState(null)
  const [n, setN] = useState(3)
  const [order, setOrder] = useState([])
  const [selected, setSelected] = useState(null)
  const [moves, setMoves] = useState(0)
  const [peek, setPeek] = useState(false)
  const [solved, setSolved] = useState(false)
  const [seconds] = useStopwatch(!!scene && order.length > 0 && !solved)
  const finished = useRef(false)

  const start = (sceneKey) => {
    setScene(sceneKey)
    setOrder(scramble(n * n))
    setMoves(0)
    setSelected(null)
  }

  const tap = (pos) => {
    if (solved || order[pos] === pos) return
    if (selected === null) {
      sfx.pop()
      setSelected(pos)
      return
    }
    if (selected === pos) {
      setSelected(null)
      return
    }
    const next = [...order]
    ;[next[selected], next[pos]] = [next[pos], next[selected]]
    setOrder(next)
    setSelected(null)
    const nextMoves = moves + 1
    setMoves(nextMoves)
    if (next.every((p, i) => p === i)) {
      const total = n * n
      const score = Math.max(100, total * 70 - Math.max(0, nextMoves - total) * 12 + Math.max(0, total * 10 - seconds) * 2)
      setSolved(true)
      setFinal({ score, message: `You rebuilt “${SCENES[scene].title}” in ${nextMoves} moves and ${formatTime(seconds)}.` })
      return
    }
    if (next[pos] === pos || next[selected] === selected) sfx.correct()
    else sfx.pop()
  }

  const onCompleteRef = useRef(onComplete)
  useEffect(() => {
    onCompleteRef.current = onComplete
  })

  const [final, setFinal] = useState(null)

  // 2) after a short admiring pause, report the result once
  useEffect(() => {
    if (!final) return
    const t = setTimeout(() => {
      if (finished.current) return
      finished.current = true
      onCompleteRef.current(final.score, { title: 'Picture complete!', message: final.message })
    }, 1500)
    return () => clearTimeout(t)
  }, [final])

  if (!scene) {
    return (
      <div className="py-4 text-center">
        <h2 className="text-3xl font-bold">Pick a board size</h2>
        <div className="mt-4 flex justify-center gap-3">
          {SIZES.map((s) => (
            <button
              key={s.n}
              onClick={() => setN(s.n)}
              className={`rounded-2xl px-5 py-3 text-left ring-4 transition ${n === s.n ? 'bg-emerald-400 text-white ring-emerald-200' : 'bg-white ring-violet-100 hover:ring-violet-200'}`}
            >
              <span className="block font-display text-xl font-semibold">{s.label}</span>
              <span className="text-xs font-bold opacity-80">{s.desc}</span>
            </button>
          ))}
        </div>
        <h2 className="mt-10 text-3xl font-bold">Now choose a picture</h2>
        <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-3">
          {Object.entries(SCENES).map(([key, s], i) => (
            <motion.button
              key={key}
              onClick={() => start(key)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, rotate: -1 }}
              className="overflow-hidden rounded-[28px] bg-white shadow-card ring-4 ring-white"
            >
              <svg viewBox="0 0 300 300" className="aspect-square w-full" aria-hidden="true">
                <s.Component />
              </svg>
              <p className="py-3 font-display text-lg font-semibold">{s.title}</p>
            </motion.button>
          ))}
        </div>
      </div>
    )
  }

  const placed = order.filter((p, i) => p === i).length

  return (
    <div className="mx-auto max-w-4xl">
      <Hud
        items={[
          { label: 'Placed', value: `${placed}/${n * n}`, icon: Puzzle, color: 'bg-emerald-100 text-emerald-700' },
          { label: 'Moves', value: moves, icon: Footprints },
          { label: 'Time', value: formatTime(seconds), icon: Clock, color: 'bg-sky-100 text-sky-700' },
        ]}
      />
      <div className="grid items-start gap-6 md:grid-cols-[1fr_220px]">
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className={`grid aspect-square w-full gap-1 rounded-[28px] bg-white p-2 shadow-card ${solved ? 'gap-0' : ''}`} style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {order.map((piece, pos) => {
              const correct = piece === pos
              return (
                <motion.button
                  key={piece}
                  layout
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  onClick={() => tap(pos)}
                  className={`relative aspect-square overflow-hidden ${solved ? 'rounded-none' : 'rounded-xl'} ${selected === pos ? 'z-10 ring-4 ring-pink-500' : correct && !solved ? 'ring-4 ring-emerald-400' : ''}`}
                  animate={selected === pos ? { scale: 1.06 } : { scale: 1 }}
                  aria-label={`Puzzle piece ${piece + 1}${correct ? ', in the right place' : ''}`}
                >
                  <Piece scene={scene} index={piece} n={n} />
                  {correct && !solved && <span className="absolute right-1 top-1 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white" />}
                </motion.button>
              )
            })}
          </div>
          {peek && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pointer-events-none absolute inset-2 overflow-hidden rounded-[22px] ring-4 ring-amber-300">
              <svg viewBox="0 0 300 300" className="h-full w-full" aria-hidden="true">
                {(() => {
                  const S = SCENES[scene].Component
                  return <S />
                })()}
              </svg>
            </motion.div>
          )}
        </div>
        <div className="space-y-3 rounded-3xl bg-violet-50 p-4">
          <p className="font-display text-lg font-semibold">{SCENES[scene].title}</p>
          <p className="text-sm font-semibold text-ink-soft">{selected === null ? 'Tap a piece to pick it up.' : 'Now tap where it should go!'}</p>
          <Button variant="yellow" size="sm" className="w-full" onClick={() => setPeek((p) => !p)}>
            {peek ? <EyeOff size={16} /> : <Eye size={16} />} {peek ? 'Hide picture' : 'Peek at picture'}
          </Button>
          <Button variant="secondary" size="sm" className="w-full" onClick={() => setScene(null)}>
            Choose another picture
          </Button>
        </div>
      </div>
    </div>
  )
}
