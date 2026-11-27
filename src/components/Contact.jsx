import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { profile } from '../data'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const inbox = profile.contactEmail || profile.email

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${inbox}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio message from ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Failed to send')
      }

      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad pb-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="05 — Contact"
          title="Let's build something"
          subtitle="Open to GenAI roles, agent systems, and interesting collaborations."
        />

        {profile.openTo ? (
          <p className="mt-6 max-w-2xl text-sm sm:text-base text-accent leading-relaxed glass rounded-2xl px-4 py-3">
            {profile.openTo}
          </p>
        ) : null}

        <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
          <div className="glass-strong rounded-3xl p-5 sm:p-6 md:p-8">
            <form onSubmit={onSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Name" id="name">
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className="input-field"
                    placeholder="Your name"
                    required
                    autoComplete="name"
                  />
                </Field>
                <Field label="Email" id="email">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    className="input-field"
                    placeholder="you@email.com"
                    required
                    autoComplete="email"
                  />
                </Field>
              </div>
              <div className="mt-4">
                <Field label="Message" id="message">
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    className="input-field min-h-32 resize-y"
                    placeholder="What are you building?"
                    required
                  />
                </Field>
              </div>
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <a
                  className="text-accent text-sm font-medium hover:underline focus-ring rounded"
                  href={`mailto:${inbox}`}
                >
                  Or email me directly
                </a>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary disabled:opacity-60 focus-ring"
                >
                  {status === 'sending' ? 'Sending…' : status === 'success' ? 'Sent' : 'Send message'}
                </button>
              </div>
              {status === 'success' && (
                <p className="mt-3 text-sm text-emerald-600 dark:text-emerald-400" role="status">
                  Message sent — I’ll get it at {inbox}.
                </p>
              )}
              {status === 'error' && (
                <p className="mt-3 text-sm text-red-600 dark:text-red-400" role="alert">
                  Couldn’t send right now. Please email {inbox} directly.
                </p>
              )}
            </form>
          </div>

          <div className="space-y-4">
            <Info icon={<FiMail />} label="Email" value={inbox} href={`mailto:${inbox}`} />
            <Info icon={<FiPhone />} label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, '')}`} />
            <Info icon={<FiMapPin />} label="Location" value={profile.location} />
            <div className="glass rounded-3xl p-5">
              <p className="text-sm text-faint mb-3">Social</p>
              <div className="flex gap-3">
                <Social href={profile.social.github} label="GitHub">
                  <FiGithub size={18} />
                </Social>
                <Social href={profile.social.linkedin} label="LinkedIn">
                  <FiLinkedin size={18} />
                </Social>
                <Social href={`mailto:${inbox}`} label="Email">
                  <FiMail size={18} />
                </Social>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-faint pt-16">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
      </div>
    </section>
  )
}

function Field({ label, id, children }) {
  return (
    <div>
      <label htmlFor={id} className="block mb-2 text-sm font-semibold text-ink-soft">
        {label}
      </label>
      {children}
    </div>
  )
}

function Info({ icon, label, value, href }) {
  const body = (
    <div className="glass rounded-3xl p-5 flex items-start gap-3">
      <div className="text-accent mt-0.5">{icon}</div>
      <div>
        <p className="text-sm text-faint">{label}</p>
        <p className="mt-1 font-medium text-ink break-all">{value}</p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} className="block hover:opacity-90 transition-opacity focus-ring rounded-3xl">
      {body}
    </a>
  ) : (
    body
  )
}

function Social({ href, label, children }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-ink-soft hover:text-accent transition-colors focus-ring"
      style={{ border: '1px solid var(--glass-border)', background: 'var(--chip-bg)' }}
    >
      {children}
    </a>
  )
}
