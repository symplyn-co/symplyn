import { useEffect } from 'react';

/** Reveals hero elements with a stagger once `ready` becomes true. */
export function useHeroReveal(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    const els = document.querySelectorAll<HTMLElement>('.hero .reveal');
    const timers = Array.from(els).map((el, i) =>
      setTimeout(() => el.classList.add('visible'), i * 120)
    );
    return () => timers.forEach(clearTimeout);
  }, [ready]);
}
