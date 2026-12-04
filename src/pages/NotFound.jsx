import { Gamepad2, House, BookOpen } from 'lucide-react'
import Button from '../components/Button'
import Floating from '../components/Floating'
import { Owl } from '../illustrations/characters'
import { Cloud, Star, Planet, Moon } from '../illustrations/decor'

export default function NotFound() {
  return (
    <section className="container-k py-10">
      <div className="relative overflow-hidden rounded-[48px] bg-gradient-to-br from-indigo-900 via-violet-800 to-fuchsia-700 px-6 py-16 text-center text-white shadow-card sm:py-20">
        {[[10, 15], [80, 20], [25, 70], [90, 65], [50, 10], [65, 85]].map(([l, t], i) => (
          <div key={i} className="animate-twinkle absolute" style={{ left: `${l}%`, top: `${t}%`, animationDuration: `${2 + i * 0.4}s` }}>
            <Star size={18 + (i % 3) * 6} color="#fef08a" />
          </div>
        ))}
        <div className="absolute right-8 top-8"><Moon size={90} /></div>
        <div className="wk-spin-slow absolute bottom-10 left-8 hidden sm:block">
          <Planet size={90} />
        </div>
        <Cloud size={160} className="absolute -bottom-6 right-1/4 opacity-20" />

        <div className="relative">
          <p className="font-display text-[5.5rem] font-bold leading-none sm:text-[9rem]">
            4
            <Floating className="mx-1 inline-block [&_svg]:h-24 [&_svg]:w-24 sm:[&_svg]:h-[130px] sm:[&_svg]:w-[130px]" amplitude={10} duration={3} rotate={6}>
              <Owl size={130} className="inline -mb-3 sm:-mb-2" />
            </Floating>
            4
          </p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Whoo-ops! This page flew away</h1>
          <p className="mx-auto mt-3 max-w-lg text-lg font-semibold text-violet-200">
            Ollie looked everywhere, even behind the moon, but could not find this page. Let’s fly somewhere fun instead!
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/" variant="yellow" size="lg"><House size={20} /> Go home</Button>
            <Button to="/games" variant="secondary" size="lg"><Gamepad2 size={20} /> Play a game</Button>
            <Button to="/stories" variant="secondary" size="lg"><BookOpen size={20} /> Read a story</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
