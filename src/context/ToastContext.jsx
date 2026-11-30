import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck, CircleX, Info, Trophy, X } from 'lucide-react'

const ToastContext = createContext(null)

const STYLES = {
  success: { icon: CircleCheck, ring: 'ring-emerald-200', iconBg: 'bg-emerald-100 text-emerald-600' },
  error: { icon: CircleX, ring: 'ring-rose-200', iconBg: 'bg-rose-100 text-rose-600' },
  info: { icon: Info, ring: 'ring-sky-200', iconBg: 'bg-sky-100 text-sky-600' },
  achievement: { icon: Trophy, ring: 'ring-amber-200', iconBg: 'bg-amber-100 text-amber-600' },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef({})

  const dismiss = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
    clearTimeout(timers.current[id])
    delete timers.current[id]
  }, [])

  const push = useCallback(
    (type, title, message, duration = 3800) => {
      const id = Math.random().toString(36).slice(2)
      setToasts((t) => [...t.slice(-3), { id, type, title, message }])
      timers.current[id] = setTimeout(() => dismiss(id), duration)
      return id
    },
    [dismiss],
  )

  const api = useMemo(
    () => ({
      success: (title, message) => push('success', title, message),
      error: (title, message) => push('error', title, message),
      info: (title, message) => push('info', title, message),
      achievement: (title, message) => push('achievement', title, message, 5200),
      dismiss,
    }),
    [push, dismiss],
  )

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-3 px-4 sm:items-end sm:pr-6" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => {
            const s = STYLES[t.type] ?? STYLES.info
            const Icon = s.icon
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: -24, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 60, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-3xl bg-white p-4 shadow-card ring-2 ${s.ring}`}
                role="status"
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl ${s.iconBg}`}>
                  <Icon size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-base font-semibold text-ink">{t.title}</p>
                  {t.message && <p className="text-sm font-semibold text-ink-soft">{t.message}</p>}
                </div>
                <button onClick={() => dismiss(t.id)} className="rounded-full p-1 text-ink-soft transition hover:bg-violet-50 hover:text-ink" aria-label="Dismiss notification">
                  <X size={16} />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
