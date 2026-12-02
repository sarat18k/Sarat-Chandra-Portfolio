export const profile = {
  shortName: 'Sarat',
  fullName: 'Kasturi Sarat Chandra Sharma',
  role: 'AI Engineer',
  company: 'iSpace, Inc.',
  focus: 'GenAI · Agentic Workflows · RAG · Python & AWS',
  headline: 'Building Next-Gen Autonomous AI Systems',
  tagline:
    'Building production-grade LLM, Agentic AI, and automation systems that turn complex business workflows into intelligent, scalable products.',
  about: [
    'AI engineer focused on multi-agent systems, RAG pipelines, browser automation, and production APIs — using LangChain, LangGraph, CrewAI, AutoGen, Agno, Azure OpenAI, AWS Bedrock, FastAPI, and Django.',
    'At work I’ve shipped HR multi-agent automation that cut manual processing by 50%+, agentic browser flows across healthcare client sites, and GenAI platforms for enterprise adoption. I also bring a strong analytics base in Python, SQL, Pandas, and dashboards.',
  ],
  openTo:
    'Open to GenAI / AI Engineer roles — Hyderabad or remote. Happy to talk multi-agent systems, RAG, and production LLM products.',
  specialties: ['AI Engineer', 'Software Engineer', 'Vibe Coder'],
  photo: '/img/me.jpg',
  email: 'saratcsk18@gmail.com',
  phone: '+91 9398599665',
  location: 'Hyderabad, India',
  resumeUrl: '/resume.pdf',
  // FormSubmit delivers to this inbox (confirm once via email on first submit)
  contactEmail: 'saratcsk18@gmail.com',
  social: {
    github: 'https://github.com/sarat18k',
    linkedin: 'https://www.linkedin.com/in/sarat1/',
  },
  highlights: [
    { label: 'Experience', value: '1.5+ yrs' },
    { label: 'Effort reduced', value: '50%+' },
    { label: 'Agent demos', value: '7+' },
    { label: 'CGPA', value: '9.09' },
  ],
  strengths: [
    'Build AI agents and multi-agent workflows',
    'Develop LLM + RAG applications',
    'Automate complex business processes with AI',
    'Build scalable FastAPI/Django backend services',
    'Integrate LLMs, APIs, tools, and cloud infrastructure',
    'Turn unstructured data into actionable intelligence',
  ],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

/** Curated strip — keeps the marquee readable (full list stays in About). */
export const skillHighlights = [
  'Python',
  'LangGraph',
  'LangChain',
  'RAG',
  'FastAPI',
  'React',
  'AWS Bedrock',
  'Playwright',
  'PostgreSQL',
  'Multi-Agent Systems',
  'Docker',
  'TypeScript',
  'Ollama',
  'MCP',
]

export const skillGroups = [
  {
    title: 'AI / LLM / GenAI',
    items: [
      'LangChain',
      'LangGraph',
      'CrewAI',
      'AutoGen',
      'Agno',
      'Multi-Agent Systems',
      'RAG',
      'Context Engineering',
      'Prompt Engineering',
      'AI Workflow Automation',
      'AI App Integration',
      'AI Evals Loops',
      'Tool / Function Calling',
      'OpenAI',
      'Azure OpenAI',
      'AWS Bedrock',
      'Google Gemini',
      'Ollama',
      'MCP',
    ],
  },
  {
    title: 'Languages & Frameworks',
    items: [
      'Python',
      'SQL',
      'JavaScript',
      'TypeScript',
      'Java',
      'FastAPI',
      'Django',
      'React.js',
      'Node.js',
      'Express',
      'Spring Boot',
      'REST APIs',
      'HTML',
      'CSS',
      'Tailwind',
    ],
  },
  {
    title: 'Data, Cloud & Tools',
    items: [
      'Pandas',
      'NumPy',
      'scikit-learn',
      'EDA / Statistics',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'pgvector',
      'AWS Lambda',
      'API Gateway',
      'S3',
      'IAM',
      'Docker',
      'CI/CD',
      'Playwright',
      'Electron',
      'Streamlit',
      'Git',
      'GitLab',
      'Bitbucket',
      'Jira',
      'Postman',
      'OpenTelemetry',
    ],
  },
]

export const experiences = [
  {
    title: 'AI Engineer',
    company: 'iSpace, Inc.',
    type: 'Full-time',
    location: 'Hyderabad, India',
    period: 'May 2025 – Present',
    initial: 'iS',
    color: '#22d3ee',
    points: [
      'Built LLM-powered multi-agent systems for HR workflow automation using LangChain, CrewAI, AutoGen and Agno on OpenAI/Azure OpenAI and AWS Bedrock, integrating RAG with Outlook and Calendar APIs — reduced manual processing by 50%+.',
      'Developing an internal AI product platform for employees with RAG-powered assistants over HR and Finance documentation for contextual answers on policies and internal processes.',
      'Building an AI-powered Code Quality Copilot that analyzes code changes and PR diffs for quality, security vulnerabilities, and production-readiness scores.',
      'Developed agentic browser automation with LangGraph and Playwright, deployed across 15 production client websites to navigate flows via natural-language instructions and extract data.',
      'Engineered FastAPI microservices and REST APIs for 2 CRM/CIM modules in a healthcare pension management platform.',
      'Built a FastAPI + AWS Lambda/API Gateway backend for a GenAI showcase platform featuring 7+ agent demos with OpenAI GPT, Google Gemini, and AutoGen.',
      'Migrated enterprise applications from legacy .NET to Django for improved scalability and maintainability.',
    ],
  },
  {
    title: 'Data Analyst Intern',
    company: 'Syncor Solutions',
    type: 'Internship',
    location: 'Bangalore, India',
    period: 'Sep 2024 – Jan 2025',
    initial: 'SS',
    color: '#38bdf8',
    points: [
      'Improved data accuracy by 15% by cleaning and validating pharma records from multiple sources with Pandas and SQL.',
      'Automated reporting pipelines in Python and SQL, cutting manual reporting effort by 30%.',
      'Developed Power BI sales dashboards across multiple states and performed EDA to identify demand patterns and inventory mismatches.',
    ],
  },
  {
    title: 'SDE Intern',
    company: 'Hitachi Vantara',
    type: 'Internship',
    location: 'Bangalore, India',
    period: 'Feb 2024 – Jun 2024',
    initial: 'HV',
    color: '#67e8f9',
    points: [
      'Built and deployed an Employee Management System covering the full employee lifecycle, with JWT authentication.',
      'Built a Hotel Booking platform with realtime room availability; API and frontend optimizations improved load speed by 45%.',
      'Participated in unit tests, code reviews and CI/CD checks, contributing to zero P1 bugs in the final sprints.',
    ],
  },
]

export const education = [
  {
    period: 'Aug 2020 – Sep 2024',
    degree: 'B.Tech, Computer Science Engineering',
    school: 'Vellore Institute of Technology (VIT-AP)',
    detail: 'CGPA 9.09/10',
    logo: '/img/vitap.png',
    color: '#22d3ee',
  },
  {
    period: 'Mar 2018 – Mar 2020',
    degree: 'Intermediate, MPC',
    school: 'Sri Chaitanya College of Education',
    detail: 'Grade: 9.07',
    logo: '/img/srichaitanya-logo.jpg',
    color: '#f87171',
  },
  {
    period: '2017 – 2018',
    degree: 'Secondary Education',
    school: 'Sri Chaitanya International Olympiad School',
    detail: '',
    logo: '/img/srichaitanya-logo.jpg',
    color: '#fb7185',
  },
]

export const certificationGroups = [
  {
    title: 'Anthropic',
    items: [
      'Building with the Claude API',
      'Claude Code in Action',
      'AI Fluency: Framework & Foundations',
      'Introduction to Model Context Protocol',
      'MCP: Advanced Topics',
      'Introduction to Agent Skills',
    ],
  },
  {
    title: 'Data & analytics',
    items: [
      'Python for Data Science (IBM)',
      'Data Analysis with Python (freeCodeCamp)',
      'Python (Kaggle Learn)',
      'Foundations: Data, Data, Everywhere (Google · Coursera)',
      'Google Analytics 4 (Google)',
      'Introduction to Data Analysis Using Microsoft Excel (Coursera)',
      'Data Visualization: Empowering Business with Effective Insights (Tata · Forage)',
    ],
  },
  {
    title: 'Oracle',
    items: ['Oracle Machine Learning using Autonomous Database Certified Associate'],
  },
]

export const volunteering = [
  {
    role: 'Public Relations Head',
    organization: 'IoT Club',
    school: 'VIT-AP',
    detail: 'Campus IoT community — outreach, events, and member engagement.',
  },
  {
    role: 'Core Member',
    organization: 'SEDS Club',
    school: 'VIT-AP',
    detail: 'Students for the Exploration and Development of Space — club initiatives and programs.',
  },
]

export const projects = [
  {
    featured: true,
    private: true,
    title: 'Agentic Browser Automation — Healthcare',
    stack: 'LangGraph, Playwright, Python, LLMs, Natural-Language Agents',
    period: 'Client · iSpace',
    description:
      'Agentic browser automation that navigates healthcare client websites from natural-language instructions and extracts structured data — deployed across production client sites.',
    metrics: [
      { label: 'Prod sites', value: '15+' },
      { label: 'NL agents', value: 'LangGraph' },
    ],
    highlights: [
      'LangGraph + Playwright agents that follow natural-language instructions to navigate multi-step healthcare web flows',
      'Extracts relevant page data into structured outputs for downstream workflows',
      'Deployed across 15+ production client websites with resilient selectors and session handling',
    ],
    liveUrl: '#',
    githubUrl: '#',
    accent: '#22d3ee',
  },
  {
    private: true,
    title: 'IM Document Chat',
    stack: 'React, FastAPI, Ollama, SQLite, Electron, PyJWT',
    period: 'Internal · IM Suite',
    description:
      'Local RAG chatbot that answers only from an organization’s own documents — cites the source file, and ships as a hardened Electron desktop app.',
    metrics: [
      { label: 'Models', value: 'Local' },
      { label: 'Desktop', value: 'Win/macOS' },
    ],
    highlights: [
      'Chunking, local vector index, query routing, and answer cache so unchanged docs are not re-embedded',
      'Role-based SQLite accounts, Entra ID / Microsoft 365 SSO, and Electron CSP with session cookies kept out of the page',
    ],
    liveUrl: '#',
    githubUrl: '#',
    accent: '#38bdf8',
  },
  {
    private: true,
    title: 'IM5 Prism — Quality Copilot',
    stack: 'FastAPI, React, TypeScript, PostgreSQL, Playwright, JIRA, TestRail',
    period: 'Internal · IM Suite',
    description:
      'Engineering quality copilot for PR review, repository Q&A with citations, and JIRA-to-TestRail test-case generation.',
    metrics: [
      { label: 'PR reviews', value: 'Multi-agent' },
      { label: 'CI gate', value: 'Critical/High' },
    ],
    highlights: [
      'Multi-scanner PR review with inline comments, findings inbox, fingerprint ignore lists, and GitHub check on critical/high',
      'Repo indexing + citation-backed assistant; JIRA ticket → editable cases → DOCX/CSV → JIRA/TestRail',
    ],
    liveUrl: '#',
    githubUrl: '#',
    accent: '#67e8f9',
  },
  {
    private: true,
    title: 'IM Portal',
    stack: 'React 18, Vite 5, React Router 6, Node.js 22',
    period: 'Internal · IM Suite',
    description:
      'Single sign-in launcher and process orchestrator for the IM application suite — one login, health-aware cards, and a Node orchestrator that boots the whole tree.',
    metrics: [
      { label: 'Apps', value: '8' },
      { label: 'SSO', value: 'Shared' },
    ],
    highlights: [
      'Reuses Document Chat login/session cookies so eight internal apps share one sign-in',
      'Health gateway polls each app (online / degraded / offline) without changing CORS; Node orchestrator installs deps, waits on health, and shuts down cleanly',
    ],
    liveUrl: '#',
    githubUrl: '#',
    accent: '#a5f3fc',
  },
  {
    private: true,
    title: 'IM5 Firewall Gate',
    stack: 'TypeScript, NestJS, Next.js, Playwright, rrweb, GitHub Checks',
    period: 'Internal · IM Suite',
    description:
      'Records a real browser session, turns it into a Playwright test, and blocks a release when the proof is red.',
    metrics: [
      { label: 'Capture', value: 'rrweb' },
      { label: 'CI', value: 'Required check' },
    ],
    highlights: [
      'Capture SDK (DOM, network, console) + NestJS ingest + Next.js replay portal',
      'Locator ranking and Playwright synthesis with a GitHub required status check that fails until the proof is green',
    ],
    liveUrl: '#',
    githubUrl: '#',
    accent: '#7dd3fc',
  },
  {
    private: false,
    title: 'Interview Transcription & Analysis Agent',
    stack: 'Ollama, OpenAI, AssemblyAI, Streamlit',
    period: 'Jul 2025',
    description:
      'AI-powered interview analysis using AssemblyAI speaker diarization and LLM evaluation for technical skills, behavioral responses, and performance — with downloadable PDF reports.',
    metrics: [
      { label: 'Diarization', value: 'AssemblyAI' },
      { label: 'Output', value: 'PDF reports' },
    ],
    highlights: [
      'Speaker diarization + multi-mode LLM evaluation for skills and behavior',
      'Downloadable structured interview performance reports',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/sarat18k/Audio_Transcriber',
    accent: '#22d3ee',
  },
  {
    private: false,
    title: 'AI Medical Risk & Cost Analysis Pipeline',
    stack: 'Ollama, Claude, Python, Streamlit',
    period: 'Feb 2026',
    description:
      'Privacy-focused, locally deployed RAG pipeline using OCR, Ollama, and schema-validated LLM agents to extract patient records across 12 categories into risk and cost reports.',
    metrics: [
      { label: 'Categories', value: '12' },
      { label: 'Deploy', value: 'Local RAG' },
    ],
    highlights: [
      'OCR + schema-validated agents for structured patient record extraction',
      'Comprehensive risk and cost analysis without sending PHI to the cloud',
    ],
    liveUrl: '#',
    githubUrl: '#',
    accent: '#38bdf8',
  },
  {
    private: false,
    title: 'AI Data Analyst Agent',
    stack: 'Streamlit, OpenAI, DuckDB, SQLite, Plotly',
    period: 'Open source',
    description:
      'Upload CSV/XLSX or local databases, ask questions in plain English, and get verified SQL or Python analysis with insights, tables, and charts.',
    metrics: [
      { label: 'Engines', value: 'SQL+Python' },
      { label: 'Viz', value: 'Plotly' },
    ],
    highlights: [
      'Model chooses SQL or restricted Python; SQL is validated as a single read-only query',
      'Session cache, result history, and schema-aware safety limits before summarization',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/sarat18k/AI_Data_Analyst_Agent',
    accent: '#0ea5e9',
  },
  {
    private: false,
    title: 'Resume ATS Checker',
    stack: 'Python, Streamlit, FastAPI, OpenAI, PyMuPDF',
    period: 'Open source',
    description:
      'AI-assisted resume screening — batch PDF resumes against a job description, rank ATS-style fit, and export HR dossiers.',
    metrics: [
      { label: 'Score', value: '0–100' },
      { label: 'API', value: 'FastAPI' },
    ],
    highlights: [
      'Skill match, missing keywords, improvement suggestions, and Yes/No/Maybe hiring narrative',
      'Robust PDF extraction (PDFMiner → PyMuPDF → optional OCR) plus rate-limited REST API',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/sarat18k/Resume_ATS_Checker',
    accent: '#06b6d4',
  },
  {
    private: false,
    title: 'AI Blueprint Builder',
    stack: 'Python, A2A Protocol, Multi-Agent, SSE',
    period: 'Open source',
    description:
      'Autonomous multi-agent system that turns a startup idea into market research, PRD, architecture, MVP code, GTM, and a pitch deck.',
    metrics: [
      { label: 'Agents', value: '8' },
      { label: 'Protocol', value: 'A2A' },
    ],
    highlights: [
      'Eight specialized agents collaborate in sequence with real-time SSE streaming',
      'Each agent uses the model best suited for its task; outputs are exportable documents',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/sarat18k/AI-Blueprint-Builder',
    accent: '#22d3ee',
  },
]

