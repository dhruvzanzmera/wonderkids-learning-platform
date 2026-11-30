import { Suspense, useCallback } from 'react'
import PageLoader from '../components/PageLoader'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ACTIVITIES, getActivity } from '../data/site'
import { ACTIVITY_COMPONENTS } from '../activities'
import { ActivityCard } from '../components/Cards'
import Icon from '../components/Icon'
import { Character } from '../illustrations/characters'
import { Cloud } from '../illustrations/decor'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import NotFound from './NotFound'

export default function ActivityPage() {
  const { activityId } = useParams()
  const activity = getActivity(activityId)
  const Activity = ACTIVITY_COMPONENTS[activityId]
  const { user, completeActivity } = useAuth()
  const toast = useToast()

  const onComplete = useCallback(() => {
    if (!activity) return { saved: false }
    const res = completeActivity(activity.id, activity.title)
    if (res.saved) toast.success('Activity complete! +10 stars', `Great work in ${activity.title}.`)
    else toast.info('Well done!', 'Log in to collect stars for your activities.')
    return res
  }, [activity, completeActivity, toast])

  if (!activity || !Activity) return <NotFound />
  const others = ACTIVITIES.filter((a) => a.id !== activity.id).slice(0, 3)

  return (
    <>
      <section className="container-k pt-6">
        <Link to="/activities" className="mb-4 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 font-display font-medium shadow-soft ring-1 ring-violet-100 transition hover:-translate-x-0.5">
          <ArrowLeft size={18} /> All activities
        </Link>
        <div className={`relative overflow-hidden rounded-[40px] bg-gradient-to-br ${activity.gradient} p-3 shadow-card sm:p-6`}>
          <Cloud size={150} className="pointer-events-none absolute -right-8 top-2 opacity-60" />
          <div className="relative mb-4 flex items-center gap-4 px-2 pt-2">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-pink-500 shadow-soft">
              <Icon name={activity.icon} size={28} />
            </span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold sm:text-4xl">{activity.title}</h1>
              <p className="font-semibold text-ink-soft">{activity.short}</p>
            </div>
            <div className="hidden sm:block">
              <Character name={activity.character} size={90} />
            </div>
          </div>
          <div className="relative rounded-[32px] bg-white/70 p-3 backdrop-blur sm:p-6">
            <Suspense fallback={<PageLoader compact label="Opening the activity…" />}>
              <Activity onComplete={onComplete} />
            </Suspense>
          </div>
        </div>
        {!user && (
          <p className="mt-4 text-center font-semibold text-ink-soft">
            <Link to="/login" state={{ from: `/activities/${activity.id}` }} className="font-extrabold text-pink-500 underline">Log in</Link> to earn stars for finishing activities.
          </p>
        )}
      </section>
      <section className="container-k mt-16">
        <h2 className="mb-6 text-3xl font-semibold">Try another activity</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {others.map((a) => (
            <ActivityCard key={a.id} activity={a} count={user?.progress.activities[a.id]} />
          ))}
        </div>
      </section>
    </>
  )
}
