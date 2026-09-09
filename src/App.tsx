import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Preloader from '@/components/layout/Preloader';
import CustomCursor from '@/components/layout/CustomCursor';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Home from '@/pages/Home';
import ServicesPage from '@/pages/Services';
import NotFound from '@/pages/NotFound';
import Offline from '@/pages/Offline';
import PrivacyPolicy from '@/pages/legal/PrivacyPolicy';
import Terms from '@/pages/legal/Terms';
import CookiePolicy from '@/pages/legal/CookiePolicy';
import RefundPolicy from '@/pages/legal/RefundPolicy';
import Disclaimer from '@/pages/legal/Disclaimer';
import { usePreloader } from '@/hooks/usePreloader';
import { useHeroReveal } from '@/hooks/useHeroReveal';
import { useOfflineRedirect } from '@/hooks/useOfflineRedirect';
import { useScrollToSectionOnMount } from '@/hooks/useSectionNav';

const KNOWN_PATHS = [
  '/',
  '/services',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cookie-policy',
  '/refund-policy',
  '/disclaimer',
  '/offline',
];

/** Jumps to the top of the page on route changes (not hash-only changes on the same page). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  // Offline and 404 are full-screen takeover experiences — no nav chrome
  // competing with them, same pattern browsers themselves use.
  const isTakeover = pathname === '/offline' || !KNOWN_PATHS.includes(pathname);

  useOfflineRedirect();
  useScrollToSectionOnMount();

  return (
    <>
      {!isTakeover && <Navbar />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<Terms />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/offline" element={<Offline />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isTakeover && <Footer />}
    </>
  );
}

export default function App() {
  const loading = usePreloader();
  useHeroReveal(!loading);

  return (
    <>
      <Preloader hidden={!loading} />
      <div className={`app-shell${loading ? ' app-shell-loading' : ''}`}>
        <CustomCursor />
        <AppShell />
      </div>
    </>
  );
}
