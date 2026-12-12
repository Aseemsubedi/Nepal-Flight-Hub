import { useEffect, useState } from 'react';
import { ChevronUp, MessageCircle, X } from 'lucide-react';
import { BRAND } from '../data/travelData';
import './FloatingWidgets.css';

export function FloatingWidgets() {
  const [popupDismissed, setPopupDismissed] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {!popupDismissed && (
        <aside className="floating-expert-bar" aria-label="24/7 travel expert contact bar">
          <button
            type="button"
            className="floating-expert-close"
            aria-label="Dismiss expert callout"
            onClick={() => setPopupDismissed(true)}
          >
            <X size={14} />
          </button>

          <img
            src="/images/agent-avatar.webp"
            alt="Nepal Flight Hub advisor"
            className="floating-expert-avatar"
          />

          <div className="floating-expert-text">
            <p className="floating-expert-lead">
              Need help with a flight? Call for fares and seat options not always shown online —
              24/7.
            </p>
            <p className="floating-expert-cta">
              Call{' '}
              <a href={BRAND.phoneHref} className="floating-phone-link">
                {BRAND.phoneDisplay}
              </a>{' '}
              — a real human travel expert answers 24/7.
            </p>
          </div>
        </aside>
      )}

      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className={`floating-whatsapp ${scrolledPastHero ? 'is-scrolled' : ''}`}
      >
        <MessageCircle size={19} aria-hidden="true" />
        <span className="floating-whatsapp-label">Chat on WhatsApp</span>
      </a>

      {scrolledPastHero && (
        <button
          type="button"
          className="floating-scroll-top"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ChevronUp size={20} />
        </button>
      )}
    </>
  );
}
