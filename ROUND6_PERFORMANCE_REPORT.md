# Symplyn Round 6 performance update

## Implemented

- Loader is now a vertical flex stack: orbit, minimum 48px gap, then the gradient SYMPLYN wordmark. The loader orbit uses a padded inline SVG treatment and cannot overlap the wordmark.
- Loader and route transition lock both `html` and `body` scroll with stable scrollbar gutter.
- Loader progress uses one requestAnimationFrame loop, ref text updates, smoothed monotonic display values and `transform: scaleX` for the progress line.
- Loader exit uses a single `translate3d` panel lift, a static elliptical arch pseudo-element, one soft orbit pulse and a 0.98 second cubic-bezier lift. The hero entrance remains coordinated by the existing intro-ready class.
- Route curtain no longer uses `scaleX`. It uses a full-size X-axis translate, a static gradient and the existing orbit/FORMULATING content without distortion. Transition scroll is locked until route readiness.
- Added one cached capability check in `src/lib/capabilities.ts` with LITE/FULL tiers based on viewport, pointer, memory, CPU, Save-Data, connection and reduced-motion preference.
- LITE orbit path uses inline SVG and CSS transform-only ring/planet motion. The existing canvas orbit remains available only to FULL devices.
- LITE scroll reveals use IntersectionObserver and CSS opacity plus 16px translate, once per element. FULL devices retain the existing GSAP reveal engine.
- Phones and reduced-motion devices disable tilt, pointer-follow work, heavy marquee motion, orbit canvas display, visual filters on lite SVGs and nonessential hover effects. Safe-area insets and `dvh` sizing were added for loader, menu, nav, cookie banner and floating actions.
- Form controls retain at least 16px text sizing on mobile.

## Validation

- `npm run build`: PASS with TypeScript and Vite.
- Live preview loader screenshot: PASS. The orbit and wordmark are visibly separated, and the full-screen stack fits the desktop viewport.
- Live browser console: no runtime errors observed after the loader and route changes.
- Live homepage overflow check at 1280px: `scrollWidth 1265`, viewport `1280`, no horizontal overflow.
- Route readiness after load: `routeReady: true`, transition lock released correctly.
- Prohibited em dash scan: no matches in `src` or `public`.

## Metrics and limitations

The previous production build reported an index chunk of 192.32 KB gzip. This update reports 192.85 KB gzip, so the requested under-170 KB mobile initial-JavaScript target is **not yet met**. The remaining cause is the current monolithic `App.tsx` still statically imports Framer Motion, GSAP, ScrollTrigger and the full route table. The lightweight runtime branches avoid running expensive work on LITE devices, but a follow-up module split is required to prevent those libraries from being downloaded on phones.

Lighthouse scores and DevTools 4x CPU/slow-4G profiles were not available in this sandbox session, so no scores or frame-time claims are invented. The exact viewport matrix and OS-level reduced-motion check should be run in Chrome DevTools before treating the performance targets as certified.
