import { motion } from 'framer-motion'
import { FiArrowDownRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data'
import HeroIllustration from './HeroIllustration'

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="hero-orb pulse-soft w-80 h-80 -top-10 -left-20" style={{ background: 'var(--orb-a)' }} />
      <div className="hero-orb w-[28rem] h-[28rem] bottom-0 right-0" style={{ background: 'var(--orb-b)' }} />

      <main
        id="/"
        className="relative z-10 section-shell flex flex-col lg:flex-row items-center justify-between gap-12 min-h-screen pt-28 pb-16"
      >
        <motion.div
          className="w-full max-w-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-accent mb-4">{profile.headline}</p>

          <p className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            <span className="text-accent">&lt;</span>
            {profile.shortName}
            <span className="text-accent">/&gt;</span>
          </p>

          <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-[3.25rem] font-bold tracking-tight text-ink leading-[1.08]">
            {profile.fullName}
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-semibold text-accent">
            {profile.role} @ {profile.company}
          </p>
          <p className="mt-2 font-mono text-sm text-faint">{profile.focus}</p>

          <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-lg">
            {profile.tagline}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <Social href={profile.social.github} label="GitHub">
              <FiGithub size={18} />
            </Social>
            <Social href={profile.social.linkedin} label="LinkedIn">
              <FiLinkedin size={18} />
            </Social>
            <Social href={`mailto:${profile.email}`} label="Email">
              <FiMail size={18} />
            </Social>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={profile.resumeUrl} download className="btn-primary">
              <FiDownload /> Download Resume
            </a>
            <button type="button" onClick={scrollToProjects} className="btn-secondary">
              View Projects <FiArrowDownRight />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {profile.highlights.map((item) => (
              <div key={item.label} className="glass rounded-2xl px-2.5 sm:px-3 py-3 text-center">
                <p className="font-display text-lg sm:text-xl font-bold text-accent">{item.value}</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-faint mt-1 leading-tight">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="w-full max-w-lg hidden sm:block"
        >
          <div className="float-y">
            <HeroIllustration className="w-full" />
          </div>
        </motion.div>
      </main>
    </section>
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
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border text-ink-soft hover:text-accent hover:-translate-y-0.5 transition-all"
      style={{ borderColor: 'var(--glass-border)', background: 'var(--chip-bg)' }}
    >
      {children}
    </a>
  )
}
