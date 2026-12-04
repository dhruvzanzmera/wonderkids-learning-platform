export default function FormField({ label, error, id, children, hint }) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="label-k">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="wk-fade-in mt-1.5 text-sm font-bold text-rose-500" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs font-semibold text-ink-soft">{hint}</p>
      ) : null}
    </div>
  )
}
