/**
 * Lightweight conversion tracking.
 * Pushes events to window.dataLayer (Google Tag Manager / GA4) and gtag if present.
 * Nothing is sent anywhere unless a GA4/GTM tag is installed on the site.
 *
 * Events:
 *  - whatsapp_click   { route, placement }
 *  - call_click       { route, placement }
 *  - fare_request     { route, traveller_type }
 */

type TrackParams = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: TrackParams = {}): void {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  } catch {
    // never block the user on analytics
  }
}

export const WHATSAPP_NUMBER = '9779857619999';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function routeWhatsappMessage(from: string, to: string): string {
  const india = /Delhi|India/.test(`${from} ${to}`);
  return `Hi Nepal Flight Hub, I want a fare for ${from} to ${to}.\nTravel date: \nOne-way or return: \nPassengers: ${india ? '\nNationality (Nepali / Indian / other): \nID (passport / citizenship / voter ID): ' : ''}`;
}
