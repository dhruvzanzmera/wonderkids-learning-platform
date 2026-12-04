import { Link } from 'react-router-dom'
import { cn } from '../utils/helpers'

const VARIANTS = {
  primary: 'bg-gradient-to-b from-orange-400 to-pink-500 text-white shadow-[0_6px_0_0_#be185d] hover:brightness-105',
  secondary: 'bg-white text-ink ring-2 ring-violet-100 shadow-[0_6px_0_0_#e9d5ff] hover:ring-violet-200',
  sky: 'bg-gradient-to-b from-sky-400 to-indigo-500 text-white shadow-[0_6px_0_0_#3730a3]',
  green: 'bg-gradient-to-b from-emerald-400 to-teal-500 text-white shadow-[0_6px_0_0_#0f766e]',
  yellow: 'bg-gradient-to-b from-yellow-300 to-amber-400 text-ink shadow-[0_6px_0_0_#d97706]',
  danger: 'bg-gradient-to-b from-rose-400 to-rose-500 text-white shadow-[0_6px_0_0_#9f1239]',
  ghost: 'bg-transparent text-ink hover:bg-violet-100/70',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm rounded-2xl',
  md: 'px-6 py-3 text-base rounded-2xl',
  lg: 'px-8 py-4 text-lg rounded-3xl',
}

export default function Button({ to, href, variant = 'primary', size = 'md', className, children, disabled, ...rest }) {
  const interaction =
    variant === 'ghost'
      ? 'active:scale-[0.96]'
      : 'hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-1 active:scale-[0.98] active:shadow-[0_2px_0_0_rgba(0,0,0,0.15)]'

  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wide transition-[transform,filter,box-shadow] duration-150 select-none',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-300',
    VARIANTS[variant],
    SIZES[size],
    interaction,
    disabled && 'opacity-50 pointer-events-none',
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  )
}
