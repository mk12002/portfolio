import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaDownload, FaArrowRight, FaRobot, FaBrain, FaProjectDiagram, FaExternalLinkAlt } from 'react-icons/fa'
import { SiOrcid } from 'react-icons/si'
import GlowCard from '../components/GlowCard'
import SEO from '../components/SEO'
import profile from '../data/profileContent.json'
import projects from '../data/generated/projectsIndex.json'
import { getMilestones } from '../data/updatesData'
import { posts } from '../data/postsData'

// Metrics come from the project data so the home page can't drift from the
// project pages; titles and blurbs here are curated short copy.
const metricOf = (slug) => projects.find((p) => p.slug === slug)?.metric || ''

const featured = [
  {
    slug: 'bulwark',
    title: 'Hornwork',
    kicker: 'AI agent security',
    description: 'Your AI agent runs code you never read. Hornwork reads it first: models, MCP servers, skills and config files.',
    color: 'vision',
    icon: FaRobot,
  },
  {
    slug: 'bastion',
    title: 'Permtrail',
    kicker: 'Kubernetes attack paths',
    description: 'Shows who in a cluster can become cluster-admin, and the exact steps they would take to get there.',
    color: 'audio',
    icon: FaProjectDiagram,
  },
  {
    slug: 'ir-siem-kql',
    title: 'Schema-Grounded NL→KQL',
    kicker: 'AI for detection engineering',
    description: 'Stops an LLM inventing fields when it writes Microsoft Sentinel detection rules.',
    color: 'reasoning',
    icon: FaBrain,
  },
]

const alsoBuilt = [
  ['stowaway', 'Stowscan', 'malicious dependencies'],
  ['portcullis', 'Pipeward', 'CI/CD pipelines'],
  ['lattice', 'pqsift', 'post-quantum cryptography'],
]

const proof = [
  ['5', 'open-source scanners on PyPI'],
  ['3,600+', 'automated tests'],
  ['72', 'real escalation paths found'],
  ['3', 'papers published or accepted'],
]

const recentPosts = [...posts].filter((p) => p.date).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
const milestones = getMilestones(4)

const formatDate = (iso) => {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

const socials = [
  { href: profile.socialLinks.github, icon: FaGithub, label: 'GitHub' },
  { href: profile.socialLinks.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
  { href: profile.socialLinks.twitter, icon: FaTwitter, label: 'X (Twitter)' },
  { href: profile.socialLinks.orcid, icon: SiOrcid, label: 'ORCID' },
  { href: profile.socialLinks.email, icon: FaEnvelope, label: 'Email' },
]

const wrap = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'
const reveal = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }

function Hero() {
  return (
    <section className={`${wrap} pt-10 pb-10 md:pt-16`}>
      <div className="grid md:grid-cols-[1fr_auto] gap-8 md:gap-14 items-center">
        <div className="order-2 md:order-1">
          <p className="mb-4 text-accent font-medium">{profile.tagline}</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-7 leading-relaxed max-w-2xl">{profile.shortIntro}</p>
          <div className="flex flex-wrap gap-4 mb-7">
            <Link to="/projects" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-vision to-reasoning text-primary rounded-lg font-semibold hover:opacity-90 transition-opacity">
              View Projects <FaArrowRight />
            </Link>
            <a href="/resume/Mohit_Kumar.pdf" download className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 rounded-lg font-medium hover:bg-white/10 transition-all">
              <FaDownload /> Download CV
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="icon-link w-11 h-11 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all"
              >
                <s.icon size={21} />
              </a>
            ))}
          </div>
        </div>
        <img
          src={profile.profilePicture}
          alt="Mohit Kumar"
          width="240"
          height="240"
          fetchPriority="high"
          className="order-1 md:order-2 w-32 h-32 md:w-60 md:h-60 rounded-full object-cover border-4 border-white/15 shadow-2xl"
        />
      </div>

      <dl className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5">
        {proof.map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end text-center">
            <dt className="text-sm text-gray-400">{label}</dt>
            <dd className="text-2xl font-bold gradient-text">{n}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function FeaturedWork() {
  return (
    <section className={`${wrap} py-10`}>
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Selected work</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {featured.map((p) => (
          <Link key={p.slug} to={`/projects/${p.slug}`} className="block h-full group">
            <GlowCard glowColor={p.color} className="h-full" contentClassName="flex flex-col h-full">
              <div className="flex items-center gap-3 mb-3">
                <p.icon className="text-vision text-2xl shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg leading-tight">{p.title}</h3>
                  <p className="text-xs text-gray-400">{p.kicker}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm mb-4">{p.description}</p>
              <p className="text-sm font-semibold text-vision mb-4">{metricOf(p.slug)}</p>
              <span className="mt-auto inline-flex items-center gap-2 text-vision text-sm">
                View project <FaArrowRight className="text-xs" />
              </span>
            </GlowCard>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400">
        <span>Also:</span>
        {alsoBuilt.map(([slug, name, what]) => (
          <Link key={slug} to={`/projects/${slug}`} className="hover:text-vision transition-colors">
            <span className="font-semibold text-gray-200">{name}</span> for {what}
          </Link>
        ))}
        <Link to="/projects" className="inline-flex items-center gap-2 text-vision font-medium md:ml-auto">
          All projects <FaArrowRight className="text-xs" />
        </Link>
      </div>
    </section>
  )
}

function CaseStudyCallout() {
  return (
    <motion.section {...reveal} className={`${wrap} py-6`}>
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-vision/10 via-transparent to-reasoning/10 p-6 md:p-10">
        <p className="text-sm font-medium text-vision mb-2">Case study</p>
        <h2 className="text-2xl md:text-3xl font-bold mb-3">argo-cd's controller can reach cluster-admin</h2>
        <p className="text-gray-300 max-w-3xl mb-6">
          I scanned the public argo-cd Helm chart with Permtrail. It found 36 escalation paths. A popular linter reported 107 findings on the same files, and none of them were about permissions.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/case-study" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vision to-reasoning text-primary rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Read the finding <FaArrowRight className="text-xs" />
          </Link>
          <Link to="/demos" className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 rounded-lg font-medium hover:bg-white/10 transition-all">
            Try the scanners in your browser
          </Link>
        </div>
      </div>
    </motion.section>
  )
}

function FeedItem({ href, title, date, external }) {
  const cls = 'group block py-4'
  const inner = (
    <>
      <span className="block text-xs text-gray-400 mb-1">{formatDate(date)}</span>
      <span className="font-medium text-gray-200 group-hover:text-vision transition-colors">
        {title} {external && <FaExternalLinkAlt className="inline text-[10px] ml-1 text-gray-400" />}
      </span>
    </>
  )
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
    : <Link to={href} className={cls}>{inner}</Link>
}

function WritingAndUpdates() {
  return (
    <motion.section {...reveal} className={`${wrap} py-10 grid md:grid-cols-2 gap-10`}>
      <div>
        <div className="flex items-baseline justify-between mb-2">
          <h2 className="text-2xl font-bold">Recent writing</h2>
          <Link to="/posts" className="text-sm text-vision">All posts</Link>
        </div>
        <ul className="divide-y divide-white/10">
          {recentPosts.map((p) => (
            <li key={p.slug}><FeedItem href={p.url || `/posts/${p.slug}`} title={p.title} date={p.date} external={!!p.url} /></li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-2">Latest updates</h2>
        <ul className="divide-y divide-white/10">
          {milestones.map((m) => (
            <li key={m.title}><FeedItem href={m.href} title={m.title} date={m.date} external={m.external} /></li>
          ))}
        </ul>
      </div>
    </motion.section>
  )
}

export default function Home() {
  return (
    <>
      <SEO
        description="Security Engineer focused on security automation, AI for Security and Security for AI — creator of five open-source defensive scanners (Hornwork, Permtrail, pqsift, Pipeward, Stowscan), with detection engineering and published ML research."
        keywords="Security Engineer, Cybersecurity Engineer, Security Automation, AI for Security, Security for AI, AI Supply Chain Security, VAPT, SOC, Detection Engineering, Adversarial ML, Hornwork, Permtrail, pqsift, Pipeward, Stowscan, Mohit Kumar"
        pathname="/"
      />
      <div className="min-h-screen pt-20">
        <Hero />
        <FeaturedWork />
        <CaseStudyCallout />
        <WritingAndUpdates />
        <section className={`${wrap} pt-6 pb-20 text-center`}>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Want to talk?</h2>
          <p className="text-gray-400 mb-6">Security research, open source, speaking, or a project you want a second pair of eyes on.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-vision to-reasoning text-primary rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Get in touch <FaArrowRight />
          </Link>
        </section>
      </div>
    </>
  )
}
