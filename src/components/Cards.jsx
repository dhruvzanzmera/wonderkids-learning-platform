import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Play, BookOpen, CircleCheck, Star as StarIcon } from 'lucide-react'
import { SceneArt } from '../illustrations/scenes'
import { SubjectArt } from '../illustrations/subjects'
import { GameArt } from '../illustrations/gameArt'
import { ActivityArt } from '../illustrations/activityArt'
import { Cloud, Star } from '../illustrations/decor'
import Icon from './Icon'
import ProgressRing from './ProgressRing'
import { useInViewport } from '../utils/viewport'

const cardLift = 'h-full transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-2.5'

export function SubjectCard({ subject, progress }) {
  const [ref, visible] = useInViewport(false)
  const pct = progress != null ? Math.round((progress / subject.lessons.length) * 100) : null
  return (
    <div ref={ref} className={`${cardLift} ${visible ? '' : 'wk-paused'}`}>
      <Link to={`/learn/${subject.id}`} className="group relative flex h-full flex-col overflow-hidden rounded-[34px] bg-white p-4 shadow-card ring-1 ring-white">
        <div className={`relative mb-4 flex h-44 items-end justify-center overflow-hidden rounded-[26px] bg-gradient-to-br ${subject.gradient}`}>
          <span className="wk-dots-light absolute inset-0" />
          <span className="wk-blob absolute -right-10 -top-10 h-36 w-36 bg-white/40" />
          <Cloud size={90} className="absolute -left-4 top-2 opacity-80" />
          <Star size={18} color="#fff" className="absolute right-5 top-5 animate-twinkle" />
          <span className="absolute -bottom-10 h-20 w-48 rounded-full bg-white/50" />
          <div className="relative h-full w-full px-4 pb-1 pt-6 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-1 group-hover:scale-105">
            <SubjectArt subject={subject.id} className="h-full w-full" />
          </div>
          <span className={`absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-2xl text-white shadow-soft ring-4 ring-white/60 ${subject.accent}`}>
            <Icon name={subject.icon} size={20} />
          </span>
        </div>
        <div className="flex flex-1 items-start gap-3 px-1">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-ink">{subject.title}</h3>
            <p className="mt-1 text-sm font-semibold text-ink-soft">{subject.tagline}</p>
          </div>
          {pct != null && (
            <ProgressRing value={pct} size={58} stroke={7}>
              <span className="text-xs font-extrabold">{pct}%</span>
            </ProgressRing>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between px-1">
          <span className={`chip-k ${subject.soft}`}>{pct != null ? `${progress}/${subject.lessons.length} lessons` : `Ages ${subject.ages}`}</span>
          <span className="flex items-center gap-1 font-display text-sm font-semibold text-pink-500 transition-all group-hover:gap-2.5">
            {pct ? 'Continue' : 'Start'} <ArrowRight size={16} />
          </span>
        </div>
      </Link>
    </div>
  )
}

export function GameCard({ game, best }) {
  const [ref, visible] = useInViewport(false)
  return (
    <div ref={ref} className={`${cardLift} ${visible ? '' : 'wk-paused'}`}>
      <div className="group flex h-full flex-col overflow-hidden rounded-[34px] bg-white shadow-card ring-1 ring-white">
        <div className={`wk-shine relative flex h-52 items-end justify-center overflow-hidden bg-gradient-to-br ${game.gradient}`}>
          <span className="wk-dots-light absolute inset-0" />
          <Cloud size={120} className="absolute -right-6 top-3 opacity-70" />
          <Cloud size={80} className="absolute -left-4 bottom-10 opacity-60" />
          <span className="absolute -bottom-12 h-24 w-56 rounded-full bg-white/45" />
          <div className="relative h-full w-full px-5 pb-1 pt-11 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-1 group-hover:scale-105">
            <GameArt game={game.id} className="h-full w-full" />
          </div>
          <span className="chip-k absolute left-4 top-4 bg-white/95 text-ink shadow-soft">
            <Icon name={game.icon} size={14} /> {game.skill}
          </span>
          <span className="chip-k absolute right-4 top-4 bg-ink/90 text-white">{game.difficulty}</span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-xl font-semibold">{game.title}</h3>
          <p className="mt-1 flex-1 text-sm font-semibold text-ink-soft">{game.short}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="chip-k bg-violet-50 text-violet-600">Ages {game.ages}</span>
            <span className="chip-k bg-sky-50 text-sky-600"><Clock size={12} /> {game.time}</span>
            {best != null && <span className="chip-k bg-amber-50 text-amber-600"><StarIcon size={12} className="fill-amber-400" /> Best {best}</span>}
          </div>
          <Link
            to={`/games/${game.id}`}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-orange-400 to-pink-500 px-5 py-3 font-display font-semibold text-white shadow-[0_5px_0_0_#be185d] transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-1 active:shadow-none"
          >
            <Play size={18} className="fill-white" /> Play now
          </Link>
        </div>
      </div>
    </div>
  )
}

/* Picture-book cover: illustrated front, rounded spine and stacked page edges. */
export function StoryCard({ story, read }) {
  const [ref, visible] = useInViewport(false)
  return (
    <div ref={ref} className={`${cardLift} hover:-rotate-1 ${visible ? '' : 'wk-paused'}`}>
      <Link to={`/stories/${story.id}`} className="group flex h-full flex-col">
        <div className="relative mx-2">
          {/* page edges */}
          <span className="absolute inset-y-3 -right-2 w-full rounded-r-[22px] bg-[repeating-linear-gradient(90deg,#fff,#fff_2px,#efe9f7_3px)] shadow-soft" />
          <span className="absolute inset-y-1.5 -right-1 w-full rounded-r-[24px] bg-white shadow-soft" />
          {/* cover */}
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-r-[26px] rounded-l-lg shadow-card transition-shadow duration-300 group-hover:shadow-[0_30px_50px_-20px_rgb(59_42_90/0.45)]">
            <SceneArt scene={story.scene} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/25 via-white/20 to-transparent" />
            <span className="absolute inset-y-0 left-5 w-px bg-black/10" />
            <div className="absolute inset-x-4 top-4 rounded-2xl bg-white/95 px-3 py-2 text-center shadow-soft">
              <p className="font-display text-lg font-semibold leading-tight text-ink">{story.title}</p>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-pink-500">A WonderKids Story</p>
            </div>
            <span className="chip-k absolute bottom-3 left-7 bg-white/95 text-ink shadow-soft">{story.category}</span>
            {read && (
              <span className="chip-k absolute bottom-3 right-3 bg-emerald-500 text-white">
                <CircleCheck size={12} /> Read
              </span>
            )}
          </div>
        </div>
        <div className="mt-5 flex flex-1 flex-col px-2">
          <p className="flex-1 text-sm font-semibold text-ink-soft">{story.blurb}</p>
          <div className="mt-3 flex items-center justify-between text-xs font-extrabold text-ink-soft">
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1"><Clock size={14} /> {story.minutes} min</span>
              <span>Ages {story.ages}</span>
            </span>
            <span className="flex items-center gap-1 font-display text-sm font-semibold text-pink-500 transition-all group-hover:gap-2">
              <BookOpen size={16} /> Read now
            </span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export function ActivityCard({ activity, count }) {
  const [ref, visible] = useInViewport(false)
  return (
    <div ref={ref} className={`${cardLift} ${visible ? '' : 'wk-paused'}`}>
      <Link to={`/activities/${activity.id}`} className="group relative flex h-full flex-col overflow-hidden rounded-[34px] bg-white p-4 shadow-card ring-1 ring-white">
        <div className={`relative mb-4 h-48 overflow-hidden rounded-[26px] bg-gradient-to-br ${activity.gradient}`}>
          <span className="wk-dots-light absolute inset-0" />
          <span className="wk-blob absolute -left-10 -top-10 h-36 w-36 bg-white/40" />
          <Cloud size={100} className="absolute -right-4 top-2 opacity-70" />
          <span className="absolute -bottom-10 left-1/2 h-20 w-52 -translate-x-1/2 rounded-full bg-white/50" />
          <div className="relative h-full w-full px-5 pb-1 pt-10 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-1 group-hover:scale-105">
            <ActivityArt activity={activity.id} className="h-full w-full" />
          </div>
          <span className="absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-2xl bg-white text-pink-500 shadow-soft ring-4 ring-white/60 transition duration-300 group-hover:-rotate-12 group-hover:scale-110">
            <Icon name={activity.icon} size={20} />
          </span>
        </div>
        <span className="chip-k mb-2 w-fit bg-violet-50 text-violet-600">{activity.type}</span>
        <h3 className="text-xl font-semibold">{activity.title}</h3>
        <p className="mt-1 flex-1 text-sm font-semibold text-ink-soft">{activity.short}</p>
        <div className="mt-4 flex items-center justify-between">
          {count ? <span className="chip-k bg-emerald-50 text-emerald-600"><CircleCheck size={12} /> Done ×{count}</span> : <span />}
          <span className="flex items-center gap-1 font-display font-semibold text-pink-500 transition-all group-hover:gap-2.5">
            Let’s go <ArrowRight size={16} />
          </span>
        </div>
      </Link>
    </div>
  )
}
