import { useState, type FormEvent } from 'react';
import { ChevronRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, FOOTER_TABS } from '../data/travelData';
import { ROUTE_LABEL_TO_PATH } from '../data/seoRoutes';
import { submitLeadNotification } from '../services/leadDelivery';
import { PaymentAndTrustLogos } from './BrandBadges';
import './Footer.css';

interface FooterProps {
  onOpenInquiry: (topic: string) => void;
  onNavigate?: (path: string) => void;
}

export function Footer({ onOpenInquiry, onNavigate }: FooterProps) {
  const [activeFooterTab, setActiveFooterTab] = useState(FOOTER_TABS[0].id);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribedMsg, setSubscribedMsg] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    submitLeadNotification({
      category: 'Newsletter Signup',
      subject: 'Exclusive Flight Deals Subscription',
      email: newsletterEmail,
      summary: `Subscribed ${newsletterEmail}`,
    });
    setSubscribedMsg(`Subscribed ${newsletterEmail} for Nepal Flight Hub exclusive fare alerts.`);
    setNewsletterEmail('');
  };

  return (
    <footer className="site-footer">
      <h2 className="visually-hidden">Nepal Flight Hub Contact, Deals &amp; Navigation Links</h2>
      <div className="footer-upper on-dark">
        <div className="container footer-upper-grid">
          <div className="footer-tab-col" role="tablist" aria-label="Footer link categories">
            {FOOTER_TABS.map((tab) => {
              const isActive = tab.id === activeFooterTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`footer-tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveFooterTab(tab.id)}
                >
                  <span>{tab.label}</span>
                  {isActive && <ChevronRight size={15} aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {FOOTER_TABS.map((tab) => (
            <div
              key={`panel-${tab.id}`}
              className="footer-links-col"
              role="tabpanel"
              aria-label={tab.label}
              hidden={tab.id !== activeFooterTab}
            >
              <ul className="footer-links-grid">
                {tab.links.map((linkText) => {
                  const targetPath = ROUTE_LABEL_TO_PATH[linkText];
                  return (
                    <li key={linkText}>
                      {targetPath && onNavigate ? (
                        <a
                          href={targetPath}
                          className="footer-link-item"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(targetPath);
                          }}
                        >
                          <ChevronRight size={13} aria-hidden="true" />
                          <span>{linkText}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="footer-link-item"
                          onClick={() => onOpenInquiry(linkText)}
                        >
                          <ChevronRight size={13} aria-hidden="true" />
                          <span>{linkText}</span>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="footer-contact-col">
            <h3 className="footer-col-heading">Get Exclusive Deals In Your Inbox</h3>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <label htmlFor="footer-newsletter" className="visually-hidden">
                Email Address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                placeholder="Enter Your Email Address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit" className="btn-primary newsletter-btn">
                Subscribe
              </button>
            </form>
            {subscribedMsg && (
              <p className="newsletter-status" role="status" aria-live="polite">
                {subscribedMsg}
              </p>
            )}

            <h3 className="footer-col-heading stay-in-touch">Stay In Touch</h3>
            <div className="footer-contact-list">
              <div className="footer-contact-row">
                <MapPin size={17} aria-hidden="true" />
                <span>
                  {BRAND.name}, {BRAND.address}
                </span>
              </div>
              <a href={BRAND.phoneHref} className="footer-contact-row">
                <Phone size={17} aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a href={`mailto:${BRAND.email}`} className="footer-contact-row">
                <Mail size={17} aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <a href={`https://www.${BRAND.domain}`} className="footer-contact-row">
                <Globe size={17} aria-hidden="true" />
                <span>www.{BRAND.domain}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-lower">
        <div className="container">
          <div className="footer-legal-copy">
            <p>
              *Fares quoted by {BRAND.domain} are live airline fares inclusive of base fare,
              applicable taxes, and airport fees. Quotes are issued in{' '}
              <strong>NPR, USD, or AUD</strong>. Special phone discounts and consolidator deals can
              be availed by calling {BRAND.phoneDisplay}.
            </p>
            <ul>
              <li>Discounts and negotiated group fares apply on bookings confirmed with our desk.</li>
              <li>Airline fares and seat inventory may change anytime until ticket issuance.</li>
              <li>
                Zero hidden charges — all taxes and airline baggage rules are explained upfront
                before payment.
              </li>
              <li>
                <strong>Paying from Nepal or abroad?</strong> Pay in{' '}
                <strong>NPR, USD, or AUD</strong> via <strong>Wise</strong>,{' '}
                <strong>Remittance</strong>, bank transfer, ConnectIPS, eSewa, Khalti, or cards —
                or{' '}
                <a
                  href={`https://wa.me/9779857619999?text=${encodeURIComponent(
                    'Namaste Nepal Flight Hub, please share payment details (NPR / USD / AUD / Wise / Remittance) to issue my ticket from abroad.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#0f766e', fontWeight: 600 }}
                >
                  ask mode of payment via WhatsApp
                </a>{' '}
                when issuing tickets from overseas.
              </li>
            </ul>
            <p>
              <strong>Disclaimer:</strong> Prices, itineraries, and promotions displayed on{' '}
              {BRAND.domain} are indicative and subject to availability and confirmation by
              authorised ticketing partners. {BRAND.name} ({BRAND.tagline}) is operated by{' '}
              <strong>{BRAND.legalOperator}</strong> (Registered in Nepal) and is not a separate
              legal entity. Read our full{' '}
              <a
                href="/terms-and-conditions"
                style={{ color: '#063970', fontWeight: 600 }}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/terms-and-conditions');
                  }
                }}
              >
                Terms &amp; Conditions
              </a>
              .
            </p>
          </div>

          <PaymentAndTrustLogos />

          <p className="footer-copyright">
            © 2026 {BRAND.name} ({BRAND.domain}) · Operated by {BRAND.legalOperator} · All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
