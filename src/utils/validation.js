const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateEmail(v) {
  if (!v?.trim()) return 'Please enter your email.'
  if (!EMAIL_RE.test(v.trim())) return 'That email does not look quite right.'
  return ''
}

export function validatePassword(v) {
  if (!v) return 'Please enter a password.'
  if (v.length < 6) return 'Password needs at least 6 characters.'
  return ''
}

export function validateName(v) {
  if (!v?.trim()) return 'Please tell us your name.'
  if (v.trim().length < 2) return 'Name should be at least 2 letters.'
  if (v.trim().length > 40) return 'Name should be under 40 letters.'
  return ''
}

export function passwordStrength(pw = '') {
  let score = 0
  if (pw.length >= 6) score++
  if (pw.length >= 10) score++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
  if (/\d/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  const levels = [
    { label: 'Too short', color: 'bg-rose-400' },
    { label: 'Weak', color: 'bg-rose-400' },
    { label: 'Okay', color: 'bg-amber-400' },
    { label: 'Good', color: 'bg-lime-400' },
    { label: 'Strong', color: 'bg-emerald-500' },
    { label: 'Super strong', color: 'bg-emerald-500' },
  ]
  return { score, ...levels[score] }
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
