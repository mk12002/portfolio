import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="relative z-10 bg-secondary/50 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/favicon.svg" alt="" width="40" height="40" className="w-10 h-10" />
              <span className="font-semibold text-lg">Mohit Kumar</span>
            </div>
            <p className="text-gray-400 text-sm">
              Security Engineer focused on security automation, AI for Security and Security for AI. Deep ML background across adversarial robustness, multi-agent systems, and threat detection.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-reasoning">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link to="/projects" className="text-gray-400 hover:text-vision transition-colors">Projects</Link>
              <Link to="/resume" className="text-gray-400 hover:text-vision transition-colors">Resume</Link>
              <Link to="/experiences" className="text-gray-400 hover:text-vision transition-colors">Experience</Link>
              <Link to="/publications" className="text-gray-400 hover:text-vision transition-colors">Publications</Link>
              <Link to="/posts" className="text-gray-400 hover:text-vision transition-colors">Blog</Link>
              <Link to="/certificates" className="text-gray-400 hover:text-vision transition-colors">Certificates</Link>
              <Link to="/demos" className="text-gray-400 hover:text-vision transition-colors">Live demos</Link>
              <Link to="/playground" className="text-gray-400 hover:text-vision transition-colors">Playground</Link>
              <Link to="/about#speaking" className="text-gray-400 hover:text-vision transition-colors">Speaking</Link>
              <Link to="/contact" className="text-gray-400 hover:text-vision transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-reasoning">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://github.com/mk12002" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="icon-link w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/mohitkumar111/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="icon-link w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all">
                <FaLinkedin size={20} />
              </a>
              <a href="https://x.com/mohitkr111" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"
                className="icon-link w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all border border-transparent hover:border-vision/30">
                <FaTwitter size={20} />
              </a>
              <a href="mailto:mohit.kr1103@gmail.com" aria-label="Email"
                className="icon-link w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-audio hover:bg-white/10 transition-all">
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Mohit Kumar. Built with React &amp; Vite — prerendered, CSP-hardened, no third-party runtime.</p>
          {/* Hidden CTF breadcrumb */}
          <Link to="/ctf" className="inline-block mt-2 text-gray-700 hover:text-vision transition-colors text-xs" title="Think you can hack it?">
            🏴 Can you capture the flag?
          </Link>
        </div>
      </div>
    </footer>
  )
}
