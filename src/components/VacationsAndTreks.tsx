import { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Mountain,
  Star,
} from 'lucide-react';
import {
  FEATURED_TREKS,
  VACATION_PACKAGES,
  type FeaturedTrek,
  type VacationPackage,
} from '../data/travelData';
import './VacationsAndTreks.css';

interface VacationsAndTreksProps {
  onSelectPackage: (pkg: VacationPackage) => void;
  onInquireTrek: (trek: FeaturedTrek) => void;
  onNavigate?: (path: string) => void;
}

export function VacationsAndTreks({
  onSelectPackage,
  onInquireTrek,
  onNavigate,
}: VacationsAndTreksProps) {
  const pkgScrollerRef = useRef<HTMLDivElement>(null);
  const trekScrollerRef = useRef<HTMLDivElement>(null);
  const [trekFilter, setTrekFilter] = useState<'All' | 'Easy' | 'Moderate' | 'Challenging'>('All');

  const scrollTrack = (el: HTMLDivElement | null, direction: 'prev' | 'next') => {
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 400);
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  const visibleTreks =
    trekFilter === 'All'
      ? FEATURED_TREKS
      : FEATURED_TREKS.filter((t) => t.difficulty === trekFilter);

  return (
    <section id="vacations" className="vacations-section" aria-label="Vacations and Nepal Treks">
      <div className="container">
        {/* Part 1: Curated Holiday Vacations */}
        <div className="vacations-header-row">
          <div>
            <span className="section-eyebrow">Curated Holidays &amp; Vacations</span>
            <h2 className="vacations-title">
              Popular <span className="text-orange">Vacation Packages</span>
            </h2>
            <p className="vacations-subtitle">
              Request full itineraries or a custom quote for any holiday package or tailor-made tour.{' '}
              {onNavigate && (
                <a
                  href="/vacations"
                  className="vacations-inline-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/vacations');
                  }}
                >
                  View all holiday guides →
                </a>
              )}
            </p>
          </div>

          <div className="carousel-nav-btns" aria-label="Vacation package controls">
            <button
              type="button"
              className="carousel-arrow carousel-arrow-prev"
              aria-label="Previous vacation packages"
              onClick={() => scrollTrack(pkgScrollerRef.current, 'prev')}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="carousel-arrow carousel-arrow-next"
              aria-label="Next vacation packages"
              onClick={() => scrollTrack(pkgScrollerRef.current, 'next')}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={pkgScrollerRef}
          className="packages-scroller"
          role="region"
          aria-label="Popular vacation packages"
          tabIndex={0}
        >
          {VACATION_PACKAGES.map((pkg) => (
            <article key={pkg.id} className="package-card">
              <div className="package-img-wrap">
                <img
                  src={pkg.image}
                  alt={pkg.alt}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                />
                <div className="package-img-gradient" aria-hidden="true" />
                <span className="package-rating-pill">
                  <Star size={12} fill="#fbbc05" color="#fbbc05" aria-hidden="true" />
                  <span>{pkg.stars}.0 Star Stay</span>
                </span>
              </div>

              <div className="package-card-body">
                <h3 className="package-name">
                  <a
                    href={`/vacations/${pkg.id}`}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(`/vacations/${pkg.id}`);
                      }
                    }}
                  >
                    {pkg.title}
                  </a>
                </h3>

                <p className="package-breakdown">
                  <MapPin size={14} className="package-pin" aria-hidden="true" />
                  <span>
                    {pkg.breakdown.map((seg, i) => (
                      <span key={i}>
                        <strong>{seg.highlight}</strong>
                        {seg.text}
                      </span>
                    ))}
                  </span>
                </p>

                <p className="package-highlight-line">{pkg.highlights[0]}</p>

                <div className="package-footer-row">
                  <div className="package-price-block">
                    <span className="package-price-label">Starts from</span>
                    <span className="package-price-value">{pkg.priceNpr}</span>
                    <span className="package-price-usd">{pkg.priceUsd} / person</span>
                  </div>

                  <button
                    type="button"
                    className="package-offer-btn"
                    onClick={() => onSelectPackage(pkg)}
                  >
                    <span>Request Itinerary / Quote</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: Nepal Section — Featured Treks */}
        <div id="nepal-treks" className="treks-subsection">
          <div className="treks-header-row">
            <div>
              <span className="section-eyebrow">Nepal · Parbat &amp; Annapurna Region</span>
              <h2 className="treks-title">
                Featured <span className="text-orange">Treks in Nepal</span>
              </h2>
              <p className="vacations-subtitle">
                Request full day-by-day itineraries or a quote — guided &amp; teahouse treks across Nepal.{' '}
                {onNavigate && (
                  <a
                    href="/treks"
                    className="vacations-inline-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/treks');
                    }}
                  >
                    View all trek itineraries →
                  </a>
                )}
              </p>
            </div>

            <div className="treks-controls-right">
              <div className="treks-filter-pills" role="tablist" aria-label="Filter treks by difficulty">
                {(['All', 'Easy', 'Moderate', 'Challenging'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    role="tab"
                    aria-selected={trekFilter === level}
                    className={`trek-filter-btn ${trekFilter === level ? 'is-active' : ''}`}
                    onClick={() => setTrekFilter(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>

              <div className="carousel-nav-btns" aria-label="Featured treks carousel controls">
                <button
                  type="button"
                  className="carousel-arrow carousel-arrow-prev"
                  aria-label="Previous treks"
                  onClick={() => scrollTrack(trekScrollerRef.current, 'prev')}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow carousel-arrow-next"
                  aria-label="Next treks"
                  onClick={() => scrollTrack(trekScrollerRef.current, 'next')}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={trekScrollerRef}
            className="treks-scroller"
            role="region"
            aria-label="Featured Nepal treks"
            tabIndex={0}
          >
            {visibleTreks.map((trek) => (
              <article key={trek.id} className="trek-card">
                <div className="trek-img-wrap">
                  <img
                    src={trek.image}
                    alt={trek.alt}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="trek-img-gradient" aria-hidden="true" />
                  <span className={`trek-diff-badge is-${trek.difficulty.toLowerCase()}`}>
                    {trek.difficulty} · {trek.days}
                  </span>
                  <span className="trek-elev-pill">
                    <Mountain size={12} aria-hidden="true" />
                    <span>{trek.elevation}</span>
                  </span>
                </div>

                <div className="trek-card-body">
                  <h3 className="trek-name">
                    <a
                      href={`/treks/${trek.id}`}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(`/treks/${trek.id}`);
                        }
                      }}
                    >
                      {trek.title}
                    </a>
                  </h3>
                  <p className="trek-subtitle">{trek.subtitle}</p>

                  <div className="trek-card-footer">
                    <span className="trek-price">{trek.price}</span>
                    <button
                      type="button"
                      className="trek-view-btn"
                      onClick={() => onInquireTrek(trek)}
                    >
                      <span>Request Itinerary / Quote</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
