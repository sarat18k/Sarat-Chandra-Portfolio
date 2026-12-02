import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ScrollProgress from './components/ScrollProgress'

const SECTION_IDS = ['home', 'about', 'experience', 'education', 'projects', 'contact']

function Portfolio() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id === 'home' ? '/' : id),
    ).filter(Boolean)

    let raf = 0
    const observer = new IntersectionObserver(
      (entries) => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
          if (!visible) return
          const id = visible.target.id === '/' ? 'home' : visible.target.id
          setActive((prev) => (prev === id ? prev : id))
        })
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.15, 0.4] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="app-shell">
      <ScrollProgress />
      <a href="#/" className="skip-link">
        Skip to content
      </a>
      <Navbar active={active} />
      <Hero />
      <About />
      <Marquee />
      <Experience />
      <Education />
      <Projects />
      <Contact />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Portfolio />
      </ThemeProvider>
    </MotionConfig>
  )
}
