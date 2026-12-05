# Symplyn Intro Update

This update replaces the old loader timing with a GSAP-powered curtain intro and a shorter repeat-visit entrance.

## Files changed

- `src/App.tsx`
  - Adds GSAP loader motion, pointer parallax, coordinated progress/status updates, Skip Intro handling, first-visit persistence, and `?intro=1` replay support.
  - Removes the duplicate logo image from the loader centerpiece.
  - Keeps the homepage mounted underneath the loader and reveals it through the upward curtain lift.
- `src/styles.css`
  - Adds the loader depth and lighting treatment, curtain-ready transforms, and sequenced hero entrance styles.
- `package.json` and `package-lock.json`
  - Adds the `gsap` dependency.

## Replace and preview

1. Copy the ZIP contents into the project root while preserving the folder paths.
2. Run `npm install`.
3. Start the preview with `npm run dev`.
4. Open the homepage normally for first-visit behavior.
5. Use `/?intro=1` to replay the full intro during development.
6. Use the `Skip Intro` control to test the shorter curtain lift.
7. To reset first-visit behavior, clear the `symplyn-loaded` value from session storage for the preview origin, then reload.

## Behavior notes

- The first visit shows the full dark loader, living purple orbit, progress line, status changes, and upward curtain lift.
- Repeat visits skip the full loader and use the shorter hero entrance.
- Reduced-motion users receive an immediate, non-motion completion path while the homepage remains usable.
- The homepage is mounted behind the loader throughout the sequence. No second loading route or duplicate homepage is created.
- The intro does not require environment variables or credentials.

## Validation

- `npm run build` passes with TypeScript checking enabled.
- The forced replay URL, Skip Intro flow, session persistence, single-orbit markup, duplicate-logo removal, and repeat-visit state were checked in the live preview.
