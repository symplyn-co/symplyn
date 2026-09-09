import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="notfound-page">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="notfound-content">
        <div className="notfound-code">
          <span>4</span>
          <span className="notfound-zero">
            <Compass size={54} strokeWidth={1.4} className="notfound-compass" />
          </span>
          <span>4</span>
        </div>

        <h1>Page not found</h1>
        <p>
          The page you're looking for doesn't exist, moved, or the link is broken. Let's get you back to solid
          ground.
        </p>

        <div className="notfound-actions">
          <Link to="/" className="btn btn-primary">
            <Home size={17} />
            <span>Return Home</span>
          </Link>
          <Link to="/services" className="btn btn-ghost">
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
