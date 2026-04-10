import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getSeoConfig, SITE_URL } from '../src/lib/seo.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const frontendDir = path.resolve(__dirname, '..')
const distDir = path.join(frontendDir, 'dist')

function escapeHtmlAttribute(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeJsonForHtml(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

function applySeoToHtml(template) {
  const seo = getSeoConfig()

  return template
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttribute(seo.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?>/i,
      `<meta name="description" content="${escapeHtmlAttribute(seo.description)}" />`
    )
    .replace(
      /<meta\s+name="robots"[\s\S]*?>/i,
      `<meta name="robots" content="${escapeHtmlAttribute(seo.robots)}" />`
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?>/i,
      `<link rel="canonical" href="${escapeHtmlAttribute(seo.canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?>/i,
      `<meta property="og:title" content="${escapeHtmlAttribute(seo.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?>/i,
      `<meta property="og:description" content="${escapeHtmlAttribute(seo.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?>/i,
      `<meta property="og:url" content="${escapeHtmlAttribute(seo.canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?>/i,
      `<meta property="og:image" content="${escapeHtmlAttribute(seo.imageUrl)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?>/i,
      `<meta name="twitter:title" content="${escapeHtmlAttribute(seo.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?>/i,
      `<meta name="twitter:description" content="${escapeHtmlAttribute(seo.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"[\s\S]*?>/i,
      `<meta name="twitter:image" content="${escapeHtmlAttribute(seo.imageUrl)}" />`
    )
    .replace(
      /<script\s+type="application\/ld\+json"\s+data-seo-jsonld="true">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" data-seo-jsonld="true">${escapeJsonForHtml(seo.structuredData)}</script>`
    )
}

async function main() {
  const templatePath = path.join(distDir, 'index.html')
  const template = await fs.readFile(templatePath, 'utf8')
  const html = applySeoToHtml(template)

  await fs.writeFile(path.join(distDir, 'index.html'), html, 'utf8')
  await fs.writeFile(path.join(distDir, '404.html'), html, 'utf8')
  await fs.writeFile(path.join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, 'utf8')
  await fs.writeFile(
    path.join(distDir, 'sitemap.xml'),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '  <url>',
      `    <loc>${getSeoConfig().canonicalUrl}</loc>`,
      `    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      '    <priority>1.0</priority>',
      '  </url>',
      '</urlset>',
    ].join('\n'),
    'utf8'
  )
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
