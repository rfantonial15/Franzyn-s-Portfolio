import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal.jsx'
import Select from '../components/Select.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import { site, socials } from '../data/site.js'

const subjects = [
  'Project enquiry',
  'Brand & identity',
  'Social media management',
  'Collaboration',
  'Something else',
]

const initial = { name: '', email: '', subject: subjects[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email.'
    if (form.message.trim().length < 10)
      next.message = 'Tell me a little more (10+ characters).'
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return

    // Default behaviour: open the user's mail client with a prefilled email.
    // To wire a real backend, swap this for Formspree / EmailJS — see README.
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    )
    const subject = encodeURIComponent(form.subject)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`

    setSent(true)
    setForm(initial)
    setTimeout(() => setSent(false), 6000)
  }

  const field =
    'w-full rounded-xl border border-cream/20 bg-cream/[0.05] px-4 py-3.5 text-sm text-cream outline-none transition-colors placeholder:text-cream/35 hover:border-cream/40 focus:border-terra focus:ring-1 focus:ring-terra/40'

  return (
    <section id="contact" className="scroll-mt-24 bg-cream py-24 text-ink sm:py-32">
      <div className="section grid gap-14 lg:grid-cols-12 lg:gap-20">
        {/* Left: pitch + socials */}
        <div className="lg:col-span-5">
          <Reveal as="span" className="eyebrow">
            Contact
          </Reveal>
          <Reveal as="h2" delay={0.05} className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">
            Let’s build
            <br />
            <span className="italic text-terra">something solid.</span>
          </Reveal>
          <Reveal as="p" delay={0.1} className="mt-6 max-w-md leading-relaxed text-stone-400">
            Have a brand, a campaign, or a space in mind? Tell me about it. I
            reply to every serious enquiry within a couple of days.
          </Reveal>

          <Reveal delay={0.15} className="mt-10 space-y-3">
            <a
              href={`mailto:${site.email}`}
              className="link-underline block font-display text-xl"
            >
              {site.email}
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="link-underline block text-sm">
              {site.phone}
            </a>
            <p className="text-sm text-stone-500">{site.location}</p>
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-2 pt-1 text-sm font-medium text-terra"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5M9 13h6M9 17h4" />
              </svg>
              View résumé (PDF)
            </a>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${s.label} — ${s.handle}`}
                title={s.handle}
                className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-ink/[0.02] px-4 py-2.5 text-sm font-medium transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-terra hover:bg-terra hover:text-cream hover:shadow-md hover:shadow-terra/20"
              >
                <SocialIcon name={s.label} className="h-[18px] w-[18px]" />
                {s.label}
              </a>
            ))}
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-white/10 bg-ink p-7 text-cream shadow-2xl shadow-ink/30 ring-1 ring-inset ring-cream/5 sm:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-widest text-cream/55">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={update}
                  className={field}
                  placeholder="Jane Doe"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1.5 text-xs text-terra-light">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-widest text-cream/55">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  className={field}
                  placeholder="jane@studio.com"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="mt-1.5 text-xs text-terra-light">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-2 block font-mono text-xs uppercase tracking-widest text-cream/55">
                Subject
              </label>
              <Select
                id="subject"
                name="subject"
                value={form.subject}
                onChange={update}
                options={subjects}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-cream/55">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={update}
                className={`${field} resize-none`}
                placeholder="A few lines about your project, timeline, and goals…"
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="mt-1.5 text-xs text-terra-light">{errors.message}</p>}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary">
                Send message
              </button>
              <AnimatePresence>
                {sent && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-sm font-semibold text-terra-glow"
                  >
                    ✓ Opening your mail app — thank you!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
