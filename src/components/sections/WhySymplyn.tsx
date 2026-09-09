import Reveal from '@/components/ui/Reveal';
import { whyItems } from '@/lib/content';

export default function WhySymplyn() {
  return (
    <section id="why" className="why section">
      <div className="container">
        <Reveal className="section-label">Why Choose Symplyn</Reveal>
        <Reveal as="h2" className="section-title">
          Serious about <span className="accent">your product.</span>
        </Reveal>
        <div className="why-grid">
          {whyItems.map((w, i) => (
            <Reveal key={w.num} delay={i} className="why-card">
              <div className="why-num">{w.num}</div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
