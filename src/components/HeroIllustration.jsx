export default function HeroIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 520 460"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Futuristic agent network visual"
    >
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#132033" />
          <stop offset="100%" stopColor="#0b1220" />
        </linearGradient>
        <filter id="soft">
          <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#22d3ee" floodOpacity="0.2" />
        </filter>
      </defs>

      <circle cx="420" cy="80" r="60" fill="#22d3ee" opacity="0.08" />
      <circle cx="80" cy="360" r="80" fill="#38bdf8" opacity="0.07" />

      <g filter="url(#soft)">
        <rect x="70" y="60" width="380" height="320" rx="28" fill="url(#panel)" stroke="#22d3ee33" strokeWidth="1.5" />
        <rect x="98" y="92" width="110" height="12" rx="6" fill="url(#g1)" opacity="0.9" />
        <rect x="98" y="118" width="200" height="8" rx="4" fill="#64748b" opacity="0.45" />
        <rect x="98" y="138" width="160" height="8" rx="4" fill="#64748b" opacity="0.3" />

        <circle cx="170" cy="250" r="30" fill="url(#g1)" />
        <circle cx="270" cy="210" r="22" fill="#22d3ee" opacity="0.85" />
        <circle cx="360" cy="260" r="26" fill="#0284c7" />
        <circle cx="250" cy="310" r="18" fill="#67e8f9" opacity="0.9" />

        <path
          d="M195 240 L250 220 M288 220 L340 250 M190 270 L240 300 M285 230 L260 295 M340 270 L265 305"
          stroke="#22d3ee"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.45"
          fill="none"
        />

        <text x="170" y="255" textAnchor="middle" fill="#041016" fontSize="11" fontFamily="monospace" fontWeight="700">
          LLM
        </text>
        <text x="270" y="214" textAnchor="middle" fill="#041016" fontSize="10" fontFamily="monospace" fontWeight="700">
          RAG
        </text>
        <text x="360" y="265" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontFamily="monospace" fontWeight="700">
          Agent
        </text>
      </g>

      <rect x="30" y="120" width="96" height="36" rx="12" fill="#0b1220" stroke="#22d3ee55" />
      <text x="78" y="143" textAnchor="middle" fill="#67e8f9" fontSize="12" fontFamily="monospace" fontWeight="700">
        LangGraph
      </text>

      <rect x="400" y="140" width="90" height="36" rx="12" fill="#22d3ee" />
      <text x="445" y="163" textAnchor="middle" fill="#041016" fontSize="12" fontFamily="monospace" fontWeight="700">
        Bedrock
      </text>

      <rect x="390" y="330" width="100" height="36" rx="12" fill="#0b1220" stroke="#38bdf855" />
      <text x="440" y="353" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontFamily="monospace" fontWeight="700">
        FastAPI
      </text>
    </svg>
  )
}
