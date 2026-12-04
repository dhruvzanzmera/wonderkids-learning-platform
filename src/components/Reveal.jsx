import { useEffect, useRef, useState } from 'react'
import { observeOnce } from '../utils/viewport'

/* Scroll-triggered entrance animation wrapper backed by a single shared IntersectionObserver. */
export default function Reveal({ children, delay = 0, y = 24, className = '', as = 'div', style, ...rest }) {
  const Tag = as
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => observeOnce(ref.current, () => setShown(true)), [])

  return (
    <Tag
      ref={ref}
      className={`wk-reveal ${shown ? 'wk-reveal-visible' : ''} ${className}`}
      style={{ '--wk-y': `${y}px`, '--wk-delay': `${delay}s`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
