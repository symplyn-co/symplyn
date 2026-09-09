import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import { portfolioItems, portfolioCategories } from '@/lib/content';
import { GithubIcon } from '@/components/ui/BrandIcons';
import { GraduationCap, ExternalLink } from 'lucide-react';

const allItems = portfolioItems;

export default function Portfolio() {
  const [active, setActive] = useState<(typeof portfolioCategories)[number]>('All');

  const filtered = useMemo(() => {
    if (active === 'All') return allItems;
    return allItems.filter((p) => p.categories.includes(active));
  }, [active]);

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container">
        <Reveal className="section-label">Featured Work</Reveal>

        <Reveal as="h2" className="section-title">
          Projects
        </Reveal>

        <Reveal as="p" className="section-sub">
          Real apps. Real users. Real problems solved.
        </Reveal>

        <Reveal
          className="portfolio-filters"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`filter-pill${active === cat ? ' active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="portfolio-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                layout
                key={p.title}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="portfolio-card"
              >
                <div className="card-header">
                  <div className="card-num">{p.num}</div>
                </div>

                <h3>{p.title}</h3>

                <p className="card-sub">{p.sub}</p>

                <p className="card-desc">{p.desc}</p>

                <ul className="card-features">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <div className="card-tech">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="card-actions">
  {p.live && (
    <a
  href={p.live}
  target="_blank"
  rel="noopener noreferrer"
  className="card-link"
>
  Visit Website
  <ExternalLink size={18} />
</a>
  )}

  {p.github && (
    <a
      href={p.github}
      target="_blank"
      rel="noopener noreferrer"
      className="card-link"
    >
      GitHub
      <GithubIcon size={18} />
    </a>
  )}
</div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="portfolio-empty"
            >
              <p>
                New work in this category is on the way -check back soon, or ask
                us about it directly.
              </p>
            </motion.div>
          )}
        </motion.div>

        <Reveal className="experience-banner">
          <div className="exp-icon">
            <GraduationCap strokeWidth={1.5} />
          </div>

          <div className="exp-content">
            <h3>Real-World Experience</h3>

            <p>
              Beyond personal projects a{' '}
              <strong>4-month professional internship</strong> at Divine IT
              Solutions where I worked on live client projects, shipped 6–7
              production apps, published to Play Store & App Store, and built
              real systems under real pressure.
            </p>
          </div>

          <div className="exp-stats">
            <div className="exp-stat">
              <span>6–7</span>
              <small>Apps Shipped</small>
            </div>

            <div className="exp-stat">
              <span>4mo</span>
              <small>Internship Duration</small>
            </div>

            <div className="exp-stat">
              <span>2</span>
              <small>Store Publishes</small>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}