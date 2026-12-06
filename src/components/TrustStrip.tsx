import { Star } from 'lucide-react';
import { BRAND } from '../data/travelData';
import './TrustStrip.css';

export function TrustStrip() {
  return (
    <section className="reasons-section" aria-label="Reasons to book with Nepal Flight Hub">
      <div className="container">
        <div className="trust-micro-line">
          <span className="trust-micro-rating">
            <Star size={14} fill="#f24e17" color="#f24e17" aria-hidden="true" />
            <strong>4.9</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>No AI bots — Real Humans 24/7</span>
          <span aria-hidden="true">·</span>
          <a href={BRAND.phoneHref} className="trust-micro-phone">
            {BRAND.phoneDisplay}
          </a>
          <span aria-hidden="true">·</span>
          <span>{BRAND.shortAddress}</span>
        </div>

        <h2 className="reasons-heading">
          Reasons to book with <span className="text-orange">Nepal Flight Hub</span>
        </h2>

        <div className="reasons-card">
          <div className="reason-item">
            <div className="reason-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="54" height="54" fill="none">
                <path
                  d="M36 12C45.9 12 54 20.1 54 30C54 39.9 45.9 48 36 48C33.4 48 31 47.4 28.8 46.4"
                  stroke="#1f2937"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M17.5 19.5C15 22 14.5 26 16.5 31.2C18.5 36.4 23.6 41.5 28.8 43.5C34 45.5 38 45 40.5 42.5L43.2 39.8C44.4 38.6 44.3 36.7 43 35.6L37.8 31.5C36.6 30.6 34.9 30.7 33.9 31.8L31.7 34C28.8 32.3 26.7 30.2 25 27.3L27.2 25.1C28.3 24.1 28.4 22.4 27.5 21.2L23.4 16C22.3 14.7 20.4 14.6 19.2 15.8L17.5 19.5Z"
                  fill="#1f2937"
                />
                <text
                  x="38.5"
                  y="34"
                  textAnchor="middle"
                  fill="#1f2937"
                  fontSize="14.5"
                  fontWeight="800"
                  fontFamily="Outfit, sans-serif"
                >
                  24
                </text>
              </svg>
            </div>
            <div className="reason-copy">
              <h3>Call Us 24 x 7</h3>
              <p>No AI bots — our real flight &amp; visa experts serve you round the clock.</p>
            </div>
          </div>

          <div className="reason-item">
            <div className="reason-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="54" height="54" fill="none">
                <circle cx="34" cy="14" r="5" fill="#1f2937" />
                <path
                  d="M34 21C30.5 21 28.5 23.8 28.5 27.5V37L24 51"
                  stroke="#1f2937"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M33.5 36L40.5 51"
                  stroke="#1f2937"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                />
                <path
                  d="M35 24.5L43 32"
                  stroke="#1f2937"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M28.5 25L22.5 33"
                  stroke="#1f2937"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <g transform="rotate(24 17 44)">
                  <rect x="11" y="34" width="11" height="17" rx="2" fill="#1f2937" />
                  <path d="M16.5 29V34" stroke="#1f2937" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              </svg>
            </div>
            <div className="reason-copy">
              <h3>We Know Travel</h3>
              <p>Get served by our Nepal &amp; global fare specialists to save more.</p>
            </div>
          </div>

          <div className="reason-item">
            <div className="reason-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="54" height="54" fill="none">
                <circle cx="28" cy="19" r="10.5" stroke="#1f2937" strokeWidth="3" />
                <circle cx="28" cy="19" r="5.8" stroke="#1f2937" strokeWidth="2.6" />
                <path
                  d="M28 19V37C28 37 28 33 24.5 33C22.5 33 21.5 35 21.5 37.5V43.5L18.2 40.2C16.9 38.9 14.8 39 13.7 40.4C12.8 41.6 12.9 43.3 14 44.4L23.5 53.6C24.9 54.9 26.7 55.6 28.6 55.6H37.8C41.8 55.6 45 52.4 45 48.4V35.5C45 33.4 43.3 31.8 41.2 31.8C40.1 31.8 39.2 32.3 38.6 33C38 31.4 36.5 30.3 34.7 30.3C33.6 30.3 32.6 30.8 32 31.6V19C32 16.8 30.2 15 28 15C25.8 15 24 16.8 24 19V25"
                  fill="#1f2937"
                />
              </svg>
            </div>
            <div className="reason-copy">
              <h3>Easy Booking</h3>
              <p>Get your e-tickets &amp; visa checklist in just minutes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
