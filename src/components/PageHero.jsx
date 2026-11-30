import { useState } from 'react'
import { motion } from 'framer-motion'
import { Character } from '../illustrations/characters'
import { Cloud, Star, Sparkle, Landscape } from '../illustrations/decor'
import SpeechBubble from './SpeechBubble'

/*
 * Colorful top banner used by inner pages: animated gradient, morphing blobs,
 * layered hills and a mascot who talks (tap the mascot to hear more).
 */
export default function PageHero({ eyebrow, title, subtitle, character = 'owl', gradient = 'from-violet-200 via-pink-100 to-amber-100', bubble, children }) {
  const lines = Array.isArray(bubble) ? bubble : bubble ? [bubble] : []
  const [line, setLine] = useState(0)
  const [mood, setMood] = useState('smile')

  const poke = () => {
    if (lines.length) setLine((l) => (l + 1) % lines.length)
    setMood('happy')
    setTimeout(() => setMood('smile'), 900)
  }

  return (
    <section className="container-k pt-6 sm:pt-10">
      <div className={`relative overflow-hidden rounded-[44px] bg-gradient-to-br ${gradient} bg-animated px-6 pb-20 pt-12 shadow-card ring-1 ring-white/70 sm:px-12 sm:pb-24 sm:pt-16`}>
        <div className="wk-dots-light pointer-events-none absolute inset-0 opacity-60" />
        <div className="wk-blob pointer-events-none absolute -right-16 -top-20 h-72 w-72 bg-white/35" />
        <div className="wk-blob pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 bg-white/25" style={{ animationDelay: '-7s' }} />
        <Cloud size={150} className="pointer-events-none absolute -left-8 top-5 opacity-80" />
        <Cloud size={100} className="pointer-events-none absolute right-1/3 top-10 opacity-60" />
        <Star size={28} className="pointer-events-none absolute left-1/3 top-6 animate-twinkle" color="#fff" />
        <Sparkle size={22} className="pointer-events-none absolute right-[40%] top-[55%] animate-twinkle" color="#fff" />
        <Landscape className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-80 sm:h-24" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:min-h-[230px] md:pr-[270px] lg:pr-[300px]"
        >
          {eyebrow && <span className="chip-k mb-4 bg-white/85 py-1.5 text-ink shadow-soft">{eyebrow}</span>}
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-xl text-lg font-semibold text-ink-soft">{subtitle}</p>}
          {children && <div className="mt-6">{children}</div>}
        </motion.div>

        {/* Mascot stands on the grass: anchored to the bottom so its feet touch the hills */}
        <div className="absolute bottom-3 right-8 hidden md:block lg:right-14">
          {lines.length > 0 && (
            <div className="absolute -top-4 right-[70%] z-10">
              <SpeechBubble text={lines[line]} tail="bottom-right" />
            </div>
          )}
          <motion.button
            type="button"
            onClick={poke}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scaleY: 0.88, scaleX: 1.08 }}
            style={{ transformOrigin: '50% 100%' }}
            className="block cursor-pointer"
            aria-label="Say hello to the mascot"
          >
            <Character name={character} size={230} mood={mood} />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
