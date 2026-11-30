import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, CircleCheck, Lightbulb, Sparkles, Volume2, Square, BookOpen, Brain } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Modal from '../components/Modal'
import Button from '../components/Button'
import QuizRunner from '../components/QuizRunner'
import ProgressBar from '../components/ProgressBar'
import Confetti from '../components/Confetti'
import Icon from '../components/Icon'
import { Character } from '../illustrations/characters'
import { getSubject, SUBJECTS } from '../data/subjects'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { speak, stopSpeaking, sfx } from '../utils/sound'
import NotFound from './NotFound'

export default function SubjectPage() {
  const { subjectId } = useParams()
  const subject = getSubject(subjectId)
  const { user, completeLesson, recordQuiz } = useAuth()
  const toast = useToast()
  const [active, setActive] = useState(null)
  const [speaking, setSpeaking] = useState(false)
  const [celebrate, setCelebrate] = useState(0)

  if (!subject) return <NotFound />

  const done = user?.progress.lessons[subject.id] || []
  const lesson = subject.lessons.find((l) => l.id === active)
  const quizBest = user?.progress.quizzes[subject.id]

  const close = () => {
    stopSpeaking()
    setSpeaking(false)
    setActive(null)
  }

  const readAloud = () => {
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }
    const ok = speak(`${lesson.title}. ${lesson.summary} ${lesson.points.join(' ')} Fun fact: ${lesson.fact}`, { onEnd: () => setSpeaking(false) })
    if (ok) setSpeaking(true)
    else toast.info('Read aloud is not available', 'Your browser does not support speech.')
  }

  const markLearned = () => {
    if (!user) {
      toast.info('Lesson finished!', 'Log in or create an account to save your progress and earn stars.')
      close()
      return
    }
    const res = completeLesson(subject.id, lesson.id, lesson.title)
    if (res.already) toast.info('Already learned!', 'You finished this lesson before. Great revision!')
    else {
      sfx.win()
      setCelebrate((c) => c + 1)
      toast.success('Lesson complete! +20 stars', `You learned “${lesson.title}”.`)
    }
    close()
  }

  const onQuizFinish = (correct, total) => {
    if (!user) return { message: 'Log in to save quiz results and earn stars!' }
    const res = recordQuiz(subject.id, correct, total, subject.title)
    return { message: `+${res.earned} stars added to your collection!` }
  }

  const others = SUBJECTS.filter((s) => s.id !== subject.id).slice(0, 5)

  return (
    <>
      {celebrate > 0 && <Confetti key={celebrate} count={70} />}
      <PageHero eyebrow={`Ages ${subject.ages}`} title={subject.title} subtitle={subject.tagline + '. Tap a lesson card to start learning!'} character={subject.character} gradient={subject.gradient}>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/learn" className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-2 font-display font-medium transition hover:bg-white">
            <ArrowLeft size={18} /> All subjects
          </Link>
          {user && (
            <div className="w-56 rounded-2xl bg-white/80 px-4 py-2">
              <div className="flex justify-between text-xs font-extrabold">
                <span>{done.length}/{subject.lessons.length} lessons</span>
                {quizBest && <span>Quiz best {quizBest.best}/{quizBest.total}</span>}
              </div>
              <ProgressBar value={(done.length / subject.lessons.length) * 100} height="h-2" className="mt-1" />
            </div>
          )}
        </div>
      </PageHero>

      <section className="container-k mt-12">
        <h2 className="mb-6 flex items-center gap-2 text-3xl font-semibold">
          <BookOpen className="text-pink-500" /> Lessons
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {subject.lessons.map((l, i) => {
            const isDone = done.includes(l.id)
            return (
              <Reveal key={l.id} delay={i * 0.06}>
                <motion.button
                  onClick={() => setActive(l.id)}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex h-full w-full flex-col rounded-[28px] bg-white p-5 text-left shadow-card ring-4 ${isDone ? 'ring-emerald-200' : 'ring-white'}`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className={`grid h-11 w-11 place-items-center rounded-2xl font-display text-lg font-bold ${subject.soft}`}>{i + 1}</span>
                    {isDone ? (
                      <span className="chip-k bg-emerald-100 text-emerald-700"><CircleCheck size={12} /> Learned</span>
                    ) : (
                      <span className="chip-k bg-amber-100 text-amber-700">+20 stars</span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold">{l.title}</h3>
                  <p className="mt-1 flex-1 text-sm font-semibold text-ink-soft">{l.summary}</p>
                  <span className="mt-4 font-display text-sm font-semibold text-pink-500">{isDone ? 'Read again →' : 'Start lesson →'}</span>
                </motion.button>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="container-k mt-16">
        <Reveal className="grid gap-8 rounded-[40px] bg-white p-6 shadow-card sm:p-10 lg:grid-cols-[260px_1fr]">
          <div className="text-center lg:text-left">
            <span className={`mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl text-white lg:mx-0 ${subject.accent}`}>
              <Brain size={26} />
            </span>
            <h2 className="text-3xl font-semibold">{subject.title} Quiz</h2>
            <p className="mt-2 font-semibold text-ink-soft">Five questions. Earn 10 stars for every right answer!</p>
            <div className="mx-auto mt-4 w-fit lg:mx-0">
              <Character name={subject.character} size={150} />
            </div>
          </div>
          <QuizRunner key={subject.id} questions={subject.quiz} title={subject.title} character={subject.character} onFinish={onQuizFinish} />
        </Reveal>
      </section>

      <section className="container-k mt-16">
        <h2 className="mb-5 text-2xl font-semibold">Explore another world</h2>
        <div className="flex flex-wrap gap-3">
          {others.map((s) => (
            <Link key={s.id} to={`/learn/${s.id}`} className={`flex items-center gap-2 rounded-2xl bg-gradient-to-br ${s.gradient} px-4 py-3 font-display font-medium shadow-soft transition hover:-translate-y-1`}>
              <Icon name={s.icon} size={18} /> {s.title}
            </Link>
          ))}
        </div>
      </section>

      <Modal open={!!lesson} onClose={close} title={lesson?.title} maxWidth="max-w-2xl">
        {lesson && (
          <div>
            <div className={`relative mb-5 flex items-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-br ${subject.gradient} p-5`}>
              <Character name={subject.character} size={96} />
              <p className="font-display text-xl font-medium">{lesson.summary}</p>
            </div>
            <ul className="space-y-3">
              {lesson.points.map((p, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1 }} className="flex gap-3 rounded-2xl bg-violet-50/70 p-3">
                  <Sparkles size={20} className="mt-0.5 shrink-0 text-pink-500" />
                  <span className="font-semibold">{p}</span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-4 flex gap-3 rounded-2xl bg-amber-50 p-4 ring-2 ring-amber-100">
              <Lightbulb className="shrink-0 text-amber-500" />
              <p className="font-semibold"><span className="font-extrabold text-amber-700">Fun fact: </span>{lesson.fact}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={markLearned} variant="green">
                <CircleCheck size={18} /> I learned this!
              </Button>
              <Button onClick={readAloud} variant="secondary">
                {speaking ? <Square size={16} /> : <Volume2 size={18} />} {speaking ? 'Stop reading' : 'Read aloud'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
