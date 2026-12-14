// Renders scripts/icon.svg into every favicon and app-icon format the site serves.
// Run after changing the mark: node scripts/build-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)('playwright')

const svg = readFileSync(new URL('./icon.svg', import.meta.url), 'utf8')
const out = (name) => new URL(`../public/${name}`, import.meta.url)

writeFileSync(out('icon.svg'), svg.replace('rx="0"', 'rx="112"'))

const browser = await chromium.launch()
const page = await browser.newPage()
async function png(size) {
  await page.setViewportSize({ width: size, height: size })
  await page.setContent(
    `<style>*{margin:0}img{display:block;width:${size}px;height:${size}px}</style><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">`,
  )
  return page.screenshot({ omitBackground: true })
}

const files = { 'icon-192.png': 192, 'icon-512.png': 512, 'apple-touch-icon.png': 180, 'favicon-96x96.png': 96 }
for (const [name, size] of Object.entries(files)) writeFileSync(out(name), await png(size))

const icoSizes = [16, 32, 48]
const images = []
for (const size of icoSizes) images.push(await png(size))
const header = Buffer.alloc(6 + 16 * images.length)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(images.length, 4)
let offset = header.length
images.forEach((img, i) => {
  const e = 6 + 16 * i
  header.writeUInt8(icoSizes[i], e)
  header.writeUInt8(icoSizes[i], e + 1)
  header.writeUInt16LE(1, e + 4)
  header.writeUInt16LE(32, e + 6)
  header.writeUInt32LE(img.length, e + 8)
  header.writeUInt32LE(offset, e + 12)
  offset += img.length
})
writeFileSync(out('favicon.ico'), Buffer.concat([header, ...images]))

await browser.close()
