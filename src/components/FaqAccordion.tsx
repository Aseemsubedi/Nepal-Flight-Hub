import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BRAND, FAQ_ITEMS } from '../data/travelData';
import './FaqAccordion.css';

interface FaqAccordionProps {
  onOpenInquiry: (topic: string) => void;
}

export function FaqAccordion({ onOpenInquiry }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <h2 className="faq-heading">Frequently asked questions</h2>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const triggerId = `faq-trigger-${idx}`;

            return (
              <div key={item.question} className="faq-item">
                <button
                  id={triggerId}
                  type="button"
                  className={`faq-trigger ${isOpen ? 'is-open' : ''}`}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={19}
                    className={`faq-chevron ${isOpen ? 'is-open' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`faq-panel ${isOpen ? 'is-open' : ''}`}
                  hidden={!isOpen}
                >
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="ready-callout">
          <p>
            <strong>Ready to book?</strong> Call{' '}
            <a href={BRAND.phoneHref} className="teal-phone-link">
              {BRAND.phoneDisplay}
            </a>{' '}
            — a real travel expert answers 24/7.
          </p>
          <p>
            Or{' '}
            <button
              type="button"
              className="ready-inline-btn"
              onClick={() => onOpenInquiry('Custom Trip Details')}
            >
              send us your trip details online
            </button>{' '}
            and we call you back.
          </p>
        </div>
      </div>
    </section>
  );
}
