import { ArrowRight, BookOpen, CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import { TRAVEL_GUIDES, getGuideBySlug, type TravelGuide } from '../data/guidesData';
import { BRAND } from '../data/travelData';
import './SeoPages.css';

interface GuidesPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}

export function GuidesPage({ slug, onNavigate, onOpenInquiry }: GuidesPageProps) {
  const guide = slug ? getGuideBySlug(slug) : undefined;

  if (guide) {
    return (
      <SingleGuideView
        guide={guide}
        onNavigate={onNavigate}
        onOpenInquiry={onOpenInquiry}
      />
    );
  }

  return (
    <main id="main-content">
      <section className="seo-page-hero on-dark">
        <div className="container">
          <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>Travel Guides</span>
          </nav>

          <h1 className="seo-hero-title">
            Nepal Travel &amp; Smart Booking Guides — Human Help vs. Bots
          </h1>
          <p className="seo-hero-lead">
            Practical checklists written by our Kushma &amp; Kathmandu travel specialists on saving
            on 40kg student baggage, avoiding airport transit traps, verifying airline PNRs, and
            booking safely with real humans.
          </p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry('Travel Advice & Flight Quote')}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Talk to a Real Expert ({BRAND.phoneDisplay})</span>
            </button>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Travel Desk</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <h2 className="seo-box-heading">Essential Flyer &amp; Student Guides</h2>
        <div className="seo-route-cards-grid">
          {TRAVEL_GUIDES.map((item) => (
            <article key={item.slug} className="seo-route-card">
              <span className="seo-route-badge">
                {item.category} · {item.readTime}
              </span>
              <h3>{item.h1}</h3>
              <p>{item.excerpt}</p>
              <a
                href={`/guides/${item.slug}`}
                className="seo-route-card-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/guides/${item.slug}`);
                }}
              >
                <span>Read Full Guide</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

function SingleGuideView({
  guide,
  onNavigate,
  onOpenInquiry,
}: {
  guide: TravelGuide;
  onNavigate: (path: string) => void;
  onOpenInquiry: (topic: string) => void;
}) {
  const otherGuides = TRAVEL_GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <main id="main-content">
      <section className="seo-page-hero on-dark">
        <div className="container">
          <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/guides');
              }}
            >
              Travel Guides
            </a>
            <span aria-hidden="true">/</span>
            <span>{guide.category}</span>
          </nav>

          <p
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              margin: '0 0 10px',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: '#dbeafe',
            }}
          >
            <BookOpen size={14} aria-hidden="true" />
            <span>{guide.category}</span>
            <span aria-hidden="true">·</span>
            <Clock size={14} aria-hidden="true" />
            <span>{guide.readTime}</span>
          </p>

          <h1 className="seo-hero-title">{guide.h1}</h1>
          <p className="seo-hero-lead">{guide.excerpt}</p>

          <div className="seo-hero-actions">
            <button
              type="button"
              className="btn-primary seo-hero-btn"
              onClick={() => onOpenInquiry(`Flight Consultation — ${guide.category}`)}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Verify Your Trip With a Human Expert</span>
            </button>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-two-col">
          <article className="seo-info-box">
            {guide.sections.map((section, idx) => (
              <section key={section.heading} style={{ marginTop: idx === 0 ? 0 : 22 }}>
                <h2 className="seo-box-heading">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    style={{
                      margin: '0 0 10px',
                      fontSize: '0.93rem',
                      lineHeight: 1.65,
                      color: '#334155',
                    }}
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="seo-list">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="seo-info-box is-tint">
              <h2 className="seo-box-heading">Key Takeaways for Flyers</h2>
              <ul className="seo-list">
                {guide.keyTakeaways.map((item) => (
                  <li key={item}>
                    <CheckCircle2
                      size={14}
                      aria-hidden="true"
                      style={{ color: '#0f766e', verticalAlign: 'middle', marginRight: 6 }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="seo-info-box">
              <h2 className="seo-box-heading">Helpful Next Pages</h2>
              <ul className="seo-list">
                {guide.relatedLinks.map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      className="seo-route-card-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.path);
                      }}
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {guide.faqs.length > 0 && (
          <section aria-label="Guide FAQs">
            <h2 className="seo-box-heading">Frequently Asked Questions</h2>
            <div className="seo-faq-stack">
              {guide.faqs.map((faq) => (
                <article key={faq.question} className="seo-faq-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {otherGuides.length > 0 && (
          <section aria-label="More Nepal Flight Hub guides">
            <h2 className="seo-box-heading">More Travel &amp; Safety Guides</h2>
            <div className="seo-route-cards-grid">
              {otherGuides.map((item) => (
                <article key={item.slug} className="seo-route-card">
                  <span className="seo-route-badge">
                    {item.category} · {item.readTime}
                  </span>
                  <h3>{item.h1}</h3>
                  <p>{item.excerpt}</p>
                  <a
                    href={`/guides/${item.slug}`}
                    className="seo-route-card-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/guides/${item.slug}`);
                    }}
                  >
                    <span>Read Guide</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
