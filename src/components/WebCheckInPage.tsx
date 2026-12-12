import { useState } from 'react';
import { ArrowRight, ExternalLink, MessageCircle, Phone, Search } from 'lucide-react';
import {
  AIRLINE_CHECKIN_SEO_PAGES,
  FLIGHT_ROUTE_SEO_PAGES,
  getAirlineCheckinBySlug,
  type AirlineCheckinSeo,
  type FlightRouteSeo,
} from '../data/seoRoutes';
import { trackEvent, whatsappLink } from '../services/tracking';
import { CHECKIN_REGIONS, CHECKIN_WINDOWS } from '../data/airlinesCheckin';
import { BRAND } from '../data/travelData';
import { AirlineLogo } from './AirlineLogo';
import './SeoPages.css';

interface WebCheckInPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}

export function WebCheckInPage({ slug, onNavigate, onOpenInquiry }: WebCheckInPageProps) {
  const airline = slug ? getAirlineCheckinBySlug(slug) : undefined;
  const [filterText, setFilterText] = useState('');

  if (airline) {
    return (
      <SingleAirlineCheckInView
        airline={airline}
        onNavigate={onNavigate}
        onOpenInquiry={onOpenInquiry}
      />
    );
  }

  const trimmed = filterText.trim().toLowerCase();
  const visibleAirlines = trimmed
    ? AIRLINE_CHECKIN_SEO_PAGES.filter(
        (a) =>
          a.name.toLowerCase().includes(trimmed) ||
          a.code.toLowerCase().includes(trimmed) ||
          a.region.toLowerCase().includes(trimmed),
      )
    : AIRLINE_CHECKIN_SEO_PAGES;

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
            <span>Web Check-In</span>
          </nav>

          <h1 className="seo-hero-title">
            Online Airline Web Check-In Directory ({AIRLINE_CHECKIN_SEO_PAGES.length} Carriers)
          </h1>
          <p className="seo-hero-lead">
            Open official online web check-in pages for Nepal domestic carriers and global airlines
            worldwide. Need your 6-character PNR or urgent ticket reissue? Call {BRAND.phoneDisplay}.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry('PNR & Web Check-In Assistance')}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Get PNR / Ticket Help</span>
            </button>
            <a
              href="/flights"
              className="seo-hero-wa-btn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/flights');
              }}
            >
              <span>Browse Flight Routes</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-info-box" style={{ marginBottom: 24 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              marginBottom: 14,
            }}
          >
            <h2 className="seo-box-heading" style={{ margin: 0 }}>
              Search Airline Check-In Guides ({visibleAirlines.length})
            </h2>
            <div style={{ position: 'relative', minWidth: 260, flex: '0 1 360px' }}>
              <Search
                size={15}
                aria-hidden="true"
                style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#6b7280' }}
              />
              <input
                type="search"
                aria-label="Filter airlines by name, IATA code, or region"
                placeholder="Search Buddha Air, RA, Qatar, Emirates..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                style={{
                  width: '100%',
                  height: 40,
                  padding: '0 12px 0 34px',
                  borderRadius: 6,
                  border: '1px solid #cbd5e1',
                  fontSize: '0.9rem',
                }}
              />
            </div>
          </div>

          {!trimmed ? (
            CHECKIN_REGIONS.map((region) => {
              const items = visibleAirlines.filter((a) => a.region === region);
              if (items.length === 0) return null;
              return (
                <div key={region} style={{ marginTop: 20 }}>
                  <h3 style={{ margin: '0 0 10px', color: '#063970', fontSize: '1rem' }}>
                    {region} ({items.length})
                  </h3>
                  <div className="seo-airline-directory-grid">
                    {items.map((item) => (
                      <a
                        key={`${item.code}-${item.slug}`}
                        href={`/web-check-in/${item.slug}`}
                        className="seo-airline-dir-card"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/web-check-in/${item.slug}`);
                        }}
                      >
                        <span className="seo-airline-dir-left">
                          <AirlineLogo code={item.code} name={item.name} size="sm" />
                          <span className="seo-airline-dir-name">
                            <strong>{item.name}</strong>
                            <span>
                              IATA: {item.code} · {item.domain}
                            </span>
                          </span>
                        </span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="seo-airline-directory-grid">
              {visibleAirlines.map((item) => (
                <a
                  key={`${item.code}-${item.slug}`}
                  href={`/web-check-in/${item.slug}`}
                  className="seo-airline-dir-card"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/web-check-in/${item.slug}`);
                  }}
                >
                  <span className="seo-airline-dir-left">
                    <AirlineLogo code={item.code} name={item.name} size="sm" />
                    <span className="seo-airline-dir-name">
                      <strong>{item.name}</strong>
                      <span>
                        IATA: {item.code} · {item.region}
                      </span>
                    </span>
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

const NEPAL_CODES = new Set(['KTM', 'PKR', 'BWA', 'BIR', 'BHR', 'DHI', 'KEP', 'JKR', 'BDP', 'TMI', 'LUA', 'JMO', 'SIF']);

/** Route pages flown by this airline, flights from Nepal first (people search the airline, then book the route). */
function routesForAirline(airline: AirlineCheckinSeo): FlightRouteSeo[] {
  const name = airline.name.toLowerCase();
  const code = `(${airline.code.toLowerCase()})`;
  const matches = FLIGHT_ROUTE_SEO_PAGES.filter((r) =>
    r.airlines.some((a) => {
      const l = a.toLowerCase();
      return l.includes(code) || l.startsWith(name) || l.includes(name);
    }),
  );
  const rank = (r: FlightRouteSeo) =>
    (NEPAL_CODES.has(r.fromCode) ? 0 : 2) + (/direct|non-?stop/i.test(r.flightDuration) || r.category === 'Domestic Nepal' ? 0 : 1);
  return [...matches].sort((a, b) => rank(a) - rank(b)).slice(0, 8);
}

function SingleAirlineCheckInView({
  airline,
  onNavigate,
  onOpenInquiry,
}: {
  airline: AirlineCheckinSeo;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}) {
  const isDomestic = airline.region === 'Nepal Domestic' && !['Nepal Airlines', 'Himalaya Airlines'].includes(airline.name);
  const windowInfo = isDomestic
    ? CHECKIN_WINDOWS[0]
    : airline.region === 'India'
      ? CHECKIN_WINDOWS[1]
      : CHECKIN_WINDOWS[2];

  const siblingAirlines = AIRLINE_CHECKIN_SEO_PAGES.filter(
    (a) => a.region === airline.region && a.slug !== airline.slug,
  ).slice(0, 6);

  const airlineRoutes = routesForAirline(airline);
  const fareMessage = `Namaste Nepal Flight Hub, I want today's fare on ${airline.name} (${airline.code}).\nFrom:\nTo:\nDate:\nPassengers:`;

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
              href="/web-check-in"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/web-check-in');
              }}
            >
              Web Check-In
            </a>
            <span aria-hidden="true">/</span>
            <span>
              {airline.name} ({airline.code})
            </span>
          </nav>

          <div className="seo-airline-header-row">
            <AirlineLogo code={airline.code} name={airline.name} size="md" />
            <div>
              <h1 className="seo-hero-title" style={{ marginBottom: 4 }}>
                {airline.name} ({airline.code}) Online Web Check-In
              </h1>
              <p className="seo-hero-lead" style={{ marginBottom: 0 }}>
                Official check-in portal, timing rules &amp; 24/7 PNR/flight ticket assistance from
                Nepal Flight Hub Nepal.
              </p>
            </div>
          </div>

          <div className="seo-hero-actions" style={{ marginTop: 18 }}>
            <a
              href={airline.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary seo-hero-btn"
            >
              <span>Open Official {airline.name} Check-In</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="seo-hero-wa-btn"
              style={{ border: 'none', cursor: 'pointer', backgroundColor: '#0f766e' }}
              onClick={() => onOpenInquiry(`${airline.name} (${airline.code}) Ticket / PNR Help`)}
            >
              <Phone size={15} aria-hidden="true" />
              <span>Book / Manage {airline.name} Flight</span>
            </button>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-spec-grid">
          <div className="seo-spec-card">
            <span className="seo-spec-label">IATA Code</span>
            <span className="seo-spec-value">{airline.code}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Official Portal</span>
            <span className="seo-spec-value">{airline.domain}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Check-In Opens</span>
            <span className="seo-spec-value">{windowInfo.opens}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Bag Drop Cutoff</span>
            <span className="seo-spec-value">{windowInfo.closes}</span>
          </div>
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">
              How to Complete {airline.name} Online Check-In
            </h2>
            <ol className="seo-list">
              <li>
                Locate your <strong>6-character PNR / Booking Reference</strong> and passenger last
                name on your e-ticket.
              </li>
              <li>
                Open the official check-in link above (<strong>{airline.domain}</strong>){' '}
                {windowInfo.opens.toLowerCase()} departure.
              </li>
              <li>
                Verify passport/ID details, choose an available seat, and download or print your
                boarding pass.
              </li>
              <li>
                Arrive early at the airport bag-drop counter ({windowInfo.closes.toLowerCase()}).
              </li>
            </ol>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Book or Modify Your {airline.name} Ticket</h2>
            <p style={{ margin: '0 0 12px', fontSize: '0.93rem', color: '#334155' }}>
              Need help checking in, adding 40kg student baggage, finding your PNR, or rescheduling
              a {airline.name} flight from Nepal? Speak with a real travel expert 24/7.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={BRAND.phoneHref} className="btn-primary" style={{ padding: '0 16px', height: 42 }}>
                <Phone size={15} aria-hidden="true" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/9779857619999?text=${encodeURIComponent(
                  `Namaste Nepal Flight Hub, I need help with ${airline.name} (${airline.code}) flight booking or web check-in.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="seo-hero-wa-btn"
                style={{ height: 42 }}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">
              {airline.name} ({airline.code}) Airport &amp; Document Checklist
            </h2>
            <ul className="seo-list">
              <li>
                <strong>Valid ID / Passport:</strong> Carry the exact original passport (or original
                Nepali Citizenship Certificate where permitted for domestic Nepal and direct Nepal–India
                sectors) entered on your {airline.name} booking.
              </li>
              <li>
                <strong>Baggage Drop Timing:</strong> Completing online check-in on{' '}
                <strong>{airline.domain}</strong> saves counter time, but checked bags must still be
                dropped before cutoff ({windowInfo.closes.toLowerCase()}).
              </li>
              <li>
                <strong>Verify Your PNR Early:</strong> Entering your 6-character PNR inside Manage
                Booking lets you confirm meal requests, seat selection, and exact checked kg limits
                before leaving for Tribhuvan (KTM) or Pokhara (PKR) Airport.
              </li>
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">
              Common {airline.name} Check-In &amp; Reissue Questions
            </h2>
            <ul className="seo-list">
              <li>
                <strong>Can Nepal Flight Hub complete check-in for my family?</strong> Yes — send your
                PNR and passenger surname to {BRAND.phoneDisplay} on WhatsApp and our advisor will email
                or WhatsApp your PDF boarding pass.
              </li>
              <li>
                <strong>What if online check-in asks for visa verification at the desk?</strong> On
                international {airline.region} itineraries, airlines often verify visas physically at
                airport check-in before issuing final boarding passes.
              </li>
            </ul>
          </div>
        </div>

        {airlineRoutes.length > 0 && (
          <div className="seo-info-box" style={{ marginBottom: 24 }}>
            <h2 className="seo-box-heading">Book your next {airline.name} flight from Nepal</h2>
            <p style={{ margin: '0 0 12px', fontSize: '0.93rem', color: '#334155' }}>
              Fares, baggage and flight times on the routes where we book {airline.name}:
            </p>
            <div className="seo-airline-directory-grid">
              {airlineRoutes.map((r) => (
                <a
                  key={r.slug}
                  href={`/flights/${r.slug}`}
                  className="seo-airline-dir-card"
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent('checkin_route_click', { airline: airline.code, route: r.slug });
                    onNavigate(`/flights/${r.slug}`);
                  }}
                >
                  <span className="seo-airline-dir-name">
                    <strong>
                      {r.fromCity} to {r.toCity} flights
                    </strong>
                    <span>
                      {r.fromCode} → {r.toCode} · {r.flightDuration}
                    </span>
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
            <a
              href={whatsappLink(fareMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
              style={{ height: 42, marginTop: 14, display: 'inline-flex' }}
              onClick={() => trackEvent('whatsapp_click', { source: 'checkin_fare', airline: airline.code })}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Get today's {airline.name} fare on WhatsApp</span>
            </a>
          </div>
        )}

        {siblingAirlines.length > 0 && (
          <>
            <h2 className="seo-box-heading">More {airline.region} Airlines Web Check-In</h2>
            <div className="seo-airline-directory-grid">
              {siblingAirlines.map((item) => (
                <a
                  key={`${item.code}-${item.slug}`}
                  href={`/web-check-in/${item.slug}`}
                  className="seo-airline-dir-card"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/web-check-in/${item.slug}`);
                  }}
                >
                  <span className="seo-airline-dir-left">
                    <AirlineLogo code={item.code} name={item.name} size="sm" />
                    <span className="seo-airline-dir-name">
                      <strong>{item.name}</strong>
                      <span>
                        {item.code} · {item.domain}
                      </span>
                    </span>
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
