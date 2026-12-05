import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

const dist = path.resolve('dist')
const origin = 'https://symplyn.in'
const manifest = JSON.parse(await readFile(path.join(dist, 'manus-routes.json'), 'utf8'))
const routes = manifest.routes.map(entry => entry.path)
const routeSet = new Set(routes.map(normalizeRoute))
const failures = []
let checkedLinks = 0

function normalizeRoute(value) {
  if (!value || value === '/') return '/'
  return value.replace(/\/$/, '') || '/'
}

function routeFile(route) {
  return route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.replace(/^\//, ''), 'index.html')
}

function countMatches(source, regex) {
  return [...source.matchAll(regex)].length
}

function decode(value) {
  return value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>')
}

function attribute(source, name) {
  const match = source.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)')`, 'i'))
  return decode(match?.[1] ?? match?.[2] ?? '')
}

for (const route of routes) {
  const file = routeFile(route)
  let html
  try {
    html = await readFile(file, 'utf8')
  } catch {
    failures.push(`${route}: missing prerendered file ${path.relative(dist, file)}`)
    continue
  }

  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '')
  const descriptionTag = html.match(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/i)?.[0] ?? ''
  const description = attribute(descriptionTag, 'content')
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i)?.[1] ?? ''
  const robots = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i)?.[1] ?? ''
  const h1Count = countMatches(html, /<h1\b/gi)
  const jsonLd = [...html.matchAll(/<script\s+[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  const words = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&(?:nbsp|amp|quot|#39|lt|gt);/g, ' ').trim().split(/\s+/).filter(Boolean).length

  if (!title || title.length > 60) failures.push(`${route}: missing or overlong title (${title.length})`)
  if (description.length < 140 || description.length > 155) failures.push(`${route}: description length ${description.length}`)
  if (!canonical.startsWith(origin) || canonical.includes('//', origin.length + 2)) failures.push(`${route}: missing or malformed canonical ${canonical}`)
  if (!/<meta\s+property=["']og:title["']/i.test(html) || !/<meta\s+property=["']og:image["']/i.test(html) || !/<meta\s+name=["']twitter:card["']/i.test(html)) failures.push(`${route}: missing social metadata`)
  if (h1Count !== 1) failures.push(`${route}: expected exactly one H1, found ${h1Count}`)
  if (!jsonLd.length) failures.push(`${route}: missing JSON-LD`)
  for (const block of jsonLd) {
    try { JSON.parse(block[1]) } catch { failures.push(`${route}: invalid JSON-LD`) }
  }
  if (!/<html\s+[^>]*lang=["']en["']/i.test(html)) failures.push(`${route}: missing html lang=en`)
  if ((route === '/offline' || route === '/404') && !robots.includes('noindex')) failures.push(`${route}: expected noindex`)
  if (route.startsWith('/services/') && words < 400) failures.push(`${route}: rendered text has only ${words} words`)

  for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!attribute(image[0], 'alt').trim()) failures.push(`${route}: image missing descriptive alt text`)
  }

  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const raw = match[1].replaceAll('&amp;', '&')
    let url
    try { url = new URL(raw, origin) } catch { continue }
    if (url.origin !== origin || url.protocol !== 'https:') continue
    const pathname = decodeURIComponent(url.pathname)
    if (!pathname || pathname === '/') { checkedLinks++; continue }
    const normalized = normalizeRoute(pathname)
    if (routeSet.has(normalized)) { checkedLinks++; continue }
    const candidate = path.join(dist, pathname.replace(/^\//, ''))
    try { await access(candidate); checkedLinks++ } catch { failures.push(`${route}: broken internal link or asset ${pathname}`) }
  }
}

const notFound = await readFile(path.join(dist, '404.html'), 'utf8').catch(() => '')
if (!notFound) failures.push('missing dist/404.html')
else if (!/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(notFound)) failures.push('404.html: expected noindex')

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8').catch(() => '')
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
if (!sitemap) failures.push('missing sitemap.xml')
if (!/\/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap) && !/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap)) failures.push('sitemap.xml: missing valid lastmod values')
const robotsTxt = await readFile(path.join(dist, 'robots.txt'), 'utf8').catch(() => '')
if (!robotsTxt.includes(`${origin}/sitemap.xml`)) failures.push('robots.txt: missing absolute sitemap URL')

console.log(`Static crawl: ${routes.length} route files, ${sitemapUrls.length} sitemap URLs, ${checkedLinks} internal links/assets checked.`)
if (failures.length) {
  console.error(`${failures.length} failure(s):\n${failures.map(item => `- ${item}`).join('\n')}`)
  process.exitCode = 1
} else {
  console.log('All route metadata, JSON-LD, H1, image-alt, service-body, robots, sitemap, link and asset checks passed.')
}
