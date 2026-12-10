import { ArrowRight, Calendar, MapPin, MessageCircle, Mountain, Phone } from 'lucide-react';
import {
  TREK_SEO_PAGES,
  VACATION_SEO_PAGES,
  getTrekBySlug,
  getVacationBySlug,
  type TrekSeoPage,
  type VacationSeoPage,
} from '../data/seoServices';
import { BRAND } from '../data/travelData';
import './SeoPages.css';

interface TreksAndVacationsPageProps {
  mode: 'treks' | 'vacations';
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}

export function TreksAndVacationsPage({
  mode,
  slug,
  onNavigate,
  onOpenInquiry,
}: TreksAndVacationsPageProps) {
  if (mode === 'treks') {
    const trek = slug ? getTrekBySlug(slug) : undefined;
    if (trek) {
      return <SingleTrekView trek={trek} onNavigate={onNavigate} onOpenInquiry={onOpenInquiry} />;
    }
    return <TreksHubView onNavigate={onNavigate} onOpenInquiry={onOpenInquiry} />;
  }

  const pkg = slug ? getVacationBySlug(slug) : undefined;
  if (pkg) {
    return <SingleVacationView pkg={pkg} onNavigate={onNavigate} onOpenInquiry={onOpenInquiry} />;
  }
  return <VacationsHubView onNavigate={onNavigate} onOpenInquiry={onOpenInquiry} />;
}

function TreksHubView({
  onNavigate,
  onOpenInquiry,
}: {
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}) {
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
            <span>Nepal Treks</span>
          </nav>

          <h1 className="seo-hero-title">
            Guided Nepal Treks — Parbat, Annapurna &amp; Far-West Circuits
          </h1>
          <p className="seo-hero-lead">
            Operated directly from Kushma 05, Parbat and Pokhara — combining local Magar community
            homestays, TIMS/ACAP permits, licensed guides, and domestic flights in one desk.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry('Custom Nepal Trek Itinerary')}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Plan Custom Trek ({BRAND.phoneDisplay})</span>
            </button>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Trek Coordinator</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <h2 className="seo-box-heading">All Featured Trekking Itineraries ({TREK_SEO_PAGES.length})</h2>
        <div className="seo-route-cards-grid">
          {TREK_SEO_PAGES.map((trek) => (
            <article key={trek.slug} className="seo-route-card">
              <span className="seo-route-badge">
                {trek.difficulty} · {trek.days} · {trek.elevation}
              </span>
              <h3>{trek.title}</h3>
              <p>
                {trek.subtitle} — <strong>{trek.price}</strong>
              </p>
              <a
                href={`/treks/${trek.slug}`}
                className="seo-route-card-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/treks/${trek.slug}`);
                }}
              >
                <span>View Day-by-Day Itinerary</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">Trek Permits, Guides &amp; Trail Transfers</h2>
            <ul className="seo-list">
              <li>
                <strong>Complete Permit Coordination:</strong> ACAP, TIMS, and local conservation
                permits prepared beforehand so you hit the trail smoothly.
              </li>
              <li>
                <strong>Local Kushma &amp; Pokhara Dispatch:</strong> Private 4WD jeeps from Pokhara
                or Kushma to trailheads (Lespar, Nayapul, Kande, Beni) plus Kathmandu–Pokhara
                flights bundled cleanly.
              </li>
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Private &amp; Small-Group Departures</h2>
            <ul className="seo-list">
              <li>
                <strong>Flexible Dates:</strong> Start any trek above on your preferred date for
                solo travelers, families, or student groups.
              </li>
              <li>
                <strong>Local Homestays &amp; Mountain Teahouses:</strong> Genuine hospitality in
                Parbat Magar villages and established Annapurna lodges.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

function SingleTrekView({
  trek,
  onNavigate,
  onOpenInquiry,
}: {
  trek: TrekSeoPage;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}) {
  const otherTreks = TREK_SEO_PAGES.filter((t) => t.slug !== trek.slug).slice(0, 6);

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
              href="/treks"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/treks');
              }}
            >
              Nepal Treks
            </a>
            <span aria-hidden="true">/</span>
            <span>{trek.title}</span>
          </nav>

          <h1 className="seo-hero-title">
            {trek.title} ({trek.days})
          </h1>
          <p className="seo-hero-lead">
            {trek.subtitle} · {trek.elevation} · {trek.price} · Private &amp; small-group logistics
            by {BRAND.name} ({BRAND.shortAddress}).
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry(`${trek.title} (${trek.days}) — ${trek.price}`)}
            >
              <Mountain size={16} aria-hidden="true" />
              <span>Book / Request Full Trek Quote</span>
            </button>
            <a
              href={`https://wa.me/9779857619999?text=${encodeURIComponent(
                `Namaste Nepal Flight Hub, please share the detailed itinerary & quote for ${trek.title} (${trek.days}).`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Trek Desk</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-spec-grid">
          <div className="seo-spec-card">
            <span className="seo-spec-label">Duration &amp; Grade</span>
            <span className="seo-spec-value">
              {trek.days} · {trek.difficulty}
            </span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Max Altitude</span>
            <span className="seo-spec-value">{trek.elevation}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Best Seasons</span>
            <span className="seo-spec-value">{trek.bestSeason}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Starting Price</span>
            <span className="seo-spec-value">{trek.price}</span>
          </div>
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">Day-by-Day Trail Overview</h2>
            <ul className="seo-list">
              {trek.itineraryOutline.map((day) => (
                <li key={day}>{day}</li>
              ))}
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Logistics, Permits &amp; Highlights</h2>
            <p style={{ margin: '0 0 8px', fontSize: '0.9rem', color: '#334155' }}>
              <MapPin size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 5 }} />
              <strong>Route:</strong> {trek.startFinish}
            </p>
            <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: '#334155' }}>
              <Calendar size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 5 }} />
              <strong>Permits:</strong> {trek.permits} · <strong>Stay:</strong> {trek.accommodation}
            </p>
            <ul className="seo-list">
              {trek.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p style={{ marginTop: 14, marginBottom: 0 }}>
              <a
                href="/flights/kathmandu-to-pokhara"
                className="seo-route-card-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/flights/kathmandu-to-pokhara');
                }}
              >
                <span>Need Kathmandu–Pokhara Flights? See KTM–PKR Guide</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>

        {trek.faqs.length > 0 && (
          <section aria-label={`${trek.title} FAQs`}>
            <h2 className="seo-box-heading">Frequently Asked Questions</h2>
            <div className="seo-faq-stack">
              {trek.faqs.map((faq) => (
                <article key={faq.question} className="seo-faq-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-label="More Nepal treks">
          <h2 className="seo-box-heading">More Nepal Treks</h2>
          <div className="seo-route-cards-grid">
            {otherTreks.map((item) => (
              <article key={item.slug} className="seo-route-card">
                <span className="seo-route-badge">
                  {item.difficulty} · {item.days}
                </span>
                <h3>{item.title}</h3>
                <p>{item.price} · {item.elevation}</p>
                <a
                  href={`/treks/${item.slug}`}
                  className="seo-route-card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/treks/${item.slug}`);
                  }}
                >
                  <span>View Trek Itinerary</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function VacationsHubView({
  onNavigate,
  onOpenInquiry,
}: {
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}) {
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
            <span>Vacations</span>
          </nav>

          <h1 className="seo-hero-title">
            Domestic &amp; International Holiday Packages from Nepal
          </h1>
          <p className="seo-hero-lead">
            Tailor-made holidays with flights, visa support, curated hotels, and local transfers —
            payable in NPR, USD, or AUD via eSewa, Khalti, ConnectIPS, bank transfer, or Wise.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry('Custom Holiday Package Quote')}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Customize My Holiday ({BRAND.phoneDisplay})</span>
            </button>
            <a
              href="/treks"
              className="seo-hero-wa-btn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/treks');
              }}
            >
              <span>Browse Nepal Treks</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <h2 className="seo-box-heading">Popular Curated Holiday Packages</h2>
        <div className="seo-route-cards-grid">
          {VACATION_SEO_PAGES.map((pkg) => (
            <article key={pkg.slug} className="seo-route-card">
              <span className="seo-route-badge">
                {pkg.durationSummary} · {pkg.stars}-Star Stays
              </span>
              <h3>{pkg.title}</h3>
              <p>
                From <strong>{pkg.priceNpr}</strong> ({pkg.priceUsd} / person)
              </p>
              <a
                href={`/vacations/${pkg.slug}`}
                className="seo-route-card-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/vacations/${pkg.slug}`);
                }}
              >
                <span>View Full Itinerary &amp; Inclusions</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">How Tailor-Made Holidays Work</h2>
            <ul className="seo-list">
              <li>
                <strong>Flexible Dates &amp; Flight Bundling:</strong> Every domestic or
                international holiday above can be customized around your preferred departure city
                (Kathmandu or Pokhara), hotel tier, and airline schedule.
              </li>
              <li>
                <strong>15-Minute Detailed Itinerary:</strong> Tell our Kushma advisors your group
                size and travel dates via phone or WhatsApp ({BRAND.phoneDisplay}) to receive an
                itemized day-by-day plan with zero hidden add-ons.
              </li>
              <li>
                <strong>Visa &amp; Travel Cover Included in One Desk:</strong> Need a UAE, Thailand,
                or Schengen visa with your trip? We handle document checklists and insurance under
                the same coordinator.
              </li>
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Book from Nepal or Gift a Trip from Abroad</h2>
            <ul className="seo-list">
              <li>
                <strong>Multi-Currency Invoices:</strong> Confirm package totals in{' '}
                <strong>NPR, USD, or AUD</strong> with clear inclusions before making any payment.
              </li>
              <li>
                <strong>Trusted Payment Methods:</strong> Pay inside Nepal via eSewa, Khalti,
                ConnectIPS, bank transfer, or cards — or from Australia, Japan, UK, USA &amp; Europe
                via Wise or bank remittance.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

function SingleVacationView({
  pkg,
  onNavigate,
  onOpenInquiry,
}: {
  pkg: VacationSeoPage;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}) {
  const otherPackages = VACATION_SEO_PAGES.filter((v) => v.slug !== pkg.slug);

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
              href="/vacations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/vacations');
              }}
            >
              Vacations
            </a>
            <span aria-hidden="true">/</span>
            <span>{pkg.title}</span>
          </nav>

          <h1 className="seo-hero-title">{pkg.title}</h1>
          <p className="seo-hero-lead">
            {pkg.durationSummary} · Starting from {pkg.priceNpr} ({pkg.priceUsd} per person) ·{' '}
            {pkg.stars}-Star accommodation &amp; guided logistics.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry(`${pkg.title} (${pkg.priceNpr})`)}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Request Custom Quote</span>
            </button>
            <a
              href={`https://wa.me/9779857619999?text=${encodeURIComponent(
                `Namaste Nepal Flight Hub, please share the itinerary & availability for ${pkg.title} (${pkg.priceNpr}).`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Holiday Desk</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-spec-grid">
          <div className="seo-spec-card">
            <span className="seo-spec-label">Duration</span>
            <span className="seo-spec-value">{pkg.durationSummary}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Starting Fare (NPR)</span>
            <span className="seo-spec-value">{pkg.priceNpr}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Overseas Rate</span>
            <span className="seo-spec-value">{pkg.priceUsd} / person</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Hotel Category</span>
            <span className="seo-spec-value">{pkg.stars}.0 Star Stays</span>
          </div>
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">Day-by-Day Package Outline</h2>
            <ul className="seo-list">
              {pkg.itineraryDays.map((day) => (
                <li key={day}>{day}</li>
              ))}
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">What Is Included</h2>
            <ul className="seo-list">
              {pkg.inclusions.map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <h3 style={{ fontSize: '0.96rem', color: '#063970', marginTop: 16, marginBottom: 8 }}>
              Optional / Excluded
            </h3>
            <ul className="seo-list">
              {pkg.exclusions.map((exc) => (
                <li key={exc}>{exc}</li>
              ))}
            </ul>
          </div>
        </div>

        {pkg.faqs.length > 0 && (
          <section aria-label={`${pkg.title} FAQs`}>
            <h2 className="seo-box-heading">Frequently Asked Questions</h2>
            <div className="seo-faq-stack">
              {pkg.faqs.map((faq) => (
                <article key={faq.question} className="seo-faq-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-label="Other holiday packages">
          <h2 className="seo-box-heading">More Holiday Packages</h2>
          <div className="seo-route-cards-grid">
            {otherPackages.map((item) => (
              <article key={item.slug} className="seo-route-card">
                <span className="seo-route-badge">{item.durationSummary}</span>
                <h3>{item.title}</h3>
                <p>
                  From {item.priceNpr} ({item.priceUsd})
                </p>
                <a
                  href={`/vacations/${item.slug}`}
                  className="seo-route-card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/vacations/${item.slug}`);
                  }}
                >
                  <span>View Itinerary</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
