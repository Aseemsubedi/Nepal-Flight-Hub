import { ArrowRight, CheckCircle2, FileCheck2, MessageCircle, Phone } from 'lucide-react';
import {
  VISA_ASSISTANCE_SEO_PAGES,
  getVisaBySlug,
  type VisaAssistanceSeo,
} from '../data/seoServices';
import { BRAND } from '../data/travelData';
import './SeoPages.css';

interface VisaAssistancePageProps {
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}

export function VisaAssistancePage({ slug, onNavigate, onOpenInquiry }: VisaAssistancePageProps) {
  const visa = slug ? getVisaBySlug(slug) : undefined;

  if (visa) {
    return (
      <SingleVisaCountryView
        visa={visa}
        onNavigate={onNavigate}
        onOpenInquiry={onOpenInquiry}
      />
    );
  }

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
            <span>Visa Assistance</span>
          </nav>

          <h1 className="seo-hero-title">
            Visa Assistance &amp; Travel Documentation from Nepal
          </h1>
          <p className="seo-hero-lead">
            Human-guided document review, flight itineraries, VFS/embassy appointments, and
            compliant travel insurance for Nepali travelers heading to Australia, Japan, UK,
            Schengen Europe, USA, Canada, UAE, and Southeast Asia.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry('Visa Assistance & Document Checklist')}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Speak with Visa Desk ({BRAND.phoneDisplay})</span>
            </button>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Visa Specialist</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <h2 className="seo-box-heading">Country-by-Country Visa Guides</h2>
        <div className="seo-route-cards-grid">
          {VISA_ASSISTANCE_SEO_PAGES.map((item) => (
            <article key={item.slug} className="seo-route-card">
              <span className="seo-route-badge">{item.processingTime}</span>
              <h3>{item.country} Visa Guidance</h3>
              <p>{item.visaTypes.join(' · ')}</p>
              <a
                href={`/visa-assistance/${item.slug}`}
                className="seo-route-card-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/visa-assistance/${item.slug}`);
                }}
              >
                <span>View Checklist &amp; Requirements</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">What Our Visa Desk Reviews</h2>
            <ul className="seo-list">
              <li>Country-specific document verification before embassy or VFS lodgment.</li>
              <li>Clean day-by-day travel itineraries and round-trip flight reservations.</li>
              <li>Embassy-compliant travel medical insurance (including €30,000 Schengen policies).</li>
              <li>Seamless post-grant airfare ticketing with 40kg student and family fares.</li>
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Important Legal Notice</h2>
            <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: '#334155', lineHeight: 1.6 }}>
              {BRAND.name} ({BRAND.legalOperator}, {BRAND.shortAddress}) provides travel documentation
              guidance, itinerary preparation, and consultation. Final visa approvals and entry
              permissions are decided solely by the respective embassy or government authority.
            </p>
            <a
              href="/contact"
              className="seo-route-card-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
            >
              <span>Visit or Contact Kushma, Parbat Office</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

function SingleVisaCountryView({
  visa,
  onNavigate,
  onOpenInquiry,
}: {
  visa: VisaAssistanceSeo;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}) {
  const otherCountries = VISA_ASSISTANCE_SEO_PAGES.filter((v) => v.slug !== visa.slug);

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
            <a
              href="/visa-assistance"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/visa-assistance');
              }}
            >
              Visa Assistance
            </a>
            <span aria-hidden="true">/</span>
            <span>{visa.country}</span>
          </nav>

          <h1 className="seo-hero-title">{visa.h1}</h1>
          <p className="seo-hero-lead">{visa.metaDescription}</p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry(`${visa.country} Visa File Review`)}
            >
              <FileCheck2 size={16} aria-hidden="true" />
              <span>Start {visa.country} Visa Checklist</span>
            </button>
            <a
              href={`https://wa.me/9779857619999?text=${encodeURIComponent(
                `Namaste Nepal Flight Hub, I need Visa Assistance for ${visa.country} from Nepal.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Visa Desk</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-spec-grid">
          <div className="seo-spec-card">
            <span className="seo-spec-label">Visa Categories</span>
            <span className="seo-spec-value">{visa.visaTypes[0]}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Processing Window</span>
            <span className="seo-spec-value">{visa.processingTime}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Submission Channel</span>
            <span className="seo-spec-value">{visa.submissionChannel}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Insurance Note</span>
            <span className="seo-spec-value">{visa.insuranceRequirement}</span>
          </div>
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">Core Document Checklist for Nepali Applicants</h2>
            <ul className="seo-list">
              {visa.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">How {BRAND.name} Assists Your File</h2>
            <ul className="seo-list">
              {visa.supportScope.map((item) => (
                <li key={item}>
                  <CheckCircle2
                    size={14}
                    aria-hidden="true"
                    style={{ verticalAlign: 'middle', marginRight: 6, color: '#0f766e' }}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 14, marginBottom: 0 }}>
              <a
                href={`/flights/${visa.relatedFlightSlug}`}
                className="seo-route-card-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/flights/${visa.relatedFlightSlug}`);
                }}
              >
                <span>See {visa.relatedFlightLabel}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>

        {visa.faqs.length > 0 && (
          <section aria-label={`${visa.country} Visa FAQs`}>
            <h2 className="seo-box-heading">Frequently Asked Questions — {visa.country} Visa</h2>
            <div className="seo-faq-stack">
              {visa.faqs.map((faq) => (
                <article key={faq.question} className="seo-faq-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-label="Other visa destinations">
          <h2 className="seo-box-heading">Other Visa Destinations Supported</h2>
          <div className="seo-airport-chips">
            {otherCountries.map((other) => (
              <a
                key={other.slug}
                href={`/visa-assistance/${other.slug}`}
                className="seo-airport-chip"
                style={{ textDecoration: 'none' }}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/visa-assistance/${other.slug}`);
                }}
              >
                {other.country}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
