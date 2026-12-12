/**
 * ONE place for the settings Papa may need to change.
 *
 * GA4: paste your Google Analytics 4 ID (looks like "G-ABC123XYZ") between the
 * quotes of PASTE_GA4_ID_HERE below, then rebuild/push. Leave empty to turn analytics off.
 * WhatsApp clicks, call clicks and fare-form sends are then tracked as
 * events: whatsapp_click, call_click, fare_request.
 */
const PASTE_GA4_ID_HERE = '';

export const GA4_MEASUREMENT_ID: string =
  PASTE_GA4_ID_HERE.trim() || import.meta.env.VITE_GA4_ID?.trim() || '';

/**
 * Social and Google Business Profile links. Add each URL once the profile exists;
 * they are added to the site's Organization schema (sameAs) automatically.
 */
export const SAME_AS_PROFILES: string[] = [
  // 'https://www.facebook.com/your-page',
  // 'https://www.instagram.com/your-handle',
  // 'https://www.tiktok.com/@your-handle',
  // 'https://maps.google.com/?cid=YOUR_GOOGLE_BUSINESS_PROFILE_ID',
];

/**
 * Company and service details shown on the site. Leave a value empty ('' or false) and it is
 * simply not shown: nothing here is displayed until Papa confirms it.
 */
export const COMPANY = {
  legalName: 'Aseem & Consulting Pvt. Ltd.',
  registrationNo: '326626', // OCR Nepal, confirmed by Papa 12 Dec 2026
  panVat: '620866943', // PAN, confirmed by Papa 12 Dec 2026
  tourismLicence: '', // leave empty: ticketing is done by authorised partners (see Terms)
  iataNumber: '', // IATA agency code, only if the company itself is accredited
  officeAddress: 'Kushma 05, Parbat, Gandaki Province, Nepal',
};

/** Personal-agent page: name and photo of the agent clients deal with (optional). */
export const PERSONAL_AGENT = {
  name: '', // e.g. 'Aseem Subedi'
  photo: '', // e.g. '/images/agent-aseem.webp'
  languages: 'English and Nepali',
};

/** Service promises. Each one only appears once filled in / set to true. */
export const SERVICE_PROMISES = {
  supportHours: '24/7, any hour', // confirmed by Papa 12 Dec 2026
  airportMeetAndGreet: false, // true if you meet clients at Kathmandu airport
  refundProcessing: 'Changes and refunds follow the airline’s fare rules and the ticket-issuing provider’s policy; we tell you any fees first and make the request for you.', // confirmed 12 Dec 2026
  /** Shown next to WhatsApp buttons on visitor pages. */
  missedWhatsapp: 'No reply on WhatsApp within 5 minutes? Call us: our team answers at any hour.', // confirmed 12 Dec 2026
  serviceFee: '', // e.g. 'No extra fee on top of the fare' or 'NPR 1,000 per booking'
};

/**
 * Footer text badge "Tickets via IATA-accredited partners" (Papa, 12 Dec 2026: ticketing partners are IATA).
 * Nepal Flight Hub itself is not shown as IATA accredited, and the IATA logo is not used.
 */
export const SHOW_IATA_BADGE = true;

/**
 * INQUIRY DESK (nepalflighthub.com/dashboard)
 * Every site form is also sent, silently, to the desk receiver on your own hosting
 * (public/dashboard/api.php), so it appears in the PIN-locked desk even if a WhatsApp chat is missed.
 * WhatsApp still opens as before. Set LEADS_ENDPOINT to '' to turn this off.
 */
export const LEADS_ENDPOINT = '/dashboard/api.php';

/** true when leads are saved to the desk (the form shows a small "saved" note). */
export const LEADS_ENABLED = LEADS_ENDPOINT.trim() !== '';
