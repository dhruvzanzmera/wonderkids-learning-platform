import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookHeart, Search } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { StoryCard } from '../components/Cards'
import { STORIES, STORY_CATEGORIES } from '../data/stories'
import { useAuth } from '../context/AuthContext'
import { Character } from '../illustrations/characters'
import { SceneArt } from '../illustrations/scenes'

export default function Stories() {
  const { user } = useAuth()
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')
  const list = useMemo(
    () => STORIES.filter((s) => (cat === 'All' || s.category === cat) && (s.title + s.blurb).toLowerCase().includes(query.trim().toLowerCase())),
    [cat, query],
  )
  const readCount = user?.progress.stories.length ?? 0
  const featured = STORIES[2]

  return (
    <>
      <PageHero
        eyebrow="Story library"
        title={<>Once upon a <span className="text-gradient">wonder…</span></>}
        subtitle="Beautifully illustrated stories starring the WonderPals. Read them yourself or listen with read-aloud."
        character="rabbit"
        bubble={[ 'Story time!', 'I can read aloud for you!', 'Pick a cozy book!' ]}
        gradient="from-pink-200 via-amber-100 to-sky-200"
      >
        {user && (
          <p className="chip-k bg-white/80 px-4 py-2 text-sm">
            <BookHeart size={16} className="text-pink-500" /> You have read {readCount} of {STORIES.length} stories
          </p>
        )}
      </PageHero>

      <section className="container-k mt-12">
        <Reveal className="grid overflow-hidden rounded-[40px] bg-white shadow-card md:grid-cols-2">
          <div className="group relative min-h-80 overflow-hidden">
            <SceneArt scene={featured.scene} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full origin-bottom transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-r from-transparent to-white/30" />
          </div>
          <div className="flex flex-col justify-center p-8">
            <span className="chip-k mb-3 w-fit bg-amber-100 text-amber-700">Story of the week</span>
            <h2 className="text-3xl font-semibold sm:text-4xl">{featured.title}</h2>
            <p className="mt-3 font-semibold text-ink-soft">{featured.blurb}</p>
            <Button to={`/stories/${featured.id}`} className="mt-6 w-fit">Read now</Button>
          </div>
        </Reveal>
      </section>

      <section className="container-k mt-12">
        <div className="mb-8 flex flex-col gap-4 rounded-[28px] bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {STORY_CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`relative rounded-2xl px-4 py-2 font-display font-medium transition ${cat === c ? 'text-white' : 'hover:bg-violet-50'}`}>
                {cat === c && <motion.span layoutId="story-filter" className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400 to-violet-500" />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <label className="relative block sm:w-72">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search stories..." className="input-k pl-11" aria-label="Search stories" />
          </label>
        </div>
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((s) => (
              <motion.div key={s.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <StoryCard story={s} read={user?.progress.stories.includes(s.id)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <Character name="bear" size={140} />
            <p className="mt-4 font-display text-2xl">No stories match your search</p>
            <Button className="mt-4" variant="secondary" onClick={() => { setQuery(''); setCat('All') }}>Show all stories</Button>
          </div>
        )}
      </section>
    </>
  )
}
