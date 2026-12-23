import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { IconContext } from 'react-icons'
import { Analytics } from '@vercel/analytics/react'

import { ThemeProvider } from './contexts/ThemeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'
import KeyboardTools from './components/KeyboardTools'
import ScrollToTop from './components/ScrollToTop'

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Resume = lazy(() => import('./pages/Resume'))
const Projects = lazy(() => import('./pages/Projects'))
const Playground = lazy(() => import('./pages/Playground'))
const Demos = lazy(() => import('./pages/Demos'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const SecurityTools = lazy(() => import('./pages/SecurityTools'))
const EmailSecurity = lazy(() => import('./pages/EmailSecurity'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Posts = lazy(() => import('./pages/Posts'))
const PostDetail = lazy(() => import('./pages/PostDetail'))
const Experiences = lazy(() => import('./pages/Experiences'))
const Certificates = lazy(() => import('./pages/Certificates'))
const Events = lazy(() => import('./pages/Events'))
const Publications = lazy(() => import('./pages/Publications'))
const Uses = lazy(() => import('./pages/Uses'))
const Contact = lazy(() => import('./pages/Contact'))
const CTF = lazy(() => import('./pages/CTF'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Page transition wrapper
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}

const iconContext = { attr: { 'aria-hidden': true } }

function App() {
  const location = useLocation()

  return (
    <ThemeProvider>
    <MotionConfig reducedMotion="user">
    {/* Icons are decoration; their links and buttons carry the label. */}
    <IconContext.Provider value={iconContext}>
      <div className="min-h-screen bg-primary text-white relative">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <ParticleBackground />
        <KeyboardTools />
        <ScrollToTop />
        <Navbar />
        <main id="main-content" className="relative z-10">
          <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="w-16 h-16 border-4 border-vision border-t-transparent rounded-full animate-spin" />
            </div>
          }>
            <AnimatePresence mode="wait" initial={false}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                <Route path="/about" element={<PageTransition><About /></PageTransition>} />
                <Route path="/resume" element={<PageTransition><Resume /></PageTransition>} />
                <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
                <Route path="/playground" element={<PageTransition><Playground /></PageTransition>} />
                <Route path="/demos" element={<PageTransition><Demos /></PageTransition>} />
                <Route path="/case-study" element={<PageTransition><CaseStudy /></PageTransition>} />
                <Route path="/projects/security-tools" element={<PageTransition><SecurityTools /></PageTransition>} />
                <Route path="/projects/agentic-email-security" element={<PageTransition><EmailSecurity /></PageTransition>} />
                <Route path="/projects/tara-email-security" element={<Navigate to="/projects/agentic-email-security" replace />} />
                <Route path="/projects/machine-consciousness" element={<Navigate to="/projects" replace />} />
                <Route path="/projects/:slug" element={<PageTransition><ProjectDetail /></PageTransition>} />
                <Route path="/posts" element={<PageTransition><Posts /></PageTransition>} />
                <Route path="/posts/:slug" element={<PageTransition><PostDetail /></PageTransition>} />
                <Route path="/experiences" element={<PageTransition><Experiences /></PageTransition>} />
                <Route path="/certificates" element={<PageTransition><Certificates /></PageTransition>} />
                <Route path="/events" element={<PageTransition><Events /></PageTransition>} />
                <Route path="/publications" element={<PageTransition><Publications /></PageTransition>} />
                {/* /reads is retired — the page + data still live in the repo; restore the
                    lazy import, this route, the Navbar/CommandPalette entries, and the
                    prerender line to bring it back. Redirected so old links never 404. */}
                <Route path="/reads" element={<Navigate to="/posts" replace />} />
                <Route path="/uses" element={<PageTransition><Uses /></PageTransition>} />
                <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
                {/* /hire is PARKED, not deleted — resurface when job-hunting resumes.
                    To restore: re-add the lazy import + this route as <Hire />, the
                    Navbar/CommandPalette/Footer entries, the prerender block and the
                    vercel.json rewrite, and drop the temporary redirect. Hire.jsx is
                    untouched. Redirect is TEMPORARY (307) so nothing caches it. */}
                <Route path="/hire" element={<Navigate to="/contact" replace />} />
                <Route path="/ctf" element={<PageTransition><CTF /></PageTransition>} />
                <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
        <Footer />
        <Analytics />
      </div>
    </IconContext.Provider>
    </MotionConfig>
    </ThemeProvider>
  )
}

export default App
