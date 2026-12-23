import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaPaperPlane, FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaDev } from 'react-icons/fa'
import { SiHashnode, SiHuggingface, SiOrcid } from 'react-icons/si'
import GlowCard from '../components/GlowCard'
import contactInfo from '../data/contactContent.json'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Honeypot: the hidden "botcheck" field is invisible to people, so anything
    // in it means a bot. Pretend success and send nothing.
    if (e.target.elements.botcheck?.checked) {
      toast.success(contactInfo?.successMessage || "Message sent — I'll get back to you soon!")
      setFormData({ name: '', email: '', message: '' })
      return
    }
    setLoading(true)

    const to = contactInfo?.email || 'mohit.kr1103@gmail.com'
    // Optional serverless email service. If set, the
    // message is delivered silently; otherwise we open the visitor's mail app.
    const key = import.meta.env.VITE_WEB3FORMS_KEY

    const openMailto = () => {
      const subject = encodeURIComponent(`Portfolio message from ${formData.name || 'a visitor'}`)
      const body = encodeURIComponent(`${formData.message}\n\n— ${formData.name}${formData.email ? ` (${formData.email})` : ''}`)
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    }

    try {
      if (key) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: key,
            name: formData.name,
            email: formData.email,
            message: formData.message,
            subject: `Portfolio message from ${formData.name}`,
            from_name: 'Portfolio Contact Form',
            botcheck: false,
          }),
        })
        const data = await res.json()
        if (!data.success) throw new Error(data.message || 'submit failed')
        toast.success(contactInfo?.successMessage || "Message sent — I'll get back to you soon!")
        setFormData({ name: '', email: '', message: '' })
      } else {
        openMailto()
        toast.info('Opening your email app with the message ready to send…')
      }
    } catch (error) {
      // Guaranteed fallback — never a dead end: open the visitor's mail client.
      openMailto()
      toast.info('Opening your email app with the message ready to send…')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <ToastContainer position="bottom-right" autoClose={3000} theme="dark" toastStyle={{ backgroundColor: '#0b1020', border: '1px solid rgba(16, 185, 129, 0.3)' }} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <img
            src="/assets/profile.jpg"
            alt="Mohit Kumar"
            loading="lazy"
            decoding="async"
            className="w-24 h-24 rounded-full object-cover border-4 border-white/15 shadow-xl mx-auto mb-5"
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{contactInfo?.title || 'Contact Me'}</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {contactInfo?.description || 'Feel free to reach out for collaborations, internships, or project inquiries.'}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 [&>*]:min-w-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlowCard glowColor="reasoning">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot for bots (Web3Forms "botcheck"); hidden from people and assistive tech */}
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-vision transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-vision transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-vision transition-colors resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-gradient-to-r from-vision to-reasoning text-primary rounded-lg font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <FaPaperPlane /> Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </GlowCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <GlowCard glowColor="vision">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-vision/20 flex items-center justify-center">
                  <FaEnvelope className="text-vision text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a href={`mailto:${contactInfo?.email || 'mohit.kr1103@gmail.com'}`} className="text-gray-400 hover:text-vision transition-colors">
                    {contactInfo?.email || 'mohit.kr1103@gmail.com'}
                  </a>
                </div>
              </div>
            </GlowCard>

            <GlowCard glowColor="audio">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-audio/20 flex items-center justify-center">
                  <FaMapMarkerAlt className="text-audio text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-gray-400">{contactInfo?.location || 'Bengaluru, India'}</p>
                </div>
              </div>
            </GlowCard>

            <GlowCard glowColor="reasoning">
              <h3 className="font-semibold mb-4">Connect on Social</h3>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/mk12002"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="icon-link w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all"
                >
                  <FaGithub size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/mohitkumar111/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="icon-link w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all"
                >
                  <FaLinkedin size={24} />
                </a>
                <motion.a
                  href={contactInfo?.twitter || "https://x.com/mohitkr111"}
                  aria-label="X (Twitter)"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all border border-white/10 hover:border-vision/30"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTwitter size={20} />
                </motion.a>
                <a
                  href="https://dev.to/mohit_kumar1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dev.to"
                  className="icon-link w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all"
                >
                  <FaDev size={24} />
                </a>
                <a
                  href="https://hashnode.com/@mkd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hashnode"
                  className="icon-link w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all"
                >
                  <SiHashnode size={22} />
                </a>
                <a
                  href="https://huggingface.co/mk12002"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hugging Face"
                  className="icon-link w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all"
                >
                  <SiHuggingface size={22} />
                </a>
                <a
                  href="https://orcid.org/0009-0001-6632-4193"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ORCID"
                  className="icon-link w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-vision hover:bg-white/10 transition-all"
                >
                  <SiOrcid size={22} />
                </a>
                <a
                  href="https://www.instagram.com/mohit__kr_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="icon-link w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-reasoning hover:bg-white/10 transition-all"
                >
                  <FaInstagram size={24} />
                </a>
              </div>
            </GlowCard>

            <GlowCard glowColor="vision">
              <h3 className="font-semibold mb-4">LinkedIn Profile</h3>
              <a
                href="https://www.linkedin.com/in/mohitkumar111/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-vision/40 hover:bg-white/[0.07] transition-all group"
              >
                <img src="/assets/profile.jpg" alt="Mohit Kumar" loading="lazy" decoding="async" className="w-14 h-14 rounded-full object-cover border-2 border-white/15" />
                <div className="min-w-0">
                  <div className="font-semibold text-white flex items-center gap-2">
                    <FaLinkedin className="text-[#0A66C2]" /> Mohit Kumar
                  </div>
                  <div className="text-sm text-gray-400 truncate">Security Engineer · Security Automation, AI for Security &amp; Security for AI</div>
                  <div className="text-xs text-vision mt-1 group-hover:underline">Connect on LinkedIn →</div>
                </div>
              </a>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
