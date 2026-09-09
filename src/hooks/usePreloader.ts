import { useEffect, useState } from 'react';

const STORAGE_KEY = 'symplyn:visited';

/**
 * Shows the preloader only on the very first visit (tracked via localStorage).
 * Returning visitors skip it entirely -no flash, no layout shift.
 */
export function usePreloader() {
  const [isFirstVisit] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const [loading, setLoading] = useState(isFirstVisit);

  useEffect(() => {
    if (!isFirstVisit) return;

    document.body.style.overflow = 'hidden';
    // 2200ms: comfortably clears the "around 2 seconds minimum" bar even
    // after accounting for the loader's own 550ms fade-out transition.
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = '';
      try {
        window.localStorage.setItem(STORAGE_KEY, '1');
      } catch {
        /* localStorage unavailable -safe to ignore */
      }
    }, 2200);

    return () => clearTimeout(timer);
  }, [isFirstVisit]);

  return loading;
}
