import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Piano, Play, Square } from 'lucide-react'
import Button from '../components/Button'
import { tone } from '../utils/sound'

const BARS = [
  { note: 'C', f: 523.25, color: 'from-rose-400 to-red-500', key: 'a' },
  { note: 'D', f: 587.33, color: 'from-orange-300 to-orange-500', key: 's' },
  { note: 'E', f: 659.25, color: 'from-yellow-300 to-amber-400', key: 'd' },
  { note: 'F', f: 698.46, color: 'from-lime-300 to-green-500', key: 'f' },
  { note: 'G', f: 783.99, color: 'from-teal-300 to-cyan-500', key: 'g' },
  { note: 'A', f: 880.0, color: 'from-sky-300 to-blue-500', key: 'h' },
  { note: 'B', f: 987.77, color: 'from-indigo-300 to-violet-500', key: 'j' },
  { note: 'C²', f: 1046.5, color: 'from-fuchsia-300 to-pink-500', key: 'k' },
]

const SONGS = {
  'Twinkle Twinkle': 'C C G G A A G - F F E E D D C',
  'Mary’s Lamb': 'E D C D E E E - D D D - E G G',
  'Happy Scale': 'C D E F G A B C² C² B A G F E D C',
}

export default function Xylophone({ onComplete }) {
  const [active, setActive] = useState(null)
  const [playing, setPlaying] = useState(null)
  const [count, setCount] = useState(0)
  const timers = useRef([])
  const rewarded = useRef(false)

  const hit = (i, fromSong = false) => {
    tone(BARS[i].f, 0.5, 'sine', 0, 0.3, true)
    tone(BARS[i].f * 2, 0.25, 'triangle', 0, 0.06, true)
    setActive(i)
    setTimeout(() => setActive((a) => (a === i ? null : a)), 180)
    if (!fromSong) setCount((c) => c + 1)
  }

  useEffect(() => {
    if (count >= 20 && !rewarded.current) {
      rewarded.current = true
      onComplete?.()
    }
  }, [count, onComplete])

  useEffect(() => {
    const onKey = (e) => {
      const i = BARS.findIndex((b) => b.key === e.key.toLowerCase())
      if (i >= 0 && !e.repeat) hit(i)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const stop = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setPlaying(null)
  }

  const playSong = (name) => {
    stop()
    setPlaying(name)
    const notes = SONGS[name].split(' ')
    notes.forEach((n, k) => {
      timers.current.push(
        setTimeout(() => {
          const i = BARS.findIndex((b) => b.note === n)
          if (i >= 0) hit(i, true)
          if (k === notes.length - 1) setTimeout(() => setPlaying(null), 400)
        }, k * 420),
      )
    })
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative rounded-[28px] bg-gradient-to-b from-amber-700 to-amber-900 p-2.5 pb-5 shadow-card sm:rounded-[36px] sm:p-8">
        <div className="absolute inset-x-4 top-1/2 h-3 -translate-y-1/2 rounded-full bg-amber-950/40 sm:inset-x-6" />
        <div className="relative flex items-center justify-center gap-1 sm:gap-3">
          {BARS.map((b, i) => (
            <motion.button
              key={b.note}
              onPointerDown={() => hit(i)}
              animate={active === i ? { scaleY: 0.94, y: 4 } : { scaleY: 1, y: 0 }}
              transition={{ duration: 0.08 }}
              className={`relative flex min-w-0 flex-1 max-w-20 flex-col items-center justify-between rounded-xl bg-gradient-to-b ${b.color} py-2.5 text-white shadow-[0_6px_0_0_rgba(0,0,0,0.25)] sm:rounded-2xl sm:py-3`}
              style={{ height: `clamp(96px, calc(120px + 11vw - ${i * 14}px), ${260 - i * 18}px)` }}
              aria-label={`Play note ${b.note}`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-white/70 sm:h-3 sm:w-3" />
              <span className="font-display text-sm font-bold sm:text-xl md:text-2xl">{b.note}</span>
              <span className="hidden rounded-md bg-white/30 px-1.5 text-xs font-extrabold uppercase sm:block">{b.key}</span>
              <span className="h-2.5 w-2.5 rounded-full bg-white/70 sm:h-3 sm:w-3" />
            </motion.button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span className="flex items-center gap-2 font-display text-lg"><Piano className="text-pink-500" /> Play a song:</span>
        {Object.keys(SONGS).map((s) => (
          <Button key={s} size="sm" variant={playing === s ? 'primary' : 'secondary'} onClick={() => (playing === s ? stop() : playSong(s))}>
            {playing === s ? <Square size={14} /> : <Play size={14} />} {s}
          </Button>
        ))}
      </div>
      <p className="mt-4 text-center text-sm font-semibold text-ink-soft">
        Tap the bars or use your keyboard keys A–K. Play 20 notes to complete the activity! ({Math.min(count, 20)}/20)
      </p>
    </div>
  )
}
