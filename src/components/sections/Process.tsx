import Reveal from '@/components/ui/Reveal';
import { processSteps } from '@/lib/content';

export default function Process() {
  return (
    <section id="process" className="process section">
      <div className="container">
        <Reveal className="section-label">How It Works</Reveal>
        <Reveal as="h2" className="section-title">
          The Process
        </Reveal>
        <Reveal as="p" className="section-sub">
          A clear, structured workflow so you always know what's happening and what's coming next.
        </Reveal>
        <div className="process-steps">
          {processSteps.map((p, i) => (
            <Reveal key={p.num} delay={i} className="process-step">
              <div className="step-num">{p.num}</div>
              <div className="step-content">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
