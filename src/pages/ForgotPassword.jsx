import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, KeyRound, Mail, Send, ShieldCheck } from 'lucide-react'
import AuthLayout from '../layouts/AuthLayout'
import Button from '../components/Button'
import FormField from '../components/FormField'
import PasswordInput from '../components/PasswordInput'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateEmail, validatePassword } from '../utils/validation'
import { useMascot } from '../components/useMascot'

const STEPS = ['Email', 'Code', 'New password']

export default function ForgotPassword() {
  const { findByEmail, resetPassword } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sentCode, setSentCode] = useState('')
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [error, setError] = useState('')
  const mascot = useMascot(['Bruno to the rescue!', 'Check the notification for your code!', 'Choose a new secret password!'][step], { email: 'Which email did you use?', code: 'Six little numbers!' })

  const sendCode = (e) => {
    e.preventDefault()
    const err = validateEmail(email)
    if (err) return setError(err)
    if (!findByEmail(email)) return setError('We could not find an account with that email.')
    const c = String(Math.floor(100000 + Math.random() * 900000))
    setSentCode(c)
    setError('')
    setStep(1)
    toast.info('Demo reset code sent!', `This is a demo, so here is your code: ${c}`)
  }

  const checkCode = (e) => {
    e.preventDefault()
    if (code.trim() !== sentCode) return setError('That code is not right. Check the notification and try again.')
    setError('')
    setStep(2)
  }

  const save = (e) => {
    e.preventDefault()
    const err = validatePassword(pw) || (pw !== pw2 ? 'Passwords do not match.' : '')
    if (err) return setError(err)
    const res = resetPassword(email, pw)
    if (!res.ok) return setError(res.error)
    toast.success('Password updated!', 'You can now log in with your new password.')
    navigate('/login')
  }

  return (
    <AuthLayout title="Forgot your password?" subtitle="No worries! It happens to everyone. Let’s get you back in." character="bear" mood={mascot.mood} say={mascot.say} side={{ title: 'Bruno to the rescue!', text: 'Three quick steps and you will be back to playing in no time.' }}>
      <div className="mb-6 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-sm font-bold transition ${i <= step ? 'bg-pink-500 text-white' : 'bg-violet-100 text-ink-soft'}`}>{i + 1}</span>
            <span className={`hidden text-sm font-extrabold sm:inline ${i <= step ? 'text-ink' : 'text-ink-soft'}`}>{s}</span>
            {i < STEPS.length - 1 && <span className={`h-1 flex-1 rounded-full ${i < step ? 'bg-pink-400' : 'bg-violet-100'}`} />}
          </div>
        ))}
      </div>
      {error && <p className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 ring-1 ring-rose-200" role="alert">{error}</p>}
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.form key="s0" onSubmit={sendCode} noValidate initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
            <FormField label="Your account email" id="f-email">
              <div className="relative">
                <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
                <input id="f-email" {...mascot.field('email')} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-k pl-11" autoComplete="email" />
              </div>
            </FormField>
            <Button type="submit" size="lg" className="w-full"><Send size={18} /> Send reset code</Button>
          </motion.form>
        )}
        {step === 1 && (
          <motion.form key="s1" onSubmit={checkCode} noValidate initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
            <p className="rounded-2xl bg-sky-50 p-4 text-sm font-semibold text-sky-800">
              We “sent” a 6-digit code to <b>{email}</b>. Since this is a demo without email, the code is shown in the notification: <b>{sentCode}</b>
            </p>
            <FormField label="Enter the 6-digit code" id="f-code">
              <div className="relative">
                <ShieldCheck size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
                <input id="f-code" {...mascot.field('code')} inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} placeholder="123456" className="input-k pl-11 font-display text-xl tracking-[0.4em]" />
              </div>
            </FormField>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => { setStep(0); setError('') }}><ArrowLeft size={18} /> Back</Button>
              <Button type="submit" className="flex-1">Verify code</Button>
            </div>
          </motion.form>
        )}
        {step === 2 && (
          <motion.form key="s2" onSubmit={save} noValidate initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
            <FormField label="New password" id="f-pw">
              <PasswordInput id="f-pw" {...mascot.password('password')} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" />
            </FormField>
            <FormField label="Repeat new password" id="f-pw2">
              <PasswordInput id="f-pw2" {...mascot.password('password2')} value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" />
            </FormField>
            <Button type="submit" size="lg" variant="green" className="w-full"><KeyRound size={18} /> Save new password</Button>
          </motion.form>
        )}
      </AnimatePresence>
      <p className="mt-6 text-center font-semibold text-ink-soft">
        Remembered it? <Link to="/login" className="font-extrabold text-pink-500 hover:underline">Back to log in</Link>
      </p>
    </AuthLayout>
  )
}
