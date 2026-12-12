/**
 * Indicative fare data shown at the top of every route page.
 *
 * HOW TO UPDATE (weekly is ideal, monthly at minimum):
 * 1. Change FARES_CHECKED_ON to the date you re-checked fares.
 * 2. Update the numbers below from your own recent quotes or airline/OTA searches.
 * 3. Run `npm run build` (or push to main) so every page and title picks up the new figures.
 *
 * All figures are INDICATIVE low fares, not guaranteed prices. Pages always say so.
 */

import { GDS_ROUTE_INTEL } from './gdsSupply';

export const FARES_CHECKED_ON = '11 Dec 2026';
export const FARES_CHECKED_ON_ISO = '2026-12-11';

/** Approximate mid-market rate used to show NPR next to AUD (Wise, late 2026). */
export const AUD_TO_NPR = 107;

export interface RouteFareRow {
  airline: string;
  via: string;
  duration: string;
  baggage: string;
  /** Indicative lowest one-way fare seen, in the route's main currency (see RouteFare.currency). */
  from?: number;
}

export interface RouteFare {
  currency: 'AUD' | 'NPR' | 'USD';
  /** Lowest one-way fare seen recently (main currency). */
  oneWayFrom?: number;
  /** Lowest return fare seen recently (main currency). */
  returnFrom?: number;
  /** For domestic Nepal routes: official published band for Nepali citizens (one-way). */
  bandLow?: number;
  bandHigh?: number;
  rows: RouteFareRow[];
  cheapestMonths: string;
  peakMonths: string;
  bookAhead: string;
  source: string;
}

export function formatMoney(amount: number, currency: RouteFare['currency']): string {
  const n = Math.round(amount).toLocaleString('en-US');
  if (currency === 'AUD') return `AU$${n}`;
  if (currency === 'USD') return `US$${n}`;
  return `NPR ${n}`;
}

export function audToNpr(aud: number): number {
  return Math.round((aud * AUD_TO_NPR) / 100) * 100;
}

export function nprToAud(npr: number): number {
  return Math.round(npr / AUD_TO_NPR / 10) * 10;
}

/** Short price phrase for titles and the first screen, e.g. "from AU$1,076 return". */
export function farePriceLine(fare: RouteFare): string {
  if (fare.bandLow) return `from ${formatMoney(fare.bandLow, fare.currency)}`;
  if (fare.returnFrom) return `from ${formatMoney(fare.returnFrom, fare.currency)} return`;
  if (fare.oneWayFrom) return `from ${formatMoney(fare.oneWayFrom, fare.currency)} one-way`;
  return 'fare on request';
}

/** Equivalent in the other currency for Australia routes. */
export function fareEquivalent(amount: number, currency: RouteFare['currency']): string | undefined {
  if (currency === 'AUD') return `≈ NPR ${audToNpr(amount).toLocaleString('en-US')}`;
  if (currency === 'NPR' && amount >= 40000) return `≈ AU$${nprToAud(amount).toLocaleString('en-US')}`;
  return undefined;
}

/* ------------------------------------------------------------------ */
/* Australia <-> Nepal                                                 */
/* Source: public fare-comparison listings (momondo.com.au, Traveloka) */
/* seen Sep–Dec 2026. Lowest fares are often 2-stop China Eastern /    */
/* China Southern itineraries; 1-stop fares cost more.                 */
/* ------------------------------------------------------------------ */

const AU_SOURCE =
  'Lowest fares seen on public fare-comparison sites (momondo.com.au, Traveloka) between Sep and Dec 2026, reviewed on the date shown. Cheapest fares are often 2-stop itineraries; one-stop fares cost more. Live fares change daily.';

const AU_TO_KTM: Record<string, RouteFare> = {
  'sydney-to-kathmandu': {
    currency: 'AUD',
    oneWayFrom: 476,
    returnFrom: 1081,
    rows: [
      { airline: 'China Eastern', via: 'Shanghai + 1 more stop', duration: '30h+ (2 stops)', baggage: '23 kg typical', from: 483 },
      { airline: 'Batik Air Malaysia', via: 'Kuala Lumpur', duration: '15–20h', baggage: '20–30 kg by fare', from: 832 },
      { airline: 'Malaysia Airlines', via: 'Kuala Lumpur', duration: '15–20h', baggage: '30 kg typical', from: 943 },
      { airline: 'China Southern', via: 'Guangzhou', duration: '16–24h', baggage: '2 × 23 kg typical', from: 957 },
      { airline: 'Thai Airways', via: 'Bangkok', duration: '15–20h', baggage: '30 kg typical', from: 1189 },
      { airline: 'Singapore Airlines', via: 'Singapore', duration: '15–19h', baggage: '30 kg typical', from: 1266 },
    ],
    cheapestMonths: 'January to March (February is usually cheapest)',
    peakMonths: 'mid-December to January (Australian summer holidays) and September to October (Dashain)',
    bookAhead: 'Book 6 to 10 weeks ahead; for Dashain and Christmas, book by July.',
    source: AU_SOURCE,
  },
  'melbourne-to-kathmandu': {
    currency: 'AUD',
    returnFrom: 1075,
    rows: [
      { airline: 'China Southern', via: 'Guangzhou', duration: '17–25h', baggage: '2 × 23 kg typical', from: 858 },
      { airline: 'Malaysia Airlines', via: 'Kuala Lumpur', duration: '16–21h', baggage: '30 kg typical', from: 868 },
      { airline: 'China Eastern', via: 'Shanghai', duration: '20h+', baggage: '23 kg typical', from: 870 },
      { airline: 'Singapore Airlines', via: 'Singapore', duration: '16–20h', baggage: '30 kg typical', from: 924 },
      { airline: 'SriLankan Airlines', via: 'Colombo', duration: '18h+', baggage: '30 kg typical', from: 984 },
      { airline: 'Cathay Pacific', via: 'Hong Kong', duration: '17–22h', baggage: '23–30 kg by fare', from: 1142 },
    ],
    cheapestMonths: 'February and March',
    peakMonths: 'mid-December to January and September to October (Dashain)',
    bookAhead: 'Book 6 to 10 weeks ahead; for Dashain and Christmas, book by July.',
    source: AU_SOURCE,
  },
  'brisbane-to-kathmandu': {
    currency: 'AUD',
    oneWayFrom: 549,
    returnFrom: 1287,
    rows: [
      { airline: 'China Southern', via: 'Guangzhou', duration: '18–26h', baggage: '2 × 23 kg typical', from: 849 },
      { airline: 'China Eastern', via: 'Shanghai + 1 more stop', duration: '30h+ (2 stops)', baggage: '23 kg typical', from: 893 },
      { airline: 'Malaysia Airlines', via: 'Kuala Lumpur', duration: '17–22h', baggage: '30 kg typical', from: 922 },
      { airline: 'Batik Air Malaysia', via: 'Kuala Lumpur', duration: '17–22h', baggage: '20–30 kg by fare', from: 941 },
      { airline: 'Singapore Airlines', via: 'Singapore', duration: '17–21h', baggage: '30 kg typical', from: 968 },
      { airline: 'Cathay Pacific', via: 'Hong Kong', duration: '18–23h', baggage: '23–30 kg by fare', from: 1220 },
    ],
    cheapestMonths: 'April and May',
    peakMonths: 'mid-December to January and September to October (Dashain)',
    bookAhead: 'Book 6 to 10 weeks ahead; for Dashain and Christmas, book by July.',
    source: AU_SOURCE,
  },
  'perth-to-kathmandu': {
    currency: 'AUD',
    oneWayFrom: 481,
    returnFrom: 1076,
    rows: [
      { airline: 'Malaysia Airlines', via: 'Kuala Lumpur', duration: '12–18h', baggage: '30 kg typical', from: 729 },
      { airline: 'China Southern', via: 'Guangzhou', duration: '16–24h', baggage: '2 × 23 kg typical', from: 767 },
      { airline: 'Singapore Airlines', via: 'Singapore', duration: '12–17h', baggage: '30 kg typical', from: 792 },
      { airline: 'Batik Air Malaysia', via: 'Kuala Lumpur', duration: '12–18h', baggage: '20–30 kg by fare', from: 831 },
      { airline: 'Thai Airways', via: 'Bangkok', duration: '13–18h', baggage: '30 kg typical', from: 938 },
      { airline: 'Cathay Pacific', via: 'Hong Kong', duration: '16–22h', baggage: '23–30 kg by fare', from: 993 },
    ],
    cheapestMonths: 'March and August',
    peakMonths: 'mid-December to January and September to October (Dashain)',
    bookAhead: 'Book 5 to 8 weeks ahead; Perth has the most one-stop choice, so late seats appear more often.',
    source: AU_SOURCE,
  },
  'adelaide-to-kathmandu': {
    currency: 'AUD',
    oneWayFrom: 684,
    returnFrom: 1387,
    rows: [
      { airline: 'Malaysia Airlines', via: 'Kuala Lumpur', duration: '16–22h', baggage: '30 kg typical', from: 914 },
      { airline: 'China Southern', via: 'Guangzhou', duration: '18–26h', baggage: '2 × 23 kg typical', from: 934 },
      { airline: 'Singapore Airlines', via: 'Singapore', duration: '15–20h', baggage: '30 kg typical', from: 995 },
      { airline: 'Qatar Airways', via: 'Doha (often + Sydney/Melbourne)', duration: '24h+', baggage: '30 kg typical', from: 1291 },
      { airline: 'Cathay Pacific', via: 'Hong Kong', duration: '18–24h', baggage: '23–30 kg by fare', from: 1350 },
    ],
    cheapestMonths: 'January and April',
    peakMonths: 'mid-December to January and September to October (Dashain)',
    bookAhead: 'Book 8 to 10 weeks ahead; Adelaide has fewer seats, so fares rise faster.',
    source: AU_SOURCE,
  },
};

/* Kathmandu -> Australia: one-way NPR desk ranges already used on the site. */
const KTM_TO_AU_SOURCE =
  'Nepal Flight Hub desk quote range for one-way tickets from Kathmandu, reviewed on the date shown. Student fares with extra baggage depend on fare class and documents. Live fares change daily.';

const KTM_TO_AU_ROWS: RouteFareRow[] = [
  { airline: 'Malaysia Airlines', via: 'Kuala Lumpur', duration: '14–19h', baggage: '30 kg; student fares up to 40 kg', from: 84000 },
  { airline: 'Cathay Pacific', via: 'Hong Kong', duration: '15–20h', baggage: 'Extra 23 kg on eligible student fares', from: 92000 },
  { airline: 'Singapore Airlines', via: 'Singapore', duration: '14–18h', baggage: '30 kg; student fares up to 40 kg', from: 96000 },
  { airline: 'Qatar Airways', via: 'Doha', duration: '20h+', baggage: '30 kg; Student Club extras', from: 105000 },
];

function ktmToAu(cheapest: string, extraNote = ''): RouteFare {
  return {
    currency: 'NPR',
    oneWayFrom: 84000,
    rows: KTM_TO_AU_ROWS,
    cheapestMonths: cheapest,
    peakMonths: 'January to February and June to July (university intakes), plus December',
    bookAhead: `Book 5 to 8 weeks before your intake date to keep student baggage fares low.${extraNote}`,
    source: KTM_TO_AU_SOURCE,
  };
}

const KTM_TO_AU: Record<string, RouteFare> = {
  'kathmandu-to-sydney': ktmToAu('March to May and August to October'),
  'kathmandu-to-melbourne': ktmToAu('March to May and August to October'),
  'kathmandu-to-brisbane': ktmToAu('March to May and August to October'),
  'kathmandu-to-perth': ktmToAu('March to May and August to October', ' Perth often has the shortest one-stop trips.'),
  'kathmandu-to-adelaide': ktmToAu('March to May and August to October'),
};

/* ------------------------------------------------------------------ */
/* Nepal domestic                                                      */
/* Source: official airline fare ranges for Nepali citizens published  */
/* 1 Apr 2026 after the fuel-surcharge revision (Himal Press). Same    */
/* fare applies in both directions. Foreign nationals pay USD fares.   */
/* ------------------------------------------------------------------ */

const DOMESTIC_SOURCE =
  'Official one-way fare range for Nepali citizens (taxes and fuel surcharge included) published by airlines on 1 Apr 2026, reviewed on the date shown. Foreign nationals pay separate USD fares. Fuel surcharges change often; we confirm the exact fare before you pay.';

const DOMESTIC_PEAK = 'October to November (Dashain, Tihar and trekking season) and March to April';
const DOMESTIC_CHEAP = 'June to August (monsoon) and January, outside festival weeks';

function domestic(
  low: number,
  high: number,
  rows: RouteFareRow[],
  extra?: Partial<RouteFare>,
): RouteFare {
  return {
    currency: 'NPR',
    bandLow: low,
    bandHigh: high,
    rows,
    cheapestMonths: DOMESTIC_CHEAP,
    peakMonths: DOMESTIC_PEAK,
    bookAhead: 'Book 1 to 3 weeks ahead; for Dashain and Tihar, book a month or more ahead.',
    source: DOMESTIC_SOURCE,
    ...extra,
  };
}

const DOMESTIC_PAIRS: Record<string, RouteFare> = {
  pokhara: domestic(5515, 8605, []),
  bhairahawa: domestic(7006, 11016, []),
  biratnagar: domestic(8088, 12765, []),
  janakpur: domestic(4565, 7070, []),
  bharatpur: domestic(3885, 5973, []),
  nepalgunj: domestic(10800, 17148, []),
  dhangadhi: domestic(14457, 23059, []),
  bhadrapur: domestic(9989, 15837, []),
  tumlingtar: domestic(6327, 9920, []),
  simara: domestic(3344, 5098, []),
  rajbiraj: domestic(8512, 10750, []),
};

/** Surkhet: only the Oct 2025 ceiling is published; show it as a reference, not a band. */
const SURKHET_FARE: RouteFare = {
  currency: 'NPR',
  rows: [],
  cheapestMonths: DOMESTIC_CHEAP,
  peakMonths: DOMESTIC_PEAK,
  bookAhead: 'Book 1 to 3 weeks ahead; for Dashain and Tihar, book a month or more ahead.',
  source:
    'The last published fare we could verify was a NPR 9,030 ceiling (Oct 2025), before the April 2026 fuel-surcharge rise, so today’s fare is higher. Ask us for the current fare.',
};

function domesticFareFor(slug: string): RouteFare | undefined {
  const m = slug.match(/^kathmandu-to-([a-z]+)$/) ?? slug.match(/^([a-z]+)-to-kathmandu$/);
  if (!m) return undefined;
  if (m[1] === 'surkhet') return SURKHET_FARE;
  return DOMESTIC_PAIRS[m[1]];
}

/* ------------------------------------------------------------------ */
/* Gulf & Malaysia -> Kathmandu                                        */
/* Source: momondo.com listings Sep–Oct 2026 (USD).                    */
/* ------------------------------------------------------------------ */

const GULF_SOURCE =
  'Lowest one-way fares seen on public fare-comparison sites (momondo) in Sep–Oct 2026, reviewed on the date shown. Fares rise sharply before Dashain and Tihar. Live fares change daily.';

const GULF_TO_KTM: Record<string, RouteFare> = {
  'doha-to-kathmandu': {
    currency: 'USD',
    oneWayFrom: 152,
    rows: [
      { airline: 'Jazeera Airways', via: 'Kuwait', duration: '7–12h', baggage: 'By fare (often 20–30 kg)', from: 152 },
      { airline: 'Air Arabia', via: 'Sharjah', duration: '7–12h', baggage: 'By fare (often 20–30 kg)', from: 165 },
      { airline: 'Himalaya Airlines', via: 'Nonstop', duration: 'about 4h 10m', baggage: '30 kg typical' },
      { airline: 'Nepal Airlines', via: 'Nonstop', duration: 'about 4h 10m', baggage: '30 kg typical' },
      { airline: 'Qatar Airways', via: 'Nonstop', duration: 'about 4h 10m', baggage: '25–30 kg typical' },
    ],
    cheapestMonths: 'Late October to early December and February to March',
    peakMonths: 'August to October (before Dashain and Tihar)',
    bookAhead: 'For Dashain and Tihar, book 6 to 8 weeks ahead.',
    source: GULF_SOURCE,
  },
  'dubai-to-kathmandu': {
    currency: 'USD',
    oneWayFrom: 186,
    rows: [
      { airline: 'flydubai', via: 'Nonstop', duration: 'about 4h', baggage: 'By fare (20–30 kg)' },
      { airline: 'Himalaya Airlines', via: 'Nonstop', duration: 'about 4h', baggage: '30 kg typical' },
      { airline: 'Nepal Airlines', via: 'Nonstop', duration: 'about 4h', baggage: '30 kg typical' },
      { airline: 'Kuwait Airways', via: 'Kuwait', duration: '8–12h', baggage: '30 kg typical' },
      { airline: 'Air India', via: 'Delhi', duration: '9–13h', baggage: '25–30 kg typical', from: 186 },
    ],
    cheapestMonths: 'Late October to early December and February to March',
    peakMonths: 'August to October (before Dashain and Tihar)',
    bookAhead: 'For Dashain and Tihar, book 6 to 8 weeks ahead.',
    source: GULF_SOURCE,
  },
};


/* ------------------------------------------------------------------ */
/* Kathmandu -> abroad (customers in Nepal). NPR desk ranges per       */
/* airline from gdsSupply.ts, shown with an NPR headline.              */
/* ------------------------------------------------------------------ */

const OUTBOUND_SEASONS: Record<string, { cheap: string; peak: string; ahead: string }> = {
  australia: {
    cheap: 'March to May and August to October',
    peak: 'January to February and June to July (university intakes), plus December',
    ahead: 'Book 5 to 8 weeks before your intake date to keep student baggage fares low.',
  },
  gulf: {
    cheap: 'February to June',
    peak: 'November to January, when workers fly back after Dashain, Tihar and leave',
    ahead: 'Book 2 to 4 weeks ahead, once your visa and labour approval are ready.',
  },
  asia: {
    cheap: 'May to June and November',
    peak: 'March to April and September to October (Japan and Korea intakes)',
    ahead: 'Book 4 to 6 weeks before your intake or start date.',
  },
  uk: {
    cheap: 'February to May',
    peak: 'August to September (UK intake) and December',
    ahead: 'Book 6 to 8 weeks before your course starts.',
  },
  india: {
    cheap: 'January, then February to March and June to September',
    peak: 'October to November (Dashain, Tihar, Chhath, Diwali) and late December',
    ahead: 'Book 1 to 3 weeks ahead; festival weeks need a month.',
  },
  canada: {
    cheap: 'February to May',
    peak: 'August to September (intake) and December',
    ahead: 'Book 6 to 8 weeks ahead.',
  },
};

const OUTBOUND_REGION: Record<string, keyof typeof OUTBOUND_SEASONS> = {
  'kathmandu-to-sydney': 'australia',
  'kathmandu-to-melbourne': 'australia',
  'kathmandu-to-dubai': 'gulf',
  'kathmandu-to-sharjah': 'gulf',
  'kathmandu-to-doha': 'gulf',
  'kathmandu-to-kuala-lumpur': 'gulf',
  'kathmandu-to-tokyo': 'asia',
  'kathmandu-to-seoul': 'asia',
  'kathmandu-to-london': 'uk',
  'kathmandu-to-delhi': 'india',
  'kathmandu-to-toronto': 'canada',
};

function firstNpr(text: string): number | undefined {
  const m = text.match(/NPR\s*([\d,]+)/);
  return m ? Number(m[1].replace(/,/g, '')) : undefined;
}

function outboundFromDesk(slug: string): RouteFare | undefined {
  const region = OUTBOUND_REGION[slug];
  const intel = GDS_ROUTE_INTEL[slug];
  if (!region || !intel) return undefined;
  const low = firstNpr(intel.indicativeWindow);
  if (!low) return undefined;
  const season = OUTBOUND_SEASONS[region];
  return {
    currency: 'NPR',
    oneWayFrom: low,
    rows: intel.carriers.map((c) => {
      const [path, time] = c.routing.split('·').map((x) => x.trim());
      return {
        airline: c.carrier,
        via: path ?? c.routing,
        duration: time ?? '',
        baggage: c.baggage,
        from: firstNpr(c.indicativeRange),
      };
    }),
    cheapestMonths: season.cheap,
    peakMonths: season.peak,
    bookAhead: season.ahead,
    source:
      'Nepal Flight Hub desk quote range for one-way tickets from Kathmandu, including taxes, reviewed on the date shown. Student and work fares depend on documents and fare class. Live fares change daily.',
  };
}

const ALL_FARES: Record<string, RouteFare> = { ...AU_TO_KTM, ...KTM_TO_AU, ...GULF_TO_KTM };

export function getRouteFare(slug: string): RouteFare | undefined {
  return outboundFromDesk(slug) ?? ALL_FARES[slug] ?? domesticFareFor(slug);
}
