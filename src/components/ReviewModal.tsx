import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Star, X } from 'lucide-react';
import type { ReviewItem } from '../data/travelData';
import { submitLeadNotification } from '../services/leadDelivery';
import './QuoteModal.css';

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
  onAddReview: (review: ReviewItem) => void;
}

export function ReviewModal({ open, onClose, onAddReview }: ReviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState('');
  const [route, setRoute] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const cleanRoute = route.trim() || 'Verified Nepal Flight Hub Customer';
    submitLeadNotification({
      category: 'Customer Review',
      subject: `${rating}★ Review from ${name.trim()}`,
      name: name.trim(),
      summary: `${rating}/5 Stars · ${cleanRoute}`,
      details: text.trim(),
    });
    onAddReview({
      id: `user-${Date.now()}`,
      name: name.trim(),
      route: cleanRoute,
      rating,
      text: text.trim(),
    });
    setName('');
    setRoute('');
    setRating(5);
    setText('');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="quote-dialog"
      aria-labelledby="review-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {open && (
        <div className="quote-dialog-card">
          <button
            type="button"
            className="quote-dialog-close"
            aria-label="Close review form"
            onClick={onClose}
          >
            <X size={18} />
          </button>

          <h2 id="review-modal-title" className="quote-dialog-title">
            Share Your Experience
          </h2>
          <p className="quote-dialog-sub">
            Booked with Nepal Flight Hub? Leave a quick review for fellow travelers.
          </p>

          <form className="quote-form" onSubmit={handleSubmit} noValidate>
            <div className="quote-form-row">
              <input
                type="text"
                required
                placeholder="Your Name*"
                aria-label="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Route / Package (e.g. KTM → DXB)"
                aria-label="Route or Package"
                value={route}
                onChange={(e) => setRoute(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} stars`}
                  onClick={() => setRating(star)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: 2,
                    cursor: 'pointer',
                  }}
                >
                  <Star
                    size={20}
                    fill={star <= rating ? '#f59e0b' : 'none'}
                    color={star <= rating ? '#f59e0b' : '#9ca3af'}
                  />
                </button>
              ))}
            </div>

            <textarea
              required
              rows={3}
              placeholder="Write your review*"
              aria-label="Your review"
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{
                padding: '10px 12px',
                border: '1px solid var(--color-border-input)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                resize: 'vertical',
              }}
            />

            <button type="submit" className="btn-primary quote-submit-btn">
              Submit Review
            </button>
          </form>
        </div>
      )}
    </dialog>
  );
}
