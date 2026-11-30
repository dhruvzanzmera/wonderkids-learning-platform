import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Copy, Shuffle, Square, Volume2, WandSparkles } from 'lucide-react'
import Button from '../components/Button'
import { Character, CHARACTERS } from '../illustrations/characters'
import { pick } from '../utils/helpers'
import { speak, stopSpeaking } from '../utils/sound'
import { useToast } from '../context/ToastContext'

const PLACES = ['a candy-colored castle', 'a sparkly underwater city', 'the top of a giant rainbow', 'a moon made of cheese', 'a jungle full of singing flowers']
const OBJECTS = ['a magic paintbrush', 'a tiny talking dragon', 'a map to hidden treasure', 'a pair of flying shoes', 'a glowing golden egg']
const FEELINGS = ['brave', 'curious', 'giggly', 'kind', 'sleepy']

function buildStory(hero, place, object, feeling, name) {
  const h = CHARACTERS[hero]
  const who = `${h.name} the ${h.species}`
  return [
    `Once upon a time, ${who} woke up feeling very ${feeling}.`,
    `${h.name} packed a snack and set off on an adventure to ${place}.`,
    `Along the way, ${h.name} discovered ${object}! “What a wonderful surprise,” ${h.name} whispered.`,
    `With the help of a new friend named ${name || 'Sunny'}, ${h.name} used it to help everyone in ${place.replace(/^(a|an|the) /, 'the ')}.`,
    `When the stars came out, ${h.name} went home with a happy heart, dreaming of tomorrow’s adventure. The End!`,
  ]
}

function Choice({ label, options, value, onChange, render }) {
  return (
    <div>
      <p className="mb-2 text-sm font-extrabold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} onClick={() => onChange(o)} className={`rounded-2xl px-3 py-2 text-sm font-bold transition ${value === o ? 'bg-pink-500 text-white shadow-soft' : 'bg-white ring-1 ring-violet-100 hover:ring-pink-300'}`}>
            {render ? render(o) : o}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function StoryMaker({ onComplete }) {
  const toast = useToast()
  const [hero, setHero] = useState('lion')
  const [place, setPlace] = useState(PLACES[0])
  const [object, setObject] = useState(OBJECTS[0])
  const [feeling, setFeeling] = useState(FEELINGS[0])
  const [name, setName] = useState('')
  const [story, setStory] = useState(null)
  const [speaking, setSpeaking] = useState(false)
  const [rewarded, setRewarded] = useState(false)

  const create = () => {
    setStory(buildStory(hero, place, object, feeling, name.trim().slice(0, 20)))
    if (!rewarded) {
      onComplete?.()
      setRewarded(true)
    }
  }

  const surprise = () => {
    setHero(pick(Object.keys(CHARACTERS)))
    setPlace(pick(PLACES))
    setObject(pick(OBJECTS))
    setFeeling(pick(FEELINGS))
  }

  const read = () => {
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }
    if (speak(story.join(' '), { onEnd: () => setSpeaking(false) })) setSpeaking(true)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(story.join('\n\n'))
      toast.success('Story copied!', 'Paste it anywhere to share it.')
    } catch {
      toast.error('Could not copy', 'Your browser blocked the clipboard.')
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5 rounded-[28px] bg-white/80 p-5">
        <Choice label="1. Choose your hero" options={Object.keys(CHARACTERS)} value={hero} onChange={setHero} render={(k) => <span className="flex items-center gap-1"><Character name={k} size={28} /> {CHARACTERS[k].name}</span>} />
        <Choice label="2. Where do they go?" options={PLACES} value={place} onChange={setPlace} />
        <Choice label="3. What do they find?" options={OBJECTS} value={object} onChange={setObject} />
        <Choice label="4. How do they feel?" options={FEELINGS} value={feeling} onChange={setFeeling} />
        <div>
          <label htmlFor="friend" className="mb-2 block text-sm font-extrabold">5. Name a new friend (optional)</label>
          <input id="friend" value={name} onChange={(e) => setName(e.target.value)} maxLength={20} placeholder="e.g. Pip" className="input-k" />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={create}><WandSparkles size={18} /> Make my story</Button>
          <Button variant="secondary" onClick={surprise}><Shuffle size={18} /> Surprise me</Button>
        </div>
      </div>
      <div className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${CHARACTERS[hero].bg} p-6`}>
        <AnimatePresence mode="wait">
          {story ? (
            <motion.div key={story.join('')} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-3xl bg-white/90 p-6">
              <div className="mb-3 flex items-center gap-3">
                <Character name={hero} size={70} />
                <h3 className="text-2xl font-semibold">My Story</h3>
              </div>
              <div className="space-y-3">
                {story.map((line, i) => (
                  <motion.p key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.25 }} className="text-lg font-semibold leading-relaxed">
                    {line}
                  </motion.p>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button size="sm" variant="sky" onClick={read}>{speaking ? <Square size={14} /> : <Volume2 size={16} />} {speaking ? 'Stop' : 'Read aloud'}</Button>
                <Button size="sm" variant="secondary" onClick={copy}><Copy size={16} /> Copy story</Button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full min-h-80 flex-col items-center justify-center text-center">
              <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>
                <Character name={hero} size={180} />
              </motion.div>
              <p className="mt-4 font-display text-2xl">Pick your ideas, then press “Make my story”!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
