import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Logo } from '../illustrations/decor'
import { Character } from '../illustrations/characters'
import { useToast } from '../context/ToastContext'
import { validateEmail } from '../utils/validation'
import { readJSON, writeJSON } from '../utils/storage'
import RoadTrip from './RoadTrip'

const YEAR = new Date().getFullYear()

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { to: '/learn', label: 'Learn' },
      { to: '/games', label: 'Games' },
      { to: '/stories', label: 'Stories' },
      { to: '/activities', label: 'Activities' },
    ],
  },
  {
    title: 'Play Now',
    links: [
      { to: '/games/memory-match', label: 'Memory Match' },
      { to: '/games/number-quiz', label: 'Number Quiz' },
      { to: '/games/jigsaw', label: 'Jigsaw Puzzle' },
      { to: '/activities/drawing', label: 'Drawing Studio' },
    ],
  },
  {
    title: 'WonderKids',
    links: [
      { to: '/about', label: 'About us' },
      { to: '/contact', label: 'Contact' },
      { to: '/register', label: 'Create account' },
      { to: '/dashboard', label: 'My dashboard' },
    ],
  },
]

export default function Footer() {
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    const err = validateEmail(email)
    setError(err)
    if (err) return
    const list = readJSON('newsletter', [])
    if (list.includes(email.trim().toLowerCase())) {
      toast.info('Already subscribed!', 'This email is already on our fun-mail list.')
    } else {
      writeJSON('newsletter', [...list, email.trim().toLowerCase()])
      toast.success('Yay, you are subscribed!', 'Look out for new games and stories every month.')
    }
    setEmail('')
  }

  return (
    <footer className="relative mt-20">
      {/* roadside friends stand on the grass; the bus drives in front of them */}
      <div className="pointer-events-none absolute left-4 top-9 z-[1] hidden md:block lg:left-16">
        <Character name="owl" size={100} />
      </div>
      <div className="pointer-events-none absolute right-4 top-10 z-[1] hidden md:block lg:right-16">
        <Character name="dino" size={96} />
      </div>
      <RoadTrip />
      <div className="relative overflow-hidden bg-gradient-to-br from-[#3b3470] via-violet-900 to-fuchsia-900 pt-14 text-white">
        <div className="container-k">
          <div className="grid gap-10 pb-12 lg:grid-cols-[1.3fr_2fr]">
            <div>
              <Link to="/" className="flex items-center gap-3">
                <Logo size={48} />
                <span className="font-display text-3xl font-bold">
                  Wonder<span className="text-pink-300">Kids</span>
                </span>
              </Link>
              <p className="mt-4 max-w-sm font-semibold text-violet-200">
                A bright, safe and joyful place where children aged 3–12 play, learn and explore the world — one adventure at a time.
              </p>
              <form onSubmit={subscribe} className="mt-6 max-w-sm" noValidate>
                <label htmlFor="newsletter" className="mb-2 block font-display text-lg">
                  Get our monthly fun-mail
                </label>
                <div className="flex gap-2 rounded-2xl bg-white/10 p-1.5 ring-1 ring-white/20 focus-within:ring-pink-300">
                  <input
                    id="newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError('')
                    }}
                    placeholder="parent@email.com"
                    className="min-w-0 flex-1 bg-transparent px-3 font-semibold text-white placeholder:text-violet-300 outline-none"
                  />
                  <button type="submit" className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-400 to-pink-500 px-4 py-2 font-display font-semibold transition hover:brightness-110">
                    <Send size={16} /> Join
                  </button>
                </div>
                {error && <p className="mt-2 text-sm font-bold text-pink-300">{error}</p>}
              </form>
            </div>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {COLUMNS.map((col) => (
                <div key={col.title}>
                  <h4 className="mb-4 font-display text-lg text-pink-200">{col.title}</h4>
                  <ul className="space-y-2.5">
                    {col.links.map((l) => (
                      <li key={l.to}>
                        <Link to={l.to} className="font-semibold text-violet-100 transition hover:text-white hover:underline">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="col-span-2 sm:col-span-3">
                <h4 className="mb-3 font-display text-lg text-pink-200">Say hello</h4>
                <ul className="flex flex-wrap gap-x-6 gap-y-2.5 font-semibold text-violet-100">
                  <li className="flex items-center gap-2"><Mail size={16} /> hello@wonderkids.fun</li>
                  <li className="flex items-center gap-2"><Phone size={16} /> +1 (555) 012-3456</li>
                  <li className="flex items-center gap-2"><MapPin size={16} /> Rainbow Lane 7</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="relative flex flex-col items-center justify-between gap-3 border-t border-white/15 py-6 text-sm font-semibold text-violet-200 sm:flex-row">
            <p>© {YEAR} WonderKids. Made with <Heart size={14} className="inline fill-pink-400 text-pink-400" /> for curious little minds.</p>
            <p>Safe · Ad-free · Data stays on your device</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
