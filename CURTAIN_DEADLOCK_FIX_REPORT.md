# Curtain deadlock fix

## Root cause

The route curtain had been converted from a `scaleX` animation to an X-axis translation, but its target was `x: 0`. A fixed full-screen panel translated to `x: 0` remains fully covering the page forever. The curtain was also rendered on the first shell mount, so a fresh page load could start a route transition before the loader had finished.

## Fix

The first shell mount now marks the route ready and renders no route curtain. Route changes alone activate the curtain. The active curtain begins at `x: -100%` and always finishes at `x: 100%`, so it cannot remain covering the viewport. Its exit is driven by Framer Motion plus a 1.15 second timer fallback.

Loader and route curtain both release `html` and `body` scroll locks on completion, unmount and tab visibility changes. The loader has a five second watchdog, and a hidden tab immediately finishes the active overlay. The existing loader visual, copy, colors, spacing and timings were otherwise preserved.

## Verification

- Production build passes.
- Fresh homepage load: no stuck curtain; headline appears.
- Direct `/services` deep link: curtain clears, route readiness becomes true, scroll lock releases.
- Console: no runtime errors observed during the checks.
- No em dash characters added.
