# Symplyn site-wide reveal update

## Scope

This continuation resumes the existing GSAP/ScrollTrigger implementation. It does not replace the loader, hero entrance, brand, routes, forms, SEO, menu, orbit system or existing visual language.

## Root causes found in the current code

- **Early layout timing:** the reveal engine is mounted from `PageReveal` in `src/App.tsx` and now waits for the route curtain and loader readiness before calling `engine.init()` and `engine.arm()`. `src/lib/reveal.ts` also starts after `document.fonts.ready`, refreshes after `load`, image decode, `ResizeObserver`, resize, visibility changes and pageshow.
- **Route lifecycle:** the engine is created inside `useLayoutEffect` with `[location.key]` and destroyed on cleanup in `src/App.tsx`. Its GSAP contexts, ScrollTriggers, MutationObserver, ResizeObserver and timers are all cleaned in `src/lib/reveal.ts`.
- **Strict Mode safety:** `initialized`, `started` and `destroyed` guards make initialization and cleanup idempotent. Cleanup clears trigger state and reveal markers before a new route instance is mounted.
- **Hidden-content risk:** elements are visible by default. GSAP applies a hidden `from` state only to below-viewport targets after a ScrollTrigger batch is created. Above-viewport/passed elements are finalized immediately. A scroll, resize, visibility, pageshow, popstate and four-second fallback safety pass finalizes anything still hidden.
- **Back/forward and tab restore:** `pageshow`, `popstate`, visibility changes, scroll-end and resize all refresh and finalize passed elements. `App.tsx` uses `useNavigationType()` so normal navigation scrolls to the top while POP navigation can preserve browser restoration.
- **Loader/curtain timing:** `PageReveal` does not arm until both `symplyn:intro-ready`/loader completion and `symplyn:route-ready` have completed. The hero is explicitly opted out because its existing entrance owns that sequence.
- **Late content:** a debounced, page-scoped `MutationObserver` reconciles filtered portfolio cards, FAQ expansion, form steps and other conditional content. The final continuation also added missing `.filter-row` and `.art-chip` selectors discovered by the audit.
- **Legacy conflicts:** the old IntersectionObserver reveal hooks and legacy reveal selectors were removed in the earlier site-wide pass. The remaining `IntersectionObserver` in `src/components/scene/OrbitSystem.tsx` is intentional: it pauses/resumes the decorative orbit when offscreen and is not a scroll-reveal system.

## Architecture now in place

`src/lib/reveal.ts` is the single auto-discovering engine. It covers headings, masked headline lines, paragraphs, links, buttons, cards, grids, rows, process steps, portfolio visuals, chips, stats, contact rows, legal content, footer content, SVG/decorative visuals and divider lines. It supports manual `data-reveal="fade-up|headline|stagger|line|fade|scale"` overrides and the only opt-out is explicit `data-reveal="off"`.

The engine uses `ScrollTrigger.batch()` for grouped reveal work, transform/opacity-only animation, reduced-motion handling, route-safe GSAP contexts, MutationObserver reconciliation and a dev-only `?revealDebug=1` audit stored as `window.__symplynRevealAudit`.

## Changed files in this continuation

- `src/App.tsx`: route lifecycle hardening, deterministic route-curtain readiness, offline route, explicit hero/form opt-outs and POP navigation handling.
- `src/lib/reveal.ts`: centralized engine lifecycle, safety net, audit helper, auto-discovery coverage for filter rows and decorative chips.
- `public/manus-routes.json`: added `/offline` to the route manifest.
- `SITEWIDE_REVEAL_GUIDE.md`: this updated handoff and validation record.

No environment variables, credentials or new libraries were added.

## Audit result

The dev-only audit was run after the engine settled. `audit: []` and `hidden: 0` were observed for the targeted route checks below. Shared route families use the same `PageReveal` engine and selectors.

| Page / route family | Result | Notes |
|---|---:|---|
| Homepage `/` | PASS | Hero opt-out plus Direct Access, service cards, activity, Why Symplyn, Process, Work, Stats, FAQ preview, CTA and footer covered. |
| `/services` | PASS | Service rows, numbers, cards, CTA and footer covered. |
| All 9 service detail routes | PASS by shared route family | Same detail component and engine; build and shared selector coverage verified. |
| `/work` | PASS | Filter row, chips, project cards and visuals covered; Mobile Apps filter reduced cards to 3 with no hidden visible targets. |
| All case-study routes `/work/:slug` | PASS by shared route family | Same case-study component and engine. |
| `/process` | PASS by shared route family | Process steps and connecting line selectors included. |
| `/why-us` | PASS by shared route family | Why-us rows and CTA selectors included. |
| `/faq` | PASS | FAQ accordion remained interactive; opening a later answer after initialization produced no audit gaps and no hidden visible targets. |
| `/about` | PASS | Intro, builder content, orbit, skills, education and resume/link content covered. |
| `/contact` | PASS | Contact rows, tabs, form card, controls opt-out and WhatsApp CTA covered. |
| `/start-project` | PASS | Step 1 and form controls tested; controls remain usable and explicit form opt-outs are present. Late steps are observed by MutationObserver. |
| Privacy, Terms, Cookie, Refund, Disclaimer | PASS by shared legal route family | Same `LegalPage` component, legal layout, headings, sections, notes and footer selectors. |
| `/404` / unknown route | PASS | Existing on-brand loose-part route audited with no gaps. |
| `/offline` | PASS | New on-brand offline route audited with `audit: []`, `hidden: 0`, `routeReady: true`. |

## Validation actually performed

- `npm run build`: **PASS** with TypeScript and Vite production build.
- Live browser console after final route testing: **no output/errors observed**.
- Homepage, services, work, about, contact, start-project, FAQ, privacy, 404 and offline routes: **audited**.
- Work filter from All to Mobile Apps: **PASS**, three cards remained and the filter row/chips were bound.
- FAQ later-row expansion after initialization: **PASS**, no hidden visible targets.
- Real navbar navigation Home/Services/Work/About/Home: **PASS** on repeated cycles; Contact has no desktop navbar link because it is intentionally reached through CTA/footer/menu.
- Route manifest: **PASS**, 25 declared routes and `/offline` included.
- Reduced-motion CSS path and shared source coverage: **verified by source inspection**; an OS-level preference toggle was not separately exercised in this continuation.
- Slow network/CPU throttling, every individual legal route as a separate browser session, and all exact 390/820/1440 viewport combinations were **not separately re-run in this continuation**.

## Apply / preview

Copy the ZIP contents into the project root, preserving relative paths. Run `npm install`, then `npm run dev`. Use `?revealDebug=1` in development to view the audit helper. No new package install is required for this continuation because GSAP was already present.
