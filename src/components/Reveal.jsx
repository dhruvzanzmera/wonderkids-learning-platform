import { motion } from 'framer-motion'

/* Scroll-triggered entrance animation wrapper. */
export default function Reveal({ children, delay = 0, y = 32, className, as = 'div', ...rest }) {
  const M = motion[as] ?? motion.div
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </M>
  )
}
