import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, Heart, RotateCcw, Square, Volume2, AArrowDown, AArrowUp, BookOpen } from 'lucide-react'
import { SceneArt } from '../illustrations/scenes'
import { Character } from '../illustrations/characters'
import Button from '../components/Button'
import Confetti from '../components/Confetti'
import { StoryCard } from '../components/Cards'
import { getStory, STORIES } from '../data/stories'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { speak, stopSpeaking, sfx } from '../utils/sound'
import NotFound from './NotFound'

const FONT_SIZES = ['text-xl', 'text-2xl', 'text-3xl']

export default function StoryPage() {
  const { storyId } = useParams()
  const story = getStory(storyId)
  const { user, markStoryRead } = useAuth()
  const toast = useToast()
  const [page, setPage] = useState(0)
  const [dir, setDir] = useState(1)
  const [finished, setFinished] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [font, setFont] = useState(1)

  const total = story?.pages.length ?? 0

  const go = (delta) => {
    const next = page + delta
    if (next < 0 || next >= total) return
    stopSpeaking()
    setSpeaking(false)
    setDir(delta)
    setPage(next)
    sfx.pop()
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => () => stopSpeaking(), [])

  if (!story) return <NotFound />

  const read = () => {
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }
    const ok = speak(story.pages[page], { onEnd: () => setSpeaking(false) })
    if (ok) setSpeaking(true)
    else toast.info('Read aloud is not available', 'Your browser does not support speech.')
  }

  const finish = () => {
    stopSpeaking()
    setSpeaking(false)
    setFinished(true)
    sfx.win()
    const res = markStoryRead(story.id, story.title)
    if (!res.saved) toast.info('The End!', 'Log in to keep track of the stories you read.')
    else if (!res.already) toast.success('Story finished! +15 stars', `You read “${story.title}”.`)
  }

  const restart = () => {
    setFinished(false)
    setDir(-1)
    setPage(0)
  }

  const more = STORIES.filter((s) => s.id !== story.id).slice(0, 3)

  return (
    <MotionConfig reducedMotion="user">
      {finished && <Confetti count={90} />}
      <section className="container-k pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Link to="/stories" className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 font-display font-medium shadow-soft ring-1 ring-violet-100 transition hover:-translate-x-0.5">
            <ArrowLeft size={18} /> All stories
          </Link>
          <div className="flex items-center gap-2">
            <button onClick={() => setFont((f) => Math.max(0, f - 1))} disabled={font === 0} className="grid h-10 w-10 place-items-center rounded-2xl bg-white shadow-soft disabled:opacity-40" aria-label="Smaller text">
              <AArrowDown size={18} />
            </button>
            <button onClick={() => setFont((f) => Math.min(2, f + 1))} disabled={font === 2} className="grid h-10 w-10 place-items-center rounded-2xl bg-white shadow-soft disabled:opacity-40" aria-label="Bigger text">
              <AArrowUp size={18} />
            </button>
          </div>
        </div>

        <div className={`overflow-hidden rounded-[40px] bg-gradient-to-br ${story.gradient} p-3 shadow-card sm:p-5`}>
          <div className="grid overflow-hidden rounded-[32px] bg-cream lg:grid-cols-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:min-h-[560px]">
              <SceneArt scene={story.scene} className="absolute inset-0 h-full w-full" />
              <motion.div key={page} initial={{ scale: 0.6, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} className="absolute bottom-4 right-4 rounded-full bg-white/80 p-2 shadow-soft">
                <Character name={story.character} size={70} />
              </motion.div>
              <span className="chip-k absolute left-4 top-4 bg-white/90 text-ink">{story.category} · Ages {story.ages}</span>
            </div>
            <div className="perspective flex flex-col p-6 sm:p-10">
              <div className="flex items-center justify-between text-sm font-extrabold text-ink-soft">
                <span className="flex items-center gap-1"><Clock size={14} /> {story.minutes} min read</span>
                <span>{finished ? 'The End' : `Page ${page + 1} of ${total}`}</span>
              </div>
              <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{story.title}</h1>
              <div className="relative mt-6 flex-1">
                <AnimatePresence mode="wait" custom={dir}>
                  {!finished ? (
                    <motion.p
                      key={page}
                      custom={dir}
                      initial={{ opacity: 0, rotateY: dir * 70, x: dir * 40 }}
                      animate={{ opacity: 1, rotateY: 0, x: 0 }}
                      exit={{ opacity: 0, rotateY: dir * -70, x: dir * -40 }}
                      transition={{ duration: 0.45 }}
                      style={{ transformOrigin: dir > 0 ? 'left center' : 'right center' }}
                      className={`font-semibold leading-relaxed text-ink ${FONT_SIZES[font]}`}
                    >
                      {story.pages[page]}
                    </motion.p>
                  ) : (
                    <motion.div key="end" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                      <p className="font-display text-5xl font-bold text-gradient">The End</p>
                      <div className="mx-auto mt-5 max-w-md rounded-3xl bg-pink-50 p-5 ring-2 ring-pink-100">
                        <p className="flex items-center justify-center gap-2 font-display text-lg text-pink-600"><Heart size={18} className="fill-pink-400" /> The lesson</p>
                        <p className="mt-1 text-lg font-semibold">{story.moral}</p>
                      </div>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Button onClick={restart} variant="secondary"><RotateCcw size={18} /> Read again</Button>
                        <Button to="/stories"><BookOpen size={18} /> More stories</Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {!finished && (
                <>
                  <div className="my-6 flex justify-center gap-2">
                    {story.pages.map((_, i) => (
                      <button key={i} onClick={() => { setDir(i > page ? 1 : -1); setPage(i) }} className={`h-3 rounded-full transition-all ${i === page ? 'w-8 bg-pink-500' : 'w-3 bg-violet-200 hover:bg-violet-300'}`} aria-label={`Go to page ${i + 1}`} />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:justify-between sm:gap-3">
                    <Button variant="secondary" onClick={() => go(-1)} disabled={page === 0} className="sm:order-1">
                      <ChevronLeft size={18} /> Back
                    </Button>
                    {page < total - 1 ? (
                      <Button onClick={() => go(1)} className="sm:order-3">
                        Next <ChevronRight size={18} />
                      </Button>
                    ) : (
                      <Button variant="green" onClick={finish} className="sm:order-3">
                        Finish story <Heart size={18} />
                      </Button>
                    )}
                    <Button variant="sky" onClick={read} className="col-span-2 sm:col-span-1 sm:order-2">
                      {speaking ? <Square size={16} /> : <Volume2 size={18} />} {speaking ? 'Stop' : 'Read to me'}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="container-k mt-16">
        <h2 className="mb-6 text-3xl font-semibold">You might also like</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {more.map((s) => (
            <StoryCard key={s.id} story={s} read={user?.progress.stories.includes(s.id)} />
          ))}
        </div>
      </section>
    </MotionConfig>
  )
}
