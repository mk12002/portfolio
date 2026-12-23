import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaArrowRight, FaBrain, FaBriefcase, FaCalendarAlt, FaCertificate, FaCheck, FaCopy, FaDownload, FaFileAlt, FaServer, FaShieldAlt, FaToolbox } from 'react-icons/fa'
import SEO from '../components/SEO'
import TerminalHero from '../components/TerminalHero'
import profile from '../data/profileContent.json'
import { speaker } from '../data/speakerData'

const more = [
  ['/experiences', 'Experience', 'ITC Infotech and research internships', FaBriefcase],
  ['/resume', 'Resume', 'Education, skills and achievements', FaFileAlt],
  ['/certificates', 'Certificates', 'Security, cloud and machine learning', FaCertificate],
  ['/events', 'Events', 'Presentations, hackathons and workshops', FaCalendarAlt],
  ['/uses', 'Tech stack', 'The tools I work with', FaToolbox],
]

const skillGroups = [
  ['Security', FaShieldAlt, ['Security automation', 'Detection engineering', 'Microsoft Sentinel / KQL', 'Splunk', 'Defender XDR', 'VAPT', 'Burp Suite', 'Incident response']],
  ['AI and machine learning', FaBrain, ['LangGraph', 'Multi-agent systems', 'PyTorch', 'Transformers', 'Graph neural networks', 'Adversarial ML', 'Computer vision']],
  ['Cloud and languages', FaServer, ['Python', 'Azure', 'AWS', 'Docker', 'Kubernetes', 'FastAPI', 'SQL', 'Java', 'C/C++']],
]

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the text is on the page to select by hand */ }
  }
  return (
    <button onClick={copy} aria-label={label} className="inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg border border-white/20 text-gray-300 hover:bg-white/10 transition-all">
      {copied ? <FaCheck /> : <FaCopy />} <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}

export default function About() {
  // The page loads lazily, so the browser can't jump to /about#speaking by itself.
  const { hash } = useLocation()
  useEffect(() => {
    if (hash === '#speaking') document.getElementById('speaking')?.scrollIntoView()
  }, [hash])

  return (
    <>
      <SEO
        title="About | Mohit Kumar — Security Engineer"
        description="Mohit Kumar is a Security Engineer at ITC Infotech working on security automation, AI for Security and Security for AI, and the author of five open-source scanners. Background, skills and speaker bio."
        pathname="/about"
      />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <header className="flex flex-col sm:flex-row gap-7 items-start">
            <img src={profile.profilePicture} alt="Mohit Kumar" width="144" height="144" className="w-36 h-36 rounded-full object-cover border-4 border-white/15 shrink-0" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">About <span className="gradient-text">me</span></h1>
              <p className="text-vision mb-4">Security Engineer · {profile.tagline}</p>
              <p className="text-gray-300 leading-relaxed">{profile.longIntro}</p>
            </div>
          </header>

          <nav aria-label="More about Mohit" className="grid sm:grid-cols-2 gap-4">
            {more.map(([to, title, text, Icon]) => (
              <Link key={to} to={to} className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-vision/40 transition-all">
                <Icon className="text-vision text-xl shrink-0" />
                <span className="min-w-0">
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-sm text-gray-400">{text}</span>
                </span>
                <FaArrowRight className="ml-auto text-gray-400 group-hover:text-vision text-sm shrink-0" />
              </Link>
            ))}
          </nav>

          <section>
            <h2 className="text-2xl font-bold mb-5">Skills</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {skillGroups.map(([title, Icon, skills]) => (
                <div key={title}>
                  <h3 className="font-semibold mb-3 flex items-center gap-2"><Icon className="text-vision" /> {title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((s) => <li key={s} className="px-2.5 py-1 bg-white/5 rounded-md text-sm text-gray-300 border border-white/10">{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="speaking" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-3">Speaking</h2>
            <p className="text-gray-300 mb-5">Organising an event or a podcast? Here is a bio you can use as it is, and what I can talk about.</p>
            <div className="space-y-4">
              {speaker.bios.map(({ label, text }) => (
                <div key={label} className="p-5 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h3 className="font-semibold">{label}</h3>
                    <CopyButton text={text} label={`Copy ${label.toLowerCase()}`} />
                  </div>
                  <p className="text-gray-300 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
            <h3 className="font-semibold mt-6 mb-3">Topics</h3>
            <ul className="space-y-2 list-disc pl-5 text-gray-300 marker:text-vision">
              {speaker.topics.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="flex flex-wrap gap-4 mt-6">
              <Link to="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-vision to-reasoning text-primary rounded-lg font-semibold hover:opacity-90 transition-opacity">Invite me <FaArrowRight className="text-xs" /></Link>
              <a href={profile.profilePicture} download="Mohit_Kumar.jpg" className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 rounded-lg font-medium hover:bg-white/10 transition-all"><FaDownload /> Photo</a>
            </div>
          </section>

          <div className="flex justify-center"><TerminalHero /></div>
        </div>
      </div>
    </>
  )
}
