import Reveal from '@/components/ui/Reveal';
import { MapPin } from 'lucide-react';

const tags = ['Flutter', 'Firebase', 'Web Dev', 'Mobile Apps', 'REST APIs', 'OpenStreetMap', 'GetX', 'Git'];

const journey = [
  { year: '2022', desc: 'BCA -Atmiya University, Rajkot' },
  { year: '2024', desc: 'Mastered Flutter & Firebase development' },
  { year: '2025', desc: '4-month internship , Divine IT Solutions' },
  { year: 'Now', desc: 'MCA , JAIN University + Running Symplyn', active: true },
];

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <Reveal className="section-label">About Symplyn</Reveal>
        <div className="about-grid">
          <Reveal from="left" className="about-left">
            <h2 className="section-title">
              Independent. Focused.
              <br />
              <span className="accent">Results-driven.</span>
            </h2>
            <p className="body-text">
              Symplyn is a one-person development studio run by <strong>Parv Mer</strong> -a Flutter developer and
              full-stack builder specializing in mobile app development, website development, ecommerce solutions,
              and admin panel systems, with 2+ years of hands-on experience and a 4 month on-site internship at
              Divine IT Solutions, Rajkot.
            </p>
            <p className="body-text">
              I work directly with clients -no account managers, no outsourcing, no fluff. Just clean, maintainable
              code delivered on time.
            </p>
            <p className="body-text">
              From real-time GPS tracking apps to business websites and scalable applications. I've built and
              delivered real-world solutions. Currently pursuing MCA at JAIN University, Bangalore.
            </p>
            <div className="about-tags">
              {tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal from="right" className="about-right">
            <div className="about-card">
              <div className="about-avatar">PM</div>
              <div className="about-info">
                <h3>Parv Mer</h3>
                <p>Flutter Developer & Full-Stack Builder</p>
                <div className="about-location">
                  <MapPin size={16} strokeWidth={2} />
                  Based in Rajkot, India
                </div>
              </div>
              <div className="about-journey">
                {journey.map((j) => (
                  <div className={`journey-item${j.active ? ' active' : ''}`} key={j.year}>
                    <span className="journey-year">{j.year}</span>
                    <span className="journey-desc">{j.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
