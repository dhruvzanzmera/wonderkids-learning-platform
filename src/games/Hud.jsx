import { motion } from 'framer-motion'

/* Small animated stat pills displayed above a game board. */
export function Hud({ items }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {items.map(({ label, value, icon: I, color = 'bg-violet-100 text-violet-700' }) => (
        <div key={label} className={`flex items-center gap-2 rounded-2xl px-4 py-2 ${color}`}>
          {I && <I size={18} />}
          <span className="text-xs font-extrabold uppercase tracking-wide opacity-75">{label}</span>
          <motion.span key={value} initial={{ scale: 1.5 }} animate={{ scale: 1 }} className="font-display text-lg font-bold">
            {value}
          </motion.span>
        </div>
      ))}
    </div>
  )
}

export function LevelPicker({ title = 'Choose your level', options, onPick }) {
  return (
    <div className="flex flex-col items-center py-10 text-center">
      <h2 className="text-3xl font-bold">{title}</h2>
      <div className="mt-8 grid w-full max-w-3xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((o, i) => (
          <motion.button
            key={o.value}
            onClick={() => onPick(o.value)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className={`rounded-[28px] bg-gradient-to-br ${o.gradient ?? 'from-violet-200 to-pink-200'} p-6 text-left shadow-card ring-4 ring-white`}
          >
            {o.art && <div className="mb-3">{o.art}</div>}
            <p className="font-display text-2xl font-semibold">{o.label}</p>
            <p className="mt-1 text-sm font-bold text-ink-soft">{o.desc}</p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

