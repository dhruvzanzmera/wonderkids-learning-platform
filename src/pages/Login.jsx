import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogIn, Mail, Sparkles } from 'lucide-react'
import AuthLayout from '../layouts/AuthLayout'
import Button from '../components/Button'
import FormField from '../components/FormField'
import PasswordInput from '../components/PasswordInput'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateEmail, hasErrors } from '../utils/validation'
import { useMascot } from '../components/useMascot'

export default function Login() {
  const { login, loginDemo } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/dashboard'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const mascot = useMascot('Hoot hoot! Welcome back!', { email: 'Type your email here!' })

  const submit = (e) => {
    e.preventDefault()
    const errs = { email: validateEmail(email), password: password ? '' : 'Please enter your password.' }
    setErrors(errs)
    setFormError('')
    if (hasErrors(errs)) return mascot.flash('wow', 'Oops! Check the boxes.')
    const res = login(email, password)
    if (!res.ok) {
      setFormError(res.error)
      mascot.flash('wow', 'Hmm, that didn’t work!')
      toast.error('Login failed', res.error)
      return
    }
    toast.success(`Welcome back, ${res.user.name.split(' ')[0]}!`, 'Ready for a new adventure?')
    navigate(from, { replace: true })
  }

  const demo = () => {
    const res = loginDemo()
    if (res.ok) {
      toast.success('Logged in to the demo account', 'Email: demo@wonderkids.fun · Password: wonder123')
      navigate(from, { replace: true })
    }
  }

  return (
    <AuthLayout title="Welcome back!" subtitle="Log in to collect stars, save scores and see your badges." character="owl" mood={mascot.mood} say={mascot.say} side={{ title: 'Hoot hoot! We missed you!', text: 'Your stars, scores and badges are waiting for you right where you left them.' }}>
      <form onSubmit={submit} noValidate className="space-y-5">
        {formError && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 ring-1 ring-rose-200" role="alert">{formError}</p>}
        <FormField label="Email" id="l-email" error={errors.email}>
          <div className="relative">
            <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
            <input id="l-email" type="email" {...mascot.field('email')} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" className={`input-k pl-11 ${errors.email ? 'has-error' : ''}`} />
          </div>
        </FormField>
        <FormField label="Password" id="l-pass" error={errors.password}>
          <PasswordInput id="l-pass" {...mascot.password()} value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        </FormField>
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm font-extrabold text-pink-500 hover:underline">Forgot password?</Link>
        </div>
        <Button type="submit" size="lg" className="w-full">
          <LogIn size={20} /> Log in
        </Button>
        <div className="flex items-center gap-3 text-xs font-extrabold uppercase text-ink-soft">
          <span className="h-px flex-1 bg-violet-100" /> or <span className="h-px flex-1 bg-violet-100" />
        </div>
        <Button variant="secondary" className="w-full" onClick={demo}>
          <Sparkles size={18} className="text-amber-500" /> Try the demo account
        </Button>
        <p className="text-center font-semibold text-ink-soft">
          New to WonderKids? <Link to="/register" state={location.state} className="font-extrabold text-pink-500 hover:underline">Create a free account</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
