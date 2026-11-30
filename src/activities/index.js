import { lazy } from 'react'

/* Each activity is its own chunk, downloaded only when it is opened. */
export const ACTIVITY_COMPONENTS = {
  drawing: lazy(() => import('./DrawingStudio')),
  coloring: lazy(() => import('./ColoringBook')),
  'brain-quiz': lazy(() => import('./BrainyQuiz')),
  'slide-puzzle': lazy(() => import('./SlidingPuzzle')),
  'story-maker': lazy(() => import('./StoryMaker')),
  music: lazy(() => import('./Xylophone')),
}
