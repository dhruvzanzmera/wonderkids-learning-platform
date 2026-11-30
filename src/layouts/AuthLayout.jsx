import { motion } from 'framer-motion'
import { Character } from '../illustrations/characters'
import { Cloud, Rainbow, Star, Sparkle, Landscape, Balloon } from '../illustrations/decor'
import Floating from '../components/Floating'
import SpeechBubble from '../components/SpeechBubble'

/*
 * Premium split-screen layout shared by Login, Register and Forgot Password.
 * `mood` drives the mascot: 'cover' hides its eyes while a password is typed.
 */
export default function AuthLayout({ title, subtitle, character = 'owl', mood = 'smile', say, side, children }) {
  return (
    <section className="container-k py-8 sm:py-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[44px] bg-white shadow-card ring-1 ring-white lg:grid-cols-[1fr_1.05fr]">
        <div className="relative hidden min-h-[640px] flex-col overflow-hidden bg-gradient-to-br from-violet-300 via-pink-200 to-amber-200 bg-animated p-10 lg:flex">
          <div className="wk-dots-light pointer-events-none absolute inset-0" />
          <div className="wk-blob pointer-events-none absolute -right-20 top-24 h-72 w-72 bg-white/30" />
          <Cloud size={160} className="absolute -left-8 top-8 opacity-90" />
          <Cloud size={110} className="absolute right-6 top-40 opacity-70" />
          <Star size={30} color="#fff" className="absolute right-16 top-10 animate-twinkle" />
          <Sparkle size={22} color="#fff" className="absolute left-1/3 top-1/2 animate-twinkle" />
          <Floating className="absolute right-10 top-56" amplitude={14} duration={6}>
            <Balloon size={34} color="#7cc8ff" />
          </Floating>
          <div className="relative">
            <h2 className="text-4xl font-bold leading-tight text-ink">{side?.title ?? 'Your adventure is waiting!'}</h2>
            <p className="mt-3 max-w-sm font-semibold text-ink-soft">{side?.text ?? 'Collect stars, unlock badges and keep track of everything you learn.'}</p>
          </div>
          <div className="relative mt-auto flex flex-col items-center">
            <div className="z-10 mb-1 min-h-14">{say && <SpeechBubble text={say} tail="bottom-center" />}</div>
            <div className="relative flex items-end justify-center">
              <div className="absolute bottom-2">
                <Rainbow size={380} />
              </div>
              <Floating amplitude={mood === 'cover' ? 3 : 12}>
                <Character name={character} size={250} mood={mood} />
              </Floating>
            </div>
          </div>
          <Landscape className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full" />
        </div>
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="relative p-6 sm:p-10 lg:p-12">
          <div className="mb-4 flex items-end gap-3 lg:hidden">
            <Character name={character} size={96} mood={mood} />
            {say && <SpeechBubble text={say} />}
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 font-semibold text-ink-soft">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </section>
  )
}
