import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/travelData';
import './SeoPages.css';

interface ContactPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}

export function ContactPage({ onNavigate, onOpenInquiry }: ContactPageProps) {
  return (
    <main id="main-content">
      <section className="seo-page-hero on-dark">
        <div className="container">
          <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>About &amp; Contact</span>
          </nav>

          <h1 className="seo-hero-title">
            About &amp; Contact {BRAND.name} (Kushma, Parbat)
          </h1>
          <p className="seo-hero-lead">
            {BRAND.tagline}. Headquartered in {BRAND.address}, operated by{' '}
            <strong>{BRAND.legalOperator}</strong> — connecting Nepal domestic flyers, international
            students, visa applicants, and Himalayan trekkers with real 24/7 human experts.
          </p>

          <div className="seo-hero-actions">
            <a href={BRAND.phoneHref} className="btn-primary seo-hero-btn" style={{ textDecoration: 'none' }}>
              <Phone size={16} aria-hidden="true" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp 24/7 Desk</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-spec-grid">
          <div className="seo-spec-card">
            <span className="seo-spec-label">Office Location</span>
            <span className="seo-spec-value">{BRAND.address}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">24/7 Hotline &amp; WhatsApp</span>
            <span className="seo-spec-value">{BRAND.phoneDisplay}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Official Email</span>
            <span className="seo-spec-value">{BRAND.email}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Legal Operator</span>
            <span className="seo-spec-value">{BRAND.legalOperator}</span>
          </div>
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">Head Office &amp; Support Hours</h2>
            <ul className="seo-list">
              <li>
                <MapPin size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                <strong>Walk-in Office:</strong> {BRAND.address}
              </li>
              <li>
                <Clock size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                <strong>Phone &amp; WhatsApp Desk:</strong> 24/7 across Nepal, Australia, Japan, UK,
                Europe, Gulf &amp; North America time zones.
              </li>
              <li>
                <Mail size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                <strong>Email Support:</strong>{' '}
                <a href={`mailto:${BRAND.email}`} style={{ color: '#063970', fontWeight: 600 }}>
                  {BRAND.email}
                </a>
              </li>
              <li>
                <ShieldCheck size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6, color: '#0f766e' }} />
                <strong>Payments Accepted:</strong> NPR, USD, or AUD via eSewa, Khalti, ConnectIPS,
                bank transfer, Wise, or international remittance.
              </li>
            </ul>
            <p style={{ marginTop: 16, marginBottom: 0 }}>
              <button
                type="button"
                className="btn-primary"
                style={{ padding: '10px 18px', fontSize: '0.9rem' }}
                onClick={() => onOpenInquiry('15-Minute Travel Advisor Callback')}
              >
                Request 15-Min Callback
              </button>
            </p>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Explore Our Core Travel Directories</h2>
            <ul className="seo-list">
              <li>
                <a
                  href="/flights"
                  className="seo-route-card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/flights');
                  }}
                >
                  <span>Domestic &amp; International Flight Routes (21+ Corridors)</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/visa-assistance"
                  className="seo-route-card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/visa-assistance');
                  }}
                >
                  <span>Visa Assistance &amp; Document Checklists (8 Countries)</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/treks"
                  className="seo-route-card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/treks');
                  }}
                >
                  <span>Guided Nepal Treks (Kokhe Danda, Khopra Ridge, ABC)</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/vacations"
                  className="seo-route-card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/vacations');
                  }}
                >
                  <span>Holiday Packages (Mustang, Dubai, Thailand, Bali)</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  className="seo-route-card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/terms-and-conditions');
                  }}
                >
                  <span>Terms &amp; Conditions and Legal Disclosure</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">Kushma 05, Parbat Location &amp; Services</h2>
            <p style={{ margin: '0 0 10px', fontSize: '0.93rem', color: '#334155', lineHeight: 1.6 }}>
              Located in <strong>Kushma 05, Parbat</strong> along the Pokhara–Baglung–Kaligandaki
              corridor (~1.5–2 hours from Pokhara International Airport), our team serves walk-in
              clients across Parbat, Baglung, Myagdi, and Pokhara alongside 24/7 WhatsApp &amp;
              phone travelers worldwide.
            </p>
            <ul className="seo-list">
              <li>
                <strong>Domestic &amp; International Flights:</strong> Instant comparisons across all
                18 Nepal domestic sectors and 40kg student airfares to Australia, Japan, UK, USA,
                Canada &amp; Europe.
              </li>
              <li>
                <strong>Visa File Review &amp; Appointments:</strong> Document checklists, flight
                itineraries, and travel insurance for tourist, family, and student applicants.
              </li>
              <li>
                <strong>Parbat Treks &amp; Airport Transfers:</strong> Local homestays, Kokhe Danda
                &amp; Khopra Ridge treks, plus private Pokhara Airport–Kushma–Muktinath Scorpio
                dispatch.
              </li>
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Paying Safely from Nepal or Overseas</h2>
            <p style={{ margin: '0 0 10px', fontSize: '0.93rem', color: '#334155', lineHeight: 1.6 }}>
              Submitting an enquiry is always free. Before issuing any reservation, your assigned
              human advisor explains fare rules, checked luggage limits, and payment recipient
              details upfront — never blind checkout fees.
            </p>
            <ul className="seo-list">
              <li>
                <strong>Within Nepal:</strong> eSewa, Khalti, ConnectIPS, Nepali bank transfer,
                debit/credit cards, or cash at our Kushma office.
              </li>
              <li>
                <strong>From Abroad (NRNs &amp; Parents):</strong> NPR, USD, or AUD settlement via
                Wise or international bank remittance — message {BRAND.phoneDisplay} on WhatsApp for
                instructions.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
