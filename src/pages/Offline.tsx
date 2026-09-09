import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, WifiOff, Home } from 'lucide-react';

export default function Offline() {
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleRetry = () => {
    setRetrying(true);
    // A short delay gives the retry action a felt sense of effort, then a
    // real reload confirms connectivity -the most reliable check we have.
    setTimeout(() => {
      if (navigator.onLine) {
        window.location.reload();
      } else {
        setRetrying(false);
      }
    }, 900);
  };

  return (
    <section className="offline-page">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="offline-content">
        <div className={`offline-icon${isOnline ? ' is-online' : ''}`}>
          <WifiOff size={30} strokeWidth={1.8} />
        </div>

        <span className={`offline-status${isOnline ? ' is-online' : ''}`}>
          <span className="offline-status-dot" />
          {isOnline ? 'Back online' : 'No connection'}
        </span>

        <h1>{isOnline ? "You're reconnected" : "You're offline"}</h1>
        <p>
          {isOnline
            ? 'Your connection is back. Pick up right where you left off.'
            : "We can't reach Symplyn right now. Check your internet connection and try again -your place on the site will be right here."}
        </p>

        <div className="offline-actions">
          <button type="button" className="btn btn-primary" onClick={handleRetry} disabled={retrying}>
            <RefreshCw size={17} className={retrying ? 'spin' : ''} />
            <span>{retrying ? 'Retrying…' : 'Retry'}</span>
          </button>
          <Link to="/" className="btn btn-ghost">
            <Home size={17} />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
