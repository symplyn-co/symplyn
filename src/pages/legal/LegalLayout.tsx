import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface LegalLayoutProps {
  title: string;
  updated: string;
  children: ReactNode;
}

export default function LegalLayout({ title, updated, children }: LegalLayoutProps) {
  return (
    <section className="legal-page">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="container legal-container">
        <Link to="/" className="legal-back">
          ← Back to home
        </Link>
        <div className="legal-header">
          <h1>{title}</h1>
          <p className="legal-updated">Last updated: {updated}</p>
        </div>
        <div className="legal-body">{children}</div>

        <div className="legal-footer-note">
          <p>
            Questions about this policy? Reach out at{' '}
            <a href="mailto:parvmer32@gmail.com">parvmer32@gmail.com</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
