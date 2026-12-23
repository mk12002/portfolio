// Hand-kept milestones for the home page's Latest updates: releases, papers,
// certs, talks. Keep them high-signal, and merge same-day items into one entry.
// Blog posts are listed separately, from postsData.

export const milestones = [
  { type: 'release', date: '2026-12-20', title: 'All five security scanners are on PyPI: Hornwork, Permtrail, Stowscan, pqsift and Pipeward, each with a citable DOI', href: '/projects' },
  { type: 'release', date: '2026-12-19', title: 'Try Hornwork and Permtrail in your browser: nothing you paste is uploaded', href: '/demos' },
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

// Milestones for the home page, newest first. Blog posts have their own column.
export function getMilestones(limit = 4) {
  return milestones
    .map((m) => ({ ...m, external: m.href.startsWith('http') }))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit)
}
