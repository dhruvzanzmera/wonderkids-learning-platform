import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, BookOpen, Gamepad2, GraduationCap, Lock, LogOut, Palette, Play, Settings, Star, Trophy, Sparkles, Clock, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { Cloud, Medal, Landscape, Star as StarShape } from '../illustrations/decor'
import ProgressRing from '../components/ProgressRing'
import CountUp from '../components/CountUp'
import { Character } from '../illustrations/characters'
import { SUBJECTS, TOTAL_LESSONS } from '../data/subjects'
import { GAMES } from '../data/games'
import { STORIES } from '../data/stories'
import { ACHIEVEMENTS, countLessons, levelInfo } from '../data/achievements'
import { greeting, timeAgo, formatDate } from '../utils/helpers'

const MEDAL_COLORS = [['#ffd166', '#ff9f43'], ['#a5f3fc', '#38bdf8'], ['#fbcfe8', '#f472b6'], ['#bbf7d0', '#34d399'], ['#ddd6fe', '#a78bfa']]

const LOG_ICON = { game: Gamepad2, lesson: GraduationCap, quiz: Trophy, story: BookOpen, activity: Palette, welcome: Sparkles }

export default function Dashboard() {
  const { user, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const p = user.progress
  const lvl = levelInfo(p.points)
  const lessons = countLessons(p)
  const plays = Object.values(p.games).reduce((n, g) => n + g.plays, 0)
  const activities = Object.values(p.activities).reduce((a, b) => a + b, 0)

  const nextLesson = (() => {
    for (const s of SUBJECTS) {
      const l = s.lessons.find((x) => !(p.lessons[s.id] || []).includes(x.id))
      if (l) return { subject: s, lesson: l }
    }
    return null
  })()
  const nextStory = STORIES.find((s) => !p.stories.includes(s.id))

  const handleLogout = () => {
    logout()
    toast.info('Bye for now!', 'Come back soon for more adventures.')
    navigate('/')
  }

  const stats = [
    { label: 'Stars', value: p.points, icon: Star, c: 'from-amber-200 to-yellow-300', ic: 'text-amber-600' },
    { label: 'Games played', value: plays, icon: Gamepad2, c: 'from-pink-200 to-rose-300', ic: 'text-pink-600' },
    { label: 'Lessons done', value: `${lessons}/${TOTAL_LESSONS}`, icon: GraduationCap, c: 'from-sky-200 to-indigo-300', ic: 'text-indigo-600' },
    { label: 'Stories read', value: `${p.stories.length}/${STORIES.length}`, icon: BookOpen, c: 'from-emerald-200 to-teal-300', ic: 'text-emerald-700' },
    { label: 'Activities', value: activities, icon: Palette, c: 'from-fuchsia-200 to-violet-300', ic: 'text-violet-700' },
  ]

  return (
    <div className="container-k pt-6">
      {/* Welcome banner */}
      <section className="relative overflow-hidden rounded-[44px] bg-gradient-to-br from-violet-300 via-pink-200 to-amber-200 bg-animated p-6 pb-16 shadow-card ring-1 ring-white sm:p-10 sm:pb-20">
        <div className="wk-dots-light pointer-events-none absolute inset-0" />
        <Landscape className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-80" />
        <Cloud size={170} className="absolute -left-8 top-4 opacity-70" />
        <Cloud size={120} className="absolute bottom-2 right-1/4 opacity-50" />
        <motion.div className="absolute right-8 top-6" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
          <StarShape size={40} color="#fff" />
        </motion.div>
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
          <motion.div initial={{ scale: 0.6, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring' }}>
            <ProgressRing value={lvl.pct} size={156} stroke={10} from="#ffd166" to="#ec4899" track="rgba(255,255,255,0.6)">
              <Avatar user={user} size={124} />
            </ProgressRing>
            <span className="relative -mt-5 flex justify-center">
              <span className="chip-k bg-ink px-3 py-1 text-white shadow-soft">LV {lvl.level}</span>
            </span>
          </motion.div>
          <div className="flex-1">
            <p className="font-display text-lg text-ink-soft">{greeting()},</p>
            <h1 className="text-4xl font-bold sm:text-5xl">{user.name}!</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="chip-k bg-white/90 px-3 py-1.5 text-sm text-violet-700"><Award size={14} /> Level {lvl.level} · {lvl.title}</span>
              <span className="chip-k bg-white/90 px-3 py-1.5 text-sm text-amber-700"><Star size={14} className="fill-amber-400" /> {p.points} stars</span>
              <span className="chip-k bg-white/90 px-3 py-1.5 text-sm text-ink-soft"><Clock size={14} /> Member since {formatDate(user.createdAt)}</span>
            </div>
            <div className="mt-4 max-w-md">
              <ProgressBar value={lvl.pct} height="h-4" color="from-amber-400 via-pink-500 to-violet-500" />
              <p className="mt-1 text-sm font-bold text-ink-soft">{lvl.next ? `${lvl.toNext} stars to reach “${lvl.next.title}”` : 'You reached the highest level! Amazing!'}</p>
            </div>
          </div>
          <div className="flex gap-2 md:flex-col">
            <Button to="/profile" variant="secondary" size="sm"><Settings size={16} /> Edit profile</Button>
            <Button variant="danger" size="sm" onClick={handleLogout}><LogOut size={16} /> Log out</Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <motion.div whileHover={{ y: -4 }} className={`rounded-[28px] bg-gradient-to-br ${s.c} p-5 shadow-soft`}>
              <s.icon size={26} className={s.ic} />
              <p className="mt-3 font-display text-3xl font-bold">
                {typeof s.value === 'number' ? (
                  <CountUp value={s.value} />
                ) : (
                  <>
                    <CountUp value={String(s.value).split('/')[0]} />
                    <span className="text-xl opacity-60">/{String(s.value).split('/')[1]}</span>
                  </>
                )}
              </p>
              <p className="text-sm font-extrabold text-ink-soft">{s.label}</p>
            </motion.div>
          </Reveal>
        ))}
      </section>

      {/* Continue */}
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {nextLesson ? (
          <Link to={`/learn/${nextLesson.subject.id}`} className="group flex items-center gap-4 rounded-[28px] bg-white p-5 shadow-soft transition hover:-translate-y-1">
            <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${nextLesson.subject.gradient}`}>
              <Character name={nextLesson.subject.character} size={56} />
            </span>
            <span className="flex-1">
              <span className="text-xs font-extrabold uppercase text-pink-500">Up next · {nextLesson.subject.title}</span>
              <span className="block font-display text-xl font-semibold">{nextLesson.lesson.title}</span>
            </span>
            <ArrowRight className="text-ink-soft transition group-hover:translate-x-1" />
          </Link>
        ) : (
          <div className="rounded-[28px] bg-white p-5 font-display text-xl shadow-soft">You finished every lesson. Incredible!</div>
        )}
        {nextStory ? (
          <Link to={`/stories/${nextStory.id}`} className="group flex items-center gap-4 rounded-[28px] bg-white p-5 shadow-soft transition hover:-translate-y-1">
            <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${nextStory.gradient}`}>
              <Character name={nextStory.character} size={56} />
            </span>
            <span className="flex-1">
              <span className="text-xs font-extrabold uppercase text-pink-500">Story to read</span>
              <span className="block font-display text-xl font-semibold">{nextStory.title}</span>
            </span>
            <ArrowRight className="text-ink-soft transition group-hover:translate-x-1" />
          </Link>
        ) : (
          <div className="rounded-[28px] bg-white p-5 font-display text-xl shadow-soft">You read every story. Bookworm power!</div>
        )}
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Learning progress */}
        <Reveal className="rounded-[32px] bg-white p-6 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-2xl font-semibold"><GraduationCap className="text-indigo-500" /> Learning progress</h2>
            <Link to="/learn" className="text-sm font-extrabold text-pink-500 hover:underline">Go to Learn</Link>
          </div>
          <div className="space-y-4">
            {SUBJECTS.map((s) => {
              const done = (p.lessons[s.id] || []).length
              const quiz = p.quizzes[s.id]
              return (
                <Link key={s.id} to={`/learn/${s.id}`} className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-violet-50">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white ${s.accent}`}>
                    <Icon name={s.icon} size={20} />
                  </span>
                  <div className="flex-1">
                    <div className="mb-1 flex justify-between text-sm font-extrabold">
                      <span>{s.title}</span>
                      <span className="text-ink-soft">{done}/{s.lessons.length}{quiz ? ` · quiz ${quiz.best}/${quiz.total}` : ''}</span>
                    </div>
                    <ProgressBar value={(done / s.lessons.length) * 100} height="h-2.5" />
                  </div>
                </Link>
              )
            })}
          </div>
        </Reveal>

        {/* Recent activity */}
        <Reveal className="rounded-[32px] bg-white p-6 shadow-card">
          <h2 className="mb-5 flex items-center gap-2 text-2xl font-semibold"><Clock className="text-pink-500" /> Recent activity</h2>
          {p.log.length === 0 ? (
            <p className="font-semibold text-ink-soft">Nothing yet — go play a game or read a story!</p>
          ) : (
            <ul className="wk-scroll max-h-[380px] space-y-3 overflow-y-auto pr-1">
              {p.log.slice(0, 12).map((l) => {
                const I = LOG_ICON[l.type] ?? Sparkles
                return (
                  <li key={l.id} className="flex items-center gap-3 rounded-2xl bg-violet-50/60 p-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-violet-500"><I size={18} /></span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{l.text}</p>
                      <p className="text-xs font-semibold text-ink-soft">{timeAgo(l.at)}</p>
                    </div>
                    {l.points > 0 && <span className="chip-k bg-amber-100 text-amber-700">+{l.points}</span>}
                  </li>
                )
              })}
            </ul>
          )}
        </Reveal>
      </div>

      {/* Game scores */}
      <Reveal className="mt-8 rounded-[32px] bg-white p-6 shadow-card">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-2xl font-semibold"><Gamepad2 className="text-pink-500" /> My game scores</h2>
          <Link to="/games" className="text-sm font-extrabold text-pink-500 hover:underline">All games</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((g) => {
            const s = p.games[g.id]
            return (
              <div key={g.id} className={`flex items-center gap-3 rounded-3xl bg-gradient-to-br ${g.gradient} p-4`}>
                <Character name={g.character} size={56} />
                <div className="flex-1">
                  <p className="font-display text-lg font-semibold leading-tight">{g.title}</p>
                  <p className="text-xs font-extrabold text-ink-soft">{s ? `Best ${s.best} · Played ${s.plays}×` : 'Not played yet'}</p>
                </div>
                <Link to={`/games/${g.id}`} className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-pink-500 shadow-soft transition hover:scale-110" aria-label={`Play ${g.title}`}>
                  <Play size={18} className="fill-pink-500" />
                </Link>
              </div>
            )
          })}
        </div>
      </Reveal>

      {/* Achievements */}
      <Reveal className="mt-8 rounded-[32px] bg-white p-6 shadow-card">
        <h2 className="mb-1 flex items-center gap-2 text-2xl font-semibold"><Trophy className="text-amber-500" /> Achievements</h2>
        <p className="mb-5 font-semibold text-ink-soft">{p.achievements.length} of {ACHIEVEMENTS.length} badges unlocked</p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {ACHIEVEMENTS.map((a, i) => {
            const got = p.achievements.includes(a.id)
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={got ? { y: -6, rotate: -3 } : {}}
                className={`flex flex-col items-center rounded-3xl p-4 text-center ${got ? 'bg-gradient-to-b from-amber-50 to-white ring-2 ring-amber-200' : 'bg-slate-50 grayscale-[30%]'}`}
              >
                <span className="relative">
                  <Medal size={74} locked={!got} colors={MEDAL_COLORS[i % MEDAL_COLORS.length]}>
                    <Icon name={a.icon} size={24} />
                  </Medal>
                  {!got && <Lock size={18} className="absolute right-0 top-1 rounded-full bg-white p-0.5 text-slate-500 shadow" />}
                </span>
                <p className={`mt-2 font-display font-semibold ${got ? '' : 'text-slate-500'}`}>{a.title}</p>
                <p className="text-xs font-semibold text-ink-soft">{a.description}</p>
              </motion.div>
            )
          })}
        </div>
      </Reveal>
    </div>
  )
}
