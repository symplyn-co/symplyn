import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { faqs } from '@/lib/content';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="faq section">
      <div className="container">
        <Reveal className="section-label">Questions</Reveal>
        <Reveal as="h2" className="section-title">
          Frequently Asked
        </Reveal>
        <Reveal as="p" className="section-sub">
          Answers to what clients usually ask before starting a project with Symplyn.
        </Reveal>

        <div className="faq-list">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
  key={item.q}
  className={`faq-item${open ? ' open' : ''}`}
>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  {item.q}
                  <span className="faq-icon">
                    <ChevronDown size={16} strokeWidth={2.5} />
                  </span>
                </button>
                <div className="faq-answer-wrap">
                  <div className="faq-answer-inner">
                    <p className="faq-answer">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
