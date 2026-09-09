import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Watches browser connectivity. When the connection drops, remembers the
 * current route and navigates to /offline. When connectivity returns, sends
 * the user back to wherever they were (or home, as a fallback).
 */
export function useOfflineRedirect() {
  const navigate = useNavigate();
  const location = useLocation();
  const lastPath = useRef('/');

  useEffect(() => {
    if (location.pathname !== '/offline') {
      lastPath.current = `${location.pathname}${location.search}${location.hash}`;
    }
  }, [location]);

  useEffect(() => {
    const handleOffline = () => {
      if (location.pathname !== '/offline') {
        navigate('/offline');
      }
    };
    const handleOnline = () => {
      if (location.pathname === '/offline') {
        navigate(lastPath.current || '/');
      }
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, navigate]);
}
