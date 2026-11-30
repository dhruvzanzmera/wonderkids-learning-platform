import { lazy } from 'react'

/* Each game is its own chunk, downloaded only when that game is needed. */
const loaders = {
  'memory-match': () => import('./MemoryMatch'),
  'number-quiz': () => import('./NumberQuiz'),
  'word-guess': () => import('./WordGuess'),
  'rock-paper-scissors': () => import('./RockPaperScissors'),
  'color-match': () => import('./ColorMatch'),
  jigsaw: () => import('./JigsawPuzzle'),
}

export const GAME_COMPONENTS = Object.fromEntries(Object.entries(loaders).map(([id, load]) => [id, lazy(load)]))

/* Warm the chunk while the player reads the instructions, so Start is instant. */
export function preloadGame(id) {
  loaders[id]?.()
}
