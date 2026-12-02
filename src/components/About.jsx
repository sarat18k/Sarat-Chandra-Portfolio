import { motion } from 'framer-motion'
import { certificationGroups, profile, skillGroups, volunteering } from '../data'
import SectionHeading from './SectionHeading'

const chipContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025 } },
}

const chipItem = {
  hidden: { opacity: 0, y: 8, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } },
}

export default function About() {
  const aboutParagraphs = Array.isArray(profile.about) ? profile.about : [profile.about]

  return (
    <section id="about" className="section-pad">
      <div className="section-shell">
        <SectionHeading
          eyebrow="01 — About"
          title="AI that ships to production."
          subtitle="Agents, RAG, automation, and backends — systems that reason, use tools, and solve real workflows."
        />

        <div className="mt-12 grid lg:grid-cols-[200px_1fr] gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-3 max-w-[220px] mx-auto lg:mx-0 w-full shine-border"
          >
            <img
              src={profile.photo}
              alt={profile.fullName}
              className="w-full aspect-square object-cover rounded-2xl"
              loading="lazy"
            />
          </motion.div>

          <div className="space-y-5">
            <div className="space-y-3">
              {aboutParagraphs.map((para) => (
                <p key={para} className="text-base sm:text-lg text-muted leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {profile.strengths?.length ? (
              <div>
                <p className="text-[11px] uppercase tracking-wider text-faint mb-3">What I do best</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {profile.strengths.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-ink-soft pl-3 border-l border-cyan-500/30 leading-snug"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              <Meta label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <Meta label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, '')}`} />
              <Meta label="Location" value={profile.location} />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.08 }}
              className="glass rounded-3xl p-5 shine-border"
            >
              <h3 className="font-display text-lg font-semibold text-ink mb-4">{group.title}</h3>
              <motion.ul
                className="grid grid-cols-2 gap-x-3 gap-y-2"
                variants={chipContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {group.items.map((item) => (
                  <motion.li key={item} variants={chipItem} className="skill-row">
                    <span className="skill-dot" aria-hidden />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass-strong rounded-3xl p-5 md:p-6 shine-border"
        >
          <h3 className="font-display text-lg font-semibold text-ink mb-5">Certifications</h3>
          <div className="grid gap-5 md:grid-cols-3">
            {certificationGroups.map((group) => (
              <div key={group.title}>
                <p className="text-[11px] uppercase tracking-wider text-accent font-semibold mb-3">
                  {group.title}
                </p>
                <ul className="space-y-2">
                  {group.items.map((cert) => (
                    <li key={cert} className="text-sm text-muted leading-snug pl-3 border-l border-cyan-500/25">
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 glass rounded-3xl p-5 md:p-6 shine-border"
        >
          <h3 className="font-display text-lg font-semibold text-ink mb-4">
            Volunteering & college clubs
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {volunteering.map((item) => (
              <article key={`${item.organization}-${item.role}`} className="rounded-2xl p-4 meta-panel">
                <p className="font-display font-semibold text-ink">{item.role}</p>
                <p className="mt-1 text-accent text-sm font-medium">
                  {item.organization} · {item.school}
                </p>
                <p className="mt-2 text-sm text-muted leading-relaxed">{item.detail}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Meta({ label, value, href }) {
  const content = (
    <div className="glass rounded-2xl px-4 py-3">
      <p className="text-[11px] uppercase tracking-wider text-faint">{label}</p>
      <p className="mt-1 text-ink-soft break-all font-medium">{value}</p>
    </div>
  )
  return href ? (
    <a href={href} className="hover:opacity-90 transition-opacity">
      {content}
    </a>
  ) : (
    content
  )
}