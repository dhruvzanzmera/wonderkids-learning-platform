import { Character } from '../illustrations/characters'

/* Round avatar showing a character's head on a soft gradient. */
export default function Avatar({ user, character, bg, size = 48, className = '', ring = true, animated = true }) {
  const name = character ?? user?.avatar ?? 'lion'
  const gradient = bg ?? user?.avatarBg ?? 'from-amber-200 to-orange-300'
  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br ${gradient} ${ring ? 'shadow-soft ring-4 ring-white' : ''} ${className}`}
      style={{ width: size, height: size }}
    >
      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-white/25" aria-hidden="true" />
      <Character name={name} size={size * 0.96} crop animated={animated} className="relative" />
    </span>
  )
}
