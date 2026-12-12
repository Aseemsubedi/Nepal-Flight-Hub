import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { BRAND } from '../data/travelData';
import { submitLeadNotification } from '../services/leadDelivery';
import { saveLeadToSheet, takeRememberedSearch } from '../services/leadSheet';
import './QuoteModal.css';

export interface ModalContext {
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  highlights?: string[];
  submitLabel?: string;
}

interface QuoteModalProps {
  context: ModalContext | null;
  onClose: () => void;
  onNavigate?: (path: string) => void;
}

const CONTACT_STORAGE_KEY = 'nfh_last_contact';

function isFillerLine(line: string): boolean {
  const lower = line.toLowerCase();
  return (
    lower.startsWith('we compare ') ||
    lower.startsWith('our kushma ') ||
    lower.startsWith('nepal flight hub desk:')
  );
}

function buildWhatsappQuoteUrl(
  context: ModalContext,
  name: string,
  phone: string,
  notes: string,
): string {
  const detailLines = (context.highlights ?? [])
    .filter((item) => !isFillerLine(item))
    .map((item) => `- ${item}`);

  const lines = [
    `Namaste ${BRAND.name}, I would like assistance:`,
    context.title,
    `Summary: ${context.subtitle}`,
    ...(detailLines.length > 0 ? ['Details:', ...detailLines] : []),
    '__________________________________',
    `Name: ${name.trim()}`,
    `Contact Number: ${phone.trim()}`,
    `Preferred Dates / Notes: ${notes.trim()}`,
  ];

  return `https://wa.me/9779857619999?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function QuoteModal({ context, onClose, onNavigate }: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (context) {
      setSubmittedWaUrl(null);
      try {
        const saved = sessionStorage.getItem(CONTACT_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as { name?: string; phone?: string };
          if (parsed.name) setName(parsed.name);
          if (parsed.phone) setPhone(parsed.phone);
        }
      } catch {
        // Ignore storage read errors in restricted contexts.
      }
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [context]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (!context) return;

    try {
      sessionStorage.setItem(
        CONTACT_STORAGE_KEY,
        JSON.stringify({ name: name.trim(), phone: phone.trim() }),
      );
    } catch {
      // Ignore storage write errors.
    }

    submitLeadNotification({
      category: 'Quote & Callback Inquiry',
      subject: context.title,
      name,
      phone,
      summary: context.subtitle,
      details: [
        ...(context.highlights ?? []),
        ...(notes.trim() ? [`Preferred Dates / Notes: ${notes.trim()}`] : []),
      ].join('\n'),
    });
    const search = takeRememberedSearch();
    saveLeadToSheet({
      ...search,
      source: `Quote / callback: ${context.title}`,
      name,
      phone,
      notes: [search.notes, context.subtitle, ...(context.highlights ?? []), notes.trim() ? `Customer notes: ${notes.trim()}` : '']
        .filter(Boolean)
        .join(' | '),
    });
    setSubmittedWaUrl(buildWhatsappQuoteUrl(context, name, phone, notes));
    setNotes('');
  };

  const liveWhatsappUrl = context
    ? buildWhatsappQuoteUrl(context, name, phone, notes)
    : BRAND.whatsappHref;

  return (
    <dialog
      ref={dialogRef}
      className="quote-dialog"
      aria-labelledby="quote-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {context && (
        <div className="quote-dialog-card">
          <button
            type="button"
            className="quote-dialog-close"
            aria-label="Close modal"
            onClick={onClose}
          >
            <X size={18} />
          </button>

          {context.image && (
            <div className="quote-hero-img">
              <img src={context.image} alt={context.imageAlt ?? context.title} />
            </div>
          )}

          <h2 id="quote-modal-title" className="quote-dialog-title">
            {context.title}
          </h2>
          <p className="quote-dialog-sub">{context.subtitle}</p>

          {context.highlights && context.highlights.length > 0 && (
            <ul className="quote-highlights">
              {context.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}

          <div className="quote-human-banner" role="note" aria-label="Personal human travel advisor guarantee">
            <div className="quote-human-avatar-wrap">
              <img
                src="/images/agent-avatar.webp"
                alt="Your personal Nepal Flight Hub travel specialist"
                className="quote-human-avatar"
              />
              <span className="quote-human-online-dot" aria-hidden="true" />
            </div>
            <div className="quote-human-copy">
              <div className="quote-human-title-row">
                <strong>Your Personal Booking Expert — 100% Human, Zero AI</strong>
              </div>
              <p>
                A real {BRAND.name} specialist in Kushma verifies your seats, baggage &amp; total
                price first — you never pay blindly to a bot.
              </p>
              <div className="quote-human-pills">
                <span>
                  <ShieldCheck size={12} aria-hidden="true" /> Verify quote before paying
                </span>
                <span>24/7 direct human support</span>
              </div>
            </div>
          </div>

          {submittedWaUrl ? (
            <div
              className="quote-confirmed"
              role="status"
              aria-live="polite"
              style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={20} color="#1f8f4e" aria-hidden="true" />
                <span>
                  Request received! Our Kushma travel desk will call or WhatsApp you within 15
                  minutes.
                </span>
              </div>
              <div className="quote-direct-actions">
                <a href={BRAND.phoneHref} className="btn-primary quote-call-btn">
                  <Phone size={15} aria-hidden="true" />
                  <span>Call {BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={submittedWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quote-wa-btn"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Send Details via WhatsApp</span>
                </a>
              </div>

              <div className="quote-post-submit-guides">
                <div className="quote-post-submit-head">
                  <BookOpen size={14} aria-hidden="true" />
                  <span>While our expert verifies your seats (~15 min), read:</span>
                </div>
                <div className="quote-post-submit-links">
                  <a
                    href="/guides/human-agent-vs-booking-apps"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onClose();
                        onNavigate('/guides/human-agent-vs-booking-apps');
                      }
                    }}
                  >
                    <span>Real Human Expert vs. Booking Apps &amp; Bots</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                  <a
                    href="/guides/verify-pnr-and-safe-payment"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onClose();
                        onNavigate('/guides/verify-pnr-and-safe-payment');
                      }
                    }}
                  >
                    <span>How to Verify Your Ticket (PNR) &amp; Pay Safely</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <>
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
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp*"
                    aria-label="Phone or WhatsApp Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Preferred dates or notes (optional)"
                  aria-label="Preferred travel dates or notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
                <button type="submit" className="btn-primary quote-submit-btn">
                  {context.submitLabel || 'Request 15-Min Callback'}
                </button>
              </form>

              <div className="quote-divider">
                <span>or connect with our desk directly</span>
              </div>

              <div className="quote-direct-actions">
                <a href={BRAND.phoneHref} className="btn-outline-navy quote-call-btn">
                  <Phone size={15} aria-hidden="true" />
                  <span>Call {BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={liveWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quote-wa-btn"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
