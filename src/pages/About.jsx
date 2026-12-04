import { Eye, Heart, Rocket, Shield, Sparkles, Users, Target, Lightbulb } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Floating from '../components/Floating'
import { CHARACTERS, Character } from '../illustrations/characters'
import { Rainbow } from '../illustrations/decor'

const PALS = [
  { key: 'boy', text: 'Sam is always first to explore a new game, map or mystery — and loves sharing what he finds.' },
  { key: 'girl', text: 'Lily asks big questions, builds clever inventions and never gives up on a tricky puzzle.' },
  { key: 'lion', text: 'Leo loves adventures and helping friends feel brave. Find him in Animals lessons and story time.' },
  { key: 'rabbit', text: 'Bella hops into every drawing, coloring and word game with a big imagination.' },
  { key: 'dino', text: 'Dex asks “why?” about everything — volcanoes, planets, plants and more.' },
  { key: 'bear', text: 'Bruno the teddy shares, cares and challenges you to Rock Paper Scissors.' },
  { key: 'owl', text: 'Ollie waves a starry wand over lessons and quizzes and never tires of questions.' },
  { key: 'panda', text: 'Pip munches bamboo while exploring maps, mountains and faraway places.' },
  { key: 'bird', text: 'Kiki sings, whistles and plays the Rainbow Xylophone better than anyone.' },
]

const VALUES = [
  { icon: Shield, title: 'Safe by design', text: 'No ads, no in-app purchases, no chat with strangers. Progress is kept on your own device.', c: 'bg-emerald-100 text-emerald-600' },
  { icon: Heart, title: 'Kindness first', text: 'Our stories celebrate friendship, sharing, bravery and empathy.', c: 'bg-pink-100 text-pink-600' },
  { icon: Lightbulb, title: 'Curiosity always', text: 'We turn big ideas into small, joyful steps that invite children to ask more.', c: 'bg-amber-100 text-amber-600' },
  { icon: Users, title: 'Made for families', text: 'Parents and teachers can see progress at a glance and celebrate every badge.', c: 'bg-sky-100 text-sky-600' },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About WonderKids"
        title={<>Where curiosity <span className="text-gradient">comes to play</span></>}
        subtitle="WonderKids is a joyful learning and entertainment platform for children aged 3–12, mixing play, stories and creativity into one magical world."
        character="lion"
        bubble={['Welcome to our world!', 'Meet my friends below!']}
        gradient="from-amber-200 via-pink-100 to-sky-200"
      >
        <Button to="/register">
          <Sparkles size={18} /> Join the adventure
        </Button>
      </PageHero>

      <section className="container-k mt-20 grid gap-6 md:grid-cols-2">
        {[
          { icon: Target, title: 'Our Mission', text: 'To give every child a bright, safe and playful place to discover a love of learning — where mistakes are part of the fun and every small win is celebrated.', c: 'from-pink-200 to-orange-200', ch: 'rabbit' },
          { icon: Eye, title: 'Our Vision', text: 'A world where every child grows up curious, creative and kind — confident to explore big ideas and dream up new ones.', c: 'from-sky-200 to-violet-200', ch: 'owl' },
        ].map((b, i) => (
          <Reveal key={b.title} delay={i * 0.1} className="h-full">
            <div className={`relative h-full overflow-hidden rounded-[36px] bg-gradient-to-br sm:rounded-[40px] ${b.c} p-6 pb-28 shadow-card sm:p-10 sm:pb-10 sm:pr-36`}>
              <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-white text-pink-500 shadow-soft">
                <b.icon size={26} />
              </span>
              <h2 className="text-3xl font-bold sm:text-4xl">{b.title}</h2>
              <p className="mt-3 max-w-md text-base font-semibold text-ink-soft sm:text-lg">{b.text}</p>
              <div className="pointer-events-none absolute -bottom-3 -right-2 w-[115px] opacity-90 sm:-bottom-4 sm:-right-4 sm:w-[140px]">
                <Character name={b.ch} size="100%" />
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="container-k mt-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="The platform" title="Everything a young explorer needs" />
            <div className="space-y-4 font-semibold text-ink-soft">
              <p>WonderKids brings together six learning worlds, six playable games, illustrated read-aloud stories and a creative corner full of drawing, coloring, music and puzzles.</p>
              <p>Children collect stars for everything they do, level up from <b className="text-ink">Little Sprout</b> to <b className="text-ink">Galaxy Genius</b>, and unlock badges that celebrate effort — not just results.</p>
              <p>Everything runs right in the browser and is saved privately on your device, so there is nothing to install and no data leaves your home.</p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3">
              {[
                ['24', 'Lessons'],
                ['6', 'Games'],
                ['10', 'Badges'],
              ].map(([n, l]) => (
                <div key={l} className="rounded-3xl bg-white p-3 text-center shadow-soft sm:p-4">
                  <p className="font-display text-2xl font-bold text-gradient sm:text-4xl">{n}</p>
                  <p className="text-xs font-extrabold text-ink-soft sm:text-sm">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <Reveal className="relative mx-auto flex h-72 w-full max-w-lg items-end justify-center overflow-hidden sm:h-96">
            <div className="absolute bottom-0 w-full max-w-[460px] [&_svg]:h-auto [&_svg]:w-full"><Rainbow size={460} /></div>
            {['girl', 'lion', 'boy'].map((c, i) => (
              <Floating key={c} className={`relative -mx-3 sm:-mx-4 ${i === 1 ? 'w-[38%] max-w-[200px]' : 'w-[29%] max-w-[150px]'}`} amplitude={12} duration={3 + i * 0.5} delay={i * 0.3} rotate={0}>
                <Character name={c} size="100%" />
              </Floating>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container-k mt-24">
        <SectionHeading eyebrow="Meet the WonderPals" title="Nine friends to guide the way" subtitle="Our original cartoon characters appear across lessons, games and stories." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PALS.map((p, i) => {
            const c = CHARACTERS[p.key]
            return (
              <Reveal key={p.key} delay={i * 0.05} className={`h-full ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                <div className={`group flex h-full flex-col items-center rounded-[32px] bg-white p-5 text-center shadow-card ring-1 ring-white transition-transform duration-200 hover:-translate-y-2 ${i % 2 ? 'hover:rotate-1' : 'hover:-rotate-1'}`}>
                  <div className={`relative mb-3 flex h-44 w-full items-end justify-center overflow-hidden rounded-[26px] bg-gradient-to-br ${c.bg}`}>
                    <span className="wk-dots-light absolute inset-0" />
                    <span className="absolute -bottom-8 left-1/2 h-20 w-40 -translate-x-1/2 rounded-full bg-white/40" />
                    <Character name={p.key} size={168} className="relative -mb-2 transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <h3 className="text-2xl font-semibold">{c.name} <span className="text-base font-medium text-ink-soft">the {c.species}</span></h3>
                  <p className="text-sm font-extrabold text-pink-500">{c.role}</p>
                  <p className="mt-2 text-sm font-semibold text-ink-soft">{p.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="container-k mt-24">
        <SectionHeading eyebrow="What we believe" title="Our values" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08} className="h-full rounded-[28px] bg-white p-6 shadow-soft">
              <span className={`mb-3 grid h-12 w-12 place-items-center rounded-2xl ${v.c}`}>
                <v.icon size={22} />
              </span>
              <h3 className="text-xl font-semibold">{v.title}</h3>
              <p className="mt-1 text-sm font-semibold text-ink-soft">{v.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button to="/games" size="lg"><Rocket size={20} /> Start exploring</Button>
          <Button to="/contact" variant="secondary" size="lg">Get in touch</Button>
        </div>
      </section>
    </>
  )
}
