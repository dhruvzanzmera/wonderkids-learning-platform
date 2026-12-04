import { Brush, Brain, Puzzle, WandSparkles } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { ActivityCard } from '../components/Cards'
import { ACTIVITIES } from '../data/site'
import { useAuth } from '../context/AuthContext'

export default function Activities() {
  const { user } = useAuth()
  return (
    <>
      <PageHero
        eyebrow="Creative corner"
        title={<>Make, create & <span className="text-gradient">imagine</span></>}
        subtitle="Drawing, coloring, quizzes, puzzles, story-making and music — hands-on activities that spark creativity."
        character="girl"
        bubble={[ 'Let’s get creative!', 'Try the Drawing Studio!', 'Make music with Kiki!' ]}
        gradient="from-fuchsia-200 via-pink-100 to-amber-200"
      >
        <div className="flex flex-wrap gap-2">
          {[
            { icon: Brush, label: 'Drawing & coloring' },
            { icon: Brain, label: 'Quizzes' },
            { icon: Puzzle, label: 'Puzzles' },
            { icon: WandSparkles, label: 'Creative fun' },
          ].map((c) => (
            <span key={c.label} className="chip-k bg-white/80 px-3 py-1.5 text-sm">
              <c.icon size={14} className="text-pink-500" /> {c.label}
            </span>
          ))}
        </div>
      </PageHero>
      <section className="container-k mt-12">
        <SectionHeading eyebrow="Pick an activity" title="What shall we do today?" subtitle="Every finished activity earns 10 stars for logged-in explorers." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVITIES.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.06} className="h-full">
              <ActivityCard activity={a} count={user?.progress.activities[a.id]} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
