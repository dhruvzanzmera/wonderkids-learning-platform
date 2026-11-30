import { Logo } from '../illustrations/decor'

/* Lightweight branded loader shown while a code-split chunk downloads. */
export default function PageLoader({ label = 'Loading the fun…', compact = false }) {
  return (
    <div className={`grid place-items-center ${compact ? 'py-16' : 'min-h-[60vh]'}`} role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <span className="absolute inset-0 animate-ping rounded-[20px] bg-pink-300/50" />
          <Logo size={56} className="relative animate-[wiggle_1.2s_ease-in-out_infinite]" />
        </div>
        <div className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 animate-bounce rounded-full bg-gradient-to-br from-orange-400 to-pink-500" style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </div>
        <p className="font-display text-ink-soft">{label}</p>
      </div>
    </div>
  )
}
