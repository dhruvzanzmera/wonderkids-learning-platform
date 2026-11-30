import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', className = '' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'
  return (
    <Reveal className={`mb-10 flex max-w-2xl flex-col gap-3 ${alignCls} ${className}`}>
      {eyebrow && <span className="chip-k bg-white text-pink-500 shadow-soft ring-1 ring-pink-100">{eyebrow}</span>}
      <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">{title}</h2>
      {subtitle && <p className="text-base font-semibold text-ink-soft sm:text-lg">{subtitle}</p>}
    </Reveal>
  )
}
