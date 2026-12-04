import { useEffect, useRef, useState } from 'react'
import { GraduationCap, Gamepad2, Palette, Trophy } from 'lucide-react'
import { Character } from '../illustrations/characters'
import { SubjectArt } from '../illustrations/subjects'
import { GameArt } from '../illustrations/gameArt'
import { ActivityArt } from '../illustrations/activityArt'
import { Medal, Star } from '../illustrations/decor'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { useInViewport } from '../utils/viewport'

function RewardArt(props) {
  return (
    <div {...props} className={`relative flex items-end justify-center ${props.className ?? ''}`}>
      <Character name="lion" size={190} mood="happy" animated={false} />
      <div className="absolute right-[8%] top-[6%] rotate-12">
        <Medal size={88}>
          <Trophy size={24} />
        </Medal>
      </div>
      <div className="absolute left-[10%] top-[14%] flex gap-1">
        {[0, 1, 2].map((i) => (
          <Star key={i} size={i === 1 ? 40 : 30} face className={i === 1 ? '-translate-y-2' : ''} />
        ))}
      </div>
    </div>
  )
}

const STEPS = [
  {
    icon: GraduationCap,
    title: 'Pick a learning world',
    text: 'Choose Maths, Science, English, Animals, Geography or General Knowledge. Every lesson takes about two minutes and ends with a fun fact.',
    tint: 'from-sky-200 via-cyan-100 to-violet-200',
    chip: 'bg-sky-100 text-sky-700',
    character: 'girl',
    art: <SubjectArt subject="science" className="h-full w-full" />,
  },
  {
    icon: Gamepad2,
    title: 'Play and practise',
    text: 'Six brain-boosting games turn practice into play: memory, numbers, spelling, colors, strategy and puzzles — each saving your best score.',
    tint: 'from-pink-200 via-rose-100 to-amber-200',
    chip: 'bg-pink-100 text-pink-700',
    character: 'boy',
    art: <GameArt game="memory-match" className="h-full w-full" />,
  },
  {
    icon: Palette,
    title: 'Create and imagine',
    text: 'Paint in the Drawing Studio, color pictures, write your own stories and make music on the Rainbow Xylophone.',
    tint: 'from-fuchsia-200 via-pink-100 to-violet-200',
    chip: 'bg-fuchsia-100 text-fuchsia-700',
    character: 'rabbit',
    art: <ActivityArt activity="drawing" className="h-full w-full" />,
  },
  {
    icon: Trophy,
    title: 'Collect stars and badges',
    text: 'Everything you finish earns stars. Level up from Little Sprout to Galaxy Genius and unlock ten shiny badges along the way.',
    tint: 'from-amber-200 via-yellow-100 to-orange-200',
    chip: 'bg-amber-100 text-amber-700',
    character: 'lion',
    art: <RewardArt className="h-full w-full" />,
  },
]

function Step({ step, index, registerRef, active }) {
  return (
    <div ref={registerRef(index)} data-step-index={index} className="flex items-center lg:min-h-[62vh]">
      <Reveal
        y={32}
        className={`w-full rounded-[32px] bg-white p-6 shadow-soft ring-2 transition-[box-shadow,transform] duration-500 sm:p-8 ${active ? 'ring-pink-200 lg:-translate-x-1 lg:shadow-card' : 'ring-transparent'}`}
      >
        {/* inline visual for phones/tablets (the sticky panel is desktop only) */}
        <div className={`relative mb-5 h-48 overflow-hidden rounded-[24px] bg-gradient-to-br p-4 lg:hidden ${step.tint}`}>
          {step.art}
        </div>
        <div className="flex items-center gap-3">
          <span className={`grid h-12 w-12 place-items-center rounded-2xl ${step.chip}`}>
            <step.icon size={22} />
          </span>
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">Step {index + 1}</span>
        </div>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight">{step.title}</h3>
        <p className="mt-2 text-lg font-semibold leading-relaxed text-ink-soft">{step.text}</p>
      </Reveal>
    </div>
  )
}

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const [secRef, visible] = useInViewport(false)
  const stepEls = useRef([])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'))
            if (!Number.isNaN(idx)) setActive(idx)
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const el of stepEls.current) if (el) io.observe(el)
    return () => io.disconnect()
  }, [])

  const registerRef = (i) => (el) => {
    stepEls.current[i] = el
  }

  const step = STEPS[active]
  return (
    <section ref={secRef} className={`container-k mt-28 ${visible ? '' : 'wk-paused'}`} aria-labelledby="how-it-works">
      <SectionHeading eyebrow="How it works" title={<span id="how-it-works">Four little steps to <span className="text-gradient">big learning</span></span>} subtitle="WonderKids grows with your child — from first lessons to shiny badges." />
      <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* Sticky visual (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div className={`relative h-[480px] overflow-hidden rounded-[44px] bg-gradient-to-br shadow-card ring-1 ring-white transition-colors duration-700 ${step.tint}`}>
              <div className="wk-dots-light absolute inset-0" />
              <div className="wk-blob absolute -right-16 -top-16 h-64 w-64 bg-white/40" />
              <div key={active} className="wk-pop-in absolute inset-x-10 bottom-24 top-10">
                {step.art}
              </div>
              <div key={step.character} className="wk-pop-in absolute bottom-0 left-6">
                <Character name={step.character} size={130} />
              </div>
              <div className="absolute bottom-6 right-6 flex gap-2" aria-hidden="true">
                {STEPS.map((_, i) => (
                  <span key={i} className={`h-2.5 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-ink' : 'w-2.5 bg-white/80'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling steps */}
        <div className="space-y-6 lg:space-y-0">
          {STEPS.map((s, i) => (
            <Step key={s.title} step={s} index={i} registerRef={registerRef} active={i === active} />
          ))}
        </div>
      </div>
    </section>
  )
}
