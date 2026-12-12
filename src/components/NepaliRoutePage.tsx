import type { MouseEvent } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { getNepaliRoutePage, NEPALI_ROUTE_SLUGS } from '../data/nepaliPages';
import { BRAND } from '../data/travelData';
import { trackEvent, whatsappLink } from '../services/tracking';
import { NotFoundPage } from './LandingPages';
import './SeoPages.css';
import './FareRequestForm.css';

interface Props {
  slug: string;
  onNavigate: (path: string) => void;
}

export function NepaliRoutePage({ slug, onNavigate }: Props) {
  const page = getNepaliRoutePage(slug);
  if (!page) return <NotFoundPage onNavigate={onNavigate} />;

  const wa = whatsappLink(
    `नमस्ते Nepal Flight Hub, मलाई ${page.fromNe} देखि ${page.toNe} को हवाई टिकट भाडा चाहियो।\nमिति: \nयात्रु संख्या: `,
  );
  const others = NEPALI_ROUTE_SLUGS.filter((s) => s !== slug)
    .map((s) => getNepaliRoutePage(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p) => (p.kind === 'domestic') === (page.kind === 'domestic'));

  const go = (path: string) => (e: MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main id="main-content" lang="ne">
      <section className="seo-page-hero on-dark">
        <div className="container">
          <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={go('/')}>
              गृहपृष्ठ
            </a>
            <span aria-hidden="true">/</span>
            <a href="/flights" onClick={go('/flights')}>
              उडानहरू
            </a>
            <span aria-hidden="true">/</span>
            <span>{page.h1}</span>
          </nav>
          <h1 className="seo-hero-title">{page.h1}</h1>
          {page.fareLine && <p className="route-price-line">{page.fareLine}</p>}
          <p className="seo-hero-lead">{page.lead}</p>
          <div className="seo-hero-actions">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
              onClick={() => trackEvent('whatsapp_click', { route: `ne/${slug}`, placement: 'hero' })}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp मा भाडा सोध्नुहोस्</span>
            </a>
            <a
              href={BRAND.phoneHref}
              className="seo-hero-call-btn"
              onClick={() => trackEvent('call_click', { route: `ne/${slug}`, placement: 'hero' })}
            >
              <Phone size={16} aria-hidden="true" />
              <span>फोन {BRAND.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-two-col">
          <div className="seo-info-box">
            <h2 className="seo-box-heading">जान्नुपर्ने कुरा</h2>
            <ul className="seo-list">
              {page.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="seo-info-box is-tint">
            <h2 className="seo-box-heading">उडान विवरण</h2>
            <ul className="seo-list">
              <li>एयरलाइन्स: {page.route.airlines.join(', ')}</li>
              <li>उडान समय: {page.route.flightDuration}</li>
              <li>सामान (ब्यागेज): {page.route.baggageAllowance}</li>
            </ul>
            <p style={{ marginTop: 12 }}>
              <a href={`/flights/${slug}`} onClick={go(`/flights/${slug}`)} lang="en">
                Read this page in English: {page.route.h1}
              </a>
            </p>
          </div>
        </div>

        <h2 className="seo-box-heading">प्रायः सोधिने प्रश्न</h2>
        <div className="seo-faq-stack">
          {page.faqs.map((f) => (
            <article key={f.question} className="seo-faq-card">
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </article>
          ))}
        </div>

        <h2 className="seo-box-heading">अन्य रुटहरू</h2>
        <ul className="seo-list">
          {others.map((p) => (
            <li key={p.slug}>
              <a href={`/ne/flights/${p.slug}`} onClick={go(`/ne/flights/${p.slug}`)}>
                {p.h1}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="route-sticky-bar">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="is-wa">
          <MessageCircle size={16} aria-hidden="true" />
          <span>WhatsApp मा भाडा</span>
        </a>
        <a href={BRAND.phoneHref} className="is-call">
          <Phone size={16} aria-hidden="true" />
          <span>फोन</span>
        </a>
      </div>
    </main>
  );
}
