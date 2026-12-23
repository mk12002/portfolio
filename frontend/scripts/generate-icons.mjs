// Renders the PNG icons from the SVG mark in public/brand/. Run by hand after
// changing the mark:  node scripts/generate-icons.mjs
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'

const mark = readFileSync('public/brand/mohit-kumar-mark.svg', 'utf8')
const app = readFileSync('public/brand/mohit-kumar-app-icon.svg', 'utf8')
const jobs = [
  [mark, 32, 'public/favicon-32x32.png'],
  [app, 180, 'public/apple-touch-icon.png'],
  [app, 192, 'public/icon-192.png'],
  [app, 512, 'public/icon-512.png'],
  [mark, 1024, 'public/brand/mohit-kumar-mark-1024.png'],
  [app, 1024, 'public/brand/mohit-kumar-profile-1024.png'],
]
const browser = await chromium.launch()
for (const [svg, size, path] of jobs) {
  const page = await browser.newPage({ viewport: { width: size, height: size } })
  await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`)
  await page.screenshot({ path, omitBackground: true })
  await page.close()
}
await browser.close()
