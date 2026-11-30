import QuizRunner from '../components/QuizRunner'
import { shuffle } from '../utils/helpers'
import { SUBJECTS } from '../data/subjects'

const EXTRA = [
  { q: 'Which animal is known as the King of the Jungle?', options: ['Elephant', 'Lion', 'Tiger', 'Bear'], answer: 1 },
  { q: 'How many legs does a spider have?', options: ['6', '8', '10', '4'], answer: 1 },
  { q: 'What do bees make?', options: ['Milk', 'Honey', 'Butter', 'Juice'], answer: 1 },
  { q: 'Which shape has 4 equal sides?', options: ['Triangle', 'Circle', 'Square', 'Oval'], answer: 2 },
  { q: 'What is frozen water called?', options: ['Steam', 'Ice', 'Cloud', 'Rain'], answer: 1 },
]

// A fresh mix of 8 questions from every subject each time the activity opens.
const POOL = [...EXTRA, ...SUBJECTS.flatMap((s) => s.quiz)]

export default function BrainyQuiz({ onComplete }) {
  const questions = shuffle(POOL).slice(0, 8)
  return (
    <div className="mx-auto max-w-3xl rounded-[28px] bg-white/85 p-5 sm:p-8">
      <QuizRunner
        questions={questions}
        title="Brainy Quiz"
        character="owl"
        onFinish={(correct, total) => {
          const res = onComplete?.()
          return { message: res?.saved ? `Activity complete! +10 stars. You scored ${correct}/${total}.` : `You scored ${correct}/${total}. Log in to save your stars!` }
        }}
      />
    </div>
  )
}
