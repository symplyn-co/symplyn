import { capabilities } from './capabilities'
import { loadGsap } from './animation'

type RevealMode = 'fade-up' | 'fade-left' | 'headline' | 'stagger' | 'card' | 'icon' | 'image' | 'line' | 'fade' | 'scale'
type RevealEngineOptions = { root: HTMLElement; armed: boolean }

const SELECTORS = [
  '.eyebrow', '.eyebrow-dot', '.intro-grid', '.step-dots', '.brief-form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', '.lede', '.page-hero-subtitle', '.service-panel-number', 'p', 'figcaption', 'li', 'summary', 'label', 'a', 'img', 'svg', 'hr', '.footer span', '.marquee-wrap', '.route-node', '.route-copy', '.why-reason', '.reason-icon', '.reason-icon-tile', '.service-illustration', '.page-hero-scroll', '.project-tech-label',
  'a.button', 'button:not(.menu-toggle):not(.menu-close)', '.split-grid', '.service-card-shell', '.service-card', '.service-data-item', '.related-card', '.project-grid', '.why-grid', '.stats-grid', '.stats-section', '.activity-grid', '.activity-cols', '.project-card', '.why-card', '.process-step', '.timeline-item', '.service-index-row', '.detail-point', '.platform-card', '.stat', '.activity-col', '.contact-cards>a', '.education>*', '.skill-cloud>*', '.placeholder-grid>*', '.mini-process>*', '.filter', '.filter-row', '.art-chip', '.form-tabs', '.contact-form-card', '.brief-side', '.final-inner', '.about-person', '.project-art', '.service-object', '.ring-graphic', '.art-tilt-wrap', '.meta-row', '.legal-note', '.legal-layout aside', '.legal-layout article section', '.footer', '.footer-top', '.footer-brand', '.social-row', '.footer-links', '.footer-bottom', '.dark-quote', '.tiny-proof', '.tech-stack', '.check-list', '.plain-list',
]
const EXCLUDED = 'script,style,template,input,textarea,select,[data-reveal="off"],.loader *,nav *, .seq-hero, .seq-hero *'
const MODE_SELECTORS: Array<[string, RevealMode]> = [
  ['[data-reveal="headline"]', 'headline'], ['[data-reveal="stagger"]', 'stagger'], ['[data-reveal="line"]', 'line'],
  ['.meta-row,.process-step,.activity-cols,.activity-col,.stats-section,.faq-list details,.faq-page-list details,.footer-bottom,.dark-quote', 'line'],
  ['[data-reveal="fade"]', 'fade'], ['[data-reveal="scale"]', 'scale'], ['[data-reveal="fade-up"]', 'fade-up'],
  ['.eyebrow,.eyebrow-dot,.page-hero-scroll,.route-copy-index,.service-panel-number', 'fade-left'], ['li', 'stagger'],
  ['.project-card,.service-card-shell,.service-card,.service-data-item,.related-card,.why-reason,.why-card,.platform-card,.contact-form-card,.case-next-card,.service-panel,.route-step', 'card'],
  ['.service-panel .service-illustration', 'icon'], ['img,.project-static-shot,.browser-frame', 'image'],
  ['.project-art,.ring-graphic,.service-object,.service-illustration,.art-tilt-wrap,.route-node,.reason-icon,.reason-icon-tile', 'scale'],
  ['h1,h2,h3,h4,h5,h6', 'headline'], ['.lede,.page-hero-subtitle,p,figcaption,summary,label,a,button,svg', 'fade-up'],
  ['.split-grid,.route-copy,.process-step,.timeline-item,.service-index-row,.detail-point,.stat,.activity-col,.contact-cards>a,.education>*,.skill-cloud>*,.placeholder-grid>*,.mini-process>*,.filter,.filter-row,.form-tabs,.brief-side,.final-inner,.about-person,.meta-row,.legal-note,.legal-layout aside,.legal-layout article section,.footer,.footer-top,.footer-brand,.social-row,.footer-links,.footer-links>div,.footer-bottom,.dark-quote,.tiny-proof,.tech-stack,.check-list,.plain-list', 'stagger'],
]

const revealEase = (x: number) => {
  let t = x
  for (let i = 0; i < 5; i++) {
    const inverse = 1 - t
    const sample = 3 * inverse * inverse * t * .22 + 3 * inverse * t * t * .36 + t * t * t
    const slope = 3 * inverse * inverse * .22 + 6 * inverse * t * (.36 - .22) + 3 * t * t * (1 - .36)
    if (Math.abs(slope) < 1e-6) break
    t = Math.max(0, Math.min(1, t - (sample - x) / slope))
  }
  const inverse = 1 - t
  return 3 * inverse * inverse * t + 3 * inverse * t * t + t * t * t
}

const isVisible = (element: HTMLElement) => {
  const style = getComputedStyle(element)
  return style.display !== 'none' && style.visibility !== 'hidden' && element.getBoundingClientRect().height > 0
}
const inOrAboveViewport = (element: HTMLElement) => element.getBoundingClientRect().top < window.innerHeight * .92
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function modeFor(element: HTMLElement): RevealMode {
  if (element.matches('.route-layout .route-copy-index') && window.matchMedia('(max-width: 900px)').matches) return 'fade-up'
  const explicit = element.dataset.reveal
  if (explicit && explicit !== 'off') return explicit as RevealMode
  for (const [selector, mode] of MODE_SELECTORS) if (element.matches(selector)) return mode
  return 'fade-up'
}

function collect(root: HTMLElement) {
  const all = Array.from(root.querySelectorAll<HTMLElement>(SELECTORS.join(',')))
    .filter(element => !element.matches(EXCLUDED) && !element.closest(EXCLUDED) && isVisible(element))
  return Array.from(new Set(all)).filter(element => !element.dataset.revealBound)
}

export function createRevealEngine({ root, armed: initiallyArmed }: RevealEngineOptions) {
  let destroyed = false
  let ready = initiallyArmed
  let initialized = false
  let observer: MutationObserver | undefined
  let revealObserver: IntersectionObserver | undefined
  let resizeObserver: ResizeObserver | undefined
  let mutationTimer = 0
  let scrollTimer = 0
  let hardTimeout = 0
  let safetyFrame = 0
  let cleanup: (() => void) | undefined
  let gsap: any
  let gsapLoading = false
  let gsapFailed = false
  let lastScrollY = window.scrollY
  let scrollDirection: 'up' | 'down' | 'idle' = 'idle'
  const known = new Set<HTMLElement>()
  const pending = new Set<HTMLElement>()
  const isLive = (element: Element): element is HTMLElement => element.isConnected && root.contains(element)
  const live = (elements: HTMLElement[]) => elements.filter(isLive)
  const lite = () => capabilities().lite

  const clearInlineState = (element: HTMLElement) => {
    element.style.removeProperty('opacity')
    element.style.removeProperty('visibility')
    element.style.removeProperty('transform')
    element.style.removeProperty('will-change')
  }

  const finalState = (element: HTMLElement, killTween = true) => {
    if (!isLive(element)) return
    known.add(element)
    if (killTween) gsap?.killTweensOf(element)
    element.dataset.revealBound = 'true'
    element.dataset.revealVisible = 'true'
    if (lite()) element.classList.add('lite-reveal-ready', 'lite-reveal-visible')
    clearInlineState(element)
    pending.delete(element)
    revealObserver?.unobserve(element)
  }

  const hideForReveal = (element: HTMLElement) => {
    if (element.dataset.revealVisible) return
    const mode = modeFor(element)
    const y = window.matchMedia('(max-width: 640px)').matches ? 22 : 24
    const transform = mode === 'image' ? 'scale(1.03)'
      : mode === 'icon' ? 'scale(.96) rotate(-4deg)'
        : mode === 'card' || mode === 'scale' ? 'translate3d(0,12px,0) scale(.96)'
          : mode === 'fade' ? 'none'
            : mode === 'fade-left' ? 'translate3d(-24px,0,0)'
              : `translate3d(0,${y}px,0)`
    element.style.opacity = '0'
    element.style.visibility = 'visible'
    element.style.transform = transform
  }

  const revealGroup = (elements: HTMLElement[], mode: RevealMode) => {
    const items = live(elements).filter(element => !element.dataset.revealVisible)
    if (!items.length) return
    items.forEach(element => {
      element.dataset.revealBound = 'true'
      element.dataset.revealVisible = 'true'
      if (mode === 'line') element.classList.add('reveal-line-ready')
      pending.delete(element)
      revealObserver?.unobserve(element)
    })
    if (reduceMotion() || !gsap) { items.forEach(element => finalState(element, false)); return }

    const from: any = mode === 'image' ? { autoAlpha: 0, scale: 1.03 }
      : mode === 'icon' ? { autoAlpha: 0, scale: .96, rotation: -4 }
        : mode === 'card' || mode === 'scale' ? { autoAlpha: 0, scale: .96, y: 12 }
          : mode === 'fade' ? { autoAlpha: 0 }
            : mode === 'fade-left' ? { autoAlpha: 0, x: -24 }
              : { autoAlpha: 0, y: window.matchMedia('(max-width: 640px)').matches ? 22 : 24 }
    const to: any = {
      autoAlpha: 1, y: 0, x: 0, scale: 1,
      duration: window.matchMedia('(max-width: 640px)').matches ? .62 : .72,
      ease: revealEase,
      overwrite: 'auto',
      onComplete: () => items.forEach(element => finalState(element, false)),
    }
    if (mode === 'icon') to.rotation = 0
    to.stagger = mode === 'stagger' ? (items.some(element => element.tagName === 'LI') ? .06 : .08) : mode === 'card' ? .08 : .04
    try { gsap.fromTo(items, from, to) }
    catch { items.forEach(element => finalState(element, false)) }
  }

  const revealLite = (element: HTMLElement) => {
    if (!isLive(element) || element.dataset.revealVisible) return
    element.dataset.revealBound = 'true'
    element.dataset.revealVisible = 'true'
    element.classList.add('lite-reveal-ready', 'lite-reveal-visible')
    pending.delete(element)
    revealObserver?.unobserve(element)
  }

  const revealAllAfterFailure = () => {
    if (destroyed || !root.isConnected) return
    const all = new Set<HTMLElement>([...known, ...collect(root)])
    all.forEach(element => finalState(element))
  }

  const forcePassedVisible = () => {
    if (destroyed || !ready || !root.isConnected) return
    const candidates = new Set<HTMLElement>([...known, ...collect(root)])
    candidates.forEach(element => {
      if (!isLive(element) || !isVisible(element) || element.dataset.revealVisible || !inOrAboveViewport(element)) return
      finalState(element)
    })
  }

  const safetyPass = () => {
    if (destroyed || !ready || !root.isConnected || safetyFrame) return
    safetyFrame = requestAnimationFrame(() => {
      safetyFrame = 0
      forcePassedVisible()
    })
  }

  const audit = () => {
    if (!ready) { (window as typeof window & { __symplynRevealAudit?: unknown }).__symplynRevealAudit = []; return [] }
    if (!import.meta.env.DEV && new URLSearchParams(window.location.search).get('revealDebug') !== '1') return []
    const candidates = Array.from(root.querySelectorAll<HTMLElement>('h1,h2,h3,h4,p,a,button,li,summary,label,img,svg,hr,[class*="card"],[class*="grid"],[class*="row"],[class*="col"],[class*="step"],[class*="chip"],[class*="stat"],[class*="footer"]'))
      .filter(element => !element.matches(EXCLUDED) && !element.closest(EXCLUDED) && isVisible(element))
    const uncovered = candidates.filter(element => !element.dataset.revealBound && !element.dataset.revealVisible)
    const report = uncovered.map(element => ({ element: element.tagName.toLowerCase(), class: String(element.className), text: (element.textContent || '').trim().slice(0, 80) }))
    ;(window as typeof window & { __symplynRevealAudit?: unknown }).__symplynRevealAudit = report
    return uncovered
  }

  const reconcile = () => {
    if (destroyed || !ready || !root.isConnected) return
    const useLite = lite()
    const reduced = reduceMotion()
    collect(root).forEach(element => {
      if (!isLive(element)) return
      known.add(element)
      element.dataset.revealBound = 'true'
      if (reduced || inOrAboveViewport(element) || gsapFailed || !revealObserver) {
        finalState(element)
        return
      }
      if (useLite) element.classList.add('lite-reveal-ready')
      else hideForReveal(element)
      revealObserver.observe(element)
    })
    audit()
  }

  const processEntries = (entries: IntersectionObserverEntry[]) => {
    if (destroyed || !ready) return
    const groups = new Map<RevealMode, HTMLElement[]>()
    entries.forEach(entry => {
      if (!entry.isIntersecting || !isLive(entry.target) || entry.target.dataset.revealVisible) return
      const element = entry.target as HTMLElement
      revealObserver?.unobserve(element)
      if (scrollDirection !== 'down') { finalState(element); return }
      if (lite()) { revealLite(element); return }
      if (gsapFailed || !gsap && !gsapLoading) { finalState(element); return }
      if (!gsap) { pending.add(element); return }
      const mode = modeFor(element)
      if (!groups.has(mode)) groups.set(mode, [])
      groups.get(mode)!.push(element)
    })
    groups.forEach((elements, mode) => revealGroup(elements, mode))
  }

  const flushPending = () => {
    if (destroyed || !ready || !gsap) return
    const groups = new Map<RevealMode, HTMLElement[]>()
    pending.forEach(element => {
      if (!isLive(element) || element.dataset.revealVisible) { pending.delete(element); return }
      const mode = modeFor(element)
      if (!groups.has(mode)) groups.set(mode, [])
      groups.get(mode)!.push(element)
    })
    groups.forEach((elements, mode) => revealGroup(elements, mode))
  }

  const start = () => {
    if (destroyed || !ready || !root.isConnected) return
    if (lite() || reduceMotion() || gsap || gsapFailed || typeof IntersectionObserver === 'undefined') {
      if (typeof IntersectionObserver === 'undefined' && !lite() && !reduceMotion()) {
        gsapFailed = true
        revealAllAfterFailure()
      } else reconcile()
      return
    }
    if (gsapLoading) { reconcile(); return }
    gsapLoading = true
    reconcile()
    void loadGsap().then(api => {
      gsapLoading = false
      if (destroyed || !root.isConnected) return
      if (gsapFailed) { revealAllAfterFailure(); return }
      gsap = api.gsap
      reconcile()
      flushPending()
    }).catch(() => {
      gsapLoading = false
      gsapFailed = true
      revealAllAfterFailure()
    })
  }

  const refresh = () => {
    if (!destroyed && root.isConnected) { reconcile(); forcePassedVisible(); audit() }
  }
  const debouncedRefresh = () => {
    window.clearTimeout(mutationTimer)
    mutationTimer = window.setTimeout(refresh, 90)
  }
  const onVisible = () => { if (document.visibilityState === 'visible' && root.isConnected) { forcePassedVisible(); refresh() } }
  const onPageShow = () => { if (root.isConnected) { forcePassedVisible(); refresh() } }
  const onPopState = () => { if (root.isConnected) { forcePassedVisible(); requestAnimationFrame(refresh) } }
  const onScroll = () => {
    const currentScrollY = window.scrollY
    if (currentScrollY !== lastScrollY) scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up'
    lastScrollY = currentScrollY
    window.clearTimeout(scrollTimer)
    scrollTimer = window.setTimeout(() => { scrollDirection = 'idle'; safetyPass() }, 180)
  }

  const init = () => {
    if (destroyed || initialized) return
    initialized = true
    try {
      if (typeof IntersectionObserver !== 'undefined') {
        revealObserver = new IntersectionObserver(processEntries, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 })
      }
    } catch { revealObserver = undefined }

    window.addEventListener('load', start, { once: true })
    window.addEventListener('load', safetyPass)
    window.addEventListener('pageshow', onPageShow)
    window.addEventListener('popstate', onPopState)
    window.addEventListener('scrollend', safetyPass)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', debouncedRefresh)
    window.addEventListener('symplyn:route-ready', safetyPass)
    window.addEventListener('symplyn:intro-ready', safetyPass)
    window.addEventListener('symplyn:hero-sequence-done', safetyPass)
    document.addEventListener('visibilitychange', onVisible)
    if (document.fonts?.ready) void document.fonts.ready.then(safetyPass).catch(() => undefined)

    observer = new MutationObserver(() => {
      window.clearTimeout(mutationTimer)
      mutationTimer = window.setTimeout(() => { start(); reconcile() }, 70)
    })
    observer.observe(root, { childList: true, subtree: true })
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(debouncedRefresh)
      resizeObserver.observe(root)
    }
    hardTimeout = window.setTimeout(() => {
      safetyPass()
      if (gsapLoading) { gsapFailed = true; gsapLoading = false; revealAllAfterFailure() }
    }, 4000)
    if (document.readyState === 'complete') start()
    start()

    cleanup = () => {
      window.removeEventListener('load', start)
      window.removeEventListener('load', safetyPass)
      window.removeEventListener('pageshow', onPageShow)
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('scrollend', safetyPass)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', debouncedRefresh)
      window.removeEventListener('symplyn:route-ready', safetyPass)
      window.removeEventListener('symplyn:intro-ready', safetyPass)
      window.removeEventListener('symplyn:hero-sequence-done', safetyPass)
      document.removeEventListener('visibilitychange', onVisible)
      observer?.disconnect()
      revealObserver?.disconnect()
      resizeObserver?.disconnect()
      window.clearTimeout(mutationTimer)
      window.clearTimeout(scrollTimer)
      window.clearTimeout(hardTimeout)
      cancelAnimationFrame(safetyFrame)
      known.forEach(element => {
        gsap?.killTweensOf(element)
        delete element.dataset.revealBound
        delete element.dataset.revealVisible
        element.classList.remove('reveal-line-ready', 'lite-reveal-ready', 'lite-reveal-visible')
        clearInlineState(element)
      })
      pending.clear()
    }
  }

  return {
    arm: () => {
      if (destroyed || ready) return
      ready = true
      if (initialized) start()
      reconcile()
      forcePassedVisible()
    },
    init,
    prepare: () => {
      if (destroyed || initialized || lite() || reduceMotion() || !root.isConnected) return
      collect(root).filter(element => !inOrAboveViewport(element)).forEach(hideForReveal)
    },
    destroy: () => {
      if (!destroyed) { destroyed = true; cleanup?.() }
    },
  }
}
