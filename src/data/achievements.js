export const ACHIEVEMENTS = [
  {
    id: 'first-game',
    title: 'First Play',
    description: 'Play your very first game.',
    icon: 'Gamepad2',
    color: 'from-sky-300 to-blue-400',
    test: (p) => Object.keys(p.games).length >= 1,
  },
  {
    id: 'game-champ',
    title: 'Game Champion',
    description: 'Play all six WonderKids games.',
    icon: 'Crown',
    color: 'from-amber-300 to-orange-400',
    test: (p) => Object.keys(p.games).length >= 6,
  },
  {
    id: 'first-lesson',
    title: 'Curious Mind',
    description: 'Finish your first lesson.',
    icon: 'Lightbulb',
    color: 'from-yellow-200 to-amber-400',
    test: (p) => countLessons(p) >= 1,
  },
  {
    id: 'super-learner',
    title: 'Super Learner',
    description: 'Finish 10 lessons.',
    icon: 'GraduationCap',
    color: 'from-violet-300 to-purple-500',
    test: (p) => countLessons(p) >= 10,
  },
  {
    id: 'explorer',
    title: 'World Explorer',
    description: 'Finish a lesson in all six subjects.',
    icon: 'Globe',
    color: 'from-emerald-300 to-teal-500',
    test: (p) => Object.values(p.lessons).filter((l) => l.length > 0).length >= 6,
  },
  {
    id: 'quiz-whiz',
    title: 'Quiz Whiz',
    description: 'Get a perfect score on a subject quiz.',
    icon: 'Brain',
    color: 'from-pink-300 to-rose-400',
    test: (p) => Object.values(p.quizzes).some((q) => q.best === q.total && q.total > 0),
  },
  {
    id: 'bookworm',
    title: 'Bookworm',
    description: 'Read 3 stories to the very end.',
    icon: 'BookOpen',
    color: 'from-orange-200 to-pink-400',
    test: (p) => p.stories.length >= 3,
  },
  {
    id: 'artist',
    title: 'Little Artist',
    description: 'Complete 3 creative activities.',
    icon: 'Palette',
    color: 'from-fuchsia-300 to-pink-500',
    test: (p) => Object.values(p.activities).reduce((a, b) => a + b, 0) >= 3,
  },
  {
    id: 'star-500',
    title: 'Star Collector',
    description: 'Collect 500 stars.',
    icon: 'Star',
    color: 'from-yellow-300 to-orange-400',
    test: (p) => p.points >= 500,
  },
  {
    id: 'star-2000',
    title: 'Galaxy Hero',
    description: 'Collect 2,000 stars.',
    icon: 'Rocket',
    color: 'from-indigo-300 to-violet-500',
    test: (p) => p.points >= 2000,
  },
]

export function countLessons(p) {
  return Object.values(p.lessons).reduce((sum, l) => sum + l.length, 0)
}

export const LEVELS = [
  { min: 0, title: 'Little Sprout' },
  { min: 150, title: 'Busy Bee' },
  { min: 400, title: 'Bright Spark' },
  { min: 800, title: 'Clever Comet' },
  { min: 1400, title: 'Wonder Wizard' },
  { min: 2200, title: 'Star Captain' },
  { min: 3500, title: 'Galaxy Genius' },
]

export function levelInfo(points = 0) {
  let idx = 0
  LEVELS.forEach((l, i) => {
    if (points >= l.min) idx = i
  })
  const current = LEVELS[idx]
  const next = LEVELS[idx + 1]
  const pct = next ? Math.round(((points - current.min) / (next.min - current.min)) * 100) : 100
  return { level: idx + 1, title: current.title, next, pct, toNext: next ? next.min - points : 0 }
}
