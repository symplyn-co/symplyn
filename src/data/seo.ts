import { contact, faqs, legalCopy, projects, services } from './site'
import { servicePageContent } from './service-content'

export const SITE_ORIGIN = 'https://symplyn.in'
export const SITE_LOGO = `${SITE_ORIGIN}/logo-128.png`

export type PageSeo = { title: string; description: string; image: string; noindex?: boolean; type?: 'website' | 'article' }
export type Breadcrumb = { name: string; path: string }

const platformProfiles = [
  contact.github,
  contact.linkedin,
  'https://www.upwork.com/freelancers/~0162d4cc7128658e86?mp_source=share',
  'https://www.fiverr.com/parvmer/',
  'https://contra.com/parv_mer_ua2f7siy?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=parv_mer_ua2f7siy',
]

const staticPages: Record<string, PageSeo> = {
  '/': {
  title: 'Web & App Development Agency in India | Symplyn',
  description: 'Symplyn is a web and app development agency in Rajkot, India, offering custom websites, Flutter apps, UI/UX design, software and AI solutions worldwide.',
  image: `${SITE_ORIGIN}/social/home.jpg`,
},
  '/about': { title: 'Parv Mer, Flutter & Full-Stack Developer Rajkot | Symplyn', description: 'Meet Parv Mer, a Flutter and full-stack developer in Rajkot, building web, mobile and digital products through Symplyn with a focused, practical approach.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/services': { title: 'Web, App & Software Development Services | Symplyn', description: 'Explore Symplyn’s website, mobile app, UI/UX, branding, ERP, AI and web app services for teams in Rajkot, across India and worldwide. View scope.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/work': { title: 'Flutter App Portfolio & Web Case Studies | Symplyn', description: 'Explore Symplyn’s Flutter app portfolio and web development case studies, with selected product websites, mobile apps and clear project context.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/why-us': { title: 'Why Choose Symplyn for Digital Products | Symplyn', description: 'Work directly with Parv Mer on clear scope, thoughtful product decisions and dependable web and mobile development for your next digital project in India.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/process': { title: 'Our Digital Product Process | Symplyn', description: 'See the five-step Symplyn process from an initial brief through shaping, building, review and launch, with clear decisions at every stage for your team.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/faq': { title: 'FAQs About Symplyn IT Services | Symplyn', description: 'Find practical answers about Symplyn services, project scope, timing, payments, collaboration, support and how to start a project with Parv Mer.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/contact': { title: 'Hire a Freelance Developer in India | Symplyn', description: 'Contact Symplyn to discuss a website, mobile app, UI/UX, software or design brief with Parv Mer in Rajkot, Gujarat, serving clients worldwide.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/start-project': { title: 'Start a Project With Symplyn | Symplyn', description: 'Share your project service, goal, budget range and timeline with Symplyn. A short brief is enough to identify a clear next step with Parv Mer in Rajkot.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/privacy-policy': { title: 'Privacy Policy | Symplyn', description: 'Read how Symplyn may handle information shared through its website and forms, how it is used and retained, and how to contact us with privacy questions.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/terms-and-conditions': { title: 'Terms & Conditions | Symplyn', description: 'Review Symplyn’s project terms for scope, client responsibilities, ownership, payments, revisions, confidentiality, termination and policy updates.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/cookie-policy': { title: 'Cookie Policy | Symplyn', description: 'Learn how Symplyn may use essential browser storage, optional analytics and preferences, and how to manage cookies through your browser settings.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/refund-policy': { title: 'Refund Policy | Symplyn', description: 'Read Symplyn’s standard approach to deposits, milestone payments, refund requests, delivered work, revisions and how to contact us about a concern.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/disclaimer': { title: 'Disclaimer | Symplyn', description: 'Symplyn’s website disclaimer explains the limits of service information, third-party links and general project details. Review the policy for context.', image: `${SITE_ORIGIN}/social/home.jpg` },
  '/offline': { title: 'Offline | Symplyn', description: 'Symplyn is offline right now. Check your connection, review the last page and try again when your network is available to continue browsing the site.', image: `${SITE_ORIGIN}/social/home.jpg`, noindex: true },
}

function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

function fitDescription(base: string, suffix: string) {
  const max = 155
  const min = 140
  let value = `${base.trim()} ${suffix}`.replace(/\s+/g, ' ').trim()
  const additions = [' Read the full project context and details.', ' Explore the related information on this page.']
  let index = 0
  while (value.length < min && index < additions.length) value += additions[index++]
  if (value.length > max) {
    value = value.slice(0, max)
    const boundary = value.lastIndexOf(' ')
    value = value.slice(0, boundary > 0 ? boundary : max).trim()
  }
  return value
}

const projectSeo: Record<
  string,
  { title: string; description: string }
> = {
  supermedia: {
    title: 'SuperMedia Website Development | Symplyn',
    description:
      'Explore the SuperMedia website development project by Symplyn, created for a boutique content, branding and growth studio.',
  },

  'o3-greentech': {
    title: 'O3 Greentech Website Development | Symplyn',
    description:
      'Explore the O3 Greentech website project by Symplyn, showcasing an ozone technology company and its digital presence.',
  },

  'ice-cream-mix': {
    title: 'Ice Cream Mix Product Catalogue Website | Symplyn',
    description:
      'A product catalogue website developed using React and TypeScript, designed to showcase ice cream mixes through a modern digital experience.',
  },

  trackmate: {
    title: 'TrackMate – Real-Time Bus Tracking App | Symplyn',
    description:
      'Explore TrackMate, a Flutter and Firebase mobile app featuring real-time bus tracking, student dashboards and QR code functionality.',
  },

  linqdrop: {
    title: 'Linqdrop – Offline File Sharing App | Symplyn',
    description:
      'Explore Linqdrop, a Flutter mobile application designed for offline peer-to-peer file sharing using nearby device connections.',
  },

  climateiq: {
    title: 'ClimateIQ – Flutter Weather App | Symplyn',
    description:
      'Explore ClimateIQ, an animated Flutter weather application featuring GPS-based weather information and a visual mobile experience.',
  },

  cartify: {
    title: 'Cartify – Mobile Shopping App | Symplyn',
    description:
      'Explore Cartify, a mobile shopping application featuring product browsing, shopping cart functionality and light and dark interfaces.',
  },
}

export function getPageSeo(pathname: string): PageSeo {
  const path = normalizePath(pathname)

  // Static pages
  const fixed = staticPages[path]

  if (fixed) return fixed

  // Individual service pages
  const serviceMatch = path.match(/^\/services\/([^/]+)$/)

  if (serviceMatch) {
    const service = services.find(
      item => item.slug === serviceMatch[1]
    )

    const content = service && servicePageContent[service.slug]

    if (service && content) {
      return {
        title: content.metaTitle,
        description: content.metaDescription,
        image: `${SITE_ORIGIN}/social/service-${service.slug}.jpg`,
        type: 'article',
      }
    }
  }

  // Individual project case study pages
  const workMatch = path.match(/^\/work\/([^/]+)$/)

  if (workMatch) {
    const project = projects.find(
      item => item.slug === workMatch[1]
    )

    if (project) {
      const customSeo = projectSeo[project.slug]

      return {
        title:
          customSeo?.title ||
          `${project.title} Case Study | Symplyn`,

        description:
          customSeo?.description ||
          fitDescription(
            project.description,
            'Explore the project case study by Symplyn.'
          ),

        image: `${SITE_ORIGIN}/social/home.jpg`,
        type: 'article',
      }
    }
  }

  // Legal and policy pages
  const legal = legalCopy[path]

  if (legal) {
    return {
      title: `${legal.title} | Symplyn`,

      description: fitDescription(
        legal.intro,
        'Read the policy details from Symplyn.'
      ),

      image: `${SITE_ORIGIN}/social/home.jpg`,
      type: 'article',
    }
  }

  // Unknown routes and 404 pages
  return {
    title: 'Page not found | Symplyn',

    description:
      'This Symplyn page could not be found. Return to the homepage or contact us to find the right next step.',

    image: `${SITE_ORIGIN}/social/home.jpg`,
    noindex: true,
  }
}

export function getPublicRoutes() {
  return [
    '/', '/about', '/services',
    ...services.map(item => `/services/${item.slug}`),
    '/work', ...projects.map(item => `/work/${item.slug}`),
    '/why-us', '/process', '/faq', '/contact', '/start-project',
    ...Object.keys(legalCopy), '/offline',
  ]
}

export function getBreadcrumbs(pathname: string): Breadcrumb[] {
  const path = normalizePath(pathname)
  if (path === '/') return []
  const crumbs: Breadcrumb[] = [{ name: 'Home', path: '/' }]
  const serviceMatch = path.match(/^\/services\/([^/]+)$/)
  if (serviceMatch) {
    const service = services.find(item => item.slug === serviceMatch[1])
    if (service) return [...crumbs, { name: 'Services', path: '/services' }, { name: service.title, path }]
  }
  if (path === '/services') return [...crumbs, { name: 'Services', path }]
  const workMatch = path.match(/^\/work\/([^/]+)$/)
  if (workMatch) {
    const project = projects.find(item => item.slug === workMatch[1])
    if (project) return [...crumbs, { name: 'Work', path: '/work' }, { name: project.title, path }]
  }
  if (path === '/work') return [...crumbs, { name: 'Work', path }]
  const page = getPageSeo(path)
  const label = page.title.replace(/\s*\|\s*Symplyn$/, '')
  return [...crumbs, { name: label, path }]
}

function organizationSchema() {
  return [
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,

      name: 'Symplyn',
      url: SITE_ORIGIN,
      logo: SITE_LOGO,

      description:
        'Web development, mobile app development, UI/UX design, branding, custom software and AI solutions.',

      email: contact.email,
      telephone: '+919429576276',

      founder: {
        '@type': 'Person',
        '@id': `${SITE_ORIGIN}/about#parv-mer`,
        name: 'Parv Mer',
      },

      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Rajkot',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },

      areaServed: [
        {
          '@type': 'City',
          name: 'Rajkot',
        },
        {
          '@type': 'State',
          name: 'Gujarat',
        },
        {
          '@type': 'Country',
          name: 'India',
        },
        {
          '@type': 'Place',
          name: 'Worldwide',
        },
      ],

      sameAs: platformProfiles.filter(Boolean),
    },
  ]
}

function faqSchema(entries: { question: string; answer: string }[]) {
  return { '@type': 'FAQPage', mainEntity: entries.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) }
}

export function getStructuredData(pathname: string) {
  const path = normalizePath(pathname)
  const graph: Record<string, unknown>[] = organizationSchema()
  graph.push({ '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, name: 'Symplyn', url: SITE_ORIGIN, publisher: { '@id': `${SITE_ORIGIN}/#organization` } })
  if (path !== '/' && !getPageSeo(path).noindex) {
    const crumbs = getBreadcrumbs(path)
    if (crumbs.length) graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${SITE_ORIGIN}${item.path}` })) })
  }
  if (path === '/about') graph.push({ '@type': 'Person', '@id': `${SITE_ORIGIN}/about#parv-mer`, name: 'Parv Mer', jobTitle: 'Flutter and full-stack developer', url: `${SITE_ORIGIN}/about`, worksFor: { '@id': `${SITE_ORIGIN}/#organization` }, address: { '@type': 'PostalAddress', addressLocality: 'Rajkot', addressRegion: 'Gujarat', addressCountry: 'IN' } })
  const serviceMatch = path.match(/^\/services\/([^/]+)$/)
  if (serviceMatch) {
    const service = services.find(item => item.slug === serviceMatch[1])
    const content = service && servicePageContent[service.slug]
    if (service && content) {
      graph.push({ '@type': 'Service', name: service.title, description: content.metaDescription, serviceType: service.title, url: `${SITE_ORIGIN}${path}`, image: `${SITE_ORIGIN}/social/service-${service.slug}.jpg`, provider: { '@id': `${SITE_ORIGIN}/#organization` }, areaServed: [{ '@type': 'Country', name: 'India' }, { '@type': 'Place', name: 'Worldwide' }] })
      graph.push(faqSchema(content.faqs))
    }
  }
  const workMatch = path.match(/^\/work\/([^/]+)$/)
  if (workMatch) {
    const project = projects.find(item => item.slug === workMatch[1])
    if (project) graph.push({ '@type': 'CreativeWork', name: project.title, description: project.description, url: `${SITE_ORIGIN}${path}`, genre: project.category, creator: { '@id': `${SITE_ORIGIN}/#organization` } })
  }
  if (path === '/faq') {
    const assignment = ['General', 'Process', 'Pricing', 'General', 'Pricing', 'Support', 'General', 'Support', 'Support', 'Process']
    const visible = faqs.filter((_, index) => assignment[index] === 'General').map(([question, answer]) => ({ question, answer }))
    graph.push(faqSchema(visible))
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
