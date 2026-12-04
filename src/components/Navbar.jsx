import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, LayoutDashboard, LogIn, LogOut, Menu, Star, User, UserPlus, Volume2, VolumeX, X } from 'lucide-react'
import { Logo } from '../illustrations/decor'
import { Character } from '../illustrations/characters'
import { NAV_LINKS } from '../data/site'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { isMuted, setMuted, sfx } from '../utils/sound'
import Avatar from './Avatar'
import Button from './Button'
import Icon from './Icon'

function SoundToggle() {
  const [muted, setM] = useState(isMuted)
  const toggle = () => {
    setMuted(!muted)
    setM(!muted)
    if (muted) sfx.pop()
  }
  return (
    <button
      onClick={toggle}
      className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-ink shadow-soft ring-1 ring-violet-100 transition hover:-translate-y-0.5 hover:text-pink-500"
      aria-label={muted ? 'Turn sounds on' : 'Turn sounds off'}
      title={muted ? 'Sounds off' : 'Sounds on'}
    >
      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
    </button>
  )
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menuRef = useRef(null)

  // Smart sticky header: compact after scrolling, hides while scrolling down,
  // reappears on any scroll up. Work is batched to one update per frame.
  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 260)
        last = y
      }
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus when the route changes
  const [lastPath, setLastPath] = useState(location.pathname)
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname)
    setOpen(false)
    setMenu(false)
  }

  useEffect(() => {
    if (!open && !menu) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setMenu(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, menu])

  useEffect(() => {
    if (!menu) return
    const onDown = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenu(false)
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [menu])

  const handleLogout = () => {
    logout()
    toast.info('See you soon!', 'You have been logged out safely.')
    navigate('/')
  }

  const linkCls = ({ isActive }) =>
    `relative rounded-2xl px-2.5 py-2 font-display text-[15px] font-medium transition-colors duration-150 ${isActive ? 'bg-pink-100 text-pink-600' : 'text-ink hover:bg-pink-50/70 hover:text-pink-500'}`

  return (
    <header
      className={`sticky top-0 z-50 transition-[padding,transform] duration-300 ease-out ${scrolled ? 'py-2' : 'py-3 sm:py-4'} ${hidden && !open && !menu ? '-translate-y-[110%]' : 'translate-y-0'}`}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="container-k">
        <nav className={`flex items-center justify-between gap-3 rounded-[28px] px-3 py-2 transition-shadow duration-200 sm:px-4 ${scrolled ? 'bg-white/95 shadow-card ring-1 ring-violet-100/70' : 'bg-white/85 ring-1 ring-white/80'}`}>
          <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="WonderKids home">
            <span className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
              <Logo size={42} />
            </span>
            <span className="leading-none">
              <span className="block font-display text-xl font-bold text-ink sm:text-2xl">
                Wonder<span className="text-pink-500">Kids</span>
              </span>
              <span className="hidden text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-soft sm:block">Play · Learn · Explore</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className={linkCls}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <SoundToggle />
            {user ? (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenu((m) => !m)}
                  className="flex items-center gap-2 rounded-2xl bg-white py-1 pl-1 pr-2 shadow-soft ring-1 ring-violet-100 transition hover:ring-violet-200"
                  aria-haspopup="menu"
                  aria-expanded={menu}
                >
                  <Avatar user={user} size={34} ring={false} />
                  <span className="hidden items-center gap-1 rounded-xl bg-amber-100 px-2 py-0.5 text-sm font-extrabold text-amber-700 sm:flex">
                    <Star size={14} className="fill-amber-400 text-amber-500" />
                    {user.progress.points}
                  </span>
                  <ChevronDown size={16} className={`transition ${menu ? 'rotate-180' : ''}`} />
                </button>
                {menu && (
                  <div
                    role="menu"
                    className="wk-pop-in absolute right-0 mt-3 w-60 max-w-[calc(100vw-2rem)] origin-top-right rounded-3xl bg-white p-2 shadow-card ring-1 ring-violet-100"
                  >
                    <div className="px-3 py-2">
                      <p className="truncate font-display text-lg font-semibold">{user.name}</p>
                      <p className="truncate text-xs font-semibold text-ink-soft">{user.email}</p>
                    </div>
                    <Link to="/dashboard" role="menuitem" className="flex items-center gap-2 rounded-2xl px-3 py-2.5 font-bold hover:bg-violet-50">
                      <LayoutDashboard size={18} className="text-violet-500" /> My Dashboard
                    </Link>
                    <Link to="/profile" role="menuitem" className="flex items-center gap-2 rounded-2xl px-3 py-2.5 font-bold hover:bg-violet-50">
                      <User size={18} className="text-pink-500" /> Edit Profile
                    </Link>
                    <button onClick={handleLogout} role="menuitem" className="flex w-full items-center gap-2 rounded-2xl px-3 py-2.5 font-bold text-rose-500 hover:bg-rose-50">
                      <LogOut size={18} /> Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Button to="/login" variant="secondary" size="sm">
                  <LogIn size={16} /> Log in
                </Button>
                <Button to="/register" size="sm">
                  <UserPlus size={16} /> Join free
                </Button>
              </div>
            )}
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-white lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-nav" className="wk-pop-in pb-4 lg:hidden">
            <div className="mt-2 grid grid-cols-2 gap-2 rounded-[28px] bg-white p-3 shadow-card ring-1 ring-violet-100 sm:grid-cols-4">
              <div className="col-span-2 flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-100 via-pink-100 to-amber-100 px-3 sm:col-span-4">
                <Character name={user?.avatar ?? 'owl'} size={64} animated={false} className="-mb-3 shrink-0" />
                <p className="py-3 font-display text-lg font-medium">{user ? `Where to next, ${user.name.split(' ')[0]}?` : 'Where shall we go today?'}</p>
              </div>
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-2xl px-3 py-3 font-display font-medium transition ${isActive ? 'bg-pink-100 text-pink-600' : 'bg-violet-50/60 hover:bg-violet-100'}`
                  }
                >
                  <Icon name={l.icon} size={18} /> {l.label}
                </NavLink>
              ))}
              {!user && (
                <div className="col-span-2 grid grid-cols-2 gap-2 pt-1 sm:hidden">
                  <Button to="/login" variant="secondary" size="sm" className="w-full">
                    <LogIn size={16} /> Log in
                  </Button>
                  <Button to="/register" size="sm" className="w-full">
                    <UserPlus size={16} /> Join free
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
