// Opens the built site in a real browser and fails on script errors, broken
// images, sideways scrolling or accessibility problems (WCAG A/AA).
// Run after `npm run build`.   Optional: node scripts/check-site.mjs /about /posts
import { chromium } from 'playwright'
import { preview } from 'vite'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'

const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
const sitemap = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1])
const asked = process.argv.slice(2)
const routes = asked.length ? asked : [...sitemap, '/no-such-page']

const server = await preview({ preview: { port: 4188, strictPort: true }, logLevel: 'error' })
const browser = await chromium.launch()
let failed = 0

async function check(route, width, theme) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', bypassCSP: true })
  await context.addInitScript((t) => localStorage.setItem('portfolio-theme-mode', t), theme)
  const page = await context.newPage()
  const problems = []
  page.on('pageerror', (e) => problems.push(`script error: ${e.message}`))
  try {
    await page.goto(`http://localhost:4188${route}`, { waitUntil: 'load' })
    await page.locator('main h1').first().waitFor({ timeout: 20000 })
    // Open the collapsed write-up on project pages, so it is checked too.
    const more = page.getByRole('button', { name: 'Read the full technical write-up' })
    if (await more.count()) await more.click()
    await page.evaluate(async () => {
      const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo({ top: y, behavior: 'instant' }); await frame() }
      await Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 5000) })))
    })
    await page.waitForTimeout(600) // let entrance fades finish before measuring contrast
    problems.push(...await page.evaluate(() => [
      ...(document.documentElement.scrollWidth > innerWidth ? [`scrolls sideways (${document.documentElement.scrollWidth}px wide)`] : []),
      ...[...document.images].filter((i) => !i.naturalWidth).map((i) => `broken image: ${i.src}`),
    ]))
    await page.evaluate(axe)
    const { violations } = await page.evaluate(() => window.axe.run(document, { resultTypes: ['violations'], runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] }))
    for (const v of violations) problems.push(`${v.id} ×${v.nodes.length}: ${v.nodes[0].html.slice(0, 130)}${v.id === 'color-contrast' ? ` [${v.nodes[0].any[0]?.data?.fgColor} on ${v.nodes[0].any[0]?.data?.bgColor}, ${v.nodes[0].any[0]?.data?.contrastRatio}]` : ''}`)
  } catch (e) {
    problems.push(e.message.split('\n')[0])
  }
  await context.close()
  if (problems.length) failed++
  if (problems.length) console.log(`✗ ${route} (${width}px, ${theme})\n    ${problems.join('\n    ')}`)
}

const jobs = routes.flatMap((r) => [[r, 1280, 'dark'], [r, 390, 'light']])
const total = jobs.length
await Promise.all(Array.from({ length: 5 }, async () => { while (jobs.length) await check(...jobs.shift()) }))
await browser.close()
server.httpServer.closeAllConnections?.()
console.log(failed ? `${failed} of ${total} page checks failed` : `OK: ${total} page checks passed`)
process.exit(failed ? 1 : 0)
