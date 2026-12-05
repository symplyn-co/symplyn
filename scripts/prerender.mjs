import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { createServer } from 'vite'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distRoot = resolve(projectRoot, 'dist')
const template = await readFile(resolve(distRoot, 'index.html'), 'utf8')
if (!template.includes('SYMPLYN_META_START') || !template.includes('<div id="root"></div>')) throw new Error('The built HTML shell is missing the prerender markers.')

const vite = await createServer({ root: projectRoot, configFile: resolve(projectRoot, 'vite.config.ts'), mode: 'production', logLevel: 'error', appType: 'custom', server: { middlewareMode: true } })
try {
  const [{ default: App }, seo] = await Promise.all([vite.ssrLoadModule('/src/App.tsx'), vite.ssrLoadModule('/src/data/seo.ts')])
  const routes = seo.getPublicRoutes()
  const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const serializeJson = value => JSON.stringify(value).replace(/</g, '\\u003c')
  const buildHead = path => {
    const page = seo.getPageSeo(path)
    const canonicalPath = path === '/' ? '/' : path.replace(/\/+$/, '')
    const canonical = `${seo.SITE_ORIGIN}${canonicalPath}`
    const robots = page.noindex
  ? 'noindex, nofollow'
  : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    const ogType = page.type || 'website'
    const jsonld = serializeJson(seo.getStructuredData(path))
    return [
      `<title>${escapeHtml(page.title)}</title>`,
      `<meta name="description" content="${escapeHtml(page.description)}" />`,
      `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
      `<meta name="robots" content="${robots}" />`,
      `<meta property="og:type" content="${ogType}" />`,
'<meta property="og:site_name" content="Symplyn" />',
'<meta property="og:locale" content="en_IN" />',
      `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
      `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
      `<meta property="og:image" content="${escapeHtml(page.image)}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta property="og:image:alt" content="${escapeHtml(`Symplyn social preview: ${page.title}`)}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
      `<meta name="twitter:image" content="${escapeHtml(page.image)}" />`,
      `<script id="symplyn-jsonld" type="application/ld+json">${jsonld}</script>`,
    ].join('\n    ')
  }
  const renderPage = async path => {
    const app = React.createElement(StaticRouter, { location: path }, React.createElement(App))
    const body = await new Promise((resolve, reject) => {
      let markup = ''
      const output = new PassThrough()
      output.setEncoding('utf8')
      output.on('data', chunk => { markup += chunk })
      output.on('end', () => resolve(markup))
      output.on('error', reject)
      let stream
      stream = renderToPipeableStream(app, { onAllReady: () => stream.pipe(output), onShellError: reject, onError: reject })
    })
    let html = template.replace(/<!-- SYMPLYN_META_START -->[\s\S]*?<!-- SYMPLYN_META_END -->/, `<!-- SYMPLYN_META_START -->\n    ${buildHead(path)}\n    <!-- SYMPLYN_META_END -->`)
    html = html.replace('<html lang="en">', '<html lang="en" data-prerendered="true">')
    html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    return html
  }

  for (const path of routes) {
    const html = await renderPage(path)
    const file = path === '/' ? resolve(distRoot, 'index.html') : resolve(distRoot, path.slice(1), 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }

  const notFoundHtml = await renderPage('/__symplyn_not_found__')
  await writeFile(resolve(distRoot, '404.html'), notFoundHtml)

 const sitemapRoutes = [
  ...new Set(
    routes.filter(
      path => !seo.getPageSeo(path).noindex
    )
  ),
]

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',

  ...sitemapRoutes.map(path => {
    const url = `${seo.SITE_ORIGIN}${path}`

    return `  <url><loc>${escapeHtml(url)}</loc></url>`
  }),

  '</urlset>',
].join('\n') + '\n'

await writeFile(
  resolve(distRoot, 'sitemap.xml'),
  sitemap
)

  const manifest = {
    generatedAt: new Date().toISOString(),
    routes: routes.map(path => ({ path, title: seo.getPageSeo(path).title, noindex: Boolean(seo.getPageSeo(path).noindex) })),
    patterns: ['/services/:slug', '/work/:slug'],
  }
  await writeFile(resolve(distRoot, 'manus-routes.json'), `${JSON.stringify(manifest, null, 2)}\n`)

  const missing = routes.filter(path => !path || !seo.getPageSeo(path).title)
  if (missing.length) throw new Error(`Static route generation found missing metadata: ${missing.join(', ')}`)
  console.log(`Prerendered ${routes.length} public routes, sitemap URLs ${sitemapRoutes.length}, and 404.html.`)
} finally {
  await vite.close()
}
