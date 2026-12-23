// Generates the site's branded 1200x630 social-share cards (og:image /
// twitter:image) and the project/post cover fallbacks, in the same style as
// public/og-image.png.
//
// Dev-only: it needs Playwright's Chromium, so it is NOT part of `npm run build`.
// Run it after adding or renaming a project, post or page, then commit the PNGs:
//
//   node scripts/generate-cards.mjs
//
// The committed PNGs were then shrunk ~55% with a 256-colour palette (Pillow:
// Image.quantize(256, MEDIANCUT, dither=FLOYDSTEINBERG), save(optimize=True));
// repeat that after regenerating to keep the repo small.
//
// Output: public/og/projects/<slug>.png, public/og/posts/<slug>.png,
//         public/og/pages/<name>.png, public/projects/security-tools/sdlc-coverage.png
import { mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', 'og')
const MARK = readFileSync(join(root, 'public/brand/mohit-kumar-mark.svg'), 'utf8')
const projectsJson = JSON.parse(readFileSync(join(root, 'src/data/projectsContent.json'), 'utf8'))
const projects = projectsJson.projects || projectsJson
const { posts } = await import('../src/data/postsData.js')
const { tools, domains } = await import('../src/data/securityToolsData.js')

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const isImage = (c) => typeof c === 'string' && /^(\/|https?:)/.test(c) && /\.(png|jpe?g|webp)$/i.test(c)

// Accent per category, matching the site palette.
const ACCENT = { Cybersecurity: '#10b981', Research: '#a78bfa', 'AI/ML': '#22d3ee', Security: '#10b981', AI: '#22d3ee', default: '#10b981' }

function card({ kicker, title, subtitle, chips = [], accent = ACCENT.default, footer = 'mohitkumar-mu.vercel.app' }) {
  const size = title.length <= 34 ? 72 : title.length <= 56 ? 58 : 50
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: 'Segoe UI', 'Inter', Arial, sans-serif;
    background: #0b0f17; color: #f3f4f6; position: relative; }
  .grid { position: absolute; inset: 0; background-image:
    linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
    background-size: 40px 40px; }
  .glow { position: absolute; width: 760px; height: 760px; border-radius: 50%; right: -260px; top: -300px;
    background: radial-gradient(circle, ${accent}26, transparent 65%); }
  .wrap { position: absolute; inset: 0; padding: 72px 80px 64px; display: flex; flex-direction: column; }
  .bar { width: 70px; height: 12px; border-radius: 6px; background: ${accent}; margin-bottom: 30px; }
  .kicker { font-size: 26px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: ${accent}; margin-bottom: 18px; }
  h1 { font-size: ${size}px; line-height: 1.08; font-weight: 800; letter-spacing: -.01em; max-width: 1040px;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  p { margin-top: 22px; font-size: 28px; line-height: 1.35; color: #9ca3af; max-width: 1000px;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .chips { margin-top: auto; display: flex; flex-wrap: wrap; gap: 14px; max-height: 58px; overflow: hidden; }
  .chip { font-size: 22px; font-weight: 600; padding: 9px 18px; border-radius: 999px; color: #d1fae5;
    border: 2px solid ${accent}aa; background: #111827; white-space: nowrap; }
  .foot { margin-top: 26px; display: flex; justify-content: space-between; font-size: 22px; color: #6b7280; }
  .foot b { color: #d1d5db; font-weight: 600; }
  .bottom { position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: ${accent}; }
  </style></head><body><div class="grid"></div><div class="glow"></div>
  <div class="wrap">
    <div class="bar"></div>
    <div class="kicker">${esc(kicker)}</div>
    <h1>${esc(title)}</h1>
    ${subtitle ? `<p>${esc(subtitle)}</p>` : ''}
    <div class="chips">${chips.slice(0, 4).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div>
    <div class="foot"><span>${esc(footer)}</span><b style="display:flex;align-items:center;gap:14px"><span style="width:46px;height:46px;display:block">${MARK}</span>Mohit Kumar</b></div>
  </div><div class="bottom"></div></body></html>`
}

// Home share card and LinkedIn banner: one plain-language message, no tool names.
const brandBase = (w, h) => `* { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: ${w}px; height: ${h}px; overflow: hidden; position: relative; background: #0a0e16; color: #f8fafc; font-family: 'Inter', 'Segoe UI', Arial, sans-serif; }
  .mark svg { width: 100%; height: 100%; display: block; }
  .accent { color: #34d399; }`

const homeCard = `<!doctype html><html><head><meta charset="utf-8"><style>${brandBase(1200, 630)}
  body { background: radial-gradient(circle at 84% 50%, #0f2f2f 0, #0a0e16 46%); }
  .text { position: absolute; left: 80px; top: 0; height: 630px; width: 700px; display: flex; flex-direction: column; justify-content: center; }
  h1 { font-size: 104px; line-height: 1; font-weight: 700; letter-spacing: -.03em; white-space: nowrap; }
  .role { font-size: 40px; font-weight: 600; margin-top: 26px; }
  p { font-size: 34px; line-height: 1.4; color: #cbd5e1; margin-top: 30px; }
  .mark { position: absolute; right: 80px; top: 165px; width: 300px; height: 300px; }
  </style></head><body><div class="text"><h1>Mohit Kumar</h1><div class="role accent">Security Engineer</div>
  <p>I build tools that help keep AI and<br>software safe from attackers.</p></div><div class="mark">${MARK}</div></body></html>`

// 1584x396 is LinkedIn's personal banner size. The profile photo covers the lower
// left, so everything that matters sits on the right.
const PILLARS = [
  ['Security Automation', '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>'],
  ['AI for Security', '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 5 5M11 8v6M8 11h6"/>'],
  ['Security for AI', '<rect x="4" y="10.5" width="16" height="11" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5M12 15v2.5"/>'],
]
// The artwork: a protected network inside the rings, threats stopped at the outer one.
const bannerArt = (() => {
  const cx = 1352, cy = 198
  const at = (deg, r) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)].map((n) => +n.toFixed(1))
  const inner = [18, 62, 118, 162, 205, 248, 292, 335].map((d) => at(d, 134))
  const threats = [[-28, 236], [24, 232], [150, 268], [196, 285], [221, 262]]
  const ring = (r, o, dash = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#34d399" stroke-opacity="${o}" stroke-width="1.5" stroke-dasharray="${dash}"/>`
  return `<svg width="1584" height="396" style="position:absolute;inset:0"><defs>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#94a3b8"/></pattern>
    <linearGradient id="fade"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <mask id="m"><rect width="1584" height="396" fill="url(#fade)"/></mask>
    <radialGradient id="halo"><stop offset="0" stop-color="#10b981" stop-opacity=".34"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></radialGradient></defs>
    <rect width="1584" height="396" fill="url(#dots)" opacity=".2" mask="url(#m)"/>
    <circle cx="${cx}" cy="${cy}" r="330" fill="url(#halo)"/>
    ${ring(88, .3)}${ring(134, .3, '3 7')}${ring(178, .75)}
    ${inner.map(([x, y], i) => { const [a, b] = inner[(i + 1) % inner.length]; return `<path d="M${cx} ${cy}L${x} ${y}L${a} ${b}" fill="none" stroke="#22d3ee" stroke-opacity=".32" stroke-width="1.4"/>` }).join('')}
    ${inner.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 5 : 7}" fill="#0a0e16" stroke="${i % 2 ? '#22d3ee' : '#34d399'}" stroke-width="2.5"/>`).join('')}
    ${threats.map(([d, r]) => { const [x, y] = at(d, r), [a, b] = at(d, 178); return `<path d="M${x} ${y}L${a} ${b}" stroke="#fb7185" stroke-opacity=".75" stroke-width="2" stroke-dasharray="6 6"/><circle cx="${x}" cy="${y}" r="5" fill="#fb7185"/><circle cx="${a}" cy="${b}" r="7" fill="#0a0e16" stroke="#fb7185" stroke-width="2.5"/>` }).join('')}
  </svg>`
})()
const linkedinBanner = `<!doctype html><html><head><meta charset="utf-8"><style>${brandBase(1584, 396)}
  body { background: linear-gradient(100deg, #0a0e16 30%, #0b1a20 100%); }
  .text { position: absolute; left: 430px; top: 0; height: 396px; display: flex; flex-direction: column; justify-content: center; }
  h1 { font-size: 56px; line-height: 1.16; font-weight: 700; letter-spacing: -.03em; white-space: nowrap; }
  .pillars { display: flex; gap: 14px; margin-top: 34px; }
  .pillar { display: flex; align-items: center; gap: 10px; font-size: 21px; font-weight: 600; color: #e2e8f0; white-space: nowrap; padding: 0 14px 0 0; }
  .pillar + .pillar { border-left: 1.5px solid #33464f; padding-left: 18px; }
  .pillar svg { width: 24px; height: 24px; fill: none; stroke: #34d399; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .mark { position: absolute; left: 1287px; top: 133px; width: 130px; height: 130px; }
  </style></head><body>${bannerArt}<div class="text"><h1>Keeping AI and software<br><span class="accent">safe from attackers.</span></h1>
  <div class="pillars">${PILLARS.map(([n, i]) => `<div class="pillar"><svg viewBox="0 0 24 24">${i}</svg>${n}</div>`).join('')}</div></div><div class="mark">${MARK}</div></body></html>`

const jobs = [
  { file: '../og-image.png', html: homeCard },
  { file: '../brand/linkedin-banner.png', html: linkedinBanner, viewport: { width: 1584, height: 396 }, scale: 2 },
]

for (const p of projects) {
  const [name, ...rest] = p.title.split(':')
  const subtitle = rest.length ? rest.join(':').trim() : p.tagline
  jobs.push({
    file: `projects/${p.slug}.png`,
    html: card({
      kicker: p.type === 'toolkit' ? 'Security Toolkit' : (p.category || 'Project'),
      title: name.trim(),
      subtitle: rest.length ? subtitle : p.tagline,
      chips: (p.metric || '').split(' · ').filter(Boolean),
      accent: ACCENT[p.category] || ACCENT.default,
    }),
  })
}

for (const post of posts) {
  if (isImage(post.cover)) continue // already has a real cover image
  jobs.push({
    file: `posts/${post.slug}.png`,
    html: card({ kicker: `Blog · ${post.category || 'Post'}`, title: post.title, subtitle: post.excerpt, chips: (post.tags || []).slice(0, 4), accent: ACCENT[post.category] || ACCENT.default }),
  })
}

const pages = [
  ['projects', 'Portfolio', 'Projects', 'Open-source security tooling, AI/ML systems and research.', ['Security', 'AI/ML', 'Research']],
  ['posts', 'Blog', 'Blog & Insights', 'Writing on AI security, supply chain, detection engineering and AppSec.', ['AI Security', 'Supply Chain', 'AppSec']],
  ['playground', 'Interactive', 'Security Playground', 'In-browser security tools: nothing you type leaves your browser.', ['Secrets', 'GitHub Actions', 'JWT', 'Prompt Injection']],
  ['demos', 'Interactive', 'Try the Scanners', 'Run Permtrail and Stowscan live in your browser.', ['Kubernetes RBAC', 'Typosquats', 'Client-side']],
  ['case-study', 'Case Study', "argo-cd's Controller Can Reach cluster-admin", 'How Permtrail found the escalation paths in a public Helm chart.', ['Kubernetes', 'RBAC', 'Attack Paths']],
  ['ctf', 'Challenge', 'Mini CTF', 'Seven capture-the-flag levels, from Base64 to a forged JWT.', ['Encoding', 'XOR', 'Client-side']],
  ['about', 'About', 'Mohit Kumar', 'Security Engineer: background, skills and speaker bio.', ['Security Automation', 'AI for Security', 'Security for AI', 'Speaking']],
  ['resume', 'Résumé', 'Mohit Kumar', 'Security Engineer: security automation, AI for Security and Security for AI.', ['Security Automation', 'AI for Security', 'Security for AI', 'VAPT']],
  ['experiences', 'Career', 'Experience', 'Security engineering at ITC Infotech and research internships.', ['ITC Infotech', 'Samsung PRISM', 'Research']],
  ['publications', 'Research', 'Publications', 'Peer-reviewed work in medical imaging, legal AI and computer vision.', ['Scientific Reports', 'IEEE', 'CINS 2026']],
  ['certificates', 'Credentials', 'Certifications', 'Security, cloud and machine-learning certifications.', ['Microsoft Azure', 'IBM', 'Oracle']],
  ['events', 'Activities', 'Events & Activities', 'Hackathons, workshops, talks and leadership.', ['Hackathons', 'Workshops', 'Talks']],
  ['uses', 'Setup', 'Uses', 'The tools, hardware and software I use day to day.', []],
  ['contact', 'Contact', 'Get in Touch', 'Collaboration on security and AI.', []],
]
for (const [name, kicker, title, subtitle, chips] of pages) {
  jobs.push({ file: `pages/${name}.png`, html: card({ kicker, title, subtitle, chips }) })
}

// Toolkit SDLC coverage diagram (toolkit page + v2 post). Every tool appears once.
const LANES = [
  ['Code & commit', '#fb923c', ['secrets-scanner']],
  ['CI/CD pipeline', '#fb923c', ['gha-auditor']],
  ['Dependencies & build', '#fb923c', ['dependency-auditor', 'iac-scanner']],
  ['Cloud & infrastructure', '#60a5fa', ['cloud-bucket', 'ssrf-tester']],
  ['Running app & APIs', '#34d399', ['web-scanner', 'input-fuzzer', 'headers-checker', 'cookie-analyzer', 'http-flow', 'file-upload', 'auth-flow', 'jwt-analyzer', 'rate-limiter', 'llm-injection']],
  ['External exposure', '#60a5fa', ['port-scanner', 'vuln-scanner', 'subdomain-scanner', 'ssl-checker', 'email-security', 'phishing-detector']],
  ['Detect & respond', '#f472b6', ['log-analyzer', 'simple-ids', 'dir-bruteforce', 'keylogger-detector']],
]
const BLOCKS = ['password-analyzer', 'password-generator', 'password-manager', 'login-mfa', 'file-encryption', 'rsa-keygen', 'caesar-cipher']
const byId = Object.fromEntries(tools.map((t) => [t.id, t]))
const placed = [...LANES.flatMap((l) => l[2]), ...BLOCKS]
const missing = tools.filter((t) => !placed.includes(t.id)).map((t) => t.id)
if (missing.length || placed.length !== tools.length) throw new Error(`[cards] SDLC diagram must place every tool once; missing: ${missing.join(', ')}`)
const shortName = (t) => t.title.replace(/ \(.*\)$/, '').replace(/ (Analyzer|Checker|Tester|Scanner|Detector|Simulator|Visualizer|Auditor|Generator)$/,' $1')
const pill = (id, color) => `<div class="tool" style="border-color:${color}55"><span style="color:${color}">${byId[id].num}</span> ${esc(shortName(byId[id]))}</div>`
const diagram = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1600px; font-family: 'Segoe UI', 'Inter', Arial, sans-serif; background: #0b0f17; color: #e5e7eb; padding: 48px 48px 40px; }
  h2 { font-size: 30px; font-weight: 800; color: #f9fafb; }
  .sub { font-size: 17px; color: #9ca3af; margin: 6px 0 30px; }
  .lanes { display: grid; grid-template-columns: repeat(7, 1fr); gap: 14px; position: relative; }
  .lane { background: #111827; border: 1px solid #1f2937; border-radius: 14px; padding: 14px 12px 16px; position: relative; }
  .lane h3 { font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; padding-bottom: 10px; margin-bottom: 10px; border-bottom: 2px solid; }
  .lane:not(:last-child)::after { content: '›'; position: absolute; right: -13px; top: 10px; font-size: 26px; color: #4b5563; }
  .tool { font-size: 14px; line-height: 1.25; background: #0b0f17; border: 1px solid; border-radius: 8px; padding: 7px 9px; margin-bottom: 7px; color: #d1d5db; }
  .tool span { font-family: Consolas, monospace; font-weight: 700; margin-right: 4px; }
  .blocks { margin-top: 18px; background: #111827; border: 1px solid #1f2937; border-radius: 14px; padding: 14px 16px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .blocks h3 { font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: #fbbf24; margin-right: 8px; }
  .blocks .tool { margin: 0; }
  .legend { margin-top: 18px; display: flex; gap: 22px; font-size: 14px; color: #9ca3af; }
  .legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 6px; vertical-align: -1px; }
  </style></head><body>
  <h2>Where the ${tools.length} tools run in the software lifecycle</h2>
  <div class="sub">Security Engineering Toolkit v2 · each tool is a CLI with JSON output and CI exit codes</div>
  <div class="lanes">${LANES.map(([name, color, ids]) => `<div class="lane"><h3 style="color:${color};border-color:${color}">${esc(name)}</h3>${ids.map((id) => pill(id, color)).join('')}</div>`).join('')}</div>
  <div class="blocks"><h3>Identity &amp; crypto building blocks</h3>${BLOCKS.map((id) => pill(id, '#fbbf24')).join('')}</div>
  <div class="legend">${domains.map((d) => `<span><i style="background:${d.color}"></i>${esc(d.name)}</span>`).join('')}</div>
  </body></html>`
jobs.push({ file: '../projects/security-tools/sdlc-coverage.png', html: diagram, viewport: { width: 1600, height: 900 }, fullPage: true, scale: 1.5 })

// Optional arguments limit the run, e.g. `node scripts/generate-cards.mjs og-image linkedin`.
const only = process.argv.slice(2)
const selected = only.length ? jobs.filter((j) => only.some((o) => j.file.includes(o))) : jobs

const browser = await chromium.launch()
for (const { file, html, viewport = { width: 1200, height: 630 }, fullPage = false, scale = 1 } of selected) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: scale })
  const path = join(out, file)
  mkdirSync(dirname(path), { recursive: true })
  await page.setContent(html, { waitUntil: 'load' })
  await page.screenshot({ path, type: 'png', fullPage })
  await page.close()
}
await browser.close()
console.log(`[cards] wrote ${selected.length} images`)
