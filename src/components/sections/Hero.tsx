export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-lines" aria-hidden="true">
        <span className="hero-line l1" />
        <span className="hero-line l2" />
      </div>
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-badge reveal">
          <span className="badge-dot" />
          Available for Projects
        </div>
        <h1 className="hero-headline reveal">
          <span className="line">What you imagine,</span>
          <span className="line">
            <span className="gradient-word">we'll formulate.</span>
          </span>
        </h1>
        <p className="hero-sub reveal">
          Symplyn is an independent development studio crafting <strong>websites, ecommerce stores, web apps,</strong>{' '}
          and <strong>mobile applications</strong> for businesses and brands -with clean code, honest timelines, and
          zero middlemen.
        </p>
        <div className="hero-actions reveal">
          <a href="#contact" className="btn btn-primary">
            <span>Start a Project</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#portfolio" className="btn btn-ghost">
            View Work
          </a>
        </div>
        <div className="hero-stats reveal">
          <div className="stat">
            <span className="stat-num">2+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">6–7</span>
            <span className="stat-label">Apps Shipped</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">15+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">4+</span>
            <span className="stat-label">Months Interned</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span>scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
