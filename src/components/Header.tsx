import { useState } from 'react';
import { HelpCircle, Menu, Phone, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/travelData';
import './Header.css';

interface HeaderProps {
  onOpenQuickInquiry: (context: string) => void;
  onNavAction?: (href: string) => void;
}

export function Header({ onOpenQuickInquiry, onNavAction }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="header-left">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <a
            href="/"
            className="brand-logo"
            aria-label="Nepal Flight Hub Home"
            onClick={(e) => {
              if (onNavAction) {
                e.preventDefault();
                onNavAction('/');
              }
            }}
          >
            <svg
              className="brand-mark"
              viewBox="0 0 40 40"
              width="34"
              height="34"
              aria-hidden="true"
            >
              <rect x="7" y="11" width="22" height="23" rx="3" fill="#063970" />
              <path
                d="M13 11V7.5C13 6.1 14.1 5 15.5 5H20.5C21.9 5 23 6.1 23 7.5V11"
                stroke="#f24e17"
                strokeWidth="2.6"
                fill="none"
              />
              <path d="M12 20.5L29 12.5L23.5 28L19.5 22.5L12 20.5Z" fill="#f85b13" />
              <circle cx="12" cy="36" r="2" fill="#063970" />
              <circle cx="24" cy="36" r="2" fill="#063970" />
            </svg>
            <span className="brand-wordmark">
              <span className="brand-anc">Nepal</span>
              <span className="brand-travels">Flight Hub</span>
            </span>
          </a>
        </div>

        <nav className="header-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href.startsWith("/") ? item.href : `/${item.href}`}
              className="header-nav-link"
              onClick={(e) => {
                if (onNavAction) {
                  e.preventDefault();
                  onNavAction(item.href);
                }
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <button
            type="button"
            className="support-link"
            onClick={() => onOpenQuickInquiry('24/7 Customer Support')}
          >
            <HelpCircle size={18} aria-hidden="true" />
            <span>Support</span>
          </button>

          <span className="header-divider" aria-hidden="true" />

          <a href={BRAND.phoneHref} className="header-phone-desktop">
            <span className="header-phone-row">
              <Phone size={15} className="header-phone-icon" aria-hidden="true" />
              <span className="header-phone-number">{BRAND.phoneDisplay}</span>
            </span>
            <span className="header-phone-sub">Speak to our travel expert</span>
          </a>

          <a href={BRAND.phoneHref} className="header-phone-mobile">
            <Phone size={14} aria-hidden="true" />
            <span>{BRAND.phoneDisplay}</span>
            <span className="mobile-avatar-wrap">
              <img src="/images/agent-avatar.webp" alt="Nepal Flight Hub travel agent" className="mobile-avatar" />
              <span className="online-dot" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href.startsWith("/") ? item.href : `/${item.href}`}
              className="mobile-drawer-link"
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (onNavAction) {
                  e.preventDefault();
                  onNavAction(item.href);
                }
              }}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="mobile-drawer-link mobile-drawer-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuickInquiry('24/7 Customer Support');
            }}
          >
            Support &amp; Help Desk
          </button>
          <div className="mobile-drawer-meta">
            <span>{BRAND.shortAddress}</span>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </div>
        </nav>
      )}
    </header>
  );
}
