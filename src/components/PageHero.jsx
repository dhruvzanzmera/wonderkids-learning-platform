import { useState } from 'react'
import { Character } from '../illustrations/characters'
import { Cloud, Star, Sparkle, Landscape } from '../illustrations/decor'
import SpeechBubble from './SpeechBubble'
import { useInViewport } from '../utils/viewport'

/*
 * Colorful top banner used by inner pages: layered hills and an interactive mascot
 * (tap the mascot to hear more). Animations automatically pause when scrolled off-screen.
 */
export default function PageHero({ eyebrow, title, subtitle, character = 'owl', gradient = 'from-violet-200 via-pink-100 to-amber-100', bubble, children }) {
  const lines = Array.isArray(bubble) ? bubble : bubble ? [bubble] : []
  const [line, setLine] = useState(0)
  const [mood, setMood] = useState('smile')
  const [ref, visible] = useInViewport(true)

  const poke = () => {
    if (lines.length) setLine((l) => (l + 1) % lines.length)
    setMood('happy')
    setTimeout(() => setMood('smile'), 900)
  }

  return (
    <section ref={ref} className={`container-k pt-6 sm:pt-10 ${visible ? '' : 'wk-paused'}`}>
      <div className={`relative overflow-hidden rounded-[36px] bg-gradient-to-br sm:rounded-[44px] ${gradient} px-5 pb-16 pt-10 shadow-card ring-1 ring-white/70 sm:px-12 sm:pb-24 sm:pt-16`}>
        <div className="wk-dots-light pointer-events-none absolute inset-0 opacity-60" />
        <div className="wk-blob pointer-events-none absolute -right-16 -top-20 h-72 w-72 bg-white/35" />
        <div className="wk-blob pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 bg-white/25" />
        <Cloud size={150} className="pointer-events-none absolute -left-8 top-5 opacity-80" />
        <Cloud size={100} className="pointer-events-none absolute right-1/3 top-10 opacity-60" />
        <Star size={28} className="pointer-events-none absolute left-1/3 top-6 animate-twinkle" color="#fff" />
        <Sparkle size={22} className="pointer-events-none absolute right-[40%] top-[55%] animate-twinkle" color="#fff" />
        <Landscape className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-80 sm:h-24" />

        <div className="relative md:min-h-[230px] md:pr-[270px] lg:pr-[300px]">
          {eyebrow && <span className="chip-k mb-4 bg-white/90 py-1.5 text-ink shadow-soft">{eyebrow}</span>}
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-xl text-lg font-semibold text-ink-soft">{subtitle}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>

        {/* Mascot stands on the grass: anchored to the bottom so its feet touch the hills */}
        <div className="absolute bottom-3 right-8 hidden md:block lg:right-14">
          {lines.length > 0 && (
            <div className="absolute -top-4 right-[70%] z-10">
              <SpeechBubble text={lines[line]} tail="bottom-right" />
            </div>
          )}
          <button
            type="button"
            onClick={poke}
            style={{ transformOrigin: '50% 100%' }}
            className="block cursor-pointer transition-transform duration-150 hover:scale-[1.04] active:scale-x-105 active:scale-y-90"
            aria-label="Say hello to the mascot"
          >
            <Character name={character} size={230} mood={mood} />
          </button>
        </div>
      </div>
    </section>
  )
}
