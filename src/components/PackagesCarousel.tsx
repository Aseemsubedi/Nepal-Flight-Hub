import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Star } from 'lucide-react';
import { VACATION_PACKAGES, type VacationPackage } from '../data/travelData';
import './PackagesCarousel.css';

interface PackagesCarouselProps {
  onSelectPackage: (pkg: VacationPackage) => void;
}

export function PackagesCarousel({ onSelectPackage }: PackagesCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 400);
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <section id="packages" className="packages-section">
      <div className="container">
        <div className="packages-header-row">
          <div>
            <span className="section-eyebrow">Curated Holidays</span>
            <h2 className="packages-title">
              Popular <span className="text-orange">Holiday Packages</span>
            </h2>
          </div>

          <div className="carousel-nav-btns" aria-label="Package carousel controls">
            <button
              type="button"
              className="carousel-arrow carousel-arrow-prev"
              aria-label="Previous holiday packages"
              onClick={() => scrollTrack('prev')}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="carousel-arrow carousel-arrow-next"
              aria-label="Next holiday packages"
              onClick={() => scrollTrack('next')}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="packages-scroller"
          role="region"
          aria-label="Popular holiday packages"
          tabIndex={0}
        >
          {VACATION_PACKAGES.map((pkg) => (
            <article key={pkg.id} className="package-card">
              <div className="package-img-wrap">
                <img src={pkg.image} alt={pkg.alt} loading="lazy" />
                <div className="package-img-gradient" aria-hidden="true" />
                <span className="package-rating-pill">
                  <Star size={12} fill="#fbbc05" color="#fbbc05" aria-hidden="true" />
                  <span>{pkg.stars}.0 Star Stay</span>
                </span>
              </div>

              <div className="package-card-body">
                <h3 className="package-name">{pkg.title}</h3>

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
                    <span>View Offer</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
