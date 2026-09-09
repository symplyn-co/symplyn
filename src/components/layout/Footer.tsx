import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { useSectionNav } from '@/hooks/useSectionNav';
import AnimatedDock from '@/components/ui/AnimatedDock';

const YEAR = new Date().getFullYear();

const COMPANY = [
  { label: 'About', href: '#about' },
  { label: 'Why Symplyn', href: '#why' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#portfolio' },
  { label: 'FAQ', href: '#faq' },
];

const SERVICES = [
  { label: 'Website Development', href: '/services' },
  { label: 'Web Apps & Admin Panels', href: '/services' },
  { label: 'Mobile App Development', href: '/services' },
  { label: 'Landing Pages', href: '/services' },
  { label: 'Maintenance & Support', href: '/services' },
];

const TECHNOLOGIES = ['React', 'TypeScript', 'Node.js', 'Flutter', 'Tailwind CSS', 'Firebase'];

const RESOURCES = [
  { label: 'Start a Project', href: '#contact' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Careers', href: 'mailto:parvmer32@gmail.com?subject=Careers%20at%20Symplyn' },
];

const LEGAL = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Parvmer26', icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/parvmer26', icon: LinkedinIcon },
  { label: 'WhatsApp', href: 'https://wa.me/919429576276', icon: WhatsAppIcon },
  { label: 'Email', href: 'mailto:parvmer32@gmail.com', icon: Mail },
];

function FooterLink({
  href,
  children,
  isHome,
  goToSection,
}: {
  href: string;
  children: ReactNode;
  isHome: boolean;
  goToSection: (id: string, e?: { preventDefault: () => void }) => void;
}) {
  if (href.startsWith('/')) {
    return (
      <Link to={href} className="footer-link">
        {children}
      </Link>
    );
  }
  if (href.startsWith('#')) {
    const id = href.slice(1);
    return (
      <a href={isHome ? href : `/${href}`} className="footer-link" onClick={(e) => goToSection(id, e)}>
        {children}
      </a>
    );
  }
  const isExternal = href.startsWith('http');
  return (
    <a href={href} className="footer-link" {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}

export default function Footer() {
  const { goToSection, isHome } = useSectionNav();

  const scrollToTop = () => {
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      goToSection('home');
    }
  };

  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />

      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              href={isHome ? '#home' : '/#home'}
              className="footer-logo"
              onClick={(e) => goToSection('home', e)}
            >
              SYMPLYN
            </a>
            <p className="footer-tagline">
              Independent development studio crafting websites, ecommerce stores, web apps, and mobile
              applications -with clean code, honest timelines, and zero middlemen.
            </p>
            <AnimatedDock items={SOCIALS} />
          </div>

          <nav className="footer-links" aria-label="Footer">
            <div className="footer-col">
              <h4>Company</h4>
              {COMPANY.map((l) => (
                <FooterLink key={l.label} href={l.href} isHome={isHome} goToSection={goToSection}>
                  {l.label}
                </FooterLink>
              ))}
            </div>

            <div className="footer-col">
              <h4>Services</h4>
              {SERVICES.map((l) => (
                <FooterLink key={l.label} href={l.href} isHome={isHome} goToSection={goToSection}>
                  {l.label}
                </FooterLink>
              ))}
            </div>

            <div className="footer-col">
              <h4>Technologies</h4>
              <div className="footer-tech-list">
                {TECHNOLOGIES.map((t) => (
                  <span key={t} className="footer-tech-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="footer-col">
              <h4>Resources</h4>
              {RESOURCES.map((l) => (
                <FooterLink key={l.label} href={l.href} isHome={isHome} goToSection={goToSection}>
                  {l.label}
                </FooterLink>
              ))}
            </div>

            <div className="footer-col">
              <h4>Legal</h4>
              {LEGAL.map((l) => (
                <FooterLink key={l.label} href={l.href} isHome={isHome} goToSection={goToSection}>
                  {l.label}
                </FooterLink>
              ))}
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <a href="mailto:parvmer32@gmail.com" className="footer-link">
                parvmer32@gmail.com
              </a>
              <a href="https://wa.me/919429576276" className="footer-link" target="_blank" rel="noopener noreferrer">
                +91 94295 76276
              </a>
              <span className="footer-link footer-link-static">Rajkot, Gujarat, India</span>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© {YEAR} Symplyn. All rights reserved.</p>
          <p className="footer-credit">
            Designed &amp; built by <strong>Parv Mer</strong>
          </p>
          <button type="button" className="footer-top-btn" onClick={scrollToTop} aria-label="Back to top">
            <ArrowUp size={15} strokeWidth={2.2} />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
