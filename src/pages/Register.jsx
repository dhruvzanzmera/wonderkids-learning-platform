import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, User, UserPlus, Check } from 'lucide-react'
import AuthLayout from '../layouts/AuthLayout'
import Button from '../components/Button'
import FormField from '../components/FormField'
import PasswordInput from '../components/PasswordInput'
import Avatar from '../components/Avatar'
import { CHARACTER_KEYS, CHARACTERS } from '../illustrations/characters'
import { AGE_GROUPS } from '../data/site'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateEmail, validateName, validatePassword, passwordStrength, hasErrors } from '../utils/validation'
import { useMascot } from '../components/useMascot'

function validate(v) {
  return {
    name: validateName(v.name),
    email: validateEmail(v.email),
    password: validatePassword(v.password),
    confirm: !v.confirm ? 'Please type your password again.' : v.confirm !== v.password ? 'Passwords do not match.' : '',
    terms: v.terms ? '' : 'Please ask a grown-up to agree to the rules.',
  }
}

export default function Register() {
  const { register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [v, setV] = useState({ name: '', email: '', password: '', confirm: '', ageGroup: '6-8', avatar: 'lion', terms: false })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const strength = passwordStrength(v.password)
  const mascot = useMascot(`Hi! I’m ${CHARACTERS[v.avatar].name}. Pick me!`, { name: 'What a lovely name!', email: 'A grown-up’s email is fine!' })

  const update = (k, value) => {
    const next = { ...v, [k]: value }
    setV(next)
    if (touched[k] || (k === 'password' && touched.confirm)) setErrors(validate(next))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(v))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    setTouched({ name: true, email: true, password: true, confirm: true, terms: true })
    if (hasErrors(errs)) {
      toast.error('Almost there!', 'Please fix the highlighted fields.')
      mascot.flash('wow', 'Almost there!')
      return
    }
    const res = register({ name: v.name, email: v.email, password: v.password, ageGroup: v.ageGroup, avatar: v.avatar, avatarBg: CHARACTERS[v.avatar].bg })
    if (!res.ok) {
      setErrors((x) => ({ ...x, email: res.error }))
      toast.error('Could not create account', res.error)
      return
    }
    toast.success(`Welcome to WonderKids, ${v.name.trim().split(' ')[0]}!`, 'Here are 50 bonus stars to get you started.')
    navigate(location.state?.from || '/dashboard', { replace: true })
  }

  const err = (k) => touched[k] && errors[k]

  return (
    <AuthLayout title="Create your account" subtitle="It’s free! Save your progress, earn stars and unlock badges." character={v.avatar} mood={mascot.mood} say={mascot.say} side={{ title: 'Pick a buddy and let’s go!', text: 'Your chosen WonderPal will be your avatar across the whole site.' }}>
      <form onSubmit={submit} noValidate className="space-y-5">
        <div>
          <span className="label-k">Choose your avatar</span>
          <div className="flex flex-wrap gap-3">
            {CHARACTER_KEYS.map((k) => (
              <motion.button type="button" key={k} onClick={() => { update('avatar', k); mascot.flash('happy', `Yay! You picked ${CHARACTERS[k].name}!`) }} whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} className={`relative rounded-full ${v.avatar === k ? 'ring-4 ring-pink-400' : 'ring-2 ring-transparent'}`} aria-label={`Choose ${CHARACTERS[k].name} the ${CHARACTERS[k].species}`} aria-pressed={v.avatar === k}>
                <Avatar character={k} bg={CHARACTERS[k].bg} size={56} ring={false} />
                {v.avatar === k && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-pink-500 text-white"><Check size={12} /></span>}
              </motion.button>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Your name" id="r-name" error={err('name')}>
            <div className="relative">
              <User size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
              <input id="r-name" {...mascot.field('name')} value={v.name} onChange={(e) => update('name', e.target.value)} onBlur={(e) => { blur('name')(e); mascot.field('name').onBlur() }} placeholder="Alex" autoComplete="name" className={`input-k pl-11 ${err('name') ? 'has-error' : ''}`} />
            </div>
          </FormField>
          <FormField label="Age group" id="r-age">
            <select id="r-age" value={v.ageGroup} onChange={(e) => update('ageGroup', e.target.value)} className="input-k">
              {AGE_GROUPS.map((a) => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>
          </FormField>
        </div>
        <FormField label="Email (a grown-up’s is fine)" id="r-email" error={err('email')}>
          <div className="relative">
            <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
            <input id="r-email" {...mascot.field('email')} type="email" value={v.email} onChange={(e) => update('email', e.target.value)} onBlur={(e) => { blur('email')(e); mascot.field('email').onBlur() }} placeholder="you@example.com" autoComplete="email" className={`input-k pl-11 ${err('email') ? 'has-error' : ''}`} />
          </div>
        </FormField>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Password" id="r-pass" error={err('password')}>
            <PasswordInput id="r-pass" {...mascot.password('password')} value={v.password} onChange={(e) => update('password', e.target.value)} onBlur={(e) => { blur('password')(e); mascot.password('password').onBlur() }} error={err('password')} autoComplete="new-password" />
          </FormField>
          <FormField label="Confirm password" id="r-confirm" error={err('confirm')}>
            <PasswordInput id="r-confirm" {...mascot.password('password2')} value={v.confirm} onChange={(e) => update('confirm', e.target.value)} onBlur={(e) => { blur('confirm')(e); mascot.password('password2').onBlur() }} error={err('confirm')} autoComplete="new-password" />
          </FormField>
        </div>
        {v.password && (
          <div>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className={`h-2 flex-1 rounded-full transition ${i <= strength.score ? strength.color : 'bg-violet-100'}`} />
              ))}
            </div>
            <p className="mt-1 text-xs font-extrabold text-ink-soft">Password strength: {strength.label}</p>
          </div>
        )}
        <FormField error={err('terms')}>
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-violet-50/70 p-3">
            <input type="checkbox" checked={v.terms} onChange={(e) => { update('terms', e.target.checked); setTouched((t) => ({ ...t, terms: true })) }} className="mt-1 h-5 w-5 accent-pink-500" />
            <span className="text-sm font-semibold text-ink-soft">A grown-up has helped me and we agree to play kindly and keep passwords secret.</span>
          </label>
        </FormField>
        <Button type="submit" size="lg" className="w-full">
          <UserPlus size={20} /> Create my account
        </Button>
        <p className="text-center font-semibold text-ink-soft">
          Already have an account? <Link to="/login" state={location.state} className="font-extrabold text-pink-500 hover:underline">Log in</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
