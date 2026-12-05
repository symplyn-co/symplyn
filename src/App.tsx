import { Component, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode, type CSSProperties } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, CircleDot, ExternalLink, Globe, Mail, MapPin, Menu, Plus, X } from 'lucide-react'
import { contact, faqs, legalCopy, navLinks, projects, selectedProjects, services, technologies, type Project } from './data/site'
import { createRevealEngine } from './lib/reveal'
import { BUDGET_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS, cleanMessage, cleanText, getRateMessage, linkCount, recordSend, validChoice, validEmail, validLength, validName, validPhone, validSingleLine, validUrl } from './lib/validation'
import { capabilities } from './lib/capabilities'
import { getBreadcrumbs, getPageSeo, getStructuredData, SITE_ORIGIN } from './data/seo'
import { servicePageContent } from './data/service-content'
import { loadGsap } from './lib/animation'
import { siFiverr, siGithub, siLinkedin, siUpwork, siWhatsapp } from 'simple-icons'

import { Button, Eyebrow, Footer, Loader, MaskedHeadline, Navigation, PageReveal, RouteCurtain, RouteHeroSequence, Shell, useIsoLayoutEffect } from './AppShared'

function ScrollManager({ routeRoot, routeKey }: { routeRoot: { current: HTMLDivElement | null }; routeKey: string }) {
  useEffect(() => {
    let active = true
    let userScrolled = false
    let frame = 0
    let attachFrame = 0
    let observerTimer = 0
    const html = document.documentElement
    const body = document.body
    const savedBehavior = html.style.scrollBehavior
    const findLenis = () => {
      type ScrollApi = { scrollTo?: (top: number, options?: { immediate?: boolean; force?: boolean }) => void; resize?: () => void }
      const candidate = window as typeof window & { lenis?: ScrollApi; __lenis?: ScrollApi }
      return candidate.lenis || candidate.__lenis
    }
    const clearRouteLocks = () => {
      body.classList.remove('menu-open')
      if (body.style.overflow === 'hidden') body.style.removeProperty('overflow')
      if (html.style.overflow === 'hidden') html.style.removeProperty('overflow')
    }
    const resetTop = () => {
      if (!active || userScrolled) return
      html.style.scrollBehavior = 'auto'
      html.scrollTop = 0
      body.scrollTop = 0
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      const lenis = findLenis()
      lenis?.scrollTo?.(0, { immediate: true, force: true })
      lenis?.resize?.()
      requestAnimationFrame(() => { if (active) html.style.scrollBehavior = savedBehavior })
    }
    const markUserScroll = (event: Event) => {
      if (event.type === 'wheel') {
        const wheel = event as WheelEvent
        if (!wheel.deltaX && !wheel.deltaY) return
      }
      if (event.type === 'keydown') {
        const key = (event as KeyboardEvent).key
        if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(key)) return
        const target = event.target as HTMLElement | null
        if (target?.closest('input,textarea,select,[contenteditable="true"]')) return
      }
      userScrolled = true
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }
    const onResetEvent = () => {
      resetTop()
      const started = performance.now()
      if (frame) cancelAnimationFrame(frame)
      const holdAtTop = () => {
        if (!active || userScrolled) { frame = 0; return }
        if (window.scrollY !== 0 || html.scrollTop !== 0 || body.scrollTop !== 0) resetTop()
        if (performance.now() - started < 620) frame = requestAnimationFrame(holdAtTop)
        else frame = 0
      }
      frame = requestAnimationFrame(holdAtTop)
    }
    const onRouteCovered = () => { userScrolled = false; onResetEvent() }
    clearRouteLocks()
    resetTop()
    window.addEventListener('symplyn:route-covered', onRouteCovered)
    window.addEventListener('symplyn:route-ready', onResetEvent)
    window.addEventListener('wheel', markUserScroll, { passive: true })
    window.addEventListener('touchmove', markUserScroll, { passive: true })
    window.addEventListener('keydown', markUserScroll)
    const observer = new MutationObserver(() => {
      if (userScrolled) return
      requestAnimationFrame(() => requestAnimationFrame(resetTop))
    })
    const attachObserver = () => {
      if (!active) return
      if (routeRoot.current) observer.observe(routeRoot.current, { childList: true, subtree: true })
      else attachFrame = requestAnimationFrame(attachObserver)
    }
    attachFrame = requestAnimationFrame(attachObserver)
    observerTimer = window.setTimeout(() => observer.disconnect(), 2500)
    return () => {
      active = false
      window.clearTimeout(observerTimer)
      observer.disconnect()
      if (frame) cancelAnimationFrame(frame)
      if (attachFrame) cancelAnimationFrame(attachFrame)
      window.removeEventListener('symplyn:route-covered', onRouteCovered)
      window.removeEventListener('symplyn:route-ready', onResetEvent)
      window.removeEventListener('wheel', markUserScroll)
      window.removeEventListener('touchmove', markUserScroll)
      window.removeEventListener('keydown', markUserScroll)
      html.style.scrollBehavior = savedBehavior
    }
  }, [routeKey, routeRoot])
  useEffect(() => {
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => { history.scrollRestoration = previous }
  }, [])
  return null
}
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> { state = { hasError: false }; static getDerivedStateFromError() { return { hasError: true } } render() { if (!this.state.hasError) return this.props.children; return <section className="not-found"><div className="container"><Eyebrow inverse>ERROR / UNEXPECTED</Eyebrow><h1 aria-label="Something went wrong."><MaskedHeadline lines={[<>Something</>, <em>went wrong.</em>]} /></h1><p>Try reloading the page or return to the Symplyn home base.</p><div className="hero-actions"><button className="button button-primary" onClick={() => window.location.reload()}>Reload</button><Button to="/" variant="ghost">Home</Button></div></div></section> } }
const loadPageModule = () => import('./pages')
const HomeRoute = lazy(() => loadPageModule().then(module => ({ default: module.Home })))
const AboutRoute = lazy(() => loadPageModule().then(module => ({ default: module.About })))
const WhyUsRoute = lazy(() => loadPageModule().then(module => ({ default: module.WhyUs })))
const ProcessRoute = lazy(() => loadPageModule().then(module => ({ default: module.Process })))
const FAQRoute = lazy(() => loadPageModule().then(module => ({ default: module.FAQ })))
const ServicesRoute = lazy(() => loadPageModule().then(module => ({ default: module.Services })))
const ServiceDetailRoute = lazy(() => loadPageModule().then(module => ({ default: module.ServiceDetail })))
const WorkRoute = lazy(() => loadPageModule().then(module => ({ default: module.Work })))
const CaseStudyRoute = lazy(() => loadPageModule().then(module => ({ default: module.CaseStudy })))
const ContactRoute = lazy(() => loadPageModule().then(module => ({ default: module.Contact })))
const StartProjectRoute = lazy(() => loadPageModule().then(module => ({ default: module.StartProject })))
const LegalPageRoute = lazy(() => loadPageModule().then(module => ({ default: module.LegalPage })))
const NotFoundRoute = lazy(() => loadPageModule().then(module => ({ default: module.NotFound })))
const OfflineRoute = lazy(() => loadPageModule().then(module => ({ default: module.Offline })))
function preloadRoute(pathname: string): Promise<void> {
  const loads: Promise<unknown>[] = [loadPageModule()]
  const device = capabilities()
  if (!device.lite && !device.reducedMotion && pathname === '/why-us') loads.push(import('./components/scene/WhyUsObject'))
  if (!device.lite && !device.reducedMotion && pathname === '/work') loads.push(import('./components/motion/FullMotionGrid'))
  return Promise.all(loads).then(() => undefined)
}

type RouteLocation = ReturnType<typeof useLocation>
const routeSignature = (location: RouteLocation) => `${location.pathname}${location.search}${location.hash}`

function App() {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const displayLocationRef = useRef(location)
  const [routeTransitionId, setRouteTransitionId] = useState<number | null>(null)
  const transitionRef = useRef<{ id: number; location: RouteLocation; preload: Promise<void> } | null>(null)
  const transitionCounter = useRef(0)
  const observedKey = useRef(location.key)
  const swapWaiter = useRef<{ id: number; key: string; resolve: () => void } | null>(null)
  const routeRoot = useRef<HTMLDivElement>(null)

  useIsoLayoutEffect(() => {
    displayLocationRef.current = displayLocation
    const waiter = swapWaiter.current
    const root = routeRoot.current
    const prepared = Boolean(root?.querySelector('h1') && root.querySelector('[data-seq-pending="true"]') && document.body.dataset.heroSequenceKey === displayLocation.key)
    if (waiter && waiter.key === displayLocation.key && prepared) waiter.resolve()
  }, [displayLocation.key])

  useIsoLayoutEffect(() => {
    if (observedKey.current === location.key) return
    observedKey.current = location.key
    if (routeSignature(location) === routeSignature(displayLocationRef.current)) {
      transitionRef.current = null
      setRouteTransitionId(null)
      const lenis = (window as typeof window & { lenis?: { scrollTo?: (top: number, options?: { immediate?: boolean }) => void }; __lenis?: { scrollTo?: (top: number, options?: { immediate?: boolean }) => void } }).lenis
        || (window as typeof window & { __lenis?: { scrollTo?: (top: number, options?: { immediate?: boolean }) => void } }).__lenis
      if (lenis?.scrollTo) lenis.scrollTo(0, { immediate: false })
      else window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
      return
    }
    const id = ++transitionCounter.current
    transitionRef.current = { id, location, preload: preloadRoute(location.pathname).catch(() => undefined) }
    setRouteTransitionId(id)
  }, [location.key, location.pathname, location.search, location.hash])

  const onRouteCovered = useCallback(async (id: number) => {
    const pending = transitionRef.current
    if (!pending || pending.id !== id) return false
    let preloadTimer = 0
    await Promise.race([pending.preload, new Promise<void>(resolve => { preloadTimer = window.setTimeout(resolve, 1500) })])
    window.clearTimeout(preloadTimer)
    if (transitionRef.current?.id !== id) return false

    const commit = new Promise<void>(resolve => {
      let commitTimer = 0
      let frame = 0
      let observer: MutationObserver | undefined
      const finish = () => {
        window.clearTimeout(commitTimer)
        if (frame) cancelAnimationFrame(frame)
        observer?.disconnect()
        if (swapWaiter.current?.id === id) swapWaiter.current = null
        resolve()
      }
      const pagePrepared = () => {
        const root = routeRoot.current
        return displayLocationRef.current.key === pending.location.key
          && Boolean(root?.querySelector('h1') && root.querySelector('[data-seq-pending="true"]'))
          && document.body.dataset.heroSequenceKey === pending.location.key
      }
      const checkPrepared = () => {
        if (pagePrepared()) { finish(); return }
        frame = requestAnimationFrame(checkPrepared)
      }
      commitTimer = window.setTimeout(finish, 4500)
      swapWaiter.current = { id, key: pending.location.key, resolve: finish }
      observer = new MutationObserver(checkPrepared)
      observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-seq-pending', 'data-hero-sequence-key'] })
      frame = requestAnimationFrame(checkPrepared)
    })
    if (transitionRef.current?.id !== id) return false
    setDisplayLocation(pending.location)
    await commit
    return transitionRef.current?.id === id
  }, [])

  const onRouteComplete = useCallback((id: number) => {
    if (transitionRef.current?.id !== id) return
    transitionRef.current = null
    setRouteTransitionId(null)
  }, [])

  return <>
    <ScrollManager routeRoot={routeRoot} routeKey={displayLocation.key} />
    <Shell activePath={displayLocation.pathname} routeKey={displayLocation.key} routeTransitionId={routeTransitionId} onRouteCovered={onRouteCovered} onRouteComplete={onRouteComplete}>
      <div key={displayLocation.key} ref={routeRoot} className="route-frame">
        <RouteHeroSequence rootRef={routeRoot} routeKey={displayLocation.key} />
        <Suspense fallback={null}>
          <Routes location={displayLocation}>
            <Route path="/" element={<HomeRoute />} />
            <Route path="/about" element={<AboutRoute />} />
            <Route path="/services" element={<ServicesRoute />} />
            {services.map(service => <Route key={service.slug} path={`/services/${service.slug}`} element={<ServiceDetailRoute />} />)}
            <Route path="/work" element={<WorkRoute />} />
            <Route path="/work/:slug" element={<CaseStudyRoute />} />
            <Route path="/why-us" element={<WhyUsRoute />} />
            <Route path="/process" element={<ProcessRoute />} />
            <Route path="/faq" element={<FAQRoute />} />
            <Route path="/contact" element={<ContactRoute />} />
            <Route path="/start-project" element={<StartProjectRoute />} />
            <Route path="/offline" element={<OfflineRoute />} />
            {Object.keys(legalCopy).map(path => <Route key={path} path={path} element={<LegalPageRoute path={path} />} />)}
            <Route path="*" element={<NotFoundRoute />} />
          </Routes>
        </Suspense>
      </div>
    </Shell>
  </>
}

export default function AppWithBoundary() { return <ErrorBoundary><App /></ErrorBoundary> }
