import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSectionNav } from '@/hooks/useSectionNav';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '#why', label: 'Why Us' },
  { href: '#process', label: 'Process' },
  { href: '#portfolio', label: 'Work' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const { goToSection, isHome } = useSectionNav();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActive('');
      return;
    }
    const navH = () =>
      parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;

    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
      const scrollY = window.scrollY + navH() + 40;
      let current = '';
      for (const s of sections) {
        if (scrollY >= s.offsetTop) current = s.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [isHome]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onClickOutside);
    return () => document.removeEventListener('click', onClickOutside);
  }, []);

  const renderLink = (l: (typeof LINKS)[number], className: string, onClick?: () => void) => {
    if (l.href.startsWith('/')) {
      return (
        <Link
          to={l.href}
          className={`${className}${!isHome && location.pathname === l.href ? ' active' : ''}`}
          onClick={onClick}
        >
          {l.label}
        </Link>
      );
    }
    const id = l.href.slice(1);
    return (
      <a
        href={isHome ? l.href : `/${l.href}`}
        className={`${className}${active === id ? ' active' : ''}`}
        onClick={(e) => {
          goToSection(id, e);
          onClick?.();
        }}
      >
        {l.label}
      </a>
    );
  };

  return (
    <nav id="navbar" ref={navRef} className={scrolled ? 'scrolled' : ''}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          SYMPLYN
        </Link>
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.href}>{renderLink(l, '')}</li>
          ))}
        </ul>
        <a
          href={isHome ? '#contact' : '/#contact'}
          className="nav-cta"
          onClick={(e) => goToSection('contact', e)}
        >
          Start Project
        </a>
        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          id="hamburger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobileMenu">
        <ul>
          {LINKS.map((l) => (
            <li key={l.href}>{renderLink(l, 'mob-link', () => setMenuOpen(false))}</li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
