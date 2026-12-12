import type { FlightRouteSeo } from './seoRoutes';

/**
 * Kathmandu ⇄ Delhi facts (checked Dec 2026).
 * Sources: Trip.com KTM-DEL price insights (Nov 2026), Cleartrip KTM-DEL schedule (Dec 2026),
 * Air India route page (Nov 2026). Schedules change each season: confirm on booking.
 */
const INR_TO_NPR = 1.6;
const npr = (inr: number) => `NPR ${Math.round((inr * INR_TO_NPR) / 100) * 100}`.replace(/(\d)(?=(\d{3})+$)/g, '$1,');

const AT_A_GLANCE = {
  heading: 'Kathmandu–Delhi at a glance',
  table: {
    head: ['', 'Kathmandu ⇄ Delhi'],
    rows: [
      ['Distance', 'About 815 km'],
      ['Nonstop flight time', '1h 45m to 2h'],
      ['Nonstop airlines', 'Air India, IndiGo, Nepal Airlines'],
      ['Nonstop flights', 'About 10 to 12 a day (around 84 a week)'],
      ['Delhi terminal', 'Terminal 3 (check your ticket)'],
      ['Time difference', 'Nepal is 15 minutes ahead of India'],
      ['Visa', 'None for Nepali and Indian citizens; other passports need an Indian visa or a Nepal visa'],
    ],
  },
  note: 'Flight counts and terminal from Trip.com and Air India route pages, Nov–Dec 2026.',
};

const FARE_BY_MONTH = {
  heading: 'When is Kathmandu to Delhi cheapest?',
  paragraphs: [
    `Trip.com’s price data (Nov 2026) shows January as the cheapest month to book, averaging about ₹8,436 one-way (around ${npr(8436)}), and November as the most expensive, about ₹12,164 (around ${npr(12164)}). Tuesday was the cheapest day to fly and Sunday the dearest.`,
  ],
  table: {
    head: ['Period', 'Fares', 'Why'],
    rows: [
      ['January', 'Lowest', 'After the festival and holiday rush'],
      ['February to March, June to September', 'Low to medium', 'Normal demand; monsoon months are quieter'],
      ['April to May', 'Medium to high', 'Indian school summer holidays'],
      ['October to November', 'Highest', 'Dashain, Tihar, Chhath and Diwali'],
      ['Late December', 'High', 'Year-end holidays'],
    ],
  },
  note: 'Patterns, not quotes. Send us your date for today’s fare.',
};

const DEPARTURES_FROM_KTM = {
  heading: 'Typical nonstop departure times from Kathmandu',
  table: {
    head: ['Airline', 'Departures (Kathmandu time)'],
    rows: [
      ['Air India', 'About 06:30, 07:35, 10:05, 14:55, 17:10 and 21:40'],
      ['IndiGo', 'About 10:45, 14:05, 17:10 and 20:50'],
      ['Nepal Airlines', 'About 13:45'],
    ],
  },
  note: 'Times as listed on Cleartrip in December 2026. Schedules change by season and day; we confirm the exact flight before you pay.',
};

const DELHI_AIRPORT = {
  heading: 'Delhi airport and connections',
  bullets: [
    'Kathmandu flights arrive at Indira Gandhi International Terminal 3. The Airport Express metro reaches New Delhi railway station in about 15 to 20 minutes; taxis and app cabs wait outside.',
    'Connecting onward on one ticket: your bags go through. On separate tickets: collect bags, clear immigration and check in again, so allow 4 to 5 hours.',
    'Nepali citizens flying from India to a Gulf country may need a No Objection Certificate (NOC) from the Embassy of Nepal in New Delhi. Ask us before you book this route.',
    'Nepali citizens: a passport or original citizenship certificate is accepted for India, but some airlines (IndiGo is often mentioned) may insist on a passport or voter ID. Carry your passport if you have one.',
  ],
};

const KTM_AIRPORT = {
  heading: 'At Tribhuvan airport, Kathmandu',
  bullets: [
    'Reach the international terminal about 3 hours before departure, and 4 hours in Dashain, Tihar and Chhath weeks.',
    'Check in, then clear Nepal departure immigration and security. India flights board from the same gates as other international flights.',
    'Sit on the right side of the aircraft to Delhi for Himalayan views on a clear day.',
  ],
};

const ARRIVING_KTM = {
  heading: 'Arriving in Kathmandu from Delhi',
  bullets: [
    'Indian and Nepali citizens go through the citizens’ immigration counters with their passport or accepted ID; other nationalities get a Nepal visa on arrival or apply online before travel.',
    'Flying on to Pokhara, Lumbini or Janakpur? Collect your bags and walk to the domestic terminal; allow 3 to 4 hours, or fly the next morning.',
    'Indian citizens pay the Nepali (rupee) fare on Nepal domestic flights.',
  ],
};

export const DELHI_EXTRAS: Record<string, FlightRouteSeo['extraSections']> = {
  'kathmandu-to-delhi': [AT_A_GLANCE, DEPARTURES_FROM_KTM, FARE_BY_MONTH, KTM_AIRPORT, DELHI_AIRPORT],
  'delhi-to-kathmandu': [AT_A_GLANCE, FARE_BY_MONTH, ARRIVING_KTM, DELHI_AIRPORT],
};
