import { trackEvent, whatsappLink } from '../services/tracking';
import { saveLeadToSheet } from '../services/leadSheet';

const MESSAGE =
  'Hi Nepal Flight Hub, I found a lower fare with another agent.\nRoute: \nDate: \nPrice: \nAgent: ';

/** Soft price-match offer: "try to match", never guaranteed. */
export function PriceMatchNote({ route = 'site' }: { route?: string }) {
  return (
    <p className="price-match-note">
      <strong>Found a lower fare with another agent?</strong> Send us the details and we’ll try to
      match it.{' '}
      <a
        href={whatsappLink(MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          trackEvent('whatsapp_click', { route, placement: 'price_match' });
          // No personal data here: logs that someone opened a price-match chat from this page.
          saveLeadToSheet({ source: 'Price-match link (WhatsApp opened)', notes: `Form on: ${route}` });
        }}
      >
        Send it on WhatsApp
      </a>
    </p>
  );
}
