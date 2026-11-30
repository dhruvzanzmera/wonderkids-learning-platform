import { useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'

export default function PasswordInput({ id, value, onChange, onBlur, onFocus, onShowChange, error, placeholder = '••••••••', autoComplete = 'current-password' }) {
  const [show, setShow] = useState(false)
  const toggle = () => {
    setShow((s) => !s)
    onShowChange?.(!show)
  }
  return (
    <div className="relative">
      <Lock size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
      <input
        id={id}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`input-k pl-11 pr-12 ${error ? 'has-error' : ''}`}
      />
      <button type="button" onClick={toggle} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-1.5 text-ink-soft transition hover:bg-violet-50 hover:text-ink" aria-label={show ? 'Hide password' : 'Show password'}>
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}
