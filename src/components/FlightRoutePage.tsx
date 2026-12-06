import { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import {
  FLIGHT_ROUTE_SEO_PAGES,
  getFlightRouteBySlug,
  type FlightRouteSeo,
} from '../data/seoRoutes';
import { OTA_VS_GDS_COMPARISON, getGdsRouteIntel } from '../data/gdsSupply';
import { BRAND, INTERNATIONAL_AIRLINES, NEPAL_DOMESTIC_AIRPORTS } from '../data/travelData';
import './SeoPages.css';

interface FlightRoutePageProps {
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}

export function FlightRoutePage({ slug, onNavigate, onOpenInquiry }: FlightRoutePageProps) {
  const route = slug ? getFlightRouteBySlug(slug) : undefined;
  const [hubFilter, setHubFilter] = useState<'all' | 'domestic' | 'international'>('all');

  if (route) {
    return (
      <SingleFlightRouteView
        route={route}
        onNavigate={onNavigate}
        onOpenInquiry={onOpenInquiry}
      />
    );
  }

  const domesticRoutes = FLIGHT_ROUTE_SEO_PAGES.filter((r) => r.category === 'Domestic Nepal');
  const intlRoutes = FLIGHT_ROUTE_SEO_PAGES.filter((r) => r.category === 'International');

  const showDomestic = hubFilter === 'all' || hubFilter === 'domestic';
  const showIntl = hubFilter === 'all' || hubFilter === 'international';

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
            <span>Flights</span>
          </nav>

          <h1 className="seo-hero-title">
            Domestic &amp; International Flight Routes from Nepal
          </h1>
          <p className="seo-hero-lead">
            Compare airlines, flight times, typical fare ranges, and 40kg student baggage options
            across {domesticRoutes.length} Nepal domestic routes and {intlRoutes.length}{' '}
            international sectors — backed by 24/7 human booking support at {BRAND.phoneDisplay}.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry('Live Flight Fare & Baggage Check')}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Check Today&apos;s Live Fare</span>
            </button>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Ticketing Desk</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-hub-filters" role="tablist" aria-label="Filter flight routes">
          <button
            type="button"
            role="tab"
            aria-selected={hubFilter === 'all'}
            className={`seo-hub-filter-btn ${hubFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => setHubFilter('all')}
          >
            All Routes ({FLIGHT_ROUTE_SEO_PAGES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={hubFilter === 'domestic'}
            className={`seo-hub-filter-btn ${hubFilter === 'domestic' ? 'is-active' : ''}`}
            onClick={() => setHubFilter('domestic')}
          >
            Domestic Nepal ({domesticRoutes.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={hubFilter === 'international'}
            className={`seo-hub-filter-btn ${hubFilter === 'international' ? 'is-active' : ''}`}
            onClick={() => setHubFilter('international')}
          >
            40kg Student &amp; International ({intlRoutes.length})
          </button>
        </div>

        {showDomestic && (
          <>
            <h2 className="seo-box-heading">Nepal Domestic Flight Routes</h2>
            <div className="seo-route-cards-grid">
              {domesticRoutes.map((item) => {
                const routeIntel = getGdsRouteIntel(item.slug);
                return (
                  <article key={item.slug} className="seo-route-card">
                    <span className="seo-route-badge">
                      {item.fromCode} → {item.toCode} · {item.flightDuration}
                    </span>
                    <h3>{item.h1}</h3>
                    <p>{item.airlines.join(', ')}</p>
                    {routeIntel && (
                      <div className="seo-route-price-line">{routeIntel.indicativeWindow}</div>
                    )}
                    <a
                      href={`/flights/${item.slug}`}
                      className="seo-route-card-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/flights/${item.slug}`);
                      }}
                    >
                      <span>View Airlines &amp; Baggage</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {showIntl && (
          <>
            <h2 className="seo-box-heading">International &amp; 40kg Student Baggage Routes</h2>
            <div className="seo-route-cards-grid">
              {intlRoutes.map((item) => {
                const routeIntel = getGdsRouteIntel(item.slug);
                return (
                  <article key={item.slug} className="seo-route-card">
                    <span className="seo-route-badge">
                      {item.fromCode} → {item.toCode} · {item.flightDuration}
                    </span>
                    <h3>{item.h1}</h3>
                    <p>{item.airlines.slice(0, 3).join(', ')}</p>
                    {routeIntel && (
                      <div className="seo-route-price-line">{routeIntel.indicativeWindow}</div>
                    )}
                    <a
                      href={`/flights/${item.slug}`}
                      className="seo-route-card-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/flights/${item.slug}`);
                      }}
                    >
                      <span>Compare Airlines &amp; Baggage</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </>
        )}

        <section
          className="seo-gds-section"
          aria-label="Why book with Nepal Flight Hub vs automated booking sites"
        >
          <div className="seo-gds-header">
            <h2 className="seo-box-heading" style={{ margin: 0 }}>
              Why Book with Nepal Flight Hub vs. Automated Booking Sites
            </h2>
            <span className="seo-gds-live-pill">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Zero Hidden Checkout Fees</span>
            </span>
          </div>

          <div className="seo-table-wrap">
            <table className="seo-gds-table">
              <thead>
                <tr>
                  <th>What Matters to Flyers</th>
                  <th>Nepal Flight Hub (Human Travel Desk)</th>
                  <th>Automated Ticket Portals</th>
                </tr>
              </thead>
              <tbody>
                {OTA_VS_GDS_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="seo-gds-carrier-cell" data-label="Topic">
                      {row.feature}
                    </td>
                    <td data-label="Nepal Flight Hub">
                      <CheckCircle2
                        size={14}
                        aria-hidden="true"
                        style={{ color: '#0f766e', verticalAlign: 'middle', marginRight: 6 }}
                      />
                      {row.nepalFlightHub}
                    </td>
                    <td data-label="Automated Portals">{row.typicalOta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="seo-gds-footnote">
            *Typical fare ranges include estimated base fare and standard taxes and depend on live
            airline seat availability at booking.
          </p>
        </section>

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">
              All {NEPAL_DOMESTIC_AIRPORTS.length} Nepal Domestic Sectors We Ticket
            </h2>
            <div className="seo-airport-chips">
              {NEPAL_DOMESTIC_AIRPORTS.map((airport) => (
                <span key={airport.code} className="seo-airport-chip">
                  {airport.label}
                </span>
              ))}
            </div>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Major International Partner Carriers</h2>
            <div className="seo-airport-chips">
              {INTERNATIONAL_AIRLINES.slice(1, 16).map((carrier) => (
                <span key={carrier} className="seo-airport-chip">
                  {carrier}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function SingleFlightRouteView({
  route,
  onNavigate,
  onOpenInquiry,
}: {
  route: FlightRouteSeo;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}) {
  const routeIntel = getGdsRouteIntel(route.slug);
  const related = route.relatedSlugs
    .map((s) => getFlightRouteBySlug(s))
    .filter((item): item is FlightRouteSeo => Boolean(item));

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
              href="/flights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/flights');
              }}
            >
              Flights
            </a>
            <span aria-hidden="true">/</span>
            <span>{route.h1}</span>
          </nav>

          <h1 className="seo-hero-title">{route.h1}</h1>
          <p className="seo-hero-lead">{route.metaDescription}</p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry(`${route.h1} — Live Fare Check`)}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Check Today&apos;s Live Fare ({BRAND.phoneDisplay})</span>
            </button>
            <a
              href={`https://wa.me/9779857619999?text=${encodeURIComponent(
                `Namaste Nepal Flight Hub, please check live flight availability & baggage options for ${route.h1}.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Fare Quote</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-spec-grid">
          <div className="seo-spec-card">
            <span className="seo-spec-label">Flight Time</span>
            <span className="seo-spec-value">{route.flightDuration}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Schedule Frequency</span>
            <span className="seo-spec-value">{route.frequency}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Airlines Operating</span>
            <span className="seo-spec-value">{route.airlines.join(', ')}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Typical Fare Band</span>
            <span className="seo-spec-value">
              {routeIntel ? routeIntel.indicativeWindow : route.baggageAllowance}
            </span>
          </div>
        </div>

        {routeIntel && (
          <>
            <section
              className="seo-gds-section"
              aria-label="Airlines, Flight Time, Baggage and Fare Comparison"
            >
              <div className="seo-gds-header">
                <h2 className="seo-box-heading" style={{ margin: 0 }}>
                  Airlines, Flight Time, Baggage &amp; Typical Fare Range
                </h2>
                <span className="seo-gds-live-pill">
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>Live Seat &amp; Baggage Check</span>
                </span>
              </div>

              <div className="seo-table-wrap">
                <table className="seo-gds-table">
                  <thead>
                    <tr>
                      <th>Airline</th>
                      <th>Route &amp; Flight Time</th>
                      <th>Checked Baggage</th>
                      <th>Typical Fare Range*</th>
                      <th>Traveler Benefit</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routeIntel.carriers.map((row) => (
                      <tr key={row.carrier}>
                        <td className="seo-gds-carrier-cell" data-label="Airline">
                          {row.carrier}
                        </td>
                        <td data-label="Route & Flight Time">{row.routing}</td>
                        <td data-label="Checked Baggage">{row.baggage}</td>
                        <td className="seo-gds-price-cell" data-label="Typical Fare Range">
                          {row.indicativeRange}
                        </td>
                        <td data-label="Traveler Benefit">{row.gdsPerk}</td>
                        <td className="seo-gds-action-cell" data-label="Action">
                          <button
                            type="button"
                            className="seo-gds-cta"
                            onClick={() =>
                              onOpenInquiry(
                                `${route.fromCode} → ${route.toCode} · ${row.carrier} (${row.baggage})`,
                              )
                            }
                          >
                            Check Live Fare
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="seo-gds-footnote">
                *Estimated total ranges (taxes included) are shown for quick route comparison;
                actual live ticket prices depend on seat availability at booking and are confirmed
                before payment via eSewa, Khalti, ConnectIPS, bank transfer, or Wise.
              </p>
            </section>

            <section className="seo-loophole-banner" aria-label="Travel Desk Advantage on This Route">
              <h2>
                How Nepal Flight Hub Helps You Save on {route.fromCode} → {route.toCode}
              </h2>
              <p>
                <strong>{routeIntel.otaLoopholeTitle}:</strong> {routeIntel.otaLoopholeCopy}
              </p>
            </section>
          </>
        )}

        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">Route Highlights &amp; Nepal Flight Hub Advantage</h2>
            <ul className="seo-list">
              {route.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">Booking &amp; Travel Desk Tips</h2>
            <ul className="seo-list">
              {route.bookingTips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {route.faqs.length > 0 && (
          <>
            <h2 className="seo-box-heading">
              Frequently Asked Questions — {route.fromCity} to {route.toCity}
            </h2>
            <div className="seo-faq-stack">
              {route.faqs.map((faq) => (
                <article key={faq.question} className="seo-faq-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </>
        )}

        {related.length > 0 && (
          <>
            <h2 className="seo-box-heading">Related Flight Routes</h2>
            <div className="seo-route-cards-grid">
              {related.map((item) => (
                <article key={item.slug} className="seo-route-card">
                  <span className="seo-route-badge">
                    {item.fromCode} → {item.toCode}
                  </span>
                  <h3>{item.h1}</h3>
                  <p>
                    {item.flightDuration} · {item.airlines.slice(0, 2).join(', ')}
                  </p>
                  <a
                    href={`/flights/${item.slug}`}
                    className="seo-route-card-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/flights/${item.slug}`);
                    }}
                  >
                    <span>Explore {item.toCity} Flights</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
