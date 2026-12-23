// Split src/data/projectsContent.json (the source of truth) so the browser only
// downloads what a page needs: a light index for lists, and one file per project.
// Output is generated (git-ignored). Runs before `npm run dev` and `npm run build`.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, join } from 'node:path'

const data = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data')
const out = join(data, 'generated')
const { projects } = JSON.parse(readFileSync(join(data, 'projectsContent.json'), 'utf8'))

// Card thumbnail: an explicit `thumbnail`, else the project's main diagram
// (letterboxed on white), else its share card from generate-cards.mjs.
const THUMB_KEYS = ['systemArchitectureDiagram', 'architectureDiagram', 'systemWorkflowDiagram', 'flowDiagram', 'fullPipelineDiagram', 'modelArchitectureDiagram']
const thumbOf = (p) => {
  if (p.thumbnail) return { src: p.thumbnail, diagram: false }
  const key = THUMB_KEYS.find((k) => p[k]?.src)
  return key ? { src: p[key].src, diagram: true } : { src: `/og/projects/${p.slug}.png`, diagram: false }
}

const seen = new Set()
for (const p of projects) {
  if (!/^[a-z0-9-]+$/.test(p.slug || '') || seen.has(p.slug)) throw new Error(`[split-projects] bad or duplicate slug: ${p.slug}`)
  seen.add(p.slug)
}

rmSync(out, { recursive: true, force: true })
mkdirSync(join(out, 'projects'), { recursive: true })
const index = projects.map((p) => ({
  slug: p.slug, title: p.title, tagline: p.tagline, category: p.category, categories: p.categories,
  type: p.type, metric: p.metric, tags: p.tags, githubUrl: p.githubUrl, articleUrl: p.articleUrl, thumb: thumbOf(p),
}))
writeFileSync(join(out, 'projectsIndex.json'), JSON.stringify(index))
for (const p of projects) writeFileSync(join(out, 'projects', `${p.slug}.json`), JSON.stringify(p))
console.log(`[split-projects] ${projects.length} projects`)
