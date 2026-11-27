import { motion } from 'framer-motion'
import { experiences } from '../data'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="section-shell">
        <SectionHeading
          eyebrow="02 — Experience"
          title="Where I've shipped"
          subtitle="From agent platforms and RAG assistants to FastAPI backends on AWS."
        />

        <div className="mt-14 relative">
          <div
            className="absolute left-[27px] top-3 bottom-3 w-px bg-gradient-to-b from-cyan-500/70 via-cyan-500/20 to-transparent"
            aria-hidden
          />

          <div className="space-y-6">
            {experiences.map((job, i) => (
              <motion.article
                key={`${job.company}-${job.period}`}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="relative pl-16 md:pl-20"
              >
                <div
                  className="absolute left-3 top-7 h-8 w-8 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-950"
                  style={{ backgroundColor: job.color, boxShadow: '0 0 0 4px var(--ring)' }}
                  aria-hidden
                >
                  {job.initial}
                </div>

                <div className="glass-strong rounded-3xl overflow-hidden">
                  <div className="h-px w-full bg-gradient-to-r from-cyan-500/60 via-transparent to-transparent" />
                  <div className="p-6 md:p-7">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-ink">{job.title}</h3>
                        <p className="mt-1 text-accent font-semibold">
                          {job.company}
                          <span className="text-faint font-medium"> · {job.type}</span>
                        </p>
                        <p className="mt-1 text-sm text-faint">{job.location}</p>
                      </div>
                      <p className="font-mono text-sm text-muted md:text-right whitespace-nowrap">
                        {job.period}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="text-muted leading-relaxed pl-4 border-l border-cyan-500/30"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
