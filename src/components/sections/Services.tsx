import { Link } from 'react-router-dom';
import Reveal from '@/components/ui/Reveal';
import { services } from '@/lib/content';
import { Globe, LayoutDashboard, Smartphone, Zap, ShieldCheck, Clock, ArrowRight, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = { Globe, LayoutDashboard, Smartphone, Zap, ShieldCheck, Clock };

export default function Services() {
  return (
    <section id="services" className="services section">
      <div className="container">
        <Reveal className="section-label">What I Build</Reveal>
        <Reveal as="h2" className="section-title">
          Services
        </Reveal>
        <Reveal as="p" className="section-sub">
          Website development, mobile apps, ecommerce solutions, and admin panel systems built cleanly for real
          business needs.
        </Reveal>
        <div className="services-grid">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={i} className="service-card">
                <div className="service-icon">
                  <Icon strokeWidth={1.5} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal>
          <Reveal className="services-view-all-wrap">
  <Link to="/services" className="services-view-all-btn">
    <span>Explore All Services & Technologies</span>
    <ArrowRight strokeWidth={2} size={18} />
  </Link>
</Reveal>
        </Reveal>
      </div>
    </section>
  );
}
