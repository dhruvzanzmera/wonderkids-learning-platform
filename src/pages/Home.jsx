import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Quote, Star as StarIcon, Users, Sparkles, Palette } from 'lucide-react'
import { Character, CHARACTERS, Panda, Bear, Boy, Girl } from '../illustrations/characters'
import { Cloud, Heart, Landscape, WaveDivider } from '../illustrations/decor'
import Button from '../components/Button'
import Floating from '../components/Floating'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Icon from '../components/Icon'
import Rail from '../components/Rail'
import HowItWorks from '../components/HowItWorks'
import HomeHero from '../components/HomeHero'
import { SubjectCard, GameCard, StoryCard } from '../components/Cards'
import { SUBJECTS } from '../data/subjects'
import { GAMES } from '../data/games'
import { STORIES } from '../data/stories'
import { BENEFITS, TESTIMONIALS } from '../data/site'
import { useAuth } from '../context/AuthContext'
import { sfx } from '../utils/sound'

function Categories() {
  return (
    <section className="container-k mt-24">
      <SectionHeading eyebrow="Learning worlds" title={<>Pick a subject, <span className="text-gradient">start an adventure</span></>} subtitle="Six colorful learning worlds packed with bite-size lessons, fun facts and quizzes." />
      <Rail label="Learning subjects" grid="md:grid-cols-2 lg:grid-cols-3">
        {SUBJECTS.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <SubjectCard subject={s} />
          </Reveal>
        ))}
      </Rail>
    </section>
  )
}

function MeetThePals() {
  const pals = ['boy', 'girl', 'lion', 'rabbit', 'dino', 'bear', 'owl', 'panda', 'bird']
  const [active, setActive] = useState('boy')
  const c = CHARACTERS[active]
  return (
    <section className="container-k mt-28">
      <Reveal className="relative overflow-hidden rounded-[48px] bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 bg-animated px-6 py-12 text-white shadow-card sm:px-12">
        <div className="wk-dots-light pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="chip-k bg-white/20 text-white">Meet the WonderPals</span>
            <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">Nine best friends to guide every adventure</h2>
            <p className="mt-3 max-w-md font-semibold text-violet-100">Tap a friend to say hello. You can choose any of them as your avatar when you join!</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {pals.map((p) => (
                <motion.button
                  key={p}
                  onClick={() => { setActive(p); sfx.pop() }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.9 }}
                  className={`grid h-16 w-16 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${CHARACTERS[p].bg} ring-4 transition ${active === p ? 'ring-white' : 'ring-white/20 opacity-80 hover:opacity-100'}`}
                  aria-label={`Meet ${CHARACTERS[p].name}`}
                  aria-pressed={active === p}
                >
                  <Character name={p} size={64} crop animated={false} />
                </motion.button>
              ))}
            </div>
          </div>
          <div className="relative flex min-h-[320px] items-end justify-center">
            <div className="absolute bottom-4 h-16 w-72 rounded-full bg-black/15 blur-xl" />
            <div className="wk-blob absolute bottom-6 h-72 w-72 bg-white/20" />
            <motion.div key={active} initial={{ scale: 0.4, y: 60, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} className="relative">
              <Character name={active} size={280} />
            </motion.div>
            <motion.div key={active + '-card'} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="absolute right-0 top-4 max-w-[220px] rounded-3xl bg-white p-4 text-ink shadow-card">
              <p className="font-display text-2xl font-semibold">{c.name}</p>
              <p className="text-sm font-extrabold text-pink-500">{c.role}</p>
              <p className="text-xs font-bold text-ink-soft">the {c.species}</p>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function FeaturedGames() {
  const { user } = useAuth()
  return (
    <section className="relative mt-28">
      <WaveDivider color="#fde7f3" />
      <div className="bg-gradient-to-b from-[#fde7f3] via-[#f3e8ff] to-[#e0f2fe] py-14">
        <div className="container-k">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading align="left" className="mb-0" eyebrow="Featured games" title="Games that make brains grow" subtitle="Every game is free, works on any device and saves your best scores." />
            <Button to="/games" variant="secondary" className="mb-10 shrink-0">
              See all games <ArrowRight size={18} />
            </Button>
          </div>
          <Rail label="Featured games" grid="md:grid-cols-2 lg:grid-cols-4">
            {GAMES.slice(0, 4).map((g, i) => (
              <Reveal key={g.id} delay={i * 0.08}>
                <GameCard game={g} best={user?.progress.games[g.id]?.best} />
              </Reveal>
            ))}
          </Rail>
        </div>
      </div>
      <WaveDivider color="#e0f2fe" flip />
    </section>
  )
}

function Benefits() {
  return (
    <section className="container-k mt-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative mx-auto h-[440px] w-full max-w-lg">
          <div className="wk-blob absolute inset-6 bg-gradient-to-br from-emerald-200 via-sky-200 to-violet-200" />
          <Cloud size={150} className="absolute -left-2 top-2" />
          <Floating className="absolute bottom-10 left-1/2 -translate-x-1/2" amplitude={10}>
            <Bear size={250} />
          </Floating>
          <Floating className="absolute right-4 top-6" amplitude={10} delay={0.5}>
            <Heart size={56} />
          </Floating>
          <Floating className="absolute bottom-6 left-6" amplitude={8} delay={1}>
            <Panda size={110} />
          </Floating>
          <motion.div className="absolute bottom-16 right-0 rounded-3xl bg-white p-4 shadow-card" initial={{ rotate: 6 }} whileHover={{ rotate: 0, scale: 1.05 }}>
            <p className="text-xs font-extrabold uppercase text-ink-soft">This week</p>
            <p className="font-display text-2xl font-bold text-emerald-500">+340 stars</p>
          </motion.div>
          <motion.div className="absolute left-0 top-1/4 rounded-3xl bg-white p-4 shadow-card" initial={{ rotate: -6 }} whileHover={{ rotate: 0, scale: 1.05 }}>
            <p className="text-xs font-extrabold uppercase text-ink-soft">Badge unlocked</p>
            <p className="font-display text-xl font-bold text-violet-500">Super Learner</p>
          </motion.div>
        </Reveal>
        <div>
          <SectionHeading align="left" eyebrow="Why parents love us" title="Happy screen time that really counts" subtitle="WonderKids is designed with teachers and parents to be joyful, calm and genuinely educational." />
          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <motion.div whileHover={{ y: -6 }} className="wk-shine h-full rounded-[28px] bg-white p-5 shadow-soft ring-1 ring-violet-50">
                  <span className={`mb-3 grid h-12 w-12 place-items-center rounded-2xl ${b.color}`}>
                    <Icon name={b.icon} size={22} />
                  </span>
                  <h3 className="text-lg font-semibold">{b.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-ink-soft">{b.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PopularStories() {
  const { user } = useAuth()
  return (
    <section className="container-k mt-28">
      <SectionHeading eyebrow="Story time" title={<>Popular <span className="text-gradient">picture books</span></>} subtitle="Read along, listen aloud and discover a gentle lesson in every tale." />
      <Rail label="Popular stories" grid="md:grid-cols-3 md:gap-8" item="w-[72%] sm:w-[44%]">
        {STORIES.slice(0, 3).map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08}>
            <StoryCard story={s} read={user?.progress.stories.includes(s.id)} />
          </Reveal>
        ))}
      </Rail>
      <div className="mt-10 text-center">
        <Button to="/stories" variant="secondary">
          <BookOpen size={18} /> Visit the story library
        </Button>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="container-k mt-28">
      <SectionHeading eyebrow="Kind words" title="What families are saying" />
      <Rail label="Testimonials" grid="md:grid-cols-2 lg:grid-cols-4" item="w-[84%] sm:w-[60%]">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <motion.figure whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} className="relative flex h-full flex-col overflow-hidden rounded-[32px] bg-white p-6 shadow-card">
              <span className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${CHARACTERS[t.character].bg} opacity-50`} />
              <Quote size={34} className="relative text-pink-300" />
              <div className="my-2 flex gap-0.5">
                {Array.from({ length: 5 }, (_, k) => (
                  <StarIcon key={k} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="flex-1 font-semibold text-ink-soft">“{t.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className={`grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-gradient-to-br ${CHARACTERS[t.character].bg}`}>
                  <Character name={t.character} size={48} crop animated={false} />
                </span>
                <span>
                  <span className="block font-display font-semibold">{t.name}</span>
                  <span className="text-xs font-bold text-ink-soft">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </Reveal>
        ))}
      </Rail>
    </section>
  )
}

function CallToAction() {
  const { user } = useAuth()
  return (
    <section className="container-k mt-28">
      <Reveal className="relative overflow-hidden rounded-[48px] bg-gradient-to-r from-orange-300 via-pink-400 to-violet-500 bg-animated px-6 pb-24 pt-14 text-center shadow-card sm:px-16">
        <div className="wk-dots-light pointer-events-none absolute inset-0 opacity-50" />
        <Cloud size={180} className="absolute -left-10 -top-6 opacity-40" />
        <Cloud size={140} className="absolute right-10 top-4 opacity-30" />
        <Landscape className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-90" />
        <Floating className="absolute bottom-6 left-6 hidden md:block" amplitude={8}>
          <Girl size={160} />
        </Floating>
        <Floating className="absolute bottom-6 right-6 hidden md:block" amplitude={8} delay={0.8}>
          <Boy size={160} style={{ transform: 'scaleX(-1)' }} />
        </Floating>
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-4xl font-bold text-white drop-shadow-sm sm:text-5xl">{user ? 'Ready for today’s adventure?' : 'Start your free adventure today!'}</h2>
          <p className="mt-4 text-lg font-semibold text-white/90">
            {user ? 'Jump back in, keep your streak going and unlock your next badge.' : 'Create a free account to collect stars, save scores and unlock shiny badges.'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {user ? (
              <Button to="/dashboard" variant="yellow" size="lg">
                <Users size={20} /> Open my dashboard
              </Button>
            ) : (
              <Button to="/register" variant="yellow" size="lg" className="wk-shine">
                <Sparkles size={20} /> Create free account
              </Button>
            )}
            <Button to="/activities" variant="secondary" size="lg">
              <Palette size={20} /> Try an activity
            </Button>
          </div>
        </div>
      </Reveal>
      <p className="mt-6 text-center text-sm font-bold text-ink-soft">
        Parents: everything is saved privately on this device. <Link to="/about" className="text-pink-500 underline">Learn more</Link>
      </p>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <Categories />
      <HowItWorks />
      <MeetThePals />
      <FeaturedGames />
      <Benefits />
      <PopularStories />
      <Testimonials />
      <CallToAction />
    </>
  )
}
