import { motion } from 'framer-motion'
import { education } from '../data'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="section-shell">
        <SectionHeading
          eyebrow="03 — Education"
          title="Academic path"
          subtitle="Strong CS fundamentals with a 9.09 CGPA at VIT-AP."
        />

        <div className="mt-12 grid gap-4">
          {education.map((item, i) => (
            <motion.article
              key={`${item.school}-${item.period}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-3xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="w-28 h-16 rounded-2xl bg-white p-2 flex items-center justify-center flex-shrink-0">
                <img
                  src={item.logo}
                  alt={`${item.school} logo`}
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 md:gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">{item.degree}</h3>
                    <p className="mt-1 text-accent font-medium">{item.school}</p>
                  </div>
                  <p className="font-mono text-sm text-muted whitespace-nowrap">{item.period}</p>
                </div>
                {item.detail ? (
                  <p className="mt-3 inline-flex rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 text-sm font-semibold text-accent">
                    {item.detail}
                  </p>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
