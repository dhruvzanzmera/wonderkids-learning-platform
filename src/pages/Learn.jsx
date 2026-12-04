import { Link } from 'react-router-dom'
import { GraduationCap, Lightbulb, Target, Trophy } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProgressRing from '../components/ProgressRing'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProgressBar from '../components/ProgressBar'
import Button from '../components/Button'
import { SubjectCard } from '../components/Cards'
import { SUBJECTS, TOTAL_LESSONS } from '../data/subjects'
import { useAuth } from '../context/AuthContext'
import { countLessons } from '../data/achievements'

export default function Learn() {
  const { user } = useAuth()
  const done = user ? countLessons(user.progress) : 0
  return (
    <>
      <PageHero
        eyebrow="Learning worlds"
        title={<>Learn something <span className="text-gradient">wonderful</span> today</>}
        subtitle="Short, colorful lessons in Maths, Science, English, Animals, Geography and General Knowledge — each with a fun quiz at the end."
        character="girl"
        bubble={[ 'Hi! I’m Lily. Let’s learn!', 'Tap a subject to begin!', 'Every lesson earns 20 stars!' ]}
        gradient="from-sky-200 via-violet-100 to-pink-200"
      >
        {user ? (
          <div className="max-w-md rounded-3xl bg-white/80 p-4 shadow-soft">
            <div className="mb-2 flex justify-between text-sm font-extrabold">
              <span>Your learning journey</span>
              <span>{done}/{TOTAL_LESSONS} lessons</span>
            </div>
            <ProgressBar value={(done / TOTAL_LESSONS) * 100} color="from-violet-400 via-pink-500 to-orange-400" />
          </div>
        ) : (
          <Button to="/register" variant="secondary">
            <Trophy size={18} /> Sign up to track progress
          </Button>
        )}
      </PageHero>

      <section className="container-k mt-12">
        <Reveal className="relative overflow-hidden rounded-[36px] bg-white p-6 shadow-card ring-1 ring-white sm:p-8">
          <div className="wk-blob pointer-events-none absolute -right-16 -top-16 h-56 w-56 bg-violet-100" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-5 sm:text-left">
              <ProgressRing value={(done / TOTAL_LESSONS) * 100} size={132} stroke={13} from="#a78bfa" to="#ec4899">
                <span>
                  <span className="block font-display text-3xl font-bold leading-none">{done}</span>
                  <span className="text-xs font-extrabold text-ink-soft">of {TOTAL_LESSONS}</span>
                </span>
              </ProgressRing>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-pink-500">My learning dashboard</p>
                <h2 className="text-2xl font-semibold sm:text-3xl">{user ? `${user.name.split(' ')[0]}’s journey` : 'Your journey starts here'}</h2>
                <p className="mt-1 max-w-xs text-sm font-semibold text-ink-soft">
                  {user ? (done ? 'Wonderful progress! Pick up where you left off below.' : 'Choose any world below to finish your first lesson.') : 'Create a free account to save lessons and see your progress grow.'}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
              {SUBJECTS.map((s) => {
                const n = user ? (user.progress.lessons[s.id] || []).length : 0
                return (
                  <Link key={s.id} to={`/learn/${s.id}`} className="group flex flex-col items-center gap-2 rounded-3xl p-2 text-center transition hover:bg-violet-50">
                    <ProgressRing value={(n / s.lessons.length) * 100} size={70} stroke={7}>
                      <span className={`grid h-11 w-11 place-items-center rounded-full text-white transition group-hover:scale-110 ${s.accent}`}>
                        <Icon name={s.icon} size={20} />
                      </span>
                    </ProgressRing>
                    <span className="text-xs font-extrabold leading-tight">{s.title}</span>
                    <span className="text-[11px] font-bold text-ink-soft">{n}/{s.lessons.length}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-k mt-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06} className="h-full">
              <SubjectCard subject={s} progress={user ? (user.progress.lessons[s.id] || []).length : null} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-k mt-24">
        <SectionHeading eyebrow="How it works" title="Three tiny steps to big learning" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Lightbulb, title: 'Read a lesson', text: 'Each lesson takes about two minutes and has a fun fact to share at dinner.', c: 'bg-amber-100 text-amber-600' },
            { icon: GraduationCap, title: 'Mark it learned', text: 'Tap “I learned this!” to collect 20 stars and fill up your progress bar.', c: 'bg-violet-100 text-violet-600' },
            { icon: Target, title: 'Take the quiz', text: 'Answer five friendly questions. Get them all right to unlock the Quiz Whiz badge!', c: 'bg-pink-100 text-pink-600' },
          ].map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1} className="h-full rounded-[32px] bg-white p-7 shadow-card">
              <span className={`mb-4 grid h-14 w-14 place-items-center rounded-2xl ${s.c}`}>
                <s.icon size={26} />
              </span>
              <p className="font-display text-sm font-semibold text-pink-500">Step {i + 1}</p>
              <h3 className="text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 font-semibold text-ink-soft">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
