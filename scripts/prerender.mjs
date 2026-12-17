// Post-build: inserta el HTML pre-renderizado en dist/index.html y genera robots.txt y sitemap.xml.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const serverDir = resolve(root, 'dist-server')

const env = readFileSync(resolve(root, '.env'), 'utf8')
const siteUrl = (process.env.VITE_SITE_URL || env.match(/^VITE_SITE_URL=(.*)$/m)?.[1] || '').trim().replace(/\/$/, '')
if (!siteUrl) throw new Error('Falta VITE_SITE_URL en .env')

const { render } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href)
const html = readFileSync(resolve(dist, 'index.html'), 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('No se encontró el contenedor #root en dist/index.html')
writeFileSync(resolve(dist, 'index.html'), html.replace(marker, `<div id="root">${render()}</div>`))

const today = new Date().toISOString().slice(0, 10)
writeFileSync(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
)

rmSync(serverDir, { recursive: true, force: true })
console.log(`Pre-render listo para ${siteUrl}`)
