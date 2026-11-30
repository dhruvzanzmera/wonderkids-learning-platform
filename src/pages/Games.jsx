import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Trophy, Gamepad2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { GameCard } from '../components/Cards'
import Button from '../components/Button'
import { GAMES } from '../data/games'
import { useAuth } from '../context/AuthContext'
import { Character } from '../illustrations/characters'

const LEVELS = ['All', 'Easy', 'Medium', 'Hard']

export default function Games() {
  const { user } = useAuth()
  const [level, setLevel] = useState('All')
  const [query, setQuery] = useState('')

  const list = useMemo(
    () =>
      GAMES.filter((g) => (level === 'All' || g.difficulty === level) && (g.title + g.skill + g.short).toLowerCase().includes(query.trim().toLowerCase())),
    [level, query],
  )

  const played = user ? Object.keys(user.progress.games).length : 0

  return (
    <>
      <PageHero
        eyebrow="Games library"
        title={<>Let’s <span className="text-gradient">play</span> and grow!</>}
        subtitle="Six brain-boosting games for memory, maths, spelling, colors, strategy and problem solving."
        character="dino"
        bubble={[ 'Rawr! Let’s play!', 'The Jigsaw is my favourite!', 'Beat your best score!' ]}
        gradient="from-amber-200 via-pink-100 to-violet-200"
      >
        {user ? (
          <p className="chip-k bg-white/80 px-4 py-2 text-sm">
            <Trophy size={16} className="text-amber-500" /> You have played {played} of {GAMES.length} games
          </p>
        ) : (
          <Button to="/login" variant="secondary" size="sm">Log in to save scores</Button>
        )}
      </PageHero>

      <section className="container-k mt-12">
        <Reveal className="mb-8 flex flex-col gap-4 rounded-[28px] bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`relative rounded-2xl px-4 py-2 font-display font-medium transition ${level === l ? 'text-white' : 'text-ink hover:bg-violet-50'}`}
              >
                {level === l && <motion.span layoutId="game-filter" className="absolute inset-0 -z-0 rounded-2xl bg-gradient-to-r from-orange-400 to-pink-500" />}
                <span className="relative">{l}</span>
              </button>
            ))}
          </div>
          <label className="relative block sm:w-72">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search games..." className="input-k pl-11" aria-label="Search games" />
          </label>
        </Reveal>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((g) => (
              <motion.div key={g.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <GameCard game={g} best={user?.progress.games[g.id]?.best} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <Character name="owl" size={140} />
            <p className="mt-4 font-display text-2xl">No games found</p>
            <Button className="mt-4" variant="secondary" onClick={() => { setQuery(''); setLevel('All') }}>
              <Gamepad2 size={18} /> Show all games
            </Button>
          </div>
        )}
      </section>
    </>
  )
}
