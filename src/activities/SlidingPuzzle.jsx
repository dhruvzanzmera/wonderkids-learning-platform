import { useState } from 'react'
import { motion } from 'framer-motion'
import { Footprints, Shuffle, Trophy } from 'lucide-react'
import Button from '../components/Button'
import Confetti from '../components/Confetti'
import { sfx } from '../utils/sound'

const N = 3
const SOLVED = [1, 2, 3, 4, 5, 6, 7, 8, 0]
const TILE_COLORS = ['', 'from-rose-300 to-pink-400', 'from-orange-300 to-amber-400', 'from-yellow-200 to-amber-300', 'from-lime-300 to-emerald-400', 'from-teal-300 to-cyan-400', 'from-sky-300 to-blue-400', 'from-indigo-300 to-violet-400', 'from-fuchsia-300 to-pink-400']

function neighbours(i) {
  const r = Math.floor(i / N)
  const c = i % N
  return [r > 0 && i - N, r < N - 1 && i + N, c > 0 && i - 1, c < N - 1 && i + 1].filter((x) => x !== false)
}

// Shuffle by making random legal moves, so the puzzle is always solvable.
function scramble() {
  let board = [...SOLVED]
  let blank = 8
  let prev = -1
  for (let k = 0; k < 120; k++) {
    const opts = neighbours(blank).filter((n) => n !== prev)
    const n = opts[Math.floor(Math.random() * opts.length)]
    ;[board[blank], board[n]] = [board[n], board[blank]]
    prev = blank
    blank = n
  }
  if (board.every((v, i) => v === SOLVED[i])) return scramble()
  return board
}

export default function SlidingPuzzle({ onComplete }) {
  const [board, setBoard] = useState(scramble)
  const [moves, setMoves] = useState(0)
  const [won, setWon] = useState(false)
  const [best, setBest] = useState(() => Number(localStorage.getItem('wonderkids:slide-best')) || null)

  const tap = (i) => {
    if (won) return
    const blank = board.indexOf(0)
    if (!neighbours(blank).includes(i)) return
    const next = [...board]
    ;[next[blank], next[i]] = [next[i], next[blank]]
    const nextMoves = moves + 1
    setBoard(next)
    setMoves(nextMoves)
    sfx.pop()
    if (next.every((v, k) => v === SOLVED[k])) {
      setWon(true)
      sfx.win()
      if (!best || nextMoves < best) {
        setBest(nextMoves)
        localStorage.setItem('wonderkids:slide-best', String(nextMoves))
      }
      onComplete?.()
    }
  }

  const reset = () => {
    setBoard(scramble())
    setMoves(0)
    setWon(false)
  }

  return (
    <div className="mx-auto max-w-lg text-center">
      {won && <Confetti />}
      <div className="mb-5 flex justify-center gap-3">
        <span className="chip-k bg-violet-100 px-4 py-2 text-sm text-violet-700"><Footprints size={16} /> Moves: {moves}</span>
        <span className="chip-k bg-amber-100 px-4 py-2 text-sm text-amber-700"><Trophy size={16} /> Best: {best ?? '—'}</span>
      </div>
      <div className="grid aspect-square grid-cols-3 gap-2 rounded-[32px] bg-white p-3 shadow-card">
        {board.map((v) =>
          v === 0 ? (
            <motion.div layout key="blank" className="rounded-2xl bg-violet-50" />
          ) : (
            <motion.button
              layout
              key={v}
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              onClick={() => tap(board.indexOf(v))}
              whileTap={{ scale: 0.94 }}
              className={`grid place-items-center rounded-2xl bg-gradient-to-br ${TILE_COLORS[v]} font-display text-3xl font-bold text-white shadow-[0_6px_0_0_rgba(59,42,90,0.2)] sm:text-5xl`}
            >
              {v}
            </motion.button>
          ),
        )}
      </div>
      <p className="mt-4 font-semibold text-ink-soft">{won ? `Solved in ${moves} moves! Amazing!` : 'Tap a tile next to the empty space to slide it. Put the numbers 1 to 8 in order!'}</p>
      <Button className="mt-4" variant={won ? 'primary' : 'secondary'} onClick={reset}>
        <Shuffle size={18} /> {won ? 'Play again' : 'Shuffle'}
      </Button>
    </div>
  )
}
