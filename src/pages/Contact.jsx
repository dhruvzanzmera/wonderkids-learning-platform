import { useState } from 'react'
import { ChevronDown, Clock, Mail, MapPin, Phone, Send, CircleCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import FormField from '../components/FormField'
import Confetti from '../components/Confetti'
import Floating from '../components/Floating'
import { Character } from '../illustrations/characters'
import { FAQS } from '../data/site'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../context/AuthContext'
import { validateEmail, validateName, hasErrors } from '../utils/validation'
import { readJSON, writeJSON, uid } from '../utils/storage'

const TOPICS = ['General question', 'Feedback & ideas', 'Report a problem', 'Schools & teachers', 'Partnerships']

function validate(v) {
  return {
    name: validateName(v.name),
    email: validateEmail(v.email),
    topic: v.topic ? '' : 'Please choose a topic.',
    message: !v.message.trim() ? 'Please write a message.' : v.message.trim().length < 15 ? 'Please write at least 15 characters.' : '',
  }
}

export default function Contact() {
  const { user } = useAuth()
  const toast = useToast()
  const [values, setValues] = useState({ name: user?.name ?? '', email: user?.email ?? '', topic: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(null)
  const [faq, setFaq] = useState(0)

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, topic: true, message: true })
    if (hasErrors(errs)) {
      toast.error('Please check the form', 'A few fields need a little fix.')
      return
    }
    setSending(true)
    setTimeout(() => {
      const ticket = { id: uid().toUpperCase().slice(-6), ...values, at: new Date().toISOString() }
      writeJSON('messages', [ticket, ...readJSON('messages', [])])
      setSending(false)
      setSent(ticket)
      toast.success('Message sent!', 'Thanks for writing to WonderKids.')
    }, 900)
  }

  const reset = () => {
    setSent(null)
    setValues({ name: user?.name ?? '', email: user?.email ?? '', topic: '', message: '' })
    setErrors({})
    setTouched({})
  }

  return (
    <>
      <PageHero eyebrow="Contact us" title={<>We’d love to <span className="text-gradient">hear from you!</span></>} subtitle="Questions, ideas or a story your child loved? Send us a note — our friendly team reads every message." character="boy"
        bubble={[ 'Say hello to us!', 'We read every message!' ]} gradient="from-sky-200 via-emerald-100 to-amber-100" />

      <section className="container-k mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="order-2 space-y-4 lg:order-1">
          {[
            { icon: Mail, title: 'Email us', text: 'hello@wonderkids.fun', c: 'bg-pink-100 text-pink-600' },
            { icon: Phone, title: 'Call us', text: '+1 (555) 012-3456', c: 'bg-sky-100 text-sky-600' },
            { icon: MapPin, title: 'Visit us', text: '7 Rainbow Lane, Dreamville', c: 'bg-amber-100 text-amber-600' },
            { icon: Clock, title: 'Opening hours', text: 'Mon–Fri · 9am to 5pm', c: 'bg-emerald-100 text-emerald-600' },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="flex items-center gap-4 rounded-[28px] bg-white p-5 shadow-soft transition-transform duration-150 hover:translate-x-1.5">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${c.c}`}>
                  <c.icon size={22} />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">{c.title}</p>
                  <p className="font-semibold text-ink-soft">{c.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal className="rounded-[28px] bg-white p-5 shadow-soft">
            <h2 className="mb-3 text-2xl font-semibold">Quick answers</h2>
            <div className="space-y-2">
              {FAQS.map((f, i) => (
                <div key={f.q} className="overflow-hidden rounded-2xl bg-violet-50/70">
                  <button onClick={() => setFaq(faq === i ? -1 : i)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-bold" aria-expanded={faq === i}>
                    {f.q}
                    <ChevronDown size={18} className={`shrink-0 transition ${faq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {faq === i && (
                    <p className="wk-fade-in px-4 pb-3 text-sm font-semibold text-ink-soft">
                      {f.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="order-1 relative rounded-[40px] bg-white p-6 shadow-card sm:p-10 lg:order-2">
          {sent ? (
            <div key="sent" className="wk-pop-in flex flex-col items-center py-10 text-center">
              <Confetti count={60} />
              <Floating amplitude={12} duration={2} rotate={0}>
                <Character name="bear" size={170} />
              </Floating>
              <CircleCheck size={44} className="mt-2 text-emerald-500" />
              <h2 className="mt-2 text-4xl font-bold">Thank you, {sent.name.split(' ')[0]}!</h2>
              <p className="mt-2 max-w-md font-semibold text-ink-soft">
                Your message about “{sent.topic}” has been received. Your reference number is <span className="font-extrabold text-ink">#{sent.id}</span>. We usually reply within 2 working days.
              </p>
              <Button className="mt-6" variant="secondary" onClick={reset}>Send another message</Button>
            </div>
          ) : (
            <form key="form" onSubmit={submit} noValidate className="wk-fade-in space-y-5">
              <h2 className="text-3xl font-bold">Send a message</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Your name" id="c-name" error={touched.name && errors.name}>
                  <input id="c-name" value={values.name} onChange={set('name')} onBlur={blur('name')} className={`input-k ${touched.name && errors.name ? 'has-error' : ''}`} placeholder="Jamie Parker" autoComplete="name" />
                </FormField>
                <FormField label="Email address" id="c-email" error={touched.email && errors.email}>
                  <input id="c-email" type="email" value={values.email} onChange={set('email')} onBlur={blur('email')} className={`input-k ${touched.email && errors.email ? 'has-error' : ''}`} placeholder="you@example.com" autoComplete="email" />
                </FormField>
              </div>
              <FormField label="Topic" id="c-topic" error={touched.topic && errors.topic}>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => {
                        const next = { ...values, topic: t }
                        setValues(next)
                        setTouched((x) => ({ ...x, topic: true }))
                        setErrors(validate(next))
                      }}
                      className={`rounded-2xl px-4 py-2 text-sm font-bold transition ${values.topic === t ? 'bg-pink-500 text-white shadow-soft' : 'bg-violet-50 hover:bg-violet-100'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </FormField>
              <FormField label="Message" id="c-msg" error={touched.message && errors.message} hint={`${values.message.trim().length}/500 characters`}>
                <textarea id="c-msg" rows={6} maxLength={500} value={values.message} onChange={set('message')} onBlur={blur('message')} className={`input-k resize-none ${touched.message && errors.message ? 'has-error' : ''}`} placeholder="Tell us what’s on your mind..." />
              </FormField>
              <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={sending}>
                {sending ? (
                  <span className="block h-5 w-5 animate-spin rounded-full border-4 border-white/40 border-t-white" />
                ) : (
                  <Send size={20} />
                )}
                {sending ? 'Sending...' : 'Send message'}
              </Button>
            </form>
          )}
        </Reveal>
      </section>
    </>
  )
}
