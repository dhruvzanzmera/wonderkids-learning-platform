import { AnimatePresence, motion } from 'framer-motion'

export default function FormField({ label, error, id, children, hint }) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="label-k">
          {label}
        </label>
      )}
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="err"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-sm font-bold text-rose-500"
            role="alert"
          >
            {error}
          </motion.p>
        ) : hint ? (
          <p className="mt-1.5 text-xs font-semibold text-ink-soft">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
