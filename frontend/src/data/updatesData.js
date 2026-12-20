// Latest-Updates feed. Blog posts are merged in automatically from postsData
// (they carry ISO dates), so new posts appear with zero extra work. Everything
// else — open-source releases, papers, certs, talks — is a hand-kept milestone
// with an ISO date. Keep milestones high-signal: shipped things, not commits.
import { posts } from './postsData'

export const milestones = [
  { type: 'release', date: '2026-12-20', title: 'Pipeward v0.2.0 (formerly Portcullis) is on PyPI: pip install pipeward', href: 'https://pypi.org/project/pipeward/' },
  { type: 'release', date: '2026-12-20', title: 'pqsift v0.5.0 (formerly Lattice) is on PyPI: pip install pqsift', href: 'https://pypi.org/project/pqsift/' },
  { type: 'release', date: '2026-12-20', title: 'Stowscan v0.2.0 (formerly Stowaway) is on PyPI: pip install stowscan', href: 'https://pypi.org/project/stowscan/' },
  { type: 'release', date: '2026-12-20', title: 'Permtrail v0.1.0 (formerly Bastion) is on PyPI: pip install permtrail', href: 'https://pypi.org/project/permtrail/' },
  { type: 'release', date: '2026-12-20', title: 'Try Permtrail in your browser: find Kubernetes routes to cluster-admin, nothing you paste is uploaded', href: 'https://huggingface.co/spaces/mk12002/permtrail' },
  { type: 'release', date: '2026-12-20', title: 'Hornwork v0.4.0 (formerly Bulwark) is on PyPI: pip install hornwork', href: 'https://pypi.org/project/hornwork/' },
  { type: 'release', date: '2026-12-20', title: 'Try Hornwork in your browser: live demo on Hugging Face, nothing you paste is uploaded', href: 'https://huggingface.co/spaces/mk12002/hornwork' },
  { type: 'milestone', date: '2026-12-20', title: 'Pipeward archived on Zenodo with a citable DOI: 10.5281/zenodo.25455464', href: 'https://doi.org/10.5281/zenodo.25455464' },
  { type: 'milestone', date: '2026-12-20', title: 'pqsift archived on Zenodo with a citable DOI: 10.5281/zenodo.25453446', href: 'https://doi.org/10.5281/zenodo.25453446' },
  { type: 'milestone', date: '2026-12-20', title: 'Stowscan archived on Zenodo with a citable DOI: 10.5281/zenodo.25449494', href: 'https://doi.org/10.5281/zenodo.25449494' },
  { type: 'milestone', date: '2026-12-20', title: 'Permtrail archived on Zenodo with a citable DOI: 10.5281/zenodo.25443911', href: 'https://doi.org/10.5281/zenodo.25443911' },
  { type: 'milestone', date: '2026-12-19', title: 'Hornwork archived on Zenodo with a citable DOI: 10.5281/zenodo.25429828', href: 'https://doi.org/10.5281/zenodo.25429828' },
  { type: 'release', date: '2026-12-09', title: 'Security Playground: 5 new in-browser tools — secrets scanner, typosquat check, GitHub Actions auditor, Dockerfile linter, SPF/DMARC analyzer', href: '/playground' },
  { type: 'release', date: '2026-12-09', title: 'Security Engineering Toolkit v2: 33 tools, six new (secrets, SCA + SBOM, IaC, GitHub Actions, email, LLM injection) and every tool upgraded', href: '/projects/security-tools' },
  { type: 'milestone', date: '2026-09-24', title: 'Résumé refreshed — new detailed projects, publications, and Microsoft Azure certifications', href: '/resume' },
  { type: 'paper', date: '2026-09-24', title: 'Paper accepted: HybEx-Law — CINS 2026 (BITS Pilani Dubai Campus, UAE)', href: '/publications' },
  { type: 'release', date: '2026-08-25', title: 'Bulwark (now Hornwork) packaged for release, with a docs site and CodeQL CI', href: 'https://github.com/mk12002/Hornwork' },
  { type: 'release', date: '2026-08-22', title: 'Portcullis (now Pipeward) — 175 tests + SARIF 2.1.0 schema validation', href: 'https://github.com/mk12002/pipeward' },
  { type: 'release', date: '2026-08-21', title: 'Bastion (now Permtrail) — least-privilege remediation synthesis (590+ tests)', href: 'https://github.com/mk12002/permtrail' },
  { type: 'paper', date: '2026-09-04', title: 'Paper published: HINT-Net — Scientific Reports (Nature Portfolio), DOI 10.1038/s41598-026-67051-6', href: 'https://www.nature.com/articles/s41598-026-67051-6' },
  { type: 'release', date: '2026-08-07', title: 'Stowaway (now Stowscan) v0.1.0 — first public release (npm · PyPI · Go · Cargo)', href: 'https://github.com/mk12002/stowscan' },
  { type: 'release', date: '2026-08-01', title: 'Lattice (now pqsift) v0.4.0 — 12 languages, citable via CITATION.cff', href: 'https://github.com/mk12002/pqsift' },
]

// Merge blogs + milestones into one dated feed, newest first.
export function getUpdates(limit = 6) {
  const blogItems = posts
    .filter((p) => p.date)
    .map((p) => ({ type: 'blog', date: p.date, title: p.title, href: p.url || `/posts/${p.slug}`, external: !!p.url }))
  const mileItems = milestones.map((m) => ({ ...m, external: (m.href || '').startsWith('http') }))
  return [...blogItems, ...mileItems]
    .filter((x) => !Number.isNaN(new Date(x.date).getTime()))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit)
}
