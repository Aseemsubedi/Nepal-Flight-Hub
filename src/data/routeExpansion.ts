import type { FlightRouteSeo } from './seoRoutes';
import { FARES_CHECKED_ON, farePriceLine, getRouteFare } from './routeFares';

/**
 * Route pages added in the Dec 2026 rebuild:
 * - Australia <-> Kathmandu (Sydney, Melbourne, Brisbane, Perth, Adelaide), both directions
 * - Missing Nepal domestic routes and their return legs
 * - Gulf & Malaysia -> Kathmandu return legs for workers flying home
 */

const PHONE = '+977 9857619999';

function sp(price: string): string {
  return price ? ` ${price}` : '';
}

function priceFor(slug: string): string {
  const fare = getRouteFare(slug);
  return fare ? farePriceLine(fare) : '';
}

/* ================================================================== */
/* AUSTRALIA                                                           */
/* ================================================================== */

interface AuCity {
  key: string;
  city: string;
  code: string;
  state: string;
  /** Nepal time difference in Australian summer / winter. */
  timeDiff: string;
  airportNote: string;
  communityNote: string;
  durationText: string;
  /** Student-specific fact for this city (outbound page) */
  studyNote?: string;
}

const AU_CITIES: AuCity[] = [
  {
    key: 'sydney',
    city: 'Sydney',
    code: 'SYD',
    state: 'NSW',
    timeDiff:
      'Sydney is 5 hours 15 minutes ahead of Nepal during Australian daylight saving (October to April) and 4 hours 15 minutes ahead the rest of the year.',
    airportNote:
      'All Kathmandu itineraries leave from Sydney Kingsford Smith International (T1). Allow 3 hours for check-in, and longer in December and before Dashain.',
    communityNote:
      'Sydney has the largest Nepali community in Australia, so Dashain, Tihar and Christmas seats sell out early.',
    durationText: '15h–20h with 1 stop',
  },
  {
    key: 'melbourne',
    city: 'Melbourne',
    code: 'MEL',
    state: 'VIC',
    timeDiff:
      'Melbourne is 5 hours 15 minutes ahead of Nepal during Australian daylight saving (October to April) and 4 hours 15 minutes ahead the rest of the year.',
    airportNote:
      'Most Kathmandu itineraries leave from Melbourne Tullamarine (MEL), Terminal 2. If a cheap fare departs from Avalon (AVV) instead, allow about an hour by road from the city and check the airport on the ticket before you pay.',
    communityNote:
      'Melbourne’s student community (Deakin, RMIT, Monash, La Trobe, VU) drives demand in late June and December, when semester breaks start.',
    durationText: '16h–21h with 1 stop',
  },
  {
    key: 'brisbane',
    city: 'Brisbane',
    code: 'BNE',
    state: 'QLD',
    timeDiff:
      'Brisbane is 4 hours 15 minutes ahead of Nepal all year, because Queensland has no daylight saving.',
    airportNote:
      'Flights leave from Brisbane International Terminal. Some cheaper fares route via Sydney first; we prefer one ticket with bags checked through to Kathmandu.',
    communityNote:
      'Brisbane fares are usually a little higher than Sydney’s, so it can pay to compare a one-ticket connection through Sydney or Singapore.',
    durationText: '17h–22h with 1 stop',
    studyNote: 'Brisbane students at UQ, QUT and Griffith start semester 1 in late February, so late-January seats from Kathmandu go first: book once your CoE arrives.',
  },
  {
    key: 'perth',
    city: 'Perth',
    code: 'PER',
    state: 'WA',
    timeDiff: 'Perth is 2 hours 15 minutes ahead of Nepal all year (no daylight saving in WA).',
    airportNote:
      'Flights leave from Perth Airport Terminal 1 International. Perth is closest to South-East Asia, so it has the shortest one-stop trips to Kathmandu from Australia.',
    communityNote:
      'Perth has the shortest trips and often the lowest one-stop fares to Nepal, via Kuala Lumpur, Singapore or Bangkok.',
    durationText: '12h–18h with 1 stop',
    studyNote: 'Perth has the shortest one-stop trips from Kathmandu of any Australian city; students heading to Curtin, ECU, Murdoch or UWA often connect in Kuala Lumpur or Singapore.',
  },
  {
    key: 'adelaide',
    city: 'Adelaide',
    code: 'ADL',
    state: 'SA',
    timeDiff:
      'Adelaide is 4 hours 45 minutes ahead of Nepal during daylight saving (October to April) and 3 hours 45 minutes ahead the rest of the year.',
    airportNote:
      'Flights leave from Adelaide Airport. Fewer airlines fly from Adelaide, so many trips connect through Singapore, Kuala Lumpur, Sydney or Melbourne.',
    communityNote:
      'Adelaide has fewer seats than the east coast, so fares climb faster. Booking 8 to 10 weeks ahead helps.',
    durationText: '15h–24h with 1–2 stops',
    studyNote: 'Adelaide is a regional city for migration purposes; students at Flinders, Adelaide University and TAFE SA usually connect through Kuala Lumpur, Singapore or Melbourne.',
  },
];

function auAirlines(slug: string): string[] {
  const fare = getRouteFare(slug);
  return fare ? fare.rows.map((r) => r.airline) : [];
}

function auToKtm(c: AuCity): FlightRouteSeo {
  const slug = `${c.key}-to-kathmandu`;
  const price = priceFor(slug);
  const fare = getRouteFare(slug);
  return {
    slug,
    titleTag: `${c.city} to Kathmandu Flights${sp(price)} | Nepal Flight Hub`,
    metaDescription: `${c.city} to Kathmandu flights${price ? ` ${price} (checked ${FARES_CHECKED_ON})` : ''}. Compare airlines and stopovers, pay in AUD, get a fare on WhatsApp from a real agent.`,
    h1: `${c.city} to Kathmandu Flights (${c.code} → KTM)`,
    fromCity: c.city,
    fromCode: c.code,
    toCity: 'Kathmandu',
    toCode: 'KTM',
    category: 'International',
    flightDuration: c.durationText,
    frequency: 'Daily one-stop connections',
    airlines: auAirlines(slug),
    baggageAllowance: '23 kg to 30 kg on most economy fares; 2 × 23 kg on some carriers',
    highlights: [
      `One ticket from ${c.city} to Kathmandu with bags checked through, so you don’t collect luggage at the stopover.`,
      'Pay in AUD from Australia, or let family in Nepal pay in NPR by eSewa, Khalti, ConnectIPS or bank transfer.',
      'Add a domestic leg on the same booking: Kathmandu to Pokhara, Bhairahawa, Biratnagar, Nepalgunj or Dhangadhi.',
      c.communityNote,
    ],
    bookingTips: [
      `Cheapest months from ${c.city}: ${fare?.cheapestMonths ?? 'ask us'}.`,
      fare?.bookAhead ?? 'Book 6 to 10 weeks ahead.',
      'If you need to be home for Dashain Tika or Tihar, book by July: seats in the last two weeks of September sell first.',
      c.airportNote,
    ],
    faqs: [
      {
        question: `How much is a flight from ${c.city} to Kathmandu?`,
        answer: !price
          ? `Usually a little more than the Sydney fare, because most trips add a domestic flight. Send us your dates on WhatsApp for today’s fare.`
          : `The lowest fares we saw recently were ${price}${fare?.oneWayFrom ? ` (one-way from AU$${fare.oneWayFrom.toLocaleString('en-US')})` : ''}, checked ${FARES_CHECKED_ON}. The cheapest fares are often two-stop trips; one-stop fares on Malaysia Airlines, Singapore Airlines or Thai usually cost a few hundred dollars more. Send us your dates on WhatsApp for today’s fare.`,
      },
      {
        question: `Is there a direct flight from ${c.city} to Kathmandu?`,
        answer: `No. There is no nonstop flight between Australia and Nepal. The quickest trips from ${c.city} take ${c.durationText}, usually via Kuala Lumpur, Singapore, Bangkok, Hong Kong or Guangzhou.`,
      },
      {
        question: `What is the cheapest month to fly ${c.city} to Kathmandu?`,
        answer: `Usually ${fare?.cheapestMonths ?? 'outside school holidays'}. The most expensive times are ${fare?.peakMonths ?? 'December and Dashain'}.`,
      },
      {
        question: 'Which stopover is best for a Nepali passport holder?',
        answer:
          'On one ticket with bags checked through, airside transit in Kuala Lumpur, Singapore, Bangkok and Hong Kong is normally straightforward. Transit rules change, so we check them for your passport and visa before the ticket is issued.',
      },
      {
        question: 'Do Australian citizens need a visa for Nepal?',
        answer:
          'Yes. Australian passport holders can get a Nepal tourist visa on arrival at Kathmandu airport or apply online before travel. Check the current fee on the Nepal Department of Immigration website before you fly.',
      },
      {
        question: 'Can my family in Nepal pay for my ticket?',
        answer:
          'Yes. You can pay in AUD from Australia, or your family can pay in NPR in Nepal by eSewa, Khalti, ConnectIPS or bank transfer. The e-ticket is issued through our authorised ticketing partner once payment is confirmed.',
      },
      {
        question: `What is the time difference between ${c.city} and Nepal?`,
        answer: c.timeDiff,
      },
      {
        question: 'Can you add a Pokhara or other domestic flight to my trip?',
        answer:
          'Yes. We book the domestic leg on the same trip and plan enough time at Kathmandu airport to move from the international to the domestic terminal.',
      },
    ],
    relatedSlugs: [`kathmandu-to-${c.key}`, 'kathmandu-to-pokhara'],
  };
}

function ktmToAu(c: AuCity): FlightRouteSeo {
  const slug = `kathmandu-to-${c.key}`;
  const price = priceFor(slug);
  return {
    slug,
    titleTag: `Kathmandu to ${c.city} Flights${sp(price)} | Nepal Flight Hub`,
    metaDescription: `Kathmandu to ${c.city} flights ${price} (checked ${FARES_CHECKED_ON}). Student fares with extra baggage, transit-safe routes, pay in NPR or AUD.`,
    h1: `Kathmandu to ${c.city} Flights (KTM → ${c.code})`,
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: c.city,
    toCode: c.code,
    category: 'International',
    flightDuration: c.durationText,
    frequency: 'Daily one-stop connections',
    airlines: auAirlines(slug),
    baggageAllowance: '30 kg standard; student fares with 40 kg or an extra 23 kg bag on eligible tickets',
    highlights: [
      `Student fares for ${c.city} intakes: we apply student fare classes with your CoE or subclass 500 visa so you get the extra baggage the airline offers.`,
      'One ticket with bags checked through to Australia, so you stay airside at the stopover.',
      'Parents can pay in NPR (eSewa, Khalti, ConnectIPS, bank), or relatives in Australia can pay in AUD.',
      c.communityNote,
      ...(c.studyNote ? [c.studyNote] : []),
    ],
    bookingTips: [
      'Send us your passport, visa grant and CoE before ticketing, so we can check which student fares you qualify for.',
      'Arrive at Tribhuvan International Airport 3 hours before departure; queues are longest in late January, February, June and July.',
      'Declare food, medicine and spices on your Australian Incoming Passenger Card. Undeclared items can mean fines at the airport.',
      c.airportNote,
    ],
    faqs: [
      {
        question: `How much is a Kathmandu to ${c.city} flight ticket?`,
        answer: `One-way tickets ${price} (checked ${FARES_CHECKED_ON}). Student fares with extra baggage usually cost more than the lowest fare. Message us on WhatsApp with your date for today’s price.`,
      },
      {
        question: `How much baggage do students get from Kathmandu to ${c.city}?`,
        answer:
          'It depends on the airline and fare class. Standard economy is usually 30 kg. Several airlines give students 40 kg, or an extra 23 kg bag, on eligible fares with proof of study. We confirm the allowance on your ticket before you pay.',
      },
      {
        question: `Is there a direct flight from Kathmandu to ${c.city}?`,
        answer: `No. All trips have at least one stop, usually Kuala Lumpur, Singapore, Hong Kong, Bangkok or Guangzhou. The quickest take ${c.durationText}.`,
      },
      {
        question: 'Do I need a transit visa on the way to Australia?',
        answer:
          'On one ticket with bags checked through, Nepali passport holders normally stay airside without a transit visa at the main Asian hubs. Rules change, so we check your exact route before the ticket is issued.',
      },
      {
        question: 'What documents do I need at Kathmandu airport?',
        answer:
          'Your passport, Australian visa grant notice, e-ticket and, for students, your CoE. Keep copies on your phone and on paper.',
      },
      {
        question: `What is the cheapest time to fly to ${c.city}?`,
        answer:
          'Outside the February and July intake rush, usually March to May and August to October. Book 5 to 8 weeks ahead of your intake date.',
      },
      {
        question: 'Can my relatives in Australia pay for my ticket?',
        answer:
          'Yes. Relatives in Australia can pay in AUD, and family in Nepal can pay in NPR. We send a written quote first, showing who receives the payment, and the ticket is issued once payment is confirmed.',
      },
      {
        question: `What is the time difference between Nepal and ${c.city}?`,
        answer: c.timeDiff,
      },
    ],
    relatedSlugs: [`${c.key}-to-kathmandu`],
  };
}

/** Existing Sydney & Melbourne outbound pages keep their copy; only these upgrades apply. */
export const AU_OUTBOUND_UPGRADES: Record<string, Partial<FlightRouteSeo>> = {
  'kathmandu-to-sydney': {
    titleTag: `Kathmandu to Sydney Flights ${priceFor('kathmandu-to-sydney')} | Nepal Flight Hub`,
    h1: 'Kathmandu to Sydney Flights (KTM → SYD) & Student Fares',
    toCity: 'Sydney',
    relatedSlugs: ['sydney-to-kathmandu', 'kathmandu-to-melbourne', 'kathmandu-to-perth'],
  },
  'kathmandu-to-melbourne': {
    titleTag: `Kathmandu to Melbourne Flights ${priceFor('kathmandu-to-melbourne')} | Nepal Flight Hub`,
    toCity: 'Melbourne',
    relatedSlugs: ['melbourne-to-kathmandu', 'kathmandu-to-sydney', 'kathmandu-to-adelaide'],
  },
};

export const AU_CITY_KEYS = AU_CITIES.map((c) => c.key);

const AU_PAGES: FlightRouteSeo[] = [
  ...AU_CITIES.map(auToKtm),
  ...AU_CITIES.filter((c) => c.key !== 'sydney' && c.key !== 'melbourne').map(ktmToAu),
];

/* ================================================================== */
/* NEPAL DOMESTIC                                                      */
/* ================================================================== */

interface DomesticCity {
  key: string;
  city: string;
  code: string;
  ne: string;
  region: string;
  duration: string;
  airlines: string[];
  baggage: string;
  why: string;
  transfer: string;
  seasonal: string;
  /** true when the Kathmandu -> city page already exists */
  outboundExists: boolean;
}

const STD_AIRLINES = ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)'];

const DOMESTIC_CITIES: DomesticCity[] = [
  {
    key: 'biratnagar',
    city: 'Biratnagar',
    code: 'BIR',
    ne: 'विराटनगर',
    region: 'Morang, Koshi Province',
    duration: 'about 35 min',
    airlines: STD_AIRLINES,
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Biratnagar is the busiest airport in eastern Nepal and the gateway to Itahari, Dharan and Jogbani.',
    transfer: 'Biratnagar Airport is about 15 minutes from the city centre; Itahari is about 40 minutes and Dharan about an hour by road.',
    seasonal: 'Winter fog in the Terai (late December to January) can delay early-morning flights; midday departures are more reliable.',
    outboundExists: true,
  },
  {
    key: 'bhairahawa',
    city: 'Bhairahawa',
    code: 'BWA',
    ne: 'भैरहवा',
    region: 'Rupandehi, Lumbini Province',
    duration: 'about 35 min',
    airlines: STD_AIRLINES,
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Gautam Buddha International Airport serves Bhairahawa, Butwal and Lumbini, and the Sunauli border crossing to India.',
    transfer: 'Lumbini is about 30 minutes by road; Butwal about 40 minutes; the Sunauli border about 15 minutes.',
    seasonal: 'Winter fog (late December to January) affects morning flights; book a midday flight if you have a connection.',
    outboundExists: true,
  },
  {
    key: 'nepalgunj',
    city: 'Nepalgunj',
    code: 'KEP',
    ne: 'नेपालगन्ज',
    region: 'Banke, Lumbini Province',
    duration: 'about 55 min',
    airlines: STD_AIRLINES,
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Nepalgunj is the hub for far-western and Karnali flights, with onward small-plane links to Simikot, Jumla, Dolpa and Rara.',
    transfer: 'The airport is about 15 minutes from Nepalgunj bazaar and the Rupaidiha border.',
    seasonal: 'Winter fog and hot pre-monsoon winds (May to June) can delay flights; keep a buffer day for onward mountain flights.',
    outboundExists: true,
  },
  {
    key: 'dhangadhi',
    city: 'Dhangadhi',
    code: 'DHI',
    ne: 'धनगढी',
    region: 'Kailali, Sudurpashchim Province',
    duration: 'about 1 hr 10 min',
    airlines: ['Buddha Air (U4)', 'Shree Airlines (N9)'],
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Dhangadhi is the main airport for Sudurpashchim, serving Kailali, Kanchanpur and the Gauriphanta border.',
    transfer: 'The airport is about 10 minutes from Dhangadhi city; Mahendranagar is about 1.5 hours by road.',
    seasonal: 'This is one of Nepal’s most expensive domestic routes; fares climb sharply before Dashain, Tihar and Gaura.',
    outboundExists: true,
  },
  {
    key: 'janakpur',
    city: 'Janakpur',
    code: 'JKR',
    ne: 'जनकपुर',
    region: 'Dhanusha, Madhesh Province',
    duration: 'about 25 min',
    airlines: STD_AIRLINES,
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Janakpur is home to the Janaki Temple and a key route for Chhath, Vivah Panchami and Ram Navami pilgrims.',
    transfer: 'The airport is about 10 minutes from Janaki Mandir.',
    seasonal: 'Book early for Chhath (October/November) and Vivah Panchami; fog can delay winter mornings.',
    outboundExists: true,
  },
  {
    key: 'bharatpur',
    city: 'Bharatpur',
    code: 'BHR',
    ne: 'भरतपुर',
    region: 'Chitwan, Bagmati Province',
    duration: 'about 20 min',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)'],
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Bharatpur serves Chitwan, Narayangarh and Sauraha for Chitwan National Park.',
    transfer: 'Sauraha is about 30 minutes by road; Narayangarh about 10 minutes.',
    seasonal: 'One of the cheapest domestic routes; fog can affect winter mornings.',
    outboundExists: true,
  },
  {
    key: 'lukla',
    city: 'Lukla',
    code: 'LUA',
    ne: 'लुक्ला',
    region: 'Solukhumbu, Koshi Province',
    duration: '30–35 min',
    airlines: ['Tara Air', 'Summit Air', 'Sita Air'],
    baggage: '10 kg checked + 5 kg cabin (15 kg total on small aircraft)',
    why: 'Lukla is the gateway to Everest Base Camp. In peak season many flights use Manthali (Ramechhap) instead of Kathmandu.',
    transfer: 'If your flight lands at Manthali (Ramechhap), Kathmandu is about 4 to 5 hours by road; we can book the jeep.',
    seasonal: 'Mountain weather cancels flights often. Keep 1 to 2 buffer days before your international flight home.',
    outboundExists: true,
  },
  {
    key: 'bhadrapur',
    city: 'Bhadrapur',
    code: 'BDP',
    ne: 'भद्रपुर',
    region: 'Jhapa, Koshi Province',
    duration: 'about 50 min',
    airlines: STD_AIRLINES,
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Bhadrapur (Chandragadhi) serves Jhapa, Birtamod, Kakarvitta and Ilam, and is the closest Nepali airport to Siliguri and Darjeeling.',
    transfer: 'Birtamod is about 30 minutes by road, Kakarvitta about 45 minutes, and Ilam about 3 hours.',
    seasonal: 'Winter fog (late December to January) can delay morning flights. Tea-season and Dashain weeks fill quickly.',
    outboundExists: false,
  },
  {
    key: 'tumlingtar',
    city: 'Tumlingtar',
    code: 'TMI',
    ne: 'तुम्लिङटार',
    region: 'Sankhuwasabha, Koshi Province',
    duration: 'about 35 min',
    airlines: ['Buddha Air / Yeti group (schedule varies)'],
    baggage: '15–20 kg checked + 5 kg cabin (by aircraft)',
    why: 'Tumlingtar is the gateway to Khandbari and the Makalu Base Camp and Arun Valley treks.',
    transfer: 'Khandbari is about 30 minutes by road; Makalu trekkers continue by jeep to Num.',
    seasonal: 'Fewer daily flights than the main routes, so book trekking dates early in October and April.',
    outboundExists: false,
  },
  {
    key: 'simara',
    city: 'Simara',
    code: 'SIF',
    ne: 'सिमरा',
    region: 'Bara, Madhesh Province',
    duration: 'about 20 min',
    airlines: STD_AIRLINES,
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Simara is the airport for Birgunj, Kalaiya and the Raxaul border, Nepal’s busiest trade crossing.',
    transfer: 'Birgunj is about 30 minutes by road; Hetauda about 45 minutes.',
    seasonal: 'The cheapest domestic route from Kathmandu, and a fast alternative to the Kathmandu–Birgunj highway.',
    outboundExists: false,
  },
  {
    key: 'surkhet',
    city: 'Surkhet',
    code: 'SKH',
    ne: 'सुर्खेत',
    region: 'Birendranagar, Karnali Province',
    duration: 'about 1 hr',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)'],
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Surkhet (Birendranagar) is the capital of Karnali Province and a link to Jumla, Dailekh and Kalikot.',
    transfer: 'The airport is about 10 minutes from Birendranagar.',
    seasonal: 'Government and NGO travel keeps weekday seats busy; book a week or more ahead.',
    outboundExists: false,
  },
  {
    key: 'rajbiraj',
    city: 'Rajbiraj',
    code: 'RJB',
    ne: 'राजविराज',
    region: 'Saptari, Madhesh Province',
    duration: 'about 40 min',
    airlines: ['Buddha Air (U4)', 'Shree Airlines (N9)'],
    baggage: '20 kg checked + 5 kg cabin (by fare)',
    why: 'Rajbiraj serves Saptari and Siraha in eastern Madhesh, saving a long road trip from Kathmandu.',
    transfer: 'The airport is about 10 minutes from Rajbiraj bazaar.',
    seasonal: 'Few daily flights; Chhath and Dashain weeks sell out early.',
    outboundExists: false,
  },
];

function domesticFaqs(fromCity: string, toCity: string, c: DomesticCity, slug: string) {
  const fare = getRouteFare(slug);
  const priceAnswer = fare?.bandLow
    ? `For Nepali citizens the official one-way fare is NPR ${fare.bandLow.toLocaleString('en-US')} to NPR ${fare.bandHigh?.toLocaleString('en-US')}, including fuel surcharge and taxes (checked ${FARES_CHECKED_ON}). Foreign nationals pay a separate USD fare. Message us for today’s exact fare.`
    : `Fares change with the fuel surcharge. ${fare?.source ?? ''} Message us on WhatsApp for today’s fare.`;
  return [
    {
      question: `How much is a ${fromCity} to ${toCity} flight ticket?`,
      answer: priceAnswer,
    },
    {
      question: `How long is the flight from ${fromCity} to ${toCity}?`,
      answer: `The flight takes ${c.duration} nonstop.`,
    },
    {
      question: `Which airlines fly ${fromCity} to ${toCity}?`,
      answer: `${c.airlines.join(', ')}. Schedules change by season, so we confirm the day’s flights when you book.`,
    },
    {
      question: `How much baggage can I take from ${fromCity} to ${toCity}?`,
      answer: `${c.baggage}. Extra weight is charged per kg at the airport if there is space on the aircraft.`,
    },
    {
      question: 'What ID do I need for a domestic flight in Nepal?',
      answer:
        'Nepali citizens need a citizenship certificate, passport, national ID card or driving licence. Foreign nationals need their passport. Children travel on a birth certificate or passport.',
    },
    {
      question: 'How do I pay?',
      answer:
        'eSewa, Khalti, ConnectIPS or bank transfer in Nepal. Family abroad can pay in AUD or other currencies. We send the e-ticket on WhatsApp once payment is confirmed.',
    },
  ];
}

function domesticReturn(c: DomesticCity): FlightRouteSeo {
  const slug = `${c.key}-to-kathmandu`;
  const price = priceFor(slug);
  return {
    slug,
    titleTag: `${c.city} to Kathmandu Flights${sp(price)} | Nepal Flight Hub`,
    metaDescription: `${c.city} to Kathmandu flights${sp(price)}${price ? ' (Nepali citizen fare)' : ''}, checked ${FARES_CHECKED_ON}. ${c.duration} nonstop. Book on WhatsApp, pay by eSewa or Khalti.`,
    h1: `${c.city} to Kathmandu Flights (${c.code} → KTM)`,
    fromCity: c.city,
    fromCode: c.code,
    toCity: 'Kathmandu',
    toCode: 'KTM',
    category: 'Domestic Nepal',
    flightDuration: `${c.duration} nonstop`,
    frequency: c.key === 'lukla' ? 'Morning flights, weather permitting' : 'Daily flights',
    airlines: c.airlines,
    baggageAllowance: c.baggage,
    highlights: [
      c.why,
      c.transfer,
      'If you are connecting to an international flight in Kathmandu, we time the domestic flight with a safe gap and book both on one desk.',
    ],
    bookingTips: [
      c.seasonal,
      'Morning flights are first to fill. If yours is cancelled for weather, we rebook you on the next available flight.',
      'Pay by eSewa, Khalti, ConnectIPS or bank transfer; the e-ticket arrives on WhatsApp in minutes.',
    ],
    faqs: domesticFaqs(c.city, 'Kathmandu', c, slug),
    relatedSlugs: [`kathmandu-to-${c.key}`],
    nepali: nepaliBlock(c.ne, 'काठमाडौं', slug),
  };
}

function domesticOutbound(c: DomesticCity): FlightRouteSeo {
  const slug = `kathmandu-to-${c.key}`;
  const price = priceFor(slug);
  return {
    slug,
    titleTag: `Kathmandu to ${c.city} Flights${sp(price)} | Nepal Flight Hub`,
    metaDescription: `Kathmandu to ${c.city} flights${sp(price)}${price ? ' (Nepali citizen fare)' : ''}, checked ${FARES_CHECKED_ON}. ${c.duration} nonstop. Book on WhatsApp, pay by eSewa or Khalti.`,
    h1: `Kathmandu to ${c.city} Flights (KTM → ${c.code})`,
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: c.city,
    toCode: c.code,
    category: 'Domestic Nepal',
    flightDuration: `${c.duration} nonstop`,
    frequency: 'Daily flights (schedule varies by season)',
    airlines: c.airlines,
    baggageAllowance: c.baggage,
    highlights: [c.why, c.transfer, 'Group, family and corporate bookings handled by one agent on WhatsApp.'],
    bookingTips: [
      c.seasonal,
      'Reach the Kathmandu domestic terminal 1 hour before departure; security queues are long in the morning.',
      'Pay by eSewa, Khalti, ConnectIPS or bank transfer; the e-ticket arrives on WhatsApp in minutes.',
    ],
    faqs: domesticFaqs('Kathmandu', c.city, c, slug),
    relatedSlugs: [`${c.key}-to-kathmandu`],
    nepali: nepaliBlock('काठमाडौं', c.ne, slug),
  };
}

function nepaliBlock(fromNe: string, toNe: string, slug: string): FlightRouteSeo['nepali'] {
  const fare = getRouteFare(slug);
  const fareLine = fare?.bandLow
    ? `नेपाली नागरिकका लागि एकतर्फी भाडा करिब रु. ${fare.bandLow.toLocaleString('en-US')} देखि रु. ${fare.bandHigh?.toLocaleString('en-US')} सम्म छ (इन्धन शुल्क र कर सहित)। आजको ठ्याक्कै भाडाका लागि WhatsApp गर्नुहोस्।`
    : 'इन्धन शुल्क अनुसार भाडा फेरिन्छ। आजको भाडाका लागि WhatsApp गर्नुहोस्।';
  return {
    heading: `${fromNe}–${toNe} हवाई टिकट`,
    faqs: [
      { question: `${fromNe}–${toNe} हवाई टिकट कति पर्छ?`, answer: fareLine },
      {
        question: 'टिकट कसरी बुक गर्ने र भुक्तानी कसरी गर्ने?',
        answer: `${PHONE} मा WhatsApp वा फोन गर्नुहोस्। eSewa, Khalti, ConnectIPS वा बैंक ट्रान्सफरबाट भुक्तानी गर्न सकिन्छ। भुक्तानी पुष्टि भएपछि ई-टिकट WhatsApp मा पठाइन्छ।`,
      },
      {
        question: 'उडानका लागि कुन परिचयपत्र चाहिन्छ?',
        answer: 'नागरिकता, राहदानी, राष्ट्रिय परिचयपत्र वा सवारी चालक अनुमतिपत्र मध्ये कुनै एक।',
      },
    ],
  };
}

/** Nepali sections for domestic routes that already exist. */
export const EXISTING_DOMESTIC_NEPALI: Record<string, FlightRouteSeo['nepali']> = Object.fromEntries(
  DOMESTIC_CITIES.filter((c) => c.outboundExists && c.key !== 'lukla').map((c) => [
    `kathmandu-to-${c.key}`,
    nepaliBlock('काठमाडौं', c.ne, `kathmandu-to-${c.key}`),
  ]),
);
EXISTING_DOMESTIC_NEPALI['kathmandu-to-pokhara'] = nepaliBlock('काठमाडौं', 'पोखरा', 'kathmandu-to-pokhara');
EXISTING_DOMESTIC_NEPALI['pokhara-to-kathmandu'] = nepaliBlock('पोखरा', 'काठमाडौं', 'pokhara-to-kathmandu');

const DOMESTIC_PAGES: FlightRouteSeo[] = [
  ...DOMESTIC_CITIES.filter((c) => !c.outboundExists).map(domesticOutbound),
  ...DOMESTIC_CITIES.map(domesticReturn),
];

/* ================================================================== */
/* GULF & MALAYSIA -> KATHMANDU (workers flying home)                  */
/* ================================================================== */

interface AbroadCity {
  key: string;
  city: string;
  country: string;
  code: string;
  duration: string;
  airlines: string[];
  baggage: string;
  outboundSlug?: string;
  note: string;
}

const ABROAD_CITIES: AbroadCity[] = [
  {
    key: 'doha',
    city: 'Doha',
    country: 'Qatar',
    code: 'DOH',
    duration: 'about 4h 10m nonstop, or 7h+ with 1 stop',
    airlines: ['Qatar Airways (QR)', 'Himalaya Airlines (H9)', 'Nepal Airlines (RA)', 'Jazeera Airways (J9)', 'Air Arabia (G9)'],
    baggage: '25–30 kg on most fares; budget carriers by fare',
    outboundSlug: 'kathmandu-to-doha',
    note: 'Nonstop flights on Qatar Airways, Himalaya Airlines and Nepal Airlines; cheaper one-stop fares via Kuwait or Sharjah.',
  },
  {
    key: 'dubai',
    city: 'Dubai',
    country: 'UAE',
    code: 'DXB',
    duration: 'about 4h nonstop',
    airlines: ['flydubai (FZ)', 'Himalaya Airlines (H9)', 'Nepal Airlines (RA)', 'Kuwait Airways (KU)', 'Air India (AI)'],
    baggage: '20–30 kg by fare',
    outboundSlug: 'kathmandu-to-dubai',
    note: 'Nonstop flights on flydubai, Himalaya Airlines and Nepal Airlines; one-stop fares via Kuwait or Delhi are sometimes cheaper.',
  },
  {
    key: 'sharjah',
    city: 'Sharjah',
    country: 'UAE',
    code: 'SHJ',
    duration: 'about 4h nonstop',
    airlines: ['Air Arabia (G9)'],
    baggage: 'By fare; add checked bags when booking',
    outboundSlug: 'kathmandu-to-sharjah',
    note: 'Air Arabia flies Sharjah to Kathmandu nonstop. The basic fare may not include checked bags, so we add them before ticketing.',
  },
  {
    key: 'kuwait',
    city: 'Kuwait',
    country: 'Kuwait',
    code: 'KWI',
    duration: 'about 4–5h nonstop, or 1 stop',
    airlines: ['Jazeera Airways (J9)', 'Kuwait Airways (KU)', 'flydubai (FZ)', 'Air Arabia (G9)'],
    baggage: 'By fare (often 20–30 kg)',
    note: 'Jazeera Airways flies Kuwait to Kathmandu nonstop; one-stop options via Dubai or Sharjah also work.',
  },
  {
    key: 'riyadh',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    code: 'RUH',
    duration: '7h–12h with 1 stop',
    airlines: ['flydubai (FZ)', 'Air Arabia (G9)', 'Jazeera Airways (J9)', 'Qatar Airways (QR)', 'Kuwait Airways (KU)'],
    baggage: 'By fare (often 20–30 kg)',
    note: 'Most trips connect once in Dubai, Sharjah, Kuwait or Doha. We pick a single ticket with bags checked through.',
  },
  {
    key: 'kuala-lumpur',
    city: 'Kuala Lumpur',
    country: 'Malaysia',
    code: 'KUL',
    duration: 'about 4–4.5h nonstop',
    airlines: ['Malaysia Airlines (MH)', 'AirAsia (AK)', 'Batik Air Malaysia (OD)', 'Himalaya Airlines (H9)', 'Nepal Airlines (RA)'],
    baggage: '20–30 kg by fare; AirAsia bags are added separately',
    outboundSlug: 'kathmandu-to-kuala-lumpur',
    note: 'Several nonstop flights every day. On AirAsia, checked baggage is bought separately, so compare the total price.',
  },
];

function abroadToKtm(c: AbroadCity): FlightRouteSeo {
  const slug = `${c.key}-to-kathmandu`;
  const fare = getRouteFare(slug);
  const price = fare ? farePriceLine(fare) : '';
  const titlePrice = price ? ` ${price}` : '';
  return {
    slug,
    titleTag: `${c.city} to Kathmandu Flights${titlePrice} | Nepal Flight Hub`,
    metaDescription: `${c.city} to Kathmandu flights${titlePrice}. ${c.airlines.slice(0, 2).join(' and ')}. Flying home? Pay from ${c.country} or let family in Nepal pay by eSewa.`,
    h1: `${c.city} to Kathmandu Flights (${c.code} → KTM)`,
    fromCity: c.city,
    fromCode: c.code,
    toCity: 'Kathmandu',
    toCode: 'KTM',
    category: 'International',
    flightDuration: c.duration,
    frequency: 'Daily flights',
    airlines: c.airlines,
    baggageAllowance: c.baggage,
    highlights: [
      `Pay from ${c.country}, or let your family in Nepal pay in NPR by eSewa, Khalti, ConnectIPS or bank transfer. We send the e-ticket to your WhatsApp.`,
      c.note,
      'Going back to the same employer after leave? We can also book your return ticket and remind you to get your re-entry labour permit before you fly.',
    ],
    bookingTips: [
      'Fares rise sharply from August before Dashain and Tihar. Book 6 to 8 weeks ahead for festival travel.',
      'Check that your name on the ticket matches your passport exactly. Name changes cost money or are not allowed.',
      'Add a domestic flight from Kathmandu to Biratnagar, Bhairahawa, Nepalgunj, Dhangadhi or Janakpur on the same booking.',
    ],
    faqs: [
      {
        question: `How much is a ${c.city} to Kathmandu ticket?`,
        answer: fare?.oneWayFrom
          ? `The lowest one-way fares seen recently start around US$${fare.oneWayFrom} (checked ${FARES_CHECKED_ON}). Nonstop and festival-season fares cost more. Message us on WhatsApp with your date for today’s price.`
          : `Fares change daily and rise before Dashain and Tihar. Message us on WhatsApp with your date and we will send today’s fare.`,
      },
      {
        question: `Is there a direct flight from ${c.city} to Kathmandu?`,
        answer: c.note,
      },
      {
        question: 'Can my family in Nepal pay for my ticket?',
        answer:
          'Yes. Your family can pay in NPR by eSewa, Khalti, ConnectIPS or bank transfer, and we send the ticket to you on WhatsApp.',
      },
      {
        question: 'Do I need a re-entry labour permit?',
        answer:
          'If you are returning to the same employer abroad after leave, you need a re-entry labour permit from the Department of Foreign Employment before you fly back. Apply online before your return flight.',
      },
      {
        question: `How much baggage can I bring from ${c.city}?`,
        answer: `${c.baggage}. Gold, electronics and cash above the customs limit must be declared at Kathmandu airport.`,
      },
      {
        question: 'Can you book a domestic flight after I land in Kathmandu?',
        answer:
          'Yes. We book your domestic flight to your home town and leave enough time to move from the international to the domestic terminal.',
      },
    ],
    relatedSlugs: c.outboundSlug ? [c.outboundSlug] : [],
  };
}

const ABROAD_PAGES = ABROAD_CITIES.map(abroadToKtm);

/* ================================================================== */
/* KATHMANDU -> GULF (foreign employment) and other new pairs          */
/* ================================================================== */

interface WorkDestination {
  key: string;
  city: string;
  country: string;
  code: string;
  duration: string;
  airlines: string[];
  note: string;
  returnSlug?: string;
  /** Arrival airport full name */
  airport: string;
  /** Hours behind Nepal time */
  behind: string;
  /** One fact specific to this destination */
  local: string;
}

const WORK_DESTINATIONS: WorkDestination[] = [
  {
    key: 'riyadh',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    code: 'RUH',
    duration: '7h–12h with 1 stop',
    airlines: ['flydubai (FZ)', 'Air Arabia (G9)', 'Jazeera Airways (J9)', 'Qatar Airways (QR)', 'Kuwait Airways (KU)'],
    note: 'Most trips connect once in Dubai, Sharjah, Kuwait or Doha on a single ticket.',
    returnSlug: 'riyadh-to-kathmandu',
    airport: 'King Khalid International Airport',
    behind: '2 hours 45 minutes',
    local: 'King Khalid airport has several terminals and is about 35 km north of the city: ask your employer which terminal you land at and who meets you.',
  },
  {
    key: 'jeddah',
    city: 'Jeddah',
    country: 'Saudi Arabia',
    code: 'JED',
    duration: '8h–13h with 1 stop',
    airlines: ['flydubai (FZ)', 'Air Arabia (G9)', 'Qatar Airways (QR)', 'Kuwait Airways (KU)'],
    note: 'Jeddah trips usually connect once in Dubai, Sharjah, Doha or Kuwait.',
    airport: 'King Abdulaziz International Airport',
    behind: '2 hours 45 minutes',
    local: 'Jeddah is also the gateway for Umrah and Hajj, so seats fill and fares rise around Ramadan and the Hajj season: book early if your joining date falls then.',
  },
  {
    key: 'dammam',
    city: 'Dammam',
    country: 'Saudi Arabia',
    code: 'DMM',
    duration: '6h–11h with 1 stop',
    airlines: ['flydubai (FZ)', 'Air Arabia (G9)', 'Qatar Airways (QR)', 'Jazeera Airways (J9)'],
    note: 'Dammam is a short hop from Doha, Dubai, Sharjah and Kuwait, so one-stop trips are quick.',
    airport: 'King Fahd International Airport',
    behind: '2 hours 45 minutes',
    local: 'Dammam airport also serves jobs in Al Khobar, Dhahran and Jubail. It is well outside the city, so confirm your pick-up before you fly.',
  },
  {
    key: 'kuwait',
    city: 'Kuwait',
    country: 'Kuwait',
    code: 'KWI',
    duration: 'about 4–5h nonstop, or 1 stop',
    airlines: ['Jazeera Airways (J9)', 'Kuwait Airways (KU)', 'flydubai (FZ)', 'Air Arabia (G9)'],
    note: 'Jazeera Airways flies Kathmandu to Kuwait nonstop; one-stop options via Dubai or Sharjah also work.',
    returnSlug: 'kuwait-to-kathmandu',
    airport: 'Kuwait International Airport',
    behind: '2 hours 45 minutes',
    local: 'With a nonstop flight, Kuwait is one of the quickest Gulf trips from Kathmandu, so morning departures usually arrive the same morning local time.',
  },
  {
    key: 'muscat',
    city: 'Muscat',
    country: 'Oman',
    code: 'MCT',
    duration: '4h–10h (nonstop or 1 stop by day)',
    airlines: ['Oman Air (WY)', 'Salam Air (OV)', 'flydubai (FZ)', 'Air Arabia (G9)'],
    note: 'Some days have nonstop flights; other days connect via Dubai or Sharjah. We check the day you need.',
    airport: 'Muscat International Airport',
    behind: '1 hour 45 minutes',
    local: 'Oman uses a different time zone from Saudi Arabia, Kuwait and Bahrain: Muscat is 1 hour 45 minutes behind Nepal.',
  },
  {
    key: 'bahrain',
    city: 'Bahrain',
    country: 'Bahrain',
    code: 'BAH',
    duration: '6h–10h with 1 stop',
    airlines: ['Gulf Air (GF)', 'flydubai (FZ)', 'Air Arabia (G9)', 'Qatar Airways (QR)'],
    note: 'Most trips connect once in Dubai, Sharjah or Doha.',
    airport: 'Bahrain International Airport (Muharraq)',
    behind: '2 hours 45 minutes',
    local: 'Bahrain International Airport is on Muharraq island, connected to Manama by bridges; Gulf Air is the home airline.',
  },
  {
    key: 'abu-dhabi',
    city: 'Abu Dhabi',
    country: 'UAE',
    code: 'AUH',
    duration: '4h–9h (nonstop or 1 stop by day)',
    airlines: ['Etihad Airways (EY)', 'Air Arabia Abu Dhabi (3L)', 'flydubai (FZ)', 'Himalaya Airlines (H9)'],
    note: 'If there is no nonstop seat on your date, flying into Dubai or Sharjah and taking the road to Abu Dhabi (about 1.5 hours) is common, if your employer agrees.',
    airport: 'Zayed International Airport (formerly Abu Dhabi International)',
    behind: '1 hour 45 minutes',
    local: 'Abu Dhabi’s airport was renamed Zayed International: your ticket and visa may show either name, and both mean AUH.',
  },
];

function ktmToWork(c: WorkDestination): FlightRouteSeo {
  const slug = `kathmandu-to-${c.key}`;
  return {
    slug,
    titleTag: `Kathmandu to ${c.city} Flights: Work & Visit Tickets | Nepal Flight Hub`,
    metaDescription: `Kathmandu to ${c.city} (${c.code}) flight tickets for workers and families. Labour permit checks, baggage, ${c.airlines[0].replace(/ \(.*\)/, '')} and more. Fare on WhatsApp.`,
    h1: `Kathmandu to ${c.city} Flights (KTM → ${c.code})`,
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: c.city,
    toCode: c.code,
    category: 'International',
    flightDuration: c.duration,
    frequency: 'Daily options',
    airlines: c.airlines,
    baggageAllowance: 'By fare: usually 20–30 kg on Gulf carriers; budget fares may need bags added',
    highlights: [
      `You land at ${c.airport} (${c.code}). ${c.city} is ${c.behind} behind Nepal time.`,
      c.note,
      c.local,
      `Tickets for foreign employment in ${c.country}: we match your ticket to the date and name on your labour approval and visa. Family in Nepal can pay by eSewa, Khalti or ConnectIPS.`,
    ],
    bookingTips: [
      'Do not buy a non-refundable ticket before your visa and final labour approval are issued.',
      'Reach Tribhuvan International Airport 3 to 4 hours before departure; the labour desk checks documents before check-in.',
      'Your name on the ticket must match your passport exactly, including middle names.',
    ],
    faqs: [
      {
        question: `How much is a Kathmandu to ${c.city} ticket?`,
        answer: 'Fares change daily and depend on baggage and how soon you fly. Send us your date on WhatsApp and we reply with today’s options and the baggage included.',
      },
      {
        question: `Is there a direct flight from Kathmandu to ${c.city}?`,
        answer: c.note,
      },
      {
        question: `Which airport do I land at in ${c.city}?`,
        answer: `${c.airport} (${c.code}). ${c.local}`,
      },
      {
        question: `What is the time difference between Nepal and ${c.city}?`,
        answer: `${c.city} is ${c.behind} behind Nepal. A flight leaving Kathmandu in the morning lands earlier in local time than it does on your Nepal clock, so check the arrival time printed on your ticket for pick-up.`,
      },
      {
        question: `What documents do I need to fly to ${c.city} for work?`,
        answer: `Your passport, ${c.country} work visa, final labour approval from the Department of Foreign Employment, insurance and orientation certificate, and your e-ticket. Issue the ticket only after the visa and labour approval are ready. Full list: see our foreign-employment flight checklist.`,
      },
      {
        question: `How much baggage can I take to ${c.city}?`,
        answer: `Usually 20 to 30 kg on ${c.airlines.slice(0, 2).map((a) => a.replace(/ \(.*\)/, '')).join(' and ')}. Some low fares include only cabin baggage, so we tell you what is included before you pay.`,
      },
    ],
    relatedSlugs: c.returnSlug ? [c.returnSlug] : [],
  };
}

const KTM_TO_WORK_PAGES = WORK_DESTINATIONS.map(ktmToWork);

/* Extra return legs and Asia pairs */
const DELHI_TO_KTM: FlightRouteSeo = {
  slug: 'delhi-to-kathmandu',
  titleTag: 'Delhi to Kathmandu Flights: Nonstop, ID & Baggage | Nepal Flight Hub',
  metaDescription:
    'Delhi to Kathmandu nonstop flights on Air India, IndiGo and Nepal Airlines in about 1h 45m. ID rules for Indian and Nepali citizens, baggage, and domestic flights onward.',
  h1: 'Delhi to Kathmandu Flights (DEL → KTM)',
  fromCity: 'New Delhi, India',
  fromCode: 'DEL',
  toCity: 'Kathmandu',
  toCode: 'KTM',
  category: 'International',
  flightDuration: 'about 1h 45m nonstop',
  frequency: 'Several nonstop flights daily',
  airlines: ['Air India (AI)', 'IndiGo (6E)', 'Nepal Airlines (RA)'],
  baggageAllowance: '15–30 kg checked by airline and fare + 7 kg cabin',
  highlights: [
    'Indian and Nepali citizens need no visa: Indians fly with a passport or voter ID, Nepalis with a passport or citizenship certificate.',
    'Indian citizens also pay the Nepali (rupee) fare on domestic flights in Nepal, so Pokhara, Lumbini and Janakpur are cheaper for you than for other foreigners.',
    'Other foreign passports get a Nepal visa on arrival at Kathmandu airport, or apply online before travel.',
    'We can book your domestic flight in Nepal on the same request, timed to your arrival.',
  ],
  bookingTips: [
    'Aadhaar is not accepted for travel to Nepal; carry your passport or voter ID.',
    'Allow 3 to 4 hours between landing in Kathmandu and a domestic flight; your bags do not go through.',
    'Before Dashain, Tihar, Chhath and Diwali, book 3 to 4 weeks ahead.',
  ],
  faqs: [
    {
      question: 'Do Indians need a passport to fly from Delhi to Kathmandu?',
      answer: 'No. Indian citizens can fly with a valid Indian passport or an Election Commission voter ID card. Aadhaar is not accepted. Children and seniors have other accepted IDs; we check before booking.',
    },
    {
      question: 'How long is the flight from Delhi to Kathmandu?',
      answer: 'About 1 hour 45 minutes nonstop on Air India, IndiGo or Nepal Airlines. Nepal is 15 minutes ahead of India.',
    },
    {
      question: 'Can I continue to Pokhara or Lumbini the same day?',
      answer: 'Yes, if you allow 3 to 4 hours in Kathmandu to collect bags and walk to the domestic terminal. Indian citizens pay the Nepali fare on domestic flights.',
    },
  ],
  relatedSlugs: ['kathmandu-to-delhi', 'kathmandu-to-pokhara', 'kathmandu-to-bhairahawa'],
};

const MORE_RETURN_PAGES: FlightRouteSeo[] = [
  DELHI_TO_KTM,
  abroadToKtm({
    key: 'seoul',
    city: 'Seoul',
    country: 'South Korea',
    code: 'ICN',
    duration: 'about 7h nonstop, or 1 stop',
    airlines: ['Korean Air (KE)', 'Cathay Pacific (CX)', 'China Southern (CZ)', 'Malaysia Airlines (MH)'],
    baggage: '23 kg × 1–2 pieces by fare',
    outboundSlug: 'kathmandu-to-seoul',
    note: 'Korean Air flies Incheon to Kathmandu nonstop on some days; one-stop trips via Hong Kong, Guangzhou or Kuala Lumpur run daily.',
  }),
  abroadToKtm({
    key: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    code: 'NRT',
    duration: 'about 8h nonstop (Nepal Airlines), or 1 stop',
    airlines: ['Nepal Airlines (RA)', 'ANA All Nippon (NH)', 'Japan Airlines (JL)', 'Cathay Pacific (CX)', 'Thai Airways (TG)'],
    baggage: '2 × 23 kg on many Japan fares',
    outboundSlug: 'kathmandu-to-tokyo',
    note: 'Nepal Airlines flies Narita to Kathmandu nonstop a few days a week; other days connect via Bangkok, Hong Kong or Delhi.',
  }),
];

const EXTRA_AU_PAGES: FlightRouteSeo[] = [
  auToKtm({
    key: 'canberra',
    city: 'Canberra',
    code: 'CBR',
    state: 'ACT',
    timeDiff:
      'Canberra is 5 hours 15 minutes ahead of Nepal during Australian daylight saving (October to April) and 4 hours 15 minutes ahead the rest of the year.',
    airportNote:
      'Most Canberra trips start with a domestic flight to Sydney or Melbourne, or via Singapore. Ask for one ticket so your bags are checked through to Kathmandu.',
    communityNote:
      'Canberra has a growing Nepali student and family community; fares are usually Sydney fares plus a domestic connection.',
    durationText: '17h–24h with 1–2 stops',
  }),
];


export const EXPANSION_ROUTE_PAGES: FlightRouteSeo[] = [
  ...AU_PAGES,
  ...EXTRA_AU_PAGES,
  ...DOMESTIC_PAGES,
  ...ABROAD_PAGES,
  ...MORE_RETURN_PAGES,
  ...KTM_TO_WORK_PAGES,
];

/** Is this route part of the Australia <-> Nepal set? */
export function isAustraliaRoute(slug: string): boolean {
  if (slug === 'canberra-to-kathmandu') return true;
  return AU_CITY_KEYS.some((k) => slug === `${k}-to-kathmandu` || slug === `kathmandu-to-${k}`);
}

/** Is this a "flying home to Nepal" route (abroad -> Kathmandu)? */
export function isReturnHomeRoute(slug: string, category: FlightRouteSeo['category']): boolean {
  return category === 'International' && slug.endsWith('-to-kathmandu');
}
