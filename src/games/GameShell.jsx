import { Suspense, useState } from 'react'
import PageLoader from '../components/PageLoader'
import { Link } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowLeft, CircleQuestionMark, Gamepad2, LayoutDashboard, LogIn, Play, RotateCcw, Star, Trophy } from 'lucide-react'
import { Character } from '../illustrations/characters'
import { Cloud, Medal, Star as StarShape } from '../illustrations/decor'
import Button from '../components/Button'
import Confetti from '../components/Confetti'
import Modal from '../components/Modal'
import { useAuth } from '../context/AuthContext'
import { sfx } from '../utils/sound'

function Instructions({ game }) {
  return (
    <ol className="space-y-3">
      {game.instructions.map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-orange-300 to-pink-400 font-display font-bold text-white">{i + 1}</span>
          <span className="pt-1 font-semibold text-ink">{step}</span>
        </li>
      ))}
    </ol>
  )
}

/*
 * Wraps a game with an intro/instructions screen, a playing toolbar and a
 * celebratory results screen. The game receives `onComplete(score, info)`.
 */
export default function GameShell({ game, children }) {
  const { user, recordGame } = useAuth()
  const [phase, setPhase] = useState('intro')
  const [runId, setRunId] = useState(0)
  const [result, setResult] = useState(null)
  const [help, setHelp] = useState(false)
  const previousBest = user?.progress.games[game.id]?.best
  // 3 stars for a win that matches/beats your best, 2 for a win, 1 for a good try
  const starRating = !result ? 0 : result.won === false ? 1 : result.saved && !result.isNewBest ? 2 : 3

  const start = () => {
    sfx.pop()
    setResult(null)
    setRunId((r) => r + 1)
    setPhase('playing')
  }

  const onComplete = (score, info = {}) => {
    const saved = recordGame(game.id, score, game.title)
    setResult({ score, ...info, ...saved })
    if (info.won !== false) sfx.win()
    setTimeout(() => setPhase('done'), 500)
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link to="/games" className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 font-display font-medium shadow-soft ring-1 ring-violet-100 transition hover:-translate-x-0.5">
          <ArrowLeft size={18} /> All games
        </Link>
        {phase === 'playing' && (
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => setHelp(true)}>
              <CircleQuestionMark size={16} /> How to play
            </Button>
            <Button variant="yellow" size="sm" onClick={start}>
              <RotateCcw size={16} /> Restart
            </Button>
          </div>
        )}
      </div>

      <div className={`relative overflow-hidden rounded-[40px] bg-gradient-to-br ${game.gradient} p-3 shadow-card sm:p-6`}>
        <Cloud size={150} className="pointer-events-none absolute -left-10 top-4 opacity-60" />
        <Cloud size={110} className="pointer-events-none absolute -right-6 bottom-10 opacity-50" />
        <div className="relative min-h-[520px] rounded-[32px] bg-white/95 p-4 sm:p-8">
          <AnimatePresence mode="wait">
            {phase === 'intro' && (
              <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="grid items-center gap-6 md:grid-cols-[auto_1fr] md:gap-8">
                <motion.div className="mx-auto w-[160px] sm:w-[230px]" animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }} transition={{ duration: 3.5, repeat: Infinity }}>
                  <Character name={game.character} size="100%" />
                </motion.div>
                <div>
                  <span className="chip-k mb-3 bg-violet-100 text-violet-600">{game.skill} · Ages {game.ages} · {game.difficulty}</span>
                  <h1 className="text-4xl font-bold sm:text-5xl">{game.title}</h1>
                  <p className="mt-2 text-lg font-semibold text-ink-soft">{game.short}</p>
                  <div className="mt-6 rounded-3xl bg-violet-50/80 p-5">
                    <h2 className="mb-3 flex items-center gap-2 text-xl font-semibold">
                      <CircleQuestionMark size={20} className="text-violet-500" /> How to play
                    </h2>
                    <Instructions game={game} />
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Button size="lg" onClick={start}>
                      <Play size={20} className="fill-white" /> Start game
                    </Button>
                    {previousBest != null && (
                      <span className="chip-k bg-amber-100 px-4 py-2 text-sm text-amber-700">
                        <Trophy size={16} /> Your best: {previousBest}
                      </span>
                    )}
                    {!user && <span className="text-sm font-bold text-ink-soft"><Link to="/login" className="text-pink-500 underline">Log in</Link> to save your scores.</span>}
                  </div>
                </div>
              </motion.div>
            )}

            {phase === 'playing' && (
              <motion.div key={`play-${runId}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Suspense fallback={<PageLoader compact label="Getting the game ready…" />}>{children({ onComplete })}</Suspense>
              </motion.div>
            )}

            {phase === 'done' && result && (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-6 text-center">
                {result.won !== false && <Confetti count={110} />}
                <div className="relative flex items-end gap-2">
                  <motion.div className="absolute left-0 top-0 sm:-left-12" animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}>
                    <StarShape size={32} className="sm:h-9 sm:w-9" />
                  </motion.div>
                  <motion.div className="absolute right-0 top-10 sm:-right-10" animate={{ rotate: -360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
                    <StarShape size={24} color="#ff9ecb" className="sm:h-7 sm:w-7" />
                  </motion.div>
                  <motion.div initial={{ y: 40, scale: 0.6 }} animate={{ y: [0, -14, 0], scale: 1 }} transition={{ y: { repeat: Infinity, duration: 1.6 }, scale: { type: 'spring' } }}>
                    <Character name={game.character} size={170} mood={result.won === false ? 'smile' : 'happy'} />
                  </motion.div>
                  <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.35, type: 'spring', stiffness: 220 }} className="-ml-6 mb-2">
                    <Medal size={92} colors={result.won === false ? ['#c7d2fe', '#a5b4fc'] : ['#ffd166', '#ff9f43']}>
                      <Trophy size={26} />
                    </Medal>
                  </motion.div>
                </div>
                <div className="mt-3 flex gap-1.5" aria-label={`${starRating} out of 3 stars`}>
                  {[0, 1, 2].map((i) => (
                    <motion.span key={i} initial={{ scale: 0, rotate: -120, y: 20 }} animate={{ scale: i === 1 ? 1.25 : 1, rotate: 0, y: i === 1 ? -6 : 0 }} transition={{ delay: 0.5 + i * 0.18, type: 'spring', stiffness: 260, damping: 12 }}>
                      <StarShape size={46} color={i < starRating ? '#ffcd3c' : '#e9e4f5'} face={i < starRating} />
                    </motion.span>
                  ))}
                </div>
                <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{result.title ?? (result.won === false ? 'Good effort!' : 'You did it!')}</h2>
                {result.message && <p className="mt-2 max-w-md text-lg font-semibold text-ink-soft">{result.message}</p>}
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }} className="wk-shine mt-6 rounded-[28px] bg-gradient-to-br from-amber-100 via-pink-100 to-violet-100 px-10 py-5 shadow-soft ring-4 ring-white">
                  <p className="text-sm font-extrabold uppercase tracking-widest text-ink-soft">Score</p>
                  <p className="font-display text-6xl font-bold text-gradient">{result.score}</p>
                </motion.div>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {result.saved ? (
                    <>
                      <span className="chip-k bg-amber-100 px-4 py-2 text-sm text-amber-700">
                        <Star size={16} className="fill-amber-400" /> +{result.earned} stars
                      </span>
                      {result.isNewBest && (
                        <motion.span animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} className="chip-k bg-pink-500 px-4 py-2 text-sm text-white">
                          <Trophy size={16} /> New best score!
                        </motion.span>
                      )}
                      {!result.isNewBest && <span className="chip-k bg-violet-100 px-4 py-2 text-sm text-violet-700">Best: {result.best}</span>}
                    </>
                  ) : (
                    <span className="chip-k bg-sky-100 px-4 py-2 text-sm text-sky-700">Log in to save scores and collect stars</span>
                  )}
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button onClick={start} size="lg">
                    <RotateCcw size={20} /> Play again
                  </Button>
                  <Button to="/games" variant="secondary" size="lg">
                    <Gamepad2 size={20} /> More games
                  </Button>
                  {user ? (
                    <Button to="/dashboard" variant="sky" size="lg">
                      <LayoutDashboard size={20} /> Dashboard
                    </Button>
                  ) : (
                    <Button to="/login" variant="sky" size="lg" state={{ from: `/games/${game.id}` }}>
                      <LogIn size={20} /> Log in
                    </Button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Modal open={help} onClose={() => setHelp(false)} title={`How to play ${game.title}`}>
        <Instructions game={game} />
        <Button className="mt-6 w-full" onClick={() => setHelp(false)}>
          Got it!
        </Button>
      </Modal>
    </div>
    </MotionConfig>
  )
}
