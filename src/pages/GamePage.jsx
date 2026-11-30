import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import GameShell from '../games/GameShell'
import { GAME_COMPONENTS, preloadGame } from '../games'
import { getGame, GAMES } from '../data/games'
import { GameCard } from '../components/Cards'
import { useAuth } from '../context/AuthContext'
import NotFound from './NotFound'

export default function GamePage() {
  const { gameId } = useParams()
  const { user } = useAuth()
  const game = getGame(gameId)
  const Game = GAME_COMPONENTS[gameId]
  useEffect(() => {
    preloadGame(gameId)
  }, [gameId])
  if (!game || !Game) return <NotFound />
  const more = GAMES.filter((g) => g.id !== gameId).slice(0, 3)
  return (
    <>
      <section className="container-k pt-6">
        <GameShell key={gameId} game={game}>
          {({ onComplete }) => <Game onComplete={onComplete} />}
        </GameShell>
      </section>
      <section className="container-k mt-16">
        <h2 className="mb-6 text-3xl font-semibold">More games to try</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((g) => (
            <GameCard key={g.id} game={g} best={user?.progress.games[g.id]?.best} />
          ))}
        </div>
      </section>
    </>
  )
}
