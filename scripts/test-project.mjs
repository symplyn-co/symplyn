import assert from 'node:assert/strict'
import { createServer } from 'vite'

const vite = await createServer({ root: process.cwd(), mode: 'test', logLevel: 'error', appType: 'custom', server: { middlewareMode: true } })
try {
  const [validation, seo, contentModule] = await Promise.all([
    vite.ssrLoadModule('/src/lib/validation.ts'),
    vite.ssrLoadModule('/src/data/seo.ts'),
    vite.ssrLoadModule('/src/data/service-content.ts'),
  ])
  const { cleanMessage, cleanText, getRateMessage, linkCount, recordSend, validEmail, validLength, validName, validPhone, validSingleLine, validUrl, isSubmitDisabled } = validation
  const { getBreadcrumbs, getPageSeo, getPublicRoutes, getStructuredData } = seo
  const { servicePageContent } = contentModule

  assert.equal(isSubmitDisabled(false, false), true)
  assert.equal(isSubmitDisabled(true, false), false)
  assert.equal(isSubmitDisabled(true, true), true)
  assert.equal(validName('Ada Lovelace'), true)
  assert.equal(validName('Ada\nLovelace'), false)
  assert.equal(validName('A\rB'), false)
  assert.equal(validEmail('hello@example.com'), true)
  assert.equal(validEmail('hello@example.com\nBcc:other@example.com'), false)
  assert.equal(validSingleLine('Website redesign', 3, 120), true)
  assert.equal(validSingleLine('Subject\r\nInjected', 3, 120), false)
  assert.equal(validPhone(''), true)
  assert.equal(validPhone('+1 (555) 123-4567'), true)
  assert.equal(validPhone('555\n1234567'), false)
  assert.equal(validUrl(''), true)
  assert.equal(validUrl('https://example.com/path'), true)
  assert.equal(validUrl('javascript:alert(1)'), false)
  assert.equal(validUrl('https://example.com\n'), false)
  assert.equal(cleanText(' Jane\r\nDoe '), 'Jane Doe')
  assert.equal(cleanMessage('First line\r\nSecond line'), 'First line\nSecond line')
  assert.equal(validLength('First line\nSecond line', 10, 2000), true)
  assert.equal(linkCount('https://a.test https://b.test'), 2)

  const routes = getPublicRoutes()
  assert(routes.includes('/') && routes.includes('/offline') && routes.includes('/start-project'))
  assert.equal(Object.keys(servicePageContent).length, 9)
  const titles = new Set()
  for (const path of routes) {
    const page = getPageSeo(path)
    assert(page.title.length <= 60, `${path} title is longer than 60 characters`)
    assert(page.description.length >= 140 && page.description.length <= 155, `${path} description length is ${page.description.length}`)
    assert(!titles.has(page.title), `Duplicate page title: ${page.title}`)
    titles.add(page.title)
    assert.doesNotThrow(() => JSON.parse(JSON.stringify(getStructuredData(path))))
  }
  for (const [slug, service] of Object.entries(servicePageContent)) {
    const wordCount = service.sections.reduce((total, section) => total + section.body.trim().split(/\s+/).length, 0)
    assert(wordCount >= 400, `${slug} service copy has ${wordCount} words`)
    assert(service.faqs.length >= 3, `${slug} service page needs at least three FAQs`)
    assert(!JSON.stringify(service).includes('—'), `${slug} service content includes an em dash`)
  }
  assert(getStructuredData('/services/mobile-app-development')['@graph'].some(item => item['@type'] === 'Service'))
  assert(getStructuredData('/services/mobile-app-development')['@graph'].some(item => item['@type'] === 'FAQPage'))
  assert(getStructuredData('/work/supermedia')['@graph'].some(item => item['@type'] === 'CreativeWork'))
  assert(getStructuredData('/work/supermedia')['@graph'].some(item => item['@type'] === 'BreadcrumbList'))
  assert(!getStructuredData('/offline')['@graph'].some(item => item['@type'] === 'BreadcrumbList'))
  assert(getBreadcrumbs('/services/mobile-app-development').map(item => item.name).join(' / ') === 'Home / Services / Mobile App Development')
  assert.equal(getPageSeo('/offline').noindex, true)
  assert.equal(getPageSeo('/missing-page').noindex, true)

  const storage = new Map()
  globalThis.localStorage = { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) }
  const originalNow = Date.now
  let now = 1_000_000
  Date.now = () => now
  try {
    assert.equal(getRateMessage(), '')
    recordSend()
    assert.match(getRateMessage(), /wait/)
    now += 61_000; recordSend()
    now += 61_000; recordSend()
    now += 61_000
    assert.match(getRateMessage(), /limit for this hour/)
  } finally {
    Date.now = originalNow
    delete globalThis.localStorage
  }
  console.log(`Passed validation, disabled-button, rate-limit, metadata, service-copy and structured-data checks for ${routes.length} public routes.`)
} finally {
  await vite.close()
}
