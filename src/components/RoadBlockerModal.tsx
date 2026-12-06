import { useEffect, useRef } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BRAND } from '../data/travelData';
import './RoadBlockerModal.css';

interface RoadBlockerModalProps {
  open: boolean;
  onClose: () => void;
}

export function RoadBlockerModal({ open, onClose }: RoadBlockerModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="roadblocker-dialog"
      aria-labelledby="roadblocker-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {open && (
        <div className="roadblocker-card">
          <div className="roadblocker-top-bar">
            <h2 id="roadblocker-title" className="roadblocker-top-heading">
              Looking for a flight or visa help?
            </h2>
            <button
              type="button"
              className="roadblocker-close"
              aria-label="Close offer popup"
              onClick={onClose}
            >
              <X size={16} strokeWidth={2.5} />
            </button>
            <div className="roadblocker-notch" aria-hidden="true" />
          </div>

          <div className="roadblocker-body">
            <p className="roadblocker-lead">
              <span>Fares and seat options </span>
              <strong>not always shown online</strong>
            </p>

            <div className="roadblocker-hero-stat">
              <span className="rb-247">24/7</span>
              <span className="rb-experts">
                real
                <br />
                experts
              </span>
            </div>

            <p className="roadblocker-no-ai">No AI bots or scripted replies</p>
            <p className="roadblocker-sub">Call before you book</p>

            <a href={BRAND.phoneHref} className="roadblocker-split-cta">
              <span className="rb-cta-left">Call Now</span>
              <span className="rb-cta-right">{BRAND.phoneDisplay}</span>
            </a>

            <p className="roadblocker-foot">
              A real {BRAND.name} expert compares airlines
              <br />
              for your dates and <strong>books it on the call.</strong>
            </p>

            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="roadblocker-wa-link"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Or chat directly on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
