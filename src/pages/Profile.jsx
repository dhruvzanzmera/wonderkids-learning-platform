import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, KeyRound, RotateCcw, Save, Trash, TriangleExclamationPoint, User } from 'lucide-react'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import FormField from '../components/FormField'
import PasswordInput from '../components/PasswordInput'
import Modal from '../components/Modal'
import Reveal from '../components/Reveal'
import { CHARACTER_KEYS, CHARACTERS, Character } from '../illustrations/characters'
import { Cloud, Landscape, Sparkle } from '../illustrations/decor'
import { AGE_GROUPS, AVATAR_BACKGROUNDS } from '../data/site'
import { SUBJECTS } from '../data/subjects'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateEmail, validateName, validatePassword, hasErrors } from '../utils/validation'

export default function Profile() {
  const { user, updateProfile, changePassword, resetProgress, deleteAccount } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    ageGroup: user.ageGroup,
    bio: user.bio || '',
    favoriteSubject: user.favoriteSubject || 'science',
    avatar: user.avatar,
    avatarBg: user.avatarBg,
  })
  const [errors, setErrors] = useState({})
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwErrors, setPwErrors] = useState({})
  const [confirm, setConfirm] = useState(null) // 'reset' | 'delete'

  const [pickedAt, setPickedAt] = useState(0)
  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (k === 'avatar') {
      const t = Date.now()
      setPickedAt(t)
      setTimeout(() => setPickedAt((p) => (p === t ? 0 : p)), 1200)
    }
  }
  const dirty = Object.keys(form).some((k) => (form[k] ?? '') !== (user[k] ?? ''))

  const save = (e) => {
    e.preventDefault()
    const errs = { name: validateName(form.name), email: validateEmail(form.email), bio: form.bio.length > 160 ? 'Keep your bio under 160 characters.' : '' }
    setErrors(errs)
    if (hasErrors(errs)) return toast.error('Please check your details')
    const res = updateProfile({ ...form, name: form.name.trim(), bio: form.bio.trim() })
    if (!res.ok) {
      setErrors((x) => ({ ...x, email: res.error }))
      return toast.error('Could not save', res.error)
    }
    toast.success('Profile saved!', 'Looking great!')
  }

  const savePassword = (e) => {
    e.preventDefault()
    const errs = {
      current: pw.current ? '' : 'Enter your current password.',
      next: validatePassword(pw.next) || (pw.next && pw.next === pw.current ? 'Choose a different password.' : ''),
      confirm: pw.confirm !== pw.next ? 'Passwords do not match.' : '',
    }
    setPwErrors(errs)
    if (hasErrors(errs)) return
    const res = changePassword(pw.current, pw.next)
    if (!res.ok) {
      setPwErrors({ current: res.error })
      return toast.error('Password not changed', res.error)
    }
    setPw({ current: '', next: '', confirm: '' })
    toast.success('Password changed!', 'Use your new password next time you log in.')
  }

  const doConfirm = () => {
    if (confirm === 'reset') {
      resetProgress()
      toast.info('Progress reset', 'A fresh start! All stars and scores are cleared.')
    } else {
      deleteAccount()
      toast.info('Account deleted', 'Your account and progress were removed from this device.')
      navigate('/')
    }
    setConfirm(null)
  }

  return (
    <div className="container-k pt-6">
      <Button to="/dashboard" variant="secondary" size="sm" className="mb-4">
        <ArrowLeft size={16} /> Back to dashboard
      </Button>
      <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
        <Reveal className="h-fit rounded-[36px] bg-white p-6 text-center shadow-card lg:sticky lg:top-28">
          <div className={`relative -mx-2 -mt-2 flex h-64 items-end justify-center overflow-hidden rounded-[30px] bg-gradient-to-br ${form.avatarBg}`}>
            <span className="wk-dots-light absolute inset-0" />
            <Cloud size={110} className="absolute -left-4 top-3 opacity-80" />
            <Sparkle size={20} color="#fff" className="absolute right-6 top-6 animate-twinkle" />
            <Landscape className="absolute inset-x-0 bottom-0 h-14 w-full" />
            <motion.div key={form.avatar} initial={{ y: 80, scale: 0.6 }} animate={{ y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} className="relative -mb-1">
              <Character name={form.avatar} size={210} mood={pickedAt ? 'happy' : 'smile'} />
            </motion.div>
            <span className="absolute bottom-3 left-3">
              <Avatar character={form.avatar} bg={form.avatarBg} size={56} />
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-bold">{form.name || 'Your name'}</h1>
          <p className="font-semibold text-ink-soft">Best friends with {CHARACTERS[form.avatar].name} the {CHARACTERS[form.avatar].species}</p>
          {form.bio && <p className="mt-3 rounded-2xl bg-violet-50 p-3 text-sm font-semibold">“{form.bio}”</p>}

          <div className="mt-6 text-left">
            <p className="label-k">Choose your WonderPal</p>
            <div className="flex flex-wrap justify-center gap-2">
              {CHARACTER_KEYS.map((k) => (
                <button key={k} type="button" onClick={() => set('avatar', k)} className={`relative rounded-full ${form.avatar === k ? 'ring-4 ring-pink-400' : ''}`} aria-label={`Use ${CHARACTERS[k].name}`} aria-pressed={form.avatar === k}>
                  <Avatar character={k} bg={form.avatarBg} size={48} ring={false} />
                </button>
              ))}
            </div>
            <p className="label-k mt-4">Background color</p>
            <div className="flex flex-wrap justify-center gap-2">
              {AVATAR_BACKGROUNDS.map((bg) => (
                <button key={bg} type="button" onClick={() => set('avatarBg', bg)} className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br ${bg} ${form.avatarBg === bg ? 'ring-4 ring-ink' : 'ring-2 ring-white'}`} aria-label="Choose background color">
                  {form.avatarBg === bg && <Check size={16} />}
                </button>
              ))}
            </div>
          </div>
          <Button className="mt-6 w-full" onClick={save} disabled={!dirty}>
            <Save size={18} /> Save avatar & profile
          </Button>
        </Reveal>

        <div className="space-y-8">
          <Reveal className="rounded-[36px] bg-white p-6 shadow-card sm:p-8">
            <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold"><User className="text-pink-500" /> Profile details</h2>
            <form onSubmit={save} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Name" id="p-name" error={errors.name}>
                  <input id="p-name" value={form.name} onChange={(e) => set('name', e.target.value)} className={`input-k ${errors.name ? 'has-error' : ''}`} />
                </FormField>
                <FormField label="Email" id="p-email" error={errors.email}>
                  <input id="p-email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={`input-k ${errors.email ? 'has-error' : ''}`} />
                </FormField>
                <FormField label="Age group" id="p-age">
                  <select id="p-age" value={form.ageGroup} onChange={(e) => set('ageGroup', e.target.value)} className="input-k">
                    {AGE_GROUPS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
                  </select>
                </FormField>
                <FormField label="Favourite subject" id="p-fav">
                  <select id="p-fav" value={form.favoriteSubject} onChange={(e) => set('favoriteSubject', e.target.value)} className="input-k">
                    {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                </FormField>
              </div>
              <FormField label="About me" id="p-bio" error={errors.bio} hint={`${form.bio.length}/160`}>
                <textarea id="p-bio" rows={3} maxLength={160} value={form.bio} onChange={(e) => set('bio', e.target.value)} placeholder="I love dinosaurs and drawing rainbows!" className={`input-k resize-none ${errors.bio ? 'has-error' : ''}`} />
              </FormField>
              <div className="flex flex-wrap gap-3">
                <Button type="submit" disabled={!dirty}><Save size={18} /> Save changes</Button>
                <Button
                  variant="ghost"
                  disabled={!dirty}
                  onClick={() => {
                    setForm({ name: user.name, email: user.email, ageGroup: user.ageGroup, bio: user.bio || '', favoriteSubject: user.favoriteSubject || 'science', avatar: user.avatar, avatarBg: user.avatarBg })
                    setErrors({})
                  }}
                >
                  <RotateCcw size={18} /> Undo changes
                </Button>
              </div>
            </form>
          </Reveal>

          <Reveal className="rounded-[36px] bg-white p-6 shadow-card sm:p-8">
            <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold"><KeyRound className="text-violet-500" /> Change password</h2>
            <form onSubmit={savePassword} noValidate className="grid gap-5 sm:grid-cols-3">
              <FormField label="Current" id="p-cur" error={pwErrors.current}>
                <PasswordInput id="p-cur" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} error={pwErrors.current} />
              </FormField>
              <FormField label="New" id="p-new" error={pwErrors.next}>
                <PasswordInput id="p-new" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} error={pwErrors.next} autoComplete="new-password" />
              </FormField>
              <FormField label="Repeat new" id="p-rep" error={pwErrors.confirm}>
                <PasswordInput id="p-rep" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} error={pwErrors.confirm} autoComplete="new-password" />
              </FormField>
              <div className="sm:col-span-3">
                <Button type="submit" variant="sky"><KeyRound size={18} /> Update password</Button>
              </div>
            </form>
          </Reveal>

          <Reveal className="rounded-[36px] bg-rose-50 p-6 ring-2 ring-rose-100 sm:p-8">
            <h2 className="mb-2 flex items-center gap-2 text-2xl font-semibold text-rose-600"><TriangleExclamationPoint /> Grown-up zone</h2>
            <p className="mb-5 font-semibold text-ink-soft">These actions cannot be undone. Please ask a grown-up first!</p>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => setConfirm('reset')}><RotateCcw size={18} /> Reset all progress</Button>
              <Button variant="danger" onClick={() => setConfirm('delete')}><Trash size={18} /> Delete account</Button>
            </div>
          </Reveal>
        </div>
      </div>

      <Modal open={!!confirm} onClose={() => setConfirm(null)} title={confirm === 'delete' ? 'Delete your account?' : 'Reset all progress?'}>
        <p className="font-semibold text-ink-soft">
          {confirm === 'delete'
            ? 'This removes your account, stars, scores and badges from this device forever.'
            : 'All your stars, game scores, lessons, stories and badges will be cleared. Your account stays.'}
        </p>
        <div className="mt-6 flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setConfirm(null)}>Cancel</Button>
          <Button variant="danger" className="flex-1" onClick={doConfirm}>{confirm === 'delete' ? 'Yes, delete' : 'Yes, reset'}</Button>
        </div>
      </Modal>
    </div>
  )
}
