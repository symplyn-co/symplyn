import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Provides a click handler for in-page section links (e.g. "#faq").
 *
 * - When already on the homepage: scrolls smoothly to the section
 *   (native CSS smooth-scroll + scroll-padding-top handles the navbar offset).
 * - When on any other route: does a client-side route change to "/" and
 *   carries the target section id in router state, so the homepage can
 *   scroll to it once it has mounted. This avoids a full page reload,
 *   which is what previously caused links from other pages to always
 *   land on the hero instead of the requested section.
 */
export function useSectionNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const goToSection = useCallback(
    (id: string, e?: { preventDefault: () => void }) => {
      e?.preventDefault();
      if (isHome) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate('/', { state: { scrollTo: id } });
      }
    },
    [isHome, navigate]
  );

  return { goToSection, isHome };
}

/**
 * Mounted once near the app root. Watches for a `scrollTo` section id
 * arriving via router state (set by `useSectionNav`'s cross-page
 * navigation) and scrolls to it once the homepage has painted.
 */
export function useScrollToSectionOnMount() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (location.pathname !== '/' || !state?.scrollTo) return;

    const id = state.scrollTo;
    let frame1 = 0;
    let frame2 = 0;
    frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Clear the router state so refreshing, or navigating back/forward,
    // doesn't re-trigger the scroll.
    navigate(location.pathname, { replace: true, state: {} });

    return () => {
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.state]);
}
