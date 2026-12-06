import { BRAND } from '../data/travelData';

export interface LeadPayload {
  category: string;
  subject: string;
  name?: string;
  phone?: string;
  email?: string;
  summary?: string;
  details?: string;
}

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(BRAND.email)}`;
const WHATSAPP_ALERT_PHONE = '9779857619999';

function cleanValue(val?: string): string {
  const trimmed = val?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : 'Not provided';
}

/**
 * Dispatches website inquiries & callback leads to:
 * 1. FormSubmit.co -> info@anc.com.np (unlimited free email relay)
 * 2. Optional CallMeBot -> +977 9857619999 instant WhatsApp ping (when VITE_CALLMEBOT_APIKEY is set)
 */
export function submitLeadNotification(payload: LeadPayload): void {
  const cleanEmail = payload.email?.trim() || '';

  const formBody: Record<string, string> = {
    _subject: `[Nepal Flight Hub] ${payload.subject}`,
    _template: 'table',
    _captcha: 'false',
    Category: payload.category,
    Inquiry: payload.subject,
    Name: cleanValue(payload.name),
    'Phone / WhatsApp': cleanValue(payload.phone),
    Email: cleanValue(cleanEmail),
    Summary: cleanValue(payload.summary),
    Details: cleanValue(payload.details),
    Source: `https://www.${BRAND.domain}`,
  };

  if (cleanEmail.includes('@')) {
    formBody._replyto = cleanEmail;
  }

  void fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(formBody),
    keepalive: true,
  }).catch(() => {
    // Graceful fallback: WhatsApp button & confirmation state remain available to the user.
  });

  const callMeBotKey = import.meta.env.VITE_CALLMEBOT_APIKEY?.trim();
  if (callMeBotKey) {
    const waLines = [
      `*Nepal Flight Hub — ${payload.category}*`,
      `Inquiry: ${payload.subject}`,
      ...(payload.name?.trim() ? [`Name: ${payload.name.trim()}`] : []),
      ...(payload.phone?.trim() ? [`Phone: ${payload.phone.trim()}`] : []),
      ...(cleanEmail ? [`Email: ${cleanEmail}`] : []),
      ...(payload.summary?.trim() ? [`Summary: ${payload.summary.trim()}`] : []),
      ...(payload.details?.trim() ? [`Details: ${payload.details.trim()}`] : []),
    ];

    const callMeBotUrl =
      `https://api.callmebot.com/whatsapp.php?phone=${WHATSAPP_ALERT_PHONE}` +
      `&text=${encodeURIComponent(waLines.join('\n'))}` +
      `&apikey=${encodeURIComponent(callMeBotKey)}`;

    void fetch(callMeBotUrl, {
      mode: 'no-cors',
      keepalive: true,
    }).catch(() => {
      // Ignore third-party network errors so UX stays instant.
    });
  }
}
