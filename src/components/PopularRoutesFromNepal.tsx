import { PriceMatchNote } from './PriceMatchNote';
import type { MouseEvent } from 'react';
import { PaymentLogosInline } from './BrandBadges';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getFlightRouteBySlug } from '../data/seoRoutes';
import { FARES_CHECKED_ON, getRouteFare } from '../data/routeFares';
import { trackEvent, whatsappLink } from '../services/tracking';
import './SeoPages.css';

const GROUPS: { title: string; note: string; slugs: string[]; more?: string[] }[] = [
  {
    title: 'Students & visitors',
    note: 'Student fares with extra baggage, checked against your visa and CoE.',
    slugs: ['kathmandu-to-sydney', 'kathmandu-to-melbourne', 'kathmandu-to-brisbane', 'kathmandu-to-tokyo', 'kathmandu-to-london', 'kathmandu-to-toronto'],
  },
  {
    title: 'Work: Gulf, Malaysia & Korea',
    note: 'Ticket matched to your visa and labour approval date.',
    slugs: ['kathmandu-to-dubai', 'kathmandu-to-doha', 'kathmandu-to-kuala-lumpur', 'kathmandu-to-riyadh', 'kathmandu-to-kuwait', 'kathmandu-to-seoul'],
    more: ['kathmandu-to-jeddah', 'kathmandu-to-dammam', 'kathmandu-to-abu-dhabi', 'kathmandu-to-sharjah', 'kathmandu-to-muscat', 'kathmandu-to-bahrain'],
  },
  {
    title: 'India & domestic Nepal',
    note: 'Official Nepali-citizen fares; pay by eSewa or Khalti.',
    slugs: ['kathmandu-to-delhi', 'kathmandu-to-pokhara', 'kathmandu-to-biratnagar', 'kathmandu-to-bhairahawa', 'kathmandu-to-nepalgunj', 'kathmandu-to-dhangadhi'],
  },
];

function shortName(city: string): string {
  return city.split(/ \(| \/|,/)[0];
}

export function PopularRoutesFromNepal({ onNavigate }: { onNavigate: (path: string) => void }) {
  const go = (path: string) => (e: MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };
  return (
    <section className="container seo-main-wrap" aria-labelledby="popular-routes-heading">
      <h2 id="popular-routes-heading" className="seo-box-heading" style={{ fontSize: '1.6rem' }}>
        Air ticket prices from Nepal
      </h2>
      <p style={{ marginTop: 0, color: 'var(--color-text-secondary)' }}>
        One-way fares from Kathmandu, checked {FARES_CHECKED_ON}. Tap a route for airlines and baggage,
        or send your date on WhatsApp for today’s fare. Tickets are usually issued within minutes of payment through our IATA-accredited ticketing partners.
      </p>
      <div className="seo-two-col" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        {GROUPS.map((group) => (
          <div key={group.title} className="seo-info-box">
            <h3 className="seo-box-heading" style={{ fontSize: '1.1rem' }}>
              {group.title}
            </h3>
            <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
              {group.note}
            </p>
            <ul className="seo-list" style={{ listStyle: 'none', paddingLeft: 0 }}>
              {group.slugs.map((slug) => {
                const route = getFlightRouteBySlug(slug);
                if (!route) return null;
                const fare = getRouteFare(slug);
                const amount = fare?.bandLow ?? fare?.oneWayFrom;
                return (
                  <li
                    key={slug}
                    style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '4px 0' }}
                  >
                    <a href={`/flights/${slug}`} onClick={go(`/flights/${slug}`)}>
                      {shortName(route.fromCity)} → {shortName(route.toCity)}
                    </a>
                    <strong style={{ whiteSpace: 'nowrap' }}>
                      {amount && fare?.currency === 'NPR' ? `NPR ${amount.toLocaleString('en-US')}+` : 'Ask'}
                    </strong>
                  </li>
                );
              })}
            </ul>
            {group.more && (
              <p style={{ margin: '8px 0 0', fontSize: '0.9rem' }}>
                More:{' '}
                {group.more.map((slug, i) => {
                  const route = getFlightRouteBySlug(slug);
                  if (!route) return null;
                  return (
                    <span key={slug}>
                      {i > 0 && ', '}
                      <a href={`/flights/${slug}`} onClick={go(`/flights/${slug}`)}>
                        Kathmandu to {shortName(route.toCity)}
                      </a>
                    </span>
                  );
                })}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="seo-hero-actions" style={{ marginTop: 16 }}>
        <a href="/flights" className="seo-route-card-link" onClick={go('/flights')}>
          <span>See all routes and prices</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
        <a
          href="/domestic-flights-nepal-for-tourists"
          className="seo-route-card-link"
          onClick={go('/domestic-flights-nepal-for-tourists')}
        >
          <span>Visiting Nepal? Domestic flights for tourists</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
        <a
          href={whatsappLink('Hi Nepal Flight Hub, I want an air ticket from Nepal.\nTo: \nDate: \nPassengers: ')}
          target="_blank"
          rel="noopener noreferrer"
          className="seo-hero-wa-btn"
          onClick={() => trackEvent('whatsapp_click', { route: 'home', placement: 'popular_routes' })}
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>Get today’s fare on WhatsApp</span>
        </a>
      </div>
      <PaymentLogosInline note="Pay in Nepal by" />
      <PriceMatchNote route="home" />
    </section>
  );
}
