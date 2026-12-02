import { motion } from 'framer-motion'
import { FiArrowDownRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data'
import HeroIllustration from './HeroIllustration'
import CountUp from './CountUp'
import RoleRotator from './RoleRotator'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen overflow-hidden">

      <main
        id="/"
        className="relative z-10 section-shell flex flex-col lg:flex-row items-center justify-between gap-12 min-h-screen pt-28 pb-16"
      >
        <motion.div
          className="w-full max-w-xl"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={item} className="font-mono text-sm text-accent mb-4">
            {profile.headline}
          </motion.p>

          <motion.p
            variants={item}
            className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-ink"
          >
            <span className="text-accent">&lt;</span>
            {profile.shortName}
            <span className="text-accent">/&gt;</span>
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 font-display text-4xl sm:text-5xl md:text-[3.25rem] font-bold tracking-tight text-ink leading-[1.08]"
          >
            {profile.fullName}
          </motion.h1>

          <motion.p variants={item} className="mt-4 text-xl sm:text-2xl font-semibold shimmer-text">
            {profile.role} @ {profile.company}
          </motion.p>

          {profile.specialties?.length ? (
            <motion.p
              variants={item}
              className="mt-2 font-mono text-sm text-accent min-h-[1.75rem]"
              aria-label={profile.specialties.join(', ')}
            >
              <span className="text-accent/90">$</span>{' '}
              <RoleRotator roles={profile.specialties} />
            </motion.p>
          ) : (
            <motion.p variants={item} className="mt-2 font-mono text-sm text-faint">
              {profile.focus}
            </motion.p>
          )}

          <motion.p variants={item} className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-lg">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-7 flex items-center gap-3">
            <Social href={profile.social.github} label="GitHub">
              <FiGithub size={18} />
            </Social>
            <Social href={profile.social.linkedin} label="LinkedIn">
              <FiLinkedin size={18} />
            </Social>
            <Social href={`mailto:${profile.email}`} label="Email">
              <FiMail size={18} />
            </Social>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={profile.resumeUrl} download className="btn-primary">
              <FiDownload /> Download Resume
            </a>
            <button type="button" onClick={scrollToProjects} className="btn-secondary">
              View Projects <FiArrowDownRight />
            </button>
          </motion.div>

          <motion.div variants={item} className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {profile.highlights.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl px-2.5 sm:px-3 py-3 text-center">
                <p className="font-display text-lg sm:text-xl font-bold text-accent tabular-nums">
                  <CountUp value={stat.value} />
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-faint mt-1 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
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
