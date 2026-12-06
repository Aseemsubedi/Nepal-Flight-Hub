import { useState } from 'react';
import { ArrowRight, Calendar, Clock, Phone, Plane, ShieldCheck, Star } from 'lucide-react';
import { BRAND, FLIGHT_FARES, type FlightFare } from '../data/travelData';
import { getGdsRouteIntel } from '../data/gdsSupply';
import './FlightFares.css';

interface FlightFaresProps {
  onSelectFare: (fare: FlightFare) => void;
  onNavigate?: (path: string) => void;
}

const FARE_ID_TO_SLUG: Record<string, string> = {
  'ktm-pkr': 'kathmandu-to-pokhara',
  'ktm-bwa': 'kathmandu-to-bhairahawa',
  'ktm-bir': 'kathmandu-to-biratnagar',
  'ktm-lua': 'kathmandu-to-lukla',
  'pkr-jmo': 'pokhara-to-jomsom',
  'ktm-mtn': 'everest-mountain-flight',
  'ktm-dxb': 'kathmandu-to-dubai',
  'ktm-doh': 'kathmandu-to-doha',
  'ktm-kul': 'kathmandu-to-kuala-lumpur',
  'ktm-syd': 'kathmandu-to-sydney',
  'ktm-lhr': 'kathmandu-to-london',
};

export function FlightFares({ onSelectFare, onNavigate }: FlightFaresProps) {
  const [filter, setFilter] = useState<'all' | 'domestic' | 'international'>('all');

  const domesticCount = FLIGHT_FARES.filter((f) => f.category === 'domestic').length;
  const intlCount = FLIGHT_FARES.filter((f) => f.category === 'international').length;

  const visibleFares =
    filter === 'all' ? FLIGHT_FARES : FLIGHT_FARES.filter((f) => f.category === filter);

  return (
    <section id="fares" className="fares-section" aria-label="Popular Flight Routes">
      <div className="container">
        <div className="fares-header">
          <h2 className="fares-heading">
            <span className="text-orange">Nepal Flight Hub</span> — Popular Flight Routes*
          </h2>
          <p className="fares-subheading">
            Compare daily Nepal domestic flights and global routes with 40kg student baggage — open
            any corridor for airline details or request today&apos;s live fare.{' '}
            {onNavigate && (
              <a
                href="/flights"
                style={{ color: '#c2410c', fontWeight: 700, textDecoration: 'none' }}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/flights');
                }}
              >
                Explore all 21 flight routes →
              </a>
            )}
          </p>

          <div className="fares-filter-bar" role="tablist" aria-label="Filter flight routes">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`fares-filter-btn ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              <span>All Routes</span>
              <span className="filter-count">{FLIGHT_FARES.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'domestic'}
              className={`fares-filter-btn ${filter === 'domestic' ? 'is-active' : ''}`}
              onClick={() => setFilter('domestic')}
            >
              <span>Domestic (Nepal)</span>
              <span className="filter-count">{domesticCount}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'international'}
              className={`fares-filter-btn ${filter === 'international' ? 'is-active' : ''}`}
              onClick={() => setFilter('international')}
            >
              <span>40kg Student &amp; Intl</span>
              <span className="filter-count">{intlCount}</span>
            </button>
          </div>
        </div>

        <div id="flights" className="fares-grid">
          {visibleFares.map((fare) => {
            const slug = FARE_ID_TO_SLUG[fare.id];
            const routePath = slug ? `/flights/${slug}` : '/flights';
            const gds = slug ? getGdsRouteIntel(slug) : undefined;

            return (
              <article key={fare.id} className="fare-card">
                <div className="fare-card-top">
                  <span className="fare-date-pill">
                    <Calendar size={12} aria-hidden="true" />
                    <span>{fare.date}</span>
                  </span>

                  <div className="fare-badges">
                    <span
                      className={`fare-scope-badge ${
                        fare.category === 'domestic' ? 'is-domestic' : 'is-intl'
                      }`}
                    >
                      {fare.category === 'domestic' ? 'Nepal Domestic' : 'International'}
                    </span>
                    <span className="fare-trip-pill">{fare.tripType}</span>
                  </div>
                </div>

                <div className="fare-route-board">
                  <div className="fare-airport fare-airport-from">
                    <span className="airport-code">{fare.fromCode}</span>
                    <span className="airport-city">{fare.fromCity}</span>
                  </div>

                  <div className="fare-path" aria-hidden="true">
                    <span className="fare-duration">{fare.duration}</span>
                    <div className="fare-track">
                      <span className="fare-dot" />
                      <span className="fare-line" />
                      <Plane size={15} className="fare-plane-icon" />
                      <span className="fare-line" />
                      <span className="fare-dot" />
                    </div>
                  </div>

                  <div className="fare-airport fare-airport-to">
                    <span className="airport-code">{fare.toCode}</span>
                    <span className="airport-city">{fare.toCity}</span>
                  </div>
                </div>

                {gds && (
                  <div
                    style={{
                      fontSize: '0.79rem',
                      fontWeight: 700,
                      color: '#0f766e',
                      backgroundColor: '#f0fdf9',
                      border: '1px solid #cceee3',
                      borderRadius: 6,
                      padding: '5px 9px',
                    }}
                  >
                    {gds.indicativeWindow}
                  </div>
                )}

                <div className="fare-card-footer">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <span className="fare-airlines-hint">{fare.airlinesHint}</span>
                    <a
                      href={routePath}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        color: '#063970',
                        textDecoration: 'none',
                      }}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(routePath);
                        }
                      }}
                    >
                      <span>Airlines &amp; Baggage</span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </a>
                  </div>

                  <button
                    type="button"
                    className="fare-cta-btn"
                    onClick={() => onSelectFare(fare)}
                  >
                    <Phone size={13} aria-hidden="true" />
                    <span>Check Live Fare</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="fares-disclaimer">
          Please note: *Estimated fare ranges include base fare and standard airport taxes in NPR,
          USD, or AUD. Student 40kg–46kg baggage, transit-safe routing, and final prices are
          confirmed live before payment — zero hidden charges.
        </p>

        <div className="urgency-callout">
          <div className="urgency-icon-badge" aria-hidden="true">
            <Clock size={22} />
          </div>
          <div className="callout-banner-copy">
            <p className="callout-banner-headline">
              Skip confusing booking apps — speak with real human travel experts on{' '}
              {BRAND.phoneDisplay} 24/7 for 40kg student baggage, Wise/abroad payment &amp; urgent
              flight changes.
            </p>
            <p className="callout-banner-meta">
              <Star size={13} fill="#f24e17" color="#f24e17" aria-hidden="true" />{' '}
              <strong>24/7 Live Airline Fare Desk</strong> ·{' '}
              <ShieldCheck size={14} color="#0f766e" aria-hidden="true" />{' '}
              <span>{BRAND.shortAddress}</span>
            </p>
          </div>
          <a href={BRAND.phoneHref} className="btn-primary callout-banner-btn">
            <Phone size={16} aria-hidden="true" />
            <span>Call {BRAND.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
