import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Armchair,
  Clock,
  ExternalLink,
  ListFilter,
  Luggage,
  Phone,
  Plane,
  Search,
  TicketCheck,
  X,
} from 'lucide-react';
import {
  CHECKIN_AIRLINES,
  CHECKIN_REGIONS,
  CHECKIN_WINDOWS,
  type CheckInRegion,
} from '../data/airlinesCheckin';
import { BRAND } from '../data/travelData';
import { AirlineLogo } from './AirlineLogo';
import './SelfCheckInSection.css';

interface SelfCheckInSectionProps {
  onNavigate?: (path: string) => void;
}

export function SelfCheckInSection({ onNavigate }: SelfCheckInSectionProps) {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalQuery, setModalQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<'All' | CheckInRegion>('All');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen && !dialog.open) dialog.showModal();
    if (!modalOpen && dialog.open) dialog.close();
  }, [modalOpen]);

  const trimmedQuery = query.trim().toLowerCase();

  const compactAirlines = useMemo(() => {
    if (!trimmedQuery) {
      return CHECKIN_AIRLINES.filter((a) => a.featured).slice(0, 12);
    }
    return CHECKIN_AIRLINES.filter(
      (a) =>
        a.name.toLowerCase().includes(trimmedQuery) ||
        a.code.toLowerCase().includes(trimmedQuery) ||
        a.domain.toLowerCase().includes(trimmedQuery),
    ).slice(0, 12);
  }, [trimmedQuery]);

  const modalTrimmed = modalQuery.trim().toLowerCase();

  const modalFilteredAirlines = useMemo(() => {
    const base =
      selectedRegion === 'All'
        ? CHECKIN_AIRLINES
        : CHECKIN_AIRLINES.filter((a) => a.region === selectedRegion);

    const matched = modalTrimmed
      ? CHECKIN_AIRLINES.filter(
          (a) =>
            a.name.toLowerCase().includes(modalTrimmed) ||
            a.code.toLowerCase().includes(modalTrimmed) ||
            a.domain.toLowerCase().includes(modalTrimmed),
        )
      : base;

    return [...matched].sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedRegion, modalTrimmed]);

  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = { All: CHECKIN_AIRLINES.length };
    for (const r of CHECKIN_REGIONS) {
      counts[r] = CHECKIN_AIRLINES.filter((a) => a.region === r).length;
    }
    return counts;
  }, []);

  return (
    <section id="self-checkin" className="checkin-section" aria-label="Online Self Check-In">
      <div className="container">
        <div className="checkin-compact-card">
          <div className="checkin-compact-header">
            <div>
              <span className="section-eyebrow">Before You Fly · Self Check-In</span>
              <h2 className="checkin-heading">
                Quick Airline <span className="text-orange">Web Check-In</span>
              </h2>
            </div>

            <div className="checkin-compact-controls">
              <div className="checkin-search-input-wrap">
                <Search size={16} className="checkin-search-icon" aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Search airline for web check-in"
                  placeholder="Search airline or code (Buddha Air, RA, QR, EK)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    className="checkin-clear-btn"
                    aria-label="Clear airline search"
                    onClick={() => setQuery('')}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                type="button"
                className="btn-outline-navy checkin-all-trigger"
                onClick={() => {
                  setModalQuery(query);
                  setModalOpen(true);
                }}
              >
                <ListFilter size={15} aria-hidden="true" />
                <span>All {CHECKIN_AIRLINES.length} Airlines &amp; Guide</span>
              </button>
            </div>
          </div>

          {compactAirlines.length === 0 ? (
            <div className="checkin-empty">
              No airline matches &ldquo;{query.trim()}&rdquo;.{' '}
              <button
                type="button"
                className="checkin-empty-link"
                onClick={() => {
                  setModalQuery('');
                  setModalOpen(true);
                }}
              >
                Browse all {CHECKIN_AIRLINES.length} airlines
              </button>{' '}
              or call <a href={BRAND.phoneHref}>{BRAND.phoneDisplay}</a>.
            </div>
          ) : (
            <div className="checkin-compact-grid">
              {compactAirlines.map((airline) => (
                <a
                  key={`compact-${airline.code}-${airline.name}`}
                  href={airline.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${airline.name} web check-in, opens ${airline.domain} in a new tab`}
                  className="airline-mini-tile"
                >
                  <AirlineLogo code={airline.code} name={airline.name} size="sm" />
                  <span className="airline-mini-text">
                    <strong>{airline.name}</strong>
                    <span>{airline.code}</span>
                  </span>
                  <ExternalLink size={13} className="airline-ext-icon" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          <div className="checkin-compact-footer">
            <span>
              Buddha Air, Yeti, Shree, Nepal Airlines, Himalaya, Qatar, Emirates &amp; Air India
              (24–48h before departure). Need your PNR?{' '}
              <a href={BRAND.phoneHref} className="checkin-footer-phone">
                Call {BRAND.phoneDisplay}
              </a>
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
              <a
                href="/web-check-in"
                className="checkin-guide-link"
                style={{ textDecoration: 'none' }}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/web-check-in');
                  }
                }}
              >
                All {CHECKIN_AIRLINES.length} Airline Check-In Guides →
              </a>
              <button
                type="button"
                className="checkin-guide-link"
                onClick={() => setModalOpen(true)}
              >
                Check-In Timing &amp; Steps →
              </button>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="checkin-dialog"
        aria-labelledby="checkin-modal-title"
        onCancel={(e) => {
          e.preventDefault();
          setModalOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalOpen(false);
        }}
      >
        {modalOpen && (
          <div className="checkin-dialog-card">
            <div className="checkin-dialog-top">
              <div>
                <h2 id="checkin-modal-title" className="checkin-dialog-title">
                  All {CHECKIN_AIRLINES.length} Airlines Web Check-In &amp; Guide
                </h2>
                <p className="checkin-dialog-sub">
                  Pick your carrier to open its official check-in page in a new tab.
                </p>
              </div>
              <button
                type="button"
                className="checkin-dialog-close"
                aria-label="Close web check-in directory"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="checkin-dialog-body">
              <div className="checkin-modal-search">
                <div className="checkin-search-input-wrap">
                  <Search size={16} className="checkin-search-icon" aria-hidden="true" />
                  <input
                    type="search"
                    aria-label="Filter all airlines by name or IATA code"
                    placeholder="Filter by airline name or IATA code (e.g. Qantas, QF, ANA, U4)..."
                    value={modalQuery}
                    onChange={(e) => setModalQuery(e.target.value)}
                  />
                  {modalQuery && (
                    <button
                      type="button"
                      className="checkin-clear-btn"
                      aria-label="Clear filter"
                      onClick={() => setModalQuery('')}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {!modalTrimmed && (
                <div
                  className="checkin-region-bar"
                  role="group"
                  aria-label="Filter airlines by region"
                >
                  <button
                    type="button"
                    className={`checkin-region-pill ${selectedRegion === 'All' ? 'is-active' : ''}`}
                    onClick={() => setSelectedRegion('All')}
                  >
                    All <span>{regionCounts.All}</span>
                  </button>
                  {CHECKIN_REGIONS.map((region) => (
                    <button
                      key={region}
                      type="button"
                      className={`checkin-region-pill ${
                        selectedRegion === region ? 'is-active' : ''
                      }`}
                      onClick={() => setSelectedRegion(region)}
                    >
                      {region} <span>{regionCounts[region]}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="checkin-modal-grid">
                {modalFilteredAirlines.map((airline) => (
                  <a
                    key={`modal-${airline.code}-${airline.name}`}
                    href={airline.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="airline-tile"
                  >
                    <AirlineLogo code={airline.code} name={airline.name} size="md" eager />
                    <span className="airline-tile-body">
                      <strong>
                        {airline.name} ({airline.code})
                      </strong>
                      <span>{airline.domain}</span>
                    </span>
                    <ExternalLink size={14} className="airline-ext-icon" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="checkin-steps-card">
                <div className="checkin-step">
                  <span className="checkin-step-icon" aria-hidden="true">
                    <Search size={16} />
                  </span>
                  <h4>1. Open airline link</h4>
                  <p>Select your operating airline by name or 2-letter code (e.g. U4, RA, QR).</p>
                </div>

                <div className="checkin-step">
                  <span className="checkin-step-icon" aria-hidden="true">
                    <Plane size={16} />
                  </span>
                  <h4>2. Enter 6-char PNR</h4>
                  <p>Type the airline PNR on your e-ticket plus surname matching your passport.</p>
                </div>

                <div className="checkin-step">
                  <span className="checkin-step-icon" aria-hidden="true">
                    <Armchair size={16} />
                  </span>
                  <h4>3. Select seat</h4>
                  <p>Pick an available standard seat; paid legroom seats are optional.</p>
                </div>

                <div className="checkin-step">
                  <span className="checkin-step-icon" aria-hidden="true">
                    <TicketCheck size={16} />
                  </span>
                  <h4>4. Save boarding pass</h4>
                  <p>Download the PDF and keep a screenshot ready before airport bag drop.</p>
                </div>
              </div>

              <div className="checkin-bottom-grid">
                <div className="checkin-windows-card">
                  <h3>
                    <Clock size={16} aria-hidden="true" />
                    <span>When Check-In Usually Opens</span>
                  </h3>
                  <table className="checkin-table">
                    <thead>
                      <tr>
                        <th>Flight Type</th>
                        <th>Opens</th>
                        <th>Closes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CHECKIN_WINDOWS.map((row) => (
                        <tr key={row.type}>
                          <td>{row.type}</td>
                          <td>{row.opens}</td>
                          <td>{row.closes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="checkin-cutoff-column">
                  <div className="checkin-bag-callout">
                    <Luggage size={20} className="checkin-bag-icon" aria-hidden="true" />
                    <div>
                      <strong>Airport Baggage Cut-Off</strong>
                      <p>
                        Reach the airport <strong>2 hours early</strong> for domestic Nepal flights
                        and <strong>3–4 hours early</strong> for international departures.
                      </p>
                    </div>
                  </div>

                  <div className="checkin-pnr-help">
                    <div>
                      <strong>Need your 6-character Airline PNR?</strong>
                      <p>Real human travel experts answer 24/7 — no AI bots.</p>
                    </div>
                    <a href={BRAND.phoneHref} className="btn-primary checkin-pnr-btn">
                      <Phone size={15} aria-hidden="true" />
                      <span>Call {BRAND.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
