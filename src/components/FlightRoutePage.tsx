import { PriceMatchNote } from './PriceMatchNote';
import { PaymentLogosInline } from './BrandBadges';
import { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import {
  FLIGHT_ROUTE_SEO_PAGES,
  getFlightRouteBySlug,
  type FlightRouteSeo,
} from '../data/seoRoutes';
import { OTA_VS_GDS_COMPARISON, getGdsRouteIntel } from '../data/gdsSupply';
import { BRAND, INTERNATIONAL_AIRLINES, NEPAL_DOMESTIC_AIRPORTS } from '../data/travelData';
import {
  AUD_TO_NPR,
  FARES_CHECKED_ON,
  fareEquivalent,
  farePriceLine,
  formatMoney,
  getRouteFare,
} from '../data/routeFares';
import { isAustraliaRoute } from '../data/routeExpansion';
import { routeWhatsappMessage, trackEvent, whatsappLink } from '../services/tracking';
import { FareRequestForm } from './FareRequestForm';
import { nepaliPathFor } from '../data/nepaliPages';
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
            Air Tickets from Nepal: International &amp; Domestic Routes
          </h1>
          <p className="seo-hero-lead">
            Dated fares, airlines and baggage for {domesticRoutes.length} Nepal domestic routes and{' '}
            {intlRoutes.length} international routes from Nepal: student routes to Australia, Japan and
            the UK, and work routes to the Gulf, Malaysia and Korea. Send your dates on WhatsApp and a
            real agent replies with today’s fare.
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
            International from Nepal ({intlRoutes.length})
          </button>
        </div>

        {showIntl &&
          [
            {
              title: 'Air tickets from Nepal to abroad: students, workers and visitors',
              items: intlRoutes
                .filter((r) => r.fromCode === 'KTM')
                .sort((x, y) => OUTBOUND_ORDER(x.slug) - OUTBOUND_ORDER(y.slug)),
            },
            {
              title: 'Flying home to Nepal (Australia, Gulf, Malaysia, Korea, Japan)',
              items: intlRoutes.filter((r) => r.fromCode !== 'KTM'),
            },
          ].slice(0, 1).map((group) => (
            <div key={group.title}>
              <h2 className="seo-box-heading">{group.title}</h2>
              <div className="seo-route-cards-grid">
                {group.items.map((item) => {
                  const fare = getRouteFare(item.slug);
                  const routeIntel = getGdsRouteIntel(item.slug);
                  return (
                    <article key={item.slug} className="seo-route-card">
                      <span className="seo-route-badge">
                        {item.fromCode} → {item.toCode} · {item.flightDuration}
                      </span>
                      <h3>{item.h1}</h3>
                      <p>{item.airlines.slice(0, 3).join(', ')}</p>
                      {fare ? (
                        <div className="seo-route-price-line">
                          {farePriceLine(fare)} · checked {FARES_CHECKED_ON}
                        </div>
                      ) : (
                        routeIntel && (
                          <div className="seo-route-price-line">{routeIntel.indicativeWindow}</div>
                        )
                      )}
                      <a
                        href={`/flights/${item.slug}`}
                        className="seo-route-card-link"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/flights/${item.slug}`);
                        }}
                      >
                        <span>Fares, airlines &amp; baggage</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}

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
                    {getRouteFare(item.slug) ? (
                      <div className="seo-route-price-line">
                        {farePriceLine(getRouteFare(item.slug)!)} (Nepali citizen) · checked{' '}
                        {FARES_CHECKED_ON}
                      </div>
                    ) : (
                      routeIntel && (
                        <div className="seo-route-price-line">{routeIntel.indicativeWindow}</div>
                      )
                    )}
                    <a
                      href={`/flights/${item.slug}`}
                      className="seo-route-card-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/flights/${item.slug}`);
                      }}
                    >
                      <span>Fares, airlines &amp; baggage</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {showIntl &&
          [
            {
              title: 'Air tickets from Nepal to abroad: students, workers and visitors',
              items: intlRoutes
                .filter((r) => r.fromCode === 'KTM')
                .sort((x, y) => OUTBOUND_ORDER(x.slug) - OUTBOUND_ORDER(y.slug)),
            },
            {
              title: 'Flying home to Nepal (Australia, Gulf, Malaysia, Korea, Japan)',
              items: intlRoutes.filter((r) => r.fromCode !== 'KTM'),
            },
          ].slice(1).map((group) => (
            <div key={group.title}>
              <h2 className="seo-box-heading">{group.title}</h2>
              <div className="seo-route-cards-grid">
                {group.items.map((item) => {
                  const fare = getRouteFare(item.slug);
                  const routeIntel = getGdsRouteIntel(item.slug);
                  return (
                    <article key={item.slug} className="seo-route-card">
                      <span className="seo-route-badge">
                        {item.fromCode} → {item.toCode} · {item.flightDuration}
                      </span>
                      <h3>{item.h1}</h3>
                      <p>{item.airlines.slice(0, 3).join(', ')}</p>
                      {fare ? (
                        <div className="seo-route-price-line">
                          {farePriceLine(fare)} · checked {FARES_CHECKED_ON}
                        </div>
                      ) : (
                        routeIntel && (
                          <div className="seo-route-price-line">{routeIntel.indicativeWindow}</div>
                        )
                      )}
                      <a
                        href={`/flights/${item.slug}`}
                        className="seo-route-card-link"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/flights/${item.slug}`);
                        }}
                      >
                        <span>Fares, airlines &amp; baggage</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}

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
            *Typical fare ranges, checked {FARES_CHECKED_ON}, include estimated base fare and standard
            taxes and depend on live airline seat availability at booking.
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

const OUTBOUND_PRIORITY = [
  'kathmandu-to-sydney',
  'kathmandu-to-melbourne',
  'kathmandu-to-brisbane',
  'kathmandu-to-perth',
  'kathmandu-to-adelaide',
  'kathmandu-to-dubai',
  'kathmandu-to-doha',
  'kathmandu-to-kuala-lumpur',
  'kathmandu-to-riyadh',
  'kathmandu-to-kuwait',
  'kathmandu-to-seoul',
  'kathmandu-to-tokyo',
  'kathmandu-to-delhi',
  'kathmandu-to-london',
  'kathmandu-to-toronto',
];

function OUTBOUND_ORDER(slug: string): number {
  const i = OUTBOUND_PRIORITY.indexOf(slug);
  return i === -1 ? 100 : i;
}

function routeNeighbours(route: FlightRouteSeo): FlightRouteSeo[] {
  const reverseSlug = route.slug.includes('-to-')
    ? route.slug.split('-to-').reverse().join('-to-')
    : '';
  const picked: FlightRouteSeo[] = [];
  const add = (r?: FlightRouteSeo) => {
    if (r && r.slug !== route.slug && !picked.some((p) => p.slug === r.slug)) picked.push(r);
  };
  add(getFlightRouteBySlug(reverseSlug));
  route.relatedSlugs.forEach((s) => add(getFlightRouteBySlug(s)));
  const same = (r: FlightRouteSeo) => r.category === route.category;
  FLIGHT_ROUTE_SEO_PAGES.filter((r) => same(r) && r.fromCode === route.fromCode).forEach(add);
  FLIGHT_ROUTE_SEO_PAGES.filter((r) => same(r) && r.toCode === route.toCode).forEach(add);
  FLIGHT_ROUTE_SEO_PAGES.filter((r) => r.fromCode === route.fromCode || r.toCode === route.toCode).forEach(add);
  return picked.slice(0, 9);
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
  const fare = getRouteFare(route.slug);
  const related = routeNeighbours(route);
  const fromName = route.fromCity.split(/ \(| \/|,/)[0];
  const toName = route.toCity.split(/ \(| \/|,/)[0];
  const routeName = `${fromName} to ${toName}`;
  const waHref = whatsappLink(routeWhatsappMessage(fromName, toName));
  const fareRows =
    fare && fare.rows.length > 0
      ? fare.rows
      : fare
        ? route.airlines.map((a) => ({
            airline: a,
            via: 'Nonstop',
            duration: route.flightDuration.replace(/ nonstop$/i, ''),
            baggage: route.baggageAllowance,
            from: undefined as number | undefined,
          }))
        : [];
  const headlineAmount = fare?.bandLow ?? fare?.returnFrom ?? fare?.oneWayFrom;
  const headlineEquivalent =
    fare && headlineAmount ? fareEquivalent(headlineAmount, fare.currency) : undefined;

  const onWa = (placement: string) => trackEvent('whatsapp_click', { route: route.slug, placement });
  const onCall = (placement: string) => trackEvent('call_click', { route: route.slug, placement });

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

          {fare && (
            <p className="route-price-line">
              <span>{fare.bandLow ? 'Nepali citizen fare' : 'Indicative fare'}</span>
              <strong>
                {farePriceLine(fare)}
                {fare.bandHigh ? ` – ${formatMoney(fare.bandHigh, fare.currency)}` : ''}
              </strong>
              {headlineEquivalent && <span>({headlineEquivalent})</span>}
              <small>Checked {FARES_CHECKED_ON} · confirm today’s fare on WhatsApp</small>
            </p>
          )}

          <p className="seo-hero-lead">{route.metaDescription}</p>
          {nepaliPathFor(route.slug) && (
            <p className="seo-hero-lead" style={{ marginTop: -10 }}>
              <a
                href={nepaliPathFor(route.slug)}
                lang="ne"
                style={{ color: '#ffd9c7' }}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(nepaliPathFor(route.slug)!);
                }}
              >
                नेपालीमा पढ्नुहोस् →
              </a>
            </p>
          )}

          <div className="seo-hero-actions">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
              onClick={() => onWa('hero')}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp: {routeName} fare</span>
            </a>
            <a href={BRAND.phoneHref} className="seo-hero-call-btn" onClick={() => onCall('hero')}>
              <Phone size={16} aria-hidden="true" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry(`${route.h1} — Fare Check`)}
            >
              <span>Request a callback</span>
            </button>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        {fare && (
          <section className="seo-gds-section" aria-labelledby="route-fares-heading">
            <div className="seo-gds-header">
              <h2 id="route-fares-heading" className="seo-box-heading" style={{ margin: 0 }}>
                {routeName}: airlines, baggage and fares
              </h2>
              <span className="seo-gds-live-pill">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Fares checked {FARES_CHECKED_ON}</span>
              </span>
            </div>

            <div className="seo-table-wrap">
              <table className="seo-gds-table">
                <thead>
                  <tr>
                    <th>Airline</th>
                    <th>Stops</th>
                    <th>Journey time</th>
                    <th>Checked baggage</th>
                    <th>Lowest seen*</th>
                    <th>Ask</th>
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map((row) => (
                    <tr key={row.airline}>
                      <td className="seo-gds-carrier-cell" data-label="Airline">
                        {row.airline}
                      </td>
                      <td data-label="Stops">{row.via}</td>
                      <td data-label="Journey time">{row.duration}</td>
                      <td data-label="Checked baggage">{row.baggage}</td>
                      <td className="seo-gds-price-cell" data-label="Lowest seen">
                        {row.from
                          ? `${formatMoney(row.from, fare.currency)}${
                              fareEquivalent(row.from, fare.currency)
                                ? ` (${fareEquivalent(row.from, fare.currency)})`
                                : ''
                            }`
                          : fare.bandLow
                            ? `${formatMoney(fare.bandLow, fare.currency)}${
                                fare.bandHigh ? ` – ${formatMoney(fare.bandHigh, fare.currency)}` : ''
                              }`
                            : 'Ask us'}
                      </td>
                      <td className="seo-gds-action-cell" data-label="Ask">
                        <a
                          className="seo-gds-cta"
                          href={whatsappLink(
                            `Hi Nepal Flight Hub, I want a fare for ${routeName} on ${row.airline}.\nTravel date: \nPassengers: `,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => onWa('fare_table')}
                        >
                          WhatsApp
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="route-months">
              <div>
                <span>Cheapest months</span>
                {fare.cheapestMonths}
              </div>
              <div>
                <span>Busiest and dearest</span>
                {fare.peakMonths}
              </div>
              <div>
                <span>When to book</span>
                {fare.bookAhead}
              </div>
            </div>

            <PaymentLogosInline note="Pay in Nepal by" />
            <PriceMatchNote route={route.slug} />
            <p className="seo-gds-footnote">
              *Indicative fares checked {FARES_CHECKED_ON}, not a quote. {fare.source}
              {fare.currency === 'AUD' || (fare.currency === 'NPR' && (fare.oneWayFrom ?? 0) > 40000)
                ? ` AUD/NPR conversions use about 1 AUD = ${AUD_TO_NPR} NPR.`
                : ''}
            </p>
          </section>
        )}

        <div className="seo-spec-grid">
          <div className="seo-spec-card">
            <span className="seo-spec-label">Flight time</span>
            <span className="seo-spec-value">{route.flightDuration}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Frequency</span>
            <span className="seo-spec-value">{route.frequency}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Airlines</span>
            <span className="seo-spec-value">{route.airlines.join(', ')}</span>
          </div>
          <div className="seo-spec-card">
            <span className="seo-spec-label">Baggage</span>
            <span className="seo-spec-value">{route.baggageAllowance}</span>
          </div>
        </div>

        {routeIntel && (
          <>
            {!fare && (
              <section
                className="seo-gds-section"
                aria-label="Airlines, Flight Time, Baggage and Fare Comparison"
              >
                <div className="seo-gds-header">
                  <h2 className="seo-box-heading" style={{ margin: 0 }}>
                    {routeName}: airlines, baggage and typical fares
                  </h2>
                  <span className="seo-gds-live-pill">
                    <ShieldCheck size={14} aria-hidden="true" />
                    <span>Live seat and baggage check</span>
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
                            <a
                              className="seo-gds-cta"
                              href={whatsappLink(
                                `Hi Nepal Flight Hub, I want a fare for ${routeName} on ${row.carrier}.\nTravel date: \nPassengers: `,
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => onWa('fare_table')}
                            >
                              WhatsApp
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="seo-gds-footnote">
                  *Indicative ranges (taxes included) for quick comparison, last reviewed{' '}
                  {FARES_CHECKED_ON}. Live prices depend on seat availability and are confirmed
                  before payment.
                </p>
              </section>
            )}

            <section className="seo-loophole-banner" aria-label="Travel Desk Advantage on This Route">
              <h2>How we help you save on {routeName}</h2>
              <p>
                <strong>{routeIntel.otaLoopholeTitle}:</strong> {routeIntel.otaLoopholeCopy}
              </p>
            </section>
          </>
        )}

            {route.extraSections?.map((sec) => (
          <section key={sec.heading} className="seo-info-box" style={{ margin: '24px 0' }}>
            <h2 className="seo-box-heading">{sec.heading}</h2>
            {sec.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {sec.table && (
              <div className="seo-table-wrap">
                <table className="seo-gds-table landing-table">
                  <thead>
                    <tr>
                      {sec.table.head.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((r) => (
                      <tr key={r.join('|')}>
                        {r.map((c, i) => (
                          <td key={i} data-label={sec.table!.head[i]}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {sec.bullets && (
              <ul className="seo-list">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {sec.note && <p className="seo-gds-footnote">{sec.note}</p>}
          </section>
        ))}


        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">Why book {routeName} with us</h2>
            <ul className="seo-list">
              {route.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">{routeName} booking tips</h2>
            <ul className="seo-list">
              {route.bookingTips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <FareRequestForm
          defaultFrom={fromName}
          defaultTo={toName}
          routeLabel={route.slug}
          heading={`Get today’s ${routeName} fare on WhatsApp`}
        />

        {route.faqs.length > 0 && (
          <>
            <h2 className="seo-box-heading">
              {routeName} flights: frequently asked questions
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

        {route.nepali && (
          <section className="route-nepali" lang="ne">
            <h2>{route.nepali.heading}</h2>
            {route.nepali.faqs.map((f) => (
              <div key={f.question}>
                <h3>{f.question}</h3>
                <p>{f.answer}</p>
              </div>
            ))}
          </section>
        )}

        <section className="seo-info-box is-tint" style={{ margin: '24px 0' }}>
          <h2 className="seo-box-heading">Helpful guides</h2>
          <ul className="seo-list">
            {(route.category === 'Domestic Nepal'
              ? [
                  ['/guides/buddha-air-vs-yeti-vs-shree-airlines', 'Buddha Air vs Yeti vs Shree: which airline to fly'],
                  ['/domestic-flights-nepal-for-tourists', 'Visiting Nepal? Domestic flights for tourists and trekkers'],
                  ['/nepal-trekking-flights', 'Trekking flights in USD (with GBP, EUR, AUD estimates)'],
                  ['/nepal-domestic-flights-for-indians', 'Indian citizens: Nepali fare in INR'],
                  ['/guides/nepal-domestic-flight-ticket-price', 'Nepal domestic flight ticket prices 2026 (all routes)'],
                  ['/guides/lukla-flight-delays-and-ramechhap-guide', 'Lukla flights: delays and Ramechhap'],
                  ['/guides/kathmandu-airport-international-departure-guide', 'Connecting at Kathmandu airport'],
                ]
              : isAustraliaRoute(route.slug)
                ? [
                    ['/guides/cheapest-time-to-fly-australia-to-nepal', 'Cheapest time to fly Australia to Nepal'],
                    ['/guides/dashain-tihar-2027-flights', 'Dashain and Tihar 2027: when to book'],
                    ['/student-flights-nepal-to-australia', 'Student flights and baggage to Australia'],
                    ['/pay-from-australia', 'How to pay from Australia'],
                  ]
                : [
                    ...(/seoul/.test(route.slug)
                      ? [['/guides/eps-korea-flight-ticket-guide', 'EPS Korea flight ticket: how it works']]
                      : /kuala-lumpur/.test(route.slug)
                        ? [['/guides/malaysia-work-flight-guide-nepal', 'Malaysia work flight: ticket, MDAC and KLIA']]
                        : /tokyo/.test(route.slug)
                          ? [['/guides/japan-student-flights-from-nepal', 'Japan student flights: intakes and baggage']]
                          : []),
                    ['/guides/cheapest-month-to-fly-from-nepal', 'Cheapest month to fly from Nepal'],
                    ['/guides/foreign-employment-flight-checklist-nepal', 'Foreign employment flight checklist'],
                    ['/guides/dashain-tihar-2027-flights', 'Dashain and Tihar 2027: when to book'],
                    ['/guides/transit-visa-rules-for-nepali-passports', 'Transit visa rules for Nepali passports'],
                  ]
            ).map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(href);
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {related.length > 0 && (
          <>
            <h2 className="seo-box-heading">Return flight and nearby routes</h2>
            <div className="seo-route-cards-grid">
              {related.map((item) => {
                const itemFare = getRouteFare(item.slug);
                return (
                  <article key={item.slug} className="seo-route-card">
                    <span className="seo-route-badge">
                      {item.fromCode} → {item.toCode}
                    </span>
                    <h3>{item.h1}</h3>
                    <p>
                      {item.flightDuration}
                      {itemFare ? ` · ${farePriceLine(itemFare)}` : ''}
                    </p>
                    <a
                      href={`/flights/${item.slug}`}
                      className="seo-route-card-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/flights/${item.slug}`);
                      }}
                    >
                      <span>
                        {item.fromCity.split(/ \(| \/|,/)[0]} to {item.toCity.split(/ \(| \/|,/)[0]} flights
                      </span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="route-sticky-bar">
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="is-wa" onClick={() => onWa('sticky')}>
          <MessageCircle size={16} aria-hidden="true" />
          <span>WhatsApp for fare</span>
        </a>
        <a href={BRAND.phoneHref} className="is-call" onClick={() => onCall('sticky')}>
          <Phone size={16} aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </main>
  );
}
