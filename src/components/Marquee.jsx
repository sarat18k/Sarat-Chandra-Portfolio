import { skillHighlights } from '../data'

function Row({ items, reverse = false }) {
  const list = [...items, ...items]
  return (
    <div className="marquee">
      <div
        className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}
        style={{ animationDuration: '45s' }}
      >
        {list.map((item, i) => (
          <span key={`${item}-${i}`} className="skill-pill">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const row1 = skillHighlights.slice(0, Math.ceil(skillHighlights.length / 2))
  const row2 = skillHighlights.slice(Math.ceil(skillHighlights.length / 2))

  return (
    <section className="py-8 sm:py-10" aria-hidden>
      <div className="section-shell">
        <p className="eyebrow text-center mb-4">Toolkit</p>
        <div className="glass rounded-2xl py-4 px-2 sm:px-4 space-y-3 border border-[var(--glass-border)]">
          <Row items={row1} />
          <Row items={row2.length ? row2 : row1} reverse />
        </div>
      </div>
    </section>
  )
}