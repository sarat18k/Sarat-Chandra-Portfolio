import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md'
import { navLinks, profile } from '../data'
import { useTheme } from '../context/ThemeContext'

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { dark, toggle } = useTheme()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    const el = document.getElementById(id === 'home' ? '/' : id)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled || open ? 'nav-glass' : 'bg-transparent'}`}>
      <div className="section-shell flex items-center justify-between py-3.5 md:py-4">
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="font-mono text-lg md:text-xl font-bold tracking-tight text-ink"
        >
          <span className="text-accent">&lt;</span>
          {profile.shortName}
          <span className="text-accent">/&gt;</span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                active === link.id
                  ? 'text-accent'
                  : 'text-muted hover:text-ink hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {active === link.id ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-lg bg-cyan-500/15 border border-cyan-500/30"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative z-10">{link.label}</span>
            </button>
          ))}
          <button
            type="button"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggle}
            className="ml-2 p-2 rounded-lg text-muted hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            {dark ? <MdOutlineLightMode size={20} /> : <MdOutlineDarkMode size={20} />}
          </button>
        </div>

        <div className="flex md:hidden items-center gap-1">
          <button
            type="button"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggle}
            className="p-2 rounded-lg text-muted"
          >
            {dark ? <MdOutlineLightMode size={20} /> : <MdOutlineDarkMode size={20} />}
          </button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="p-2 text-ink"
          >
            {open ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/10 dark:border-white/10 nav-glass px-5 pb-6 pt-3">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`w-full text-left block py-3 px-3 rounded-xl transition-colors ${
                    active === link.id
                      ? 'bg-cyan-500/15 text-accent'
                      : 'text-muted hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
