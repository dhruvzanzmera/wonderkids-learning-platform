import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Flame, User } from 'lucide-react'
import { Bear } from '../illustrations/characters'
import { RockBuddy, PaperBuddy, ScissorsBuddy } from '../illustrations/decor'
import { pick } from '../utils/helpers'
import { sfx } from '../utils/sound'
import { Hud } from './Hud'

const MOVES = {
  rock: { label: 'Rock', C: RockBuddy, beats: 'scissors', color: 'from-stone-200 to-stone-300' },
  paper: { label: 'Paper', C: PaperBuddy, beats: 'rock', color: 'from-sky-100 to-blue-200' },
  scissors: { label: 'Scissors', C: ScissorsBuddy, beats: 'paper', color: 'from-pink-100 to-rose-200' },
}
const TARGET = 5

const BEAR_LINES = {
  win: ['Grr-eat move!', 'You got me!', 'Wow, you are good!'],
  lose: ['Ha! Bear wins this one!', 'My paws are quick!', 'Hehe, try again!'],
  draw: ['Great minds think alike!', 'Snap! Same move!', 'A tie! Again!'],
}

export default function RockPaperScissors({ onComplete }) {
  const [you, setYou] = useState(0)
  const [bear, setBear] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [phase, setPhase] = useState('choose') // choose | shake | reveal
  const [round, setRound] = useState(null)
  const [history, setHistory] = useState([])
  const done = useRef(false)

  const play = (move) => {
    if (phase !== 'choose' || done.current) return
    sfx.pop()
    const bearMove = pick(Object.keys(MOVES))
    const outcome = move === bearMove ? 'draw' : MOVES[move].beats === bearMove ? 'win' : 'lose'
    setRound({ move, bearMove, outcome, line: pick(BEAR_LINES[outcome]) })
    setPhase('shake')
    setTimeout(() => {
      setPhase('reveal')
      const nextYou = you + (outcome === 'win' ? 1 : 0)
      const nextBear = bear + (outcome === 'lose' ? 1 : 0)
      const nextStreak = outcome === 'win' ? streak + 1 : 0
      const nextBest = Math.max(bestStreak, nextStreak)
      if (outcome === 'win') sfx.correct()
      else if (outcome === 'lose') sfx.wrong()
      setYou(nextYou)
      setBear(nextBear)
      setStreak(nextStreak)
      setBestStreak(nextBest)
      setHistory((h) => [outcome, ...h].slice(0, 12))
      if (nextYou >= TARGET || nextBear >= TARGET) {
        done.current = true
        const won = nextYou >= TARGET
        const score = nextYou * 100 + (won ? 300 : 0) + nextBest * 25 - nextBear * 20
        setTimeout(
          () =>
            onComplete(Math.max(20, score), {
              won,
              title: won ? 'You beat Bruno!' : 'Bruno wins this time!',
              message: `Final score ${nextYou} – ${nextBear}. Longest win streak: ${nextBest}.`,
            }),
          1200,
        )
      } else {
        setTimeout(() => setPhase('choose'), 1400)
      }
    }, 1100)
  }

  const renderHand = (move, side) => {
    const M = move ? MOVES[move] : null
    return (
      <div className={`grid h-28 w-28 place-items-center rounded-[28px] bg-gradient-to-br ${M ? M.color : 'from-violet-100 to-violet-200'} ring-4 ring-white sm:h-44 sm:w-44 sm:rounded-[36px] [&_svg]:h-20 [&_svg]:w-20 sm:[&_svg]:h-28 sm:[&_svg]:w-28`}>
        {phase === 'shake' ? (
          <motion.div animate={{ y: [0, -20, 0, -20, 0, -20, 0] }} transition={{ duration: 1 }}>
            <RockBuddy size={110} style={{ transform: side === 'right' ? 'scaleX(-1)' : undefined }} />
          </motion.div>
        ) : M ? (
          <motion.div initial={{ scale: 0, rotate: side === 'left' ? -60 : 60 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring' }}>
            <M.C size={120} />
          </motion.div>
        ) : (
          <span className="font-display text-5xl font-bold text-violet-300 sm:text-6xl">?</span>
        )}
      </div>
    )
  }

  const showMoves = phase === 'reveal' && round

  return (
    <div className="mx-auto max-w-4xl text-center">
      <Hud
        items={[
          { label: 'You', value: you, icon: User, color: 'bg-pink-100 text-pink-700' },
          { label: 'Bruno', value: bear, color: 'bg-orange-100 text-orange-700' },
          { label: 'Streak', value: streak, icon: Flame, color: 'bg-rose-100 text-rose-700' },
        ]}
      />
      <p className="mb-4 font-bold text-ink-soft">First to {TARGET} wins the match!</p>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
        <div className="flex flex-col items-center gap-2">
          <span className="font-display text-lg sm:text-xl">You</span>
          {renderHand(showMoves ? round.move : null, "left")}
        </div>
        <div className="font-display text-2xl font-bold text-pink-400 sm:text-4xl">
          <AnimatePresence mode="wait">
            {phase === 'shake' ? (
              <motion.span key="shake" initial={{ scale: 0 }} animate={{ scale: [0.6, 1.15, 1] }} exit={{ scale: 0 }} className="block max-w-[90px] text-sm leading-tight sm:max-w-none sm:text-2xl">
                Rock… Paper… Scissors!
              </motion.span>
            ) : (
              <motion.span key="vs" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                VS
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="flex items-center gap-1.5 font-display text-lg sm:gap-2 sm:text-xl">
            <Bear size={32} /> Bruno
          </span>
          {renderHand(showMoves ? round.bearMove : null, "right")}
        </div>
      </div>

      <div className="mt-6 min-h-16">
        <AnimatePresence mode="wait">
          {showMoves && (
            <motion.div key={history.length} initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}>
              <p className={`font-display text-3xl font-bold ${round.outcome === 'win' ? 'text-emerald-500' : round.outcome === 'lose' ? 'text-rose-500' : 'text-sky-500'}`}>
                {round.outcome === 'win' ? 'You win this round!' : round.outcome === 'lose' ? 'Bruno wins this round!' : 'It’s a draw!'}
              </p>
              <p className="font-bold text-ink-soft">Bruno says: “{round.line}”</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2 sm:flex sm:max-w-none sm:justify-center sm:gap-5">
        {Object.entries(MOVES).map(([key, m]) => (
          <motion.button
            key={key}
            onClick={() => play(key)}
            disabled={phase !== 'choose'}
            whileHover={{ y: -8, rotate: -3 }}
            whileTap={{ scale: 0.9 }}
            className={`flex w-full flex-col items-center rounded-[24px] bg-gradient-to-br ${m.color} p-2.5 shadow-[0_6px_0_0_rgba(59,42,90,0.15)] ring-4 ring-white transition disabled:opacity-50 sm:w-36 sm:rounded-[28px] sm:p-3 [&_svg]:h-14 [&_svg]:w-14 sm:[&_svg]:h-20 sm:[&_svg]:w-20`}
          >
            <m.C size={84} />
            <span className="font-display text-base font-semibold sm:text-lg">{m.label}</span>
          </motion.button>
        ))}
      </div>

      {history.length > 0 && (
        <div className="mt-6 flex justify-center gap-1.5">
          {history.map((h, i) => (
            <span key={i} className={`h-3 w-3 rounded-full ${h === 'win' ? 'bg-emerald-400' : h === 'lose' ? 'bg-rose-400' : 'bg-sky-300'}`} title={h} />
          ))}
        </div>
      )}
    </div>
  )
}
