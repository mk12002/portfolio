import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaArrowRight, FaFilter, FaGithub, FaNewspaper, FaSearch, FaChevronDown } from 'react-icons/fa'
import GlowCard from '../components/GlowCard'
import SEO from '../components/SEO'
import NodeGraph from '../components/NodeGraph'
import projects from '../data/generated/projectsIndex.json'

const categories = ['All', 'Cybersecurity', 'AI/ML', 'Research', 'Full-Stack']

const categoryColors = {
  'Cybersecurity': 'vision',
  'AI/ML': 'reasoning',
  'Research': 'audio',
  'Full-Stack': 'vision'
}

// Projects after this slug are grouped into "Older Work"
const OLDER_WORK_AFTER = 'security-tools'

function ProjectCard({ project, i }) {
  const { thumb } = project
  return (
    <GlowCard
      key={project.slug}
      glowColor={categoryColors[project.category] || 'mixed'}
      delay={i * 0.1}
      className="group flex flex-col h-full focus-within:ring-2 focus-within:ring-vision/60"
      contentClassName="flex flex-1 flex-col"
    >
      <div className="-mx-1 -mt-1 mb-4 aspect-[16/9] rounded-lg overflow-hidden border border-white/10 bg-[#0b0f17]">
        <img src={encodeURI(thumb.src)} alt="" loading="lazy" decoding="async"
          className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${thumb.diagram ? 'object-contain p-2 bg-white/[0.97]' : 'object-cover'}`} />
      </div>
      <div className="flex items-start justify-between mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-medium bg-${categoryColors[project.category] || 'reasoning'}/20 text-${categoryColors[project.category] || 'reasoning'}`}>
          {project.category}
        </span>
        {project.type && (
          <span className="px-2 py-1 rounded text-xs bg-white/10 text-gray-400">
            {project.type}
          </span>
        )}
      </div>

      <h3 className="text-xl font-semibold mb-2">
        {/* Stretched link: the ::after covers the whole card (-inset-6 spans GlowCard's p-6). */}
        <Link
          to={`/projects/${project.slug}`}
          className="focus:outline-none after:absolute after:-inset-6 after:rounded-xl after:content-['']"
        >
          {project.title}
        </Link>
      </h3>
      <p className="text-gray-400 text-sm mb-3">{project.tagline}</p>

      {project.metric && (
        <div className="mb-4 p-3 bg-white/5 rounded-lg">
          <span className="text-lg font-bold gradient-text">{project.metric}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags?.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between">
        <span aria-hidden="true" className="inline-flex items-center gap-2 text-vision group-hover:text-white transition-colors">
          View Details <FaArrowRight />
        </span>
        {project.githubUrl && (
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="View on GitHub"
            aria-label={`${project.title} on GitHub`}
          >
            <FaGithub size={20} />
          </motion.a>
        )}
        {project.articleUrl && (
          <motion.a
            href={project.articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Read Article"
            aria-label={`Read the article about ${project.title}`}
          >
            <FaNewspaper size={19} />
          </motion.a>
        )}
      </div>
    </GlowCard>
  )
}

export default function Projects() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All'
  const [activeFilter, setActiveFilter] = useState(initialCategory)
  const [searchQuery, setSearchQuery] = useState('')
  const [olderWorkOpen, setOlderWorkOpen] = useState(false)

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setActiveFilter(cat)
  }, [searchParams])

  const filteredProjects = projects
    .filter(p => {
      if (activeFilter === 'All') return true
      if (p.categories && Array.isArray(p.categories)) {
        return p.categories.includes(activeFilter)
      }
      return p.category === activeFilter
    })
    .filter(p => {
      if (!searchQuery.trim()) return true
      const q = searchQuery.toLowerCase()
      return (
        p.title?.toLowerCase().includes(q) ||
        p.tagline?.toLowerCase().includes(q) ||
        p.tags?.some(tag => tag.toLowerCase().includes(q))
      )
    })

  // When searching or filtering, show all results flat (no split)
  const isFiltering = activeFilter !== 'All' || searchQuery.trim()

  // Split into main and older work based on original order in `projects`
  const cutoffIdx = projects.findIndex(p => p.slug === OLDER_WORK_AFTER)
  const olderSlugs = cutoffIdx >= 0
    ? new Set(projects.slice(cutoffIdx + 1).map(p => p.slug))
    : new Set()

  const mainProjects = isFiltering
    ? filteredProjects
    : filteredProjects.filter(p => !olderSlugs.has(p.slug))
  const olderProjects = isFiltering
    ? []
    : filteredProjects.filter(p => olderSlugs.has(p.slug))

  return (
    <>
      <SEO
        title="Projects | Mohit Kumar - Cybersecurity & AI/ML Projects Portfolio"
        description="Explore security tooling and AI/ML projects: Hornwork (agentic-AI supply-chain scanner), pqsift (post-quantum readiness), Pipeward (CI/CD security), Stowscan (supply-chain integrity), Schema-Grounded NL→KQL for SIEM, Agentic Email Security, and HybEx-Law (98.5% F1). Python, PyTorch, SARIF, CycloneDX."
        keywords="Cybersecurity Projects, AI Security Projects, AI Supply Chain, Post-Quantum Cryptography, CI/CD Security, Supply-Chain Security, SIEM, KQL, VAPT Tools, Multi-Agent Systems, Hornwork, pqsift, Pipeward, Stowscan"
        pathname="/projects"
      />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Cybersecurity tools, AI/ML systems, and research across security, intelligence, and automation
            </p>
          </motion.div>

          {/* Five scanners, one per layer of the supply chain */}
          <section aria-labelledby="suite-title" className="mb-12 rounded-2xl border border-white/10 bg-gradient-to-br from-vision/5 via-transparent to-reasoning/5 p-5 sm:p-8">
            <h2 id="suite-title" className="text-xl font-bold mb-2 text-center">Five scanners, one per layer of the software supply chain</h2>
            <p className="text-sm text-gray-400 text-center max-w-2xl mx-auto mb-8">
              All five work offline, only detect and report, and can fail a CI build. They are on PyPI under Apache-2.0, with 3,600+ automated tests between them.
            </p>
            <NodeGraph />
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link to="/demos" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vision to-reasoning text-primary rounded-lg font-semibold hover:opacity-90 transition-opacity">Try the scanners live</Link>
              <Link to="/playground" className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 rounded-lg font-medium hover:bg-white/10 transition-all">Security playground</Link>
            </div>
          </section>

          {/* Search Input */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                aria-label="Search projects"
                placeholder="Search projects by name, topic, or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-vision/50 focus:bg-white/10 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
            <FaFilter className="text-gray-500 mr-2" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeFilter === cat
                    ? 'bg-gradient-to-r from-vision to-reasoning text-primary'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Main Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {mainProjects.map((project, i) => (
                <ProjectCard key={project.slug} project={project} i={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Older Work collapsible */}
          {olderProjects.length > 0 && (
            <div className="mt-16">
              <button
                onClick={() => setOlderWorkOpen(!olderWorkOpen)}
                className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all group"
              >
                <span className="text-lg font-semibold text-gray-300 group-hover:text-white transition-colors">
                  Older Work
                </span>
                <span className="text-xs text-gray-500">
                  ({olderProjects.length} project{olderProjects.length !== 1 ? 's' : ''})
                </span>
                <FaChevronDown
                  className={`text-gray-400 transition-transform duration-300 ${olderWorkOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {olderWorkOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
                      {olderProjects.map((project, i) => (
                        <ProjectCard key={project.slug} project={project} i={i} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {mainProjects.length === 0 && olderProjects.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              No projects found in this category.
            </div>
          )}
        </div>
      </div>
    </>
  )
}
