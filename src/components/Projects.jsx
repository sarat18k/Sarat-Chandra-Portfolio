import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiChevronDown, FiExternalLink, FiGithub, FiX } from 'react-icons/fi'
import { projects } from '../data'
import SectionHeading from './SectionHeading'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'work', label: 'Work' },
  { id: 'open', label: 'Open source' },
]

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(null)

  const featured = projects.find((p) => p.featured) || projects[0]

  const rest = useMemo(() => {
    return projects.filter((p) => {
      if (p === featured) return false
      if (filter === 'work') return p.private
      if (filter === 'open') return !p.private
      return true
    })
  }, [featured, filter])

  const showFeatured = filter !== 'open'

  return (
    <section id="projects" className="section-pad">
      <div className="section-shell">
        <SectionHeading
          eyebrow="04 — Projects"
          title="Selected builds"
          subtitle="Agentic browser automation, private IM suite products, RAG agents, and open-source GenAI tools."
        />

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-ring ${
                filter === f.id
                  ? 'bg-cyan-500/15 text-accent border border-cyan-500/35'
                  : 'text-muted border border-transparent hover:border-[var(--glass-border)] hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {showFeatured ? (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 glass-strong rounded-[1.75rem] overflow-hidden"
          >
            <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${featured.accent}, transparent)` }} />
            <div className="p-6 sm:p-8 md:p-9">
              <div className="flex flex-wrap items-center gap-2">
                <AccentMark color={featured.accent} />
                <p className="eyebrow">Featured</p>
                {featured.private ? <PrivateBadge /> : null}
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight max-w-3xl">
                {featured.title}
              </h3>
              <p className="mt-2 text-sm text-accent font-medium leading-relaxed">
                {featured.stack}
                {featured.period ? ` · ${featured.period}` : ''}
              </p>
              <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed max-w-3xl">
                {featured.description}
              </p>
              <MetaRow project={featured} />
              <Highlights items={featured.highlights?.slice(0, 2)} />
              {(featured.highlights?.length || 0) > 2 ? (
                <button
                  type="button"
                  onClick={() => setExpanded(featured)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline focus-ring rounded-lg w-fit"
                >
                  Read more <FiChevronDown />
                </button>
              ) : null}
            </div>
          </motion.article>
        ) : null}

        <div className={`grid gap-4 md:grid-cols-2 ${showFeatured ? 'mt-5' : 'mt-8'}`}>
          {rest.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="glass rounded-3xl p-5 sm:p-6 hover:-translate-y-0.5 transition-transform duration-300 flex flex-col"
            >
              <div
                className="mb-4 h-0.5 w-12 rounded-full"
                style={{ backgroundColor: project.accent }}
                aria-hidden
              />
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug">
                  {project.title}
                </h3>
                {project.private ? <PrivateBadge compact /> : null}
              </div>
              <p className="mt-2 text-xs text-accent leading-relaxed">{project.stack}</p>
              <p className="mt-3 text-sm text-muted leading-relaxed flex-1">{project.description}</p>
              <MetaRow project={project} compact />
              <button
                type="button"
                onClick={() => setExpanded(project)}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline focus-ring rounded-lg w-fit"
              >
                Read more <FiChevronDown />
              </button>
            </motion.article>
          ))}
        </div>

        {!rest.length && !showFeatured ? (
          <p className="mt-10 text-center text-muted">No projects in this filter.</p>
        ) : null}
      </div>

      <ProjectModal project={expanded} onClose={() => setExpanded(null)} />
    </section>
  )
}

function AccentMark({ color }) {
  return (
    <span
      className="inline-block h-2.5 w-2.5 rounded-full"
      style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}` }}
      aria-hidden
    />
  )
}

function MetaRow({ project, compact = false }) {
  const hasLive = project.liveUrl && project.liveUrl !== '#'
  const hasGithub = project.githubUrl && project.githubUrl !== '#'

  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? 'mt-4' : 'mt-5'}`}>
      {project.metrics?.map((m) => (
        <div
          key={m.label}
          className="rounded-xl px-3 py-2"
          style={{ border: '1px solid var(--glass-border)', background: 'var(--chip-bg)' }}
        >
          <p className="text-sm font-bold text-accent leading-none">{m.value}</p>
          <p className="text-[11px] text-faint mt-1">{m.label}</p>
        </div>
      ))}
      {hasGithub ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title} on GitHub`}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft hover:text-accent transition-colors focus-ring"
          style={{ border: '1px solid var(--glass-border)', background: 'var(--chip-bg)' }}
        >
          <FiGithub size={16} /> GitHub
        </a>
      ) : null}
      {hasLive ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title} live demo`}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-ring"
          style={{ background: 'var(--accent)', color: '#041016' }}
        >
          <FiExternalLink size={15} /> Live
        </a>
      ) : null}
    </div>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key={project.title}
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close project details"
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="relative z-10 w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl glass-strong p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.private ? <PrivateBadge /> : null}
                  {project.period ? (
                    <span className="text-xs text-faint font-mono">{project.period}</span>
                  ) : null}
                </div>
                <h3 id="project-modal-title" className="mt-2 font-display text-2xl font-bold text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-accent font-medium">{project.stack}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-muted hover:text-ink focus-ring"
                style={{ border: '1px solid var(--glass-border)' }}
                aria-label="Close"
              >
                <FiX size={18} />
              </button>
            </div>

            <p className="mt-4 text-muted leading-relaxed">{project.description}</p>
            <MetaRow project={project} />
            <Highlights items={project.highlights} />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function Highlights({ items }) {
  if (!items?.length) return null
  return (
    <ul className="mt-5 space-y-2">
      {items.map((item) => (
        <li key={item} className="text-sm text-muted pl-3 border-l border-cyan-500/30">
          {item}
        </li>
      ))}
    </ul>
  )
}

function PrivateBadge({ compact = false }) {
  return (
    <span
      className={`inline-flex items-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-200 font-medium ${
        compact ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
      }`}
    >
      Internal
    </span>
  )
}
