import { useState } from 'react';
import {
  FileCheck2,
  Globe,
  Headphones,
  Luggage,
  Plane,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BRAND, DIRECTORY_GROUPS, HOW_IT_WORKS_STEPS, WHAT_WE_BOOK } from '../data/travelData';
import { ROUTE_LABEL_TO_PATH } from '../data/seoRoutes';
import './EditorialSections.css';

interface EditorialSectionsProps {
  onOpenInquiry: (topic: string) => void;
  onNavigate?: (path: string) => void;
}

const SERVICE_ICONS = [Plane, Globe, FileCheck2, Luggage, ShieldCheck, Headphones];

export function EditorialSections({ onOpenInquiry, onNavigate }: EditorialSectionsProps) {
  const [activeDirectoryIdx, setActiveDirectoryIdx] = useState(0);

  return (
    <>
      <section className="services-section">
        <div className="container">
          <div className="section-intro">
            <span className="section-eyebrow">Full-Service Travel Desk</span>
            <h2 className="section-heading-navy">
              Everything You Need, Booked by Real Experts in Nepal
            </h2>
            <p className="section-lead">
              No AI agents or scripted auto-replies — real human travel specialists at{' '}
              <strong>{BRAND.address}</strong> are waiting to serve you 24/7 before, during, and
              after your journey.
            </p>
          </div>

          <div className="services-grid">
            {WHAT_WE_BOOK.map((item, idx) => {
              const IconComponent = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const cleanTitle = item.lead.replace(/:$/, '');
              return (
                <article key={item.lead} className="service-card">
                  <div className="service-icon-box" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="service-card-title">{cleanTitle}</h3>
                  <p className="service-card-desc">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <div className="section-intro">
            <span className="section-eyebrow">Simple 4-Step Process</span>
            <h2 className="section-heading-navy">How Booking with Nepal Flight Hub Works</h2>
          </div>

          <ol className="steps-grid">
            {HOW_IT_WORKS_STEPS.map((s) => (
              <li key={s.step} className="step-card">
                <span className="step-badge" aria-hidden="true">
                  {s.step}
                </span>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-text">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="who-strip">
            <div className="who-strip-item">
              <Users size={18} color="#063970" aria-hidden="true" />
              <span>
                <strong>Trusted by:</strong> Study-abroad students (40kg baggage), tourist &amp;
                visitor visa applicants, families, and Gulf/Malaysia/Australia/Japan travelers.
              </span>
            </div>
            <div className="who-strip-item">
              <ShieldCheck size={18} color="#0f766e" aria-hidden="true" />
              <span>
                <strong>Local &amp; Global Payments:</strong> Pay in NPR, USD, or AUD via eSewa,
                Khalti, ConnectIPS, bank transfer, Wise, or remittance (ask payment details on
                WhatsApp if booking from abroad).
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="destinations" className="directory-section">
        <div className="container">
          <div className="directory-card">
            <div className="directory-header-row">
              <div>
                <span className="section-eyebrow">Explore Routes &amp; Guides</span>
                <h2 className="section-heading-navy directory-title">Where do you want to go?</h2>
              </div>

              <div className="directory-tabs" role="tablist" aria-label="Destination categories">
                {DIRECTORY_GROUPS.map((group, idx) => (
                  <button
                    key={group.title}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeDirectoryIdx}
                    className={`directory-tab-btn ${idx === activeDirectoryIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveDirectoryIdx(idx)}
                  >
                    {group.title}
                  </button>
                ))}
              </div>
            </div>

            {DIRECTORY_GROUPS.map((group, idx) => (
              <div
                key={group.title}
                className="directory-chips"
                role="tabpanel"
                aria-label={group.title}
                hidden={idx !== activeDirectoryIdx}
              >
                {group.items.map((item) => {
                  const targetPath = ROUTE_LABEL_TO_PATH[item];
                  if (targetPath && onNavigate) {
                    return (
                      <a
                        key={item}
                        href={targetPath}
                        className="directory-chip"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(targetPath);
                        }}
                      >
                        <span>{item}</span>
                      </a>
                    );
                  }
                  return (
                    <button
                      key={item}
                      type="button"
                      className="directory-chip"
                      onClick={() => onOpenInquiry(item)}
                    >
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
