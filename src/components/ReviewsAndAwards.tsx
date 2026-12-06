import { useState } from 'react';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Quote, ShieldCheck, Star } from 'lucide-react';
import type { ReviewItem } from '../data/travelData';
import './ReviewsAndAwards.css';

interface ReviewsAndAwardsProps {
  reviews: ReviewItem[];
  onOpenReviewModal: () => void;
}

export function ReviewsAndAwards({ reviews, onOpenReviewModal }: ReviewsAndAwardsProps) {
  const [startIndex, setStartIndex] = useState(0);
  const pageSize = 3;
  const maxStart = Math.max(0, reviews.length - pageSize);
  const clampedStart = Math.min(startIndex, maxStart);

  return (
    <>
      <section id="reviews" className="reviews-section">
        <div className="container">
          <div className="reviews-header">
            <div>
              <span className="section-eyebrow">Verified Feedback</span>
              <h2 className="reviews-heading">
                Our Happy <span className="text-orange">Travelers</span>
              </h2>
            </div>

            <div className="reviews-actions">
              <div className="reviews-nav-btns" aria-label="Review navigation">
                <button
                  type="button"
                  className="review-arrow-btn"
                  aria-label="Previous reviews"
                  disabled={clampedStart === 0}
                  onClick={() => setStartIndex(Math.max(0, clampedStart - 1))}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="review-arrow-btn"
                  aria-label="Next reviews"
                  disabled={clampedStart >= maxStart}
                  onClick={() => setStartIndex(Math.min(maxStart, clampedStart + 1))}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <button
                type="button"
                className="btn-outline-navy submit-review-btn"
                onClick={onOpenReviewModal}
              >
                Submit A Review
              </button>
            </div>
          </div>

          <div className="reviews-grid" role="region" aria-label="Customer testimonials">
            {reviews.map((rev, idx) => (
              <article
                key={rev.id}
                className="review-card"
                hidden={idx < clampedStart || idx >= clampedStart + pageSize}
              >
                <div className="review-card-top">
                  <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        fill="#f59e0b"
                        color="#f59e0b"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote size={18} className="review-quote-icon" aria-hidden="true" />
                </div>

                <p className="review-text">{rev.text}</p>

                <div className="review-meta">
                  <strong className="review-author">{rev.name}</strong>
                  <span className="review-route">{rev.route}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="recognition-section">
        <div className="container">
          <h2 className="recognition-heading">Trusted by Travelers Across Nepal &amp; Abroad</h2>

          <div className="recognition-grid">
            <div className="recognition-card">
              <div className="recognition-title">Customer Rating</div>
              <div className="recognition-score">
                <span>Excellent</span>
                <span className="rating-green">4.9</span>
                <Star size={18} fill="#00b67a" color="#00b67a" aria-hidden="true" />
              </div>
            </div>

            <div className="recognition-card">
              <div className="google-row">
                <span className="google-g" aria-hidden="true">
                  G
                </span>
                <span className="recognition-title-inline">Google Reviews</span>
              </div>
              <div className="google-stars" aria-label="4.9 out of 5 Google rating">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={17} fill="#fbbc05" color="#fbbc05" aria-hidden="true" />
                ))}
              </div>
            </div>

            <div className="recognition-card">
              <div className="accredited-badge">
                <ShieldCheck size={28} color="#063970" aria-hidden="true" />
                <div className="accredited-text">
                  <strong>REGISTERED NEPAL</strong>
                  <span>TRAVEL DESK · PARBAT</span>
                </div>
                <Award size={18} color="#f24e17" aria-hidden="true" />
              </div>
            </div>
          </div>

          <p className="recognition-subnote">
            <CheckCircle2 size={15} color="#0f766e" aria-hidden="true" />
            <span>
              Personalized ticketing, visa support, and 24/7 WhatsApp assistance from Kushma 05,
              Parbat.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
