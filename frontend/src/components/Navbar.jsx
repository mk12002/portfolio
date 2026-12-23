import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from '../contexts/ThemeContext'

function ThemeToggle({ className = '' }) {
  const { isDark, toggleMode } = useTheme()
  return (
    <button
      onClick={toggleMode}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`p-2 rounded-lg text-gray-400 hover:text-accent hover:bg-white/5 transition-colors ${className}`}
    >
      {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
    </button>
  )
}

// `also` lists pages reached from that section, so the menu still shows where you are.
const primaryLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects', also: ['/demos', '/playground', '/case-study'] },
  { name: 'Research', path: '/publications' },
  { name: 'Writing', path: '/posts' },
  { name: 'About', path: '/about', also: ['/experiences', '/resume', '/certificates', '/events', '/uses'] },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  // Scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = ({ path, also = [] }) =>
    [path, ...also].some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`))

  // Following a link to the page you are already on goes back to its top.
  const toTopIfHere = (path) => {
    if (location.pathname === path) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav aria-label="Main" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-primary/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20'
        : 'bg-primary/80 backdrop-blur-lg border-b border-white/5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" onClick={() => toTopIfHere('/')} aria-label="Mohit Kumar, home" className="flex items-center space-x-2">
            <img src="/favicon.svg" alt="" width="40" height="40" className="w-10 h-10" />
            <span className="font-semibold text-lg hidden sm:block">Mohit Kumar</span>
          </Link>

          <div className="hidden md:flex items-center gap-0.5">
            {primaryLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => toTopIfHere(link.path)}
                className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  isActive(link)
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
                {isActive(link) && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-vision to-reasoning rounded-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary/95 backdrop-blur-lg border-b border-white/10"
          >
            <div className="px-4 py-4 space-y-1">
              {primaryLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => { setIsOpen(false); toTopIfHere(link.path) }}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(link)
                      ? 'bg-reasoning/20 text-reasoning border-l-2 border-reasoning'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
