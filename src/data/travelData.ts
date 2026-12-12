export const BRAND = {
  name: 'Nepal Flight Hub',
  legalOperator: 'Aseem & Consulting Pvt. Ltd.',
  tagline: 'All-in-One Travel Solutions',
  domain: 'nepalflighthub.com',
  phoneDisplay: '+977 9857619999',
  phoneHref: 'tel:+9779857619999',
  whatsappHref:
    'https://wa.me/9779857619999?text=Namaste%20Nepal%20Flight%20Hub%2C%20I%20would%20like%20assistance%20booking%20my%20trip.',
  email: 'info@anc.com.np',
  address: 'Kushma 05, Parbat, Gandaki Province, Nepal',
  shortAddress: 'Kushma 05, Parbat, Nepal',
  foundedNote: 'Nepal travel experts · Kushma 05, Parbat',
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Flights', href: '/flights' },
  { label: 'Student Fares', href: '/student-flights-nepal-to-australia' },
  { label: 'Get a Fare', href: '/fare-request' },
  { label: 'Vacations', href: '#vacations' },
  { label: 'Visa Assistance', href: '#visa-assistance' },
  { label: 'Self Check-In', href: '#self-checkin' },
];

export const PASSPORT_COUNTRIES: string[] = [
  'Nepal (Nepali Passport)',
  'India (Indian Passport)',
  'Australia',
  'Japan',
  'United Kingdom (UK)',
  'United States (USA)',
  'Canada',
  'Other Passport',
];

export const VISA_COUNTRIES: string[] = [
  'Australia',
  'Japan',
  'United Kingdom (UK)',
  'Schengen / Europe',
  'United States (USA)',
  'Canada',
  'UAE / Dubai',
  'Thailand',
  'Singapore',
  'Malaysia',
  'South Korea',
  'Nepal E-Passport Renewal / New',
  'Other Destination',
];

export const VISA_TYPES: string[] = [
  'Tourist / Visitor Visa',
  'Student Visa Assistance',
  'Work / Dependent Visa',
  'Business / Conference Visa',
  'Transit Visa',
  'E-Passport Form & Appointment',
];

export interface FeaturedTrek {
  id: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  days: string;
  title: string;
  subtitle: string;
  price: string;
  elevation: string;
  image: string;
  alt: string;
  highlights: string[];
}

export const FEATURED_TREKS: FeaturedTrek[] = [
  {
    id: 'kokhe-danda',
    difficulty: 'Easy',
    days: '5 Days',
    title: 'Kokhe Danda Trek',
    subtitle: 'Magar village homestays and Himalayan views',
    price: 'From $350',
    elevation: 'Max 3,309 m',
    image: '/images/trek-kokhe-danda.webp',
    alt: 'Traditional stone Magar village homestay overlooking Himalayan peaks on Kokhe Danda Trek',
    highlights: [
      'Authentic Magar village homestays in Parbat with sweeping Dhaulagiri & Annapurna views.',
      'Guided by Nepal Flight Hub local Kushma, Parbat trek coordinators with meals & permits arranged.',
      'Flexible private or small-group departures from Kushma, Pokhara, or Kathmandu.',
    ],
  },
  {
    id: 'khopra-ridge',
    difficulty: 'Moderate',
    days: '8 Days',
    title: 'Khopra Ridge Trek',
    subtitle: 'Beautiful offbeat ridge trek',
    price: 'From $590',
    elevation: 'Max 3,667 m',
    image: '/images/trek-khopra-ridge.webp',
    alt: 'Khopra Ridge high alpine trail above morning clouds facing Dhaulagiri and Nilgiri peaks',
    highlights: [
      'Quiet high-ridge trail overlooking Dhaulagiri I, Nilgiri, and Annapurna South.',
      'Includes Khayer Lake side-excursion option, teahouse lodges, TIMS & ACAP permits.',
      'Full transport logistics coordinated from Pokhara / Kushma by Nepal Flight Hub.',
    ],
  },
  {
    id: 'api-himal',
    difficulty: 'Challenging',
    days: '14 Days',
    title: 'Api Himal Base Camp Trek',
    subtitle: 'Remote wilderness trek in Far-West Nepal',
    price: 'From $1,200',
    elevation: 'Max 4,160 m',
    image: '/images/trek-api-himal.webp',
    alt: 'Remote alpine valley with glacial river leading toward snow-capped Api Himal peak',
    highlights: [
      'Expedition-style wilderness route to the base of Mt. Api (7,132 m) in Darchula.',
      'Includes Kathmandu–Dhangadhi domestic flight coordination, experienced guide & porters.',
      'Complete camping/homestay & permit arrangements handled end-to-end by Nepal Flight Hub.',
    ],
  },
  {
    id: 'mardi-himal',
    difficulty: 'Moderate',
    days: '5 Days',
    title: 'Mardi Himal Trek',
    subtitle: 'Ridge trek towards Fishtail',
    price: 'From $360',
    elevation: 'Max 4,000 m',
    image: '/images/trek-mardi-himal.webp',
    alt: 'Narrow Mardi Himal ridge trail leading toward sunrise on Mount Machhapuchhre Fishtail',
    highlights: [
      'Dramatic narrow ridge hike up close to Machhapuchhre (Fishtail) & Mardi Base Camp.',
      'Includes Pokhara transfers, High Camp teahouse stays, TIMS & ACAP permits.',
      'Ideal 5-day Himalayan escape customizable with Kathmandu flights.',
    ],
  },
  {
    id: 'poon-hill-4d',
    difficulty: 'Easy',
    days: '4 Days',
    title: '4 Days Poon Hill Trek',
    subtitle: 'Poon Hill without the crowds, plus a Lespar homestay',
    price: 'From $280',
    elevation: 'Max 3,309 m',
    image: '/images/trek-poon-hill.webp',
    alt: 'Blooming red rhododendron trees framing golden sunrise views on Poon Hill Trek',
    highlights: [
      'Scenic alternative trail featuring a traditional Lespar community homestay in Parbat.',
      'Sunrise panorama from Poon Hill over Annapurna & Dhaulagiri ranges.',
      'Private jeep transfer from Pokhara/Kushma, permits & licensed guide included.',
    ],
  },
  {
    id: 'muldai-viewpoint',
    difficulty: 'Easy',
    days: '6 Days',
    title: 'Muldai Viewpoint Trek',
    subtitle: 'Muldai, Poon Hill & Kokhe Danda',
    price: 'From $420',
    elevation: 'Max 3,637 m',
    image: '/images/pkg-everest.webp',
    alt: 'Prayer flags and panoramic golden morning Himalayan ridge views on Muldai Viewpoint Trek',
    highlights: [
      'Combines three panoramic viewpoints — Muldai Peak, Poon Hill & Kokhe Danda — in 6 days.',
      'Teahouse & village homestay accommodation with full route support from Kushma.',
      'Beginner-friendly pacing with experienced local mountain guide.',
    ],
  },
  {
    id: 'short-kokhe-danda',
    difficulty: 'Easy',
    days: '3 Days',
    title: '3-Day Kokhe Danda Hike',
    subtitle: 'Short and scenic trek',
    price: 'From $240',
    elevation: 'Max 3,309 m',
    image: '/images/pkg-pokhara-mustang.webp',
    alt: 'Morning Himalayan peaks and foothills view along the 3-Day Kokhe Danda Hike',
    highlights: [
      'Weekend-friendly 3-day Himalayan ridge hike starting near Kushma, Parbat.',
      'Rhododendron forests, local hospitality & crisp mountain sunrises.',
      'Includes ground transfers, homestay lodging, meals & guide.',
    ],
  },
  {
    id: 'multiple-viewpoints',
    difficulty: 'Moderate',
    days: '14 Days',
    title: 'Multiple Viewpoints Trek',
    subtitle: 'Best viewpoints in one trek',
    price: 'From $999',
    elevation: 'Max 4,600 m',
    image: '/images/trek-multiple-viewpoints.webp',
    alt: 'High-altitude Himalayan viewpoints and snow walls along the Multiple Viewpoints Trek',
    highlights: [
      'Comprehensive 14-day circuit linking the region’s top Himalayan ridge viewpoints.',
      'Full ACAP/TIMS permits, teahouse accommodations, guide & porter logistics.',
      'Customizable dates for private groups and solo travelers.',
    ],
  },
  {
    id: 'annapurna-base-camp',
    difficulty: 'Moderate',
    days: '10 Days',
    title: 'Annapurna Base Camp Trek',
    subtitle: 'Classic Himalayan journey',
    price: 'From $700',
    elevation: 'Max 4,130 m',
    image: '/images/trek-annapurna-abc.webp',
    alt: 'Stone trekking teahouses and vertical snow peaks at Annapurna Base Camp Sanctuary',
    highlights: [
      'Walk into the glacial amphitheater of Annapurna Sanctuary surrounded by 7,000m+ peaks.',
      'Includes Jhinu hot springs stop, teahouse lodges, TIMS & ACAP permits.',
      'Seamless Kathmandu–Pokhara flight + private trailhead transfer by Nepal Flight Hub.',
    ],
  },
  {
    id: 'annapurna-circuit',
    difficulty: 'Challenging',
    days: '12 Days',
    title: 'Annapurna Circuit Trek',
    subtitle: 'Classic Himalayan circuit over Thorong La',
    price: 'From $799',
    elevation: 'Max 5,416 m',
    image: '/images/trek-thorong-la.webp',
    alt: 'Prayer flags across Thorong La Pass on the Annapurna Circuit Trek in Nepal',
    highlights: [
      'Cross iconic Thorong La Pass (5,416 m) descending through Muktinath, Jomsom & Kaligandaki.',
      'Includes Jomsom–Pokhara flight or private 4WD jeep return option through Parbat.',
      'Experienced high-altitude guide, ACAP/TIMS permits & full safety briefing.',
    ],
  },
];

export interface VacationPackage {
  id: string;
  title: string;
  breakdown: { highlight: string; text: string }[];
  stars: number;
  priceNpr: string;
  priceUsd: string;
  image: string;
  alt: string;
  highlights: string[];
}

export const VACATION_PACKAGES: VacationPackage[] = [
  {
    id: 'pokhara-mustang',
    title: 'Pokhara, Kushma & Mustang',
    breakdown: [
      { highlight: '2 Nights', text: ' in Pokhara & ' },
      { highlight: '2 Nights', text: ' in Jomsom / Muktinath' },
    ],
    stars: 4,
    priceNpr: 'NPR 24,500',
    priceUsd: 'USD 185',
    image: '/images/pkg-pokhara-mustang.webp',
    alt: 'Phewa Lake and snow-capped Annapurna peaks in Pokhara, Nepal',
    highlights: [
      'Private Scorpio / Hiace transfer via Kushma & Kaligandaki Corridor',
      'Kushma Bungee / Cliff Skywalk stopover & Phewa boating',
      'Boutique hotel stay with daily breakfast & Muktinath darshan support',
    ],
  },
  {
    id: 'serene-thailand',
    title: 'Serene Relaxing Thailand',
    breakdown: [
      { highlight: '3 Nights', text: ' in Pattaya & ' },
      { highlight: '2 Nights', text: ' in Bangkok' },
    ],
    stars: 3,
    priceNpr: 'NPR 64,900',
    priceUsd: 'USD 489',
    image: '/images/pkg-thailand.webp',
    alt: 'Turquoise Andaman sea bay and longtail boat in Thailand',
    highlights: [
      'Roundtrip Kathmandu–Bangkok flights + Thailand visa assistance',
      'Coral Island tour with lunch & Chao Phraya dinner cruise',
      '3-star / 4-star central hotels with airport transfers',
    ],
  },
  {
    id: 'dubai-abu-dhabi',
    title: 'Dubai & Abu Dhabi Escape',
    breakdown: [
      { highlight: '4 Nights', text: ' in Dubai & ' },
      { highlight: '1 Night', text: ' in Abu Dhabi' },
    ],
    stars: 4,
    priceNpr: 'NPR 109,000',
    priceUsd: 'USD 825',
    image: '/images/pkg-dubai.webp',
    alt: 'Golden hour skyline of Dubai Marina and waterfront promenade',
    highlights: [
      'UAE tourist visa processing + Kathmandu–Dubai airfare options',
      'Desert Safari with BBQ dinner, Burj Khalifa & Marina Dhow Cruise',
      'Sheikh Zayed Grand Mosque guided excursion from Abu Dhabi',
    ],
  },
  {
    id: 'tropical-bali',
    title: 'Tropical Bali Getaway',
    breakdown: [
      { highlight: '3 Nights', text: ' in Kuta & ' },
      { highlight: '2 Nights', text: ' in Ubud' },
    ],
    stars: 4,
    priceNpr: 'NPR 89,500',
    priceUsd: 'USD 675',
    image: '/images/pkg-bali.webp',
    alt: 'Dramatic turquoise coastline and cliffs of Bali, Indonesia',
    highlights: [
      'Nusa Penida West Island day trip & Uluwatu sunset Kecak show',
      'Ubud Tegallalang rice terrace & private pool villa upgrade options',
      'Airport meet-and-greet with private chauffeur throughout',
    ],
  },
  {
    id: 'kathmandu-everest',
    title: 'Kathmandu & Everest View',
    breakdown: [
      { highlight: '3 Nights', text: ' in Kathmandu & ' },
      { highlight: '1 Morning', text: ' Everest Flight' },
    ],
    stars: 4,
    priceNpr: 'NPR 32,000',
    priceUsd: 'USD 240',
    image: '/images/pkg-everest.webp',
    alt: 'Snow-capped Mount Everest and prayer flags at sunrise in Nepal',
    highlights: [
      'Guaranteed window-seat Everest Scenic Mountain Flight from TIA',
      'Guided UNESCO heritage tour: Pashupatinath, Boudhanath & Bhaktapur',
      'Nagarkot sunrise transfer & heritage hotel accommodation',
    ],
  },
];

export interface DomesticAirport {
  value: string;
  label: string;
  code: string;
}

export const NEPAL_DOMESTIC_AIRPORTS: DomesticAirport[] = [
  { value: 'BHADRAPUR', label: 'BHADRAPUR (BDP)', code: 'BDP' },
  { value: 'BHAIRAHAWA', label: 'BHAIRAHAWA (BWA)', code: 'BWA' },
  { value: 'BHARATPUR', label: 'BHARATPUR (BHR)', code: 'BHR' },
  { value: 'BIRATNAGAR', label: 'BIRATNAGAR (BIR)', code: 'BIR' },
  { value: 'DHANGADHI', label: 'DHANGADHI (DHI)', code: 'DHI' },
  { value: 'JANAKPUR', label: 'JANAKPUR (JKR)', code: 'JKR' },
  { value: 'JOMSOM', label: 'JOMSOM (JMO)', code: 'JMO' },
  { value: 'KATHMANDU', label: 'KATHMANDU (KTM)', code: 'KTM' },
  { value: 'KOLKATA', label: 'KOLKATA (CCU)', code: 'CCU' },
  { value: 'LUKLA', label: 'LUKLA (LUA)', code: 'LUA' },
  { value: 'MOUNTAIN', label: 'MOUNTAIN (Everest Scenic)', code: 'MTN' },
  { value: 'NEPALGUNJ', label: 'NEPALGUNJ (KEP)', code: 'KEP' },
  { value: 'POKHARA', label: 'POKHARA (PKR)', code: 'PKR' },
  { value: 'RAJBIRAJ', label: 'RAJBIRAJ (RJB)', code: 'RJB' },
  { value: 'SIMARA', label: 'SIMARA (SIF)', code: 'SIF' },
  { value: 'SURKHET', label: 'SURKHET (SKH)', code: 'SKH' },
  { value: 'TUMLINGTAR', label: 'TUMLINGTAR (TMI)', code: 'TMI' },
  { value: 'VARANASI', label: 'VARANASI (VNS)', code: 'VNS' },
];

export const INTERNATIONAL_AIRPORTS: string[] = [
  'Kathmandu (KTM)',
  'Pokhara (PKR)',
  'Bhairahawa (BWA)',
  'Dubai (DXB)',
  'Doha (DOH)',
  'Abu Dhabi (AUH)',
  'Sharjah (SHJ)',
  'Riyadh (RUH)',
  'Dammam (DMM)',
  'Kuwait (KWI)',
  'Bangkok (BKK)',
  'Kuala Lumpur (KUL)',
  'Singapore (SIN)',
  'New Delhi (DEL)',
  'Mumbai (BOM)',
  'Kolkata (CCU)',
  'Tokyo Narita (NRT)',
  'Seoul Incheon (ICN)',
  'Sydney (SYD)',
  'Melbourne (MEL)',
  'London Heathrow (LHR)',
  'New York (JFK)',
  'Toronto (YYZ)',
];

export const INTERNATIONAL_AIRLINES: string[] = [
  'Any Airline (Best Fare)',
  'Nepal Airlines (RA)',
  'Himalaya Airlines (H9)',
  'Qatar Airways (QR)',
  'Emirates (EK)',
  'Flydubai (FZ)',
  'Etihad Airways (EY)',
  'Air Arabia (G9)',
  'Turkish Airlines (TK)',
  'Singapore Airlines (SQ)',
  'Malaysia Airlines (MH)',
  'Batik Air Malaysia (OD)',
  'Thai Airways (TG)',
  'Cathay Pacific (CX)',
  'Air India (AI)',
  'IndiGo (6E)',
  'Qantas (QF)',
  'ANA All Nippon (NH)',
  'Japan Airlines (JL)',
  'Korean Air (KE)',
  'British Airways (BA)',
  'Lufthansa (LH)',
];

export interface FlightFare {
  id: string;
  date: string;
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  tripType: 'Oneway' | 'Roundtrip';
  category: 'domestic' | 'international';
  duration: string;
  airlinesHint: string;
}

export const FLIGHT_FARES: FlightFare[] = [
  {
    id: 'ktm-pkr',
    date: 'Daily Flights',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'PKR',
    toCity: 'Pokhara',
    tripType: 'Oneway',
    category: 'domestic',
    duration: '25m Nonstop',
    airlinesHint: 'Buddha · Yeti · Shree',
  },
  {
    id: 'ktm-bwa',
    date: 'Daily Flights',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'BWA',
    toCity: 'Bhairahawa',
    tripType: 'Oneway',
    category: 'domestic',
    duration: '35m Nonstop',
    airlinesHint: 'Buddha · Yeti · Shree',
  },
  {
    id: 'ktm-bir',
    date: 'Daily Flights',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'BIR',
    toCity: 'Biratnagar',
    tripType: 'Oneway',
    category: 'domestic',
    duration: '40m Nonstop',
    airlinesHint: 'Buddha · Yeti · Shree',
  },
  {
    id: 'ktm-lua',
    date: 'Morning Flights',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'LUA',
    toCity: 'Lukla',
    tripType: 'Roundtrip',
    category: 'domestic',
    duration: '35m Scenic',
    airlinesHint: 'Tara · Summit · Sita',
  },
  {
    id: 'pkr-jmo',
    date: 'Morning Flights',
    fromCode: 'PKR',
    fromCity: 'Pokhara',
    toCode: 'JMO',
    toCity: 'Jomsom',
    tripType: 'Oneway',
    category: 'domestic',
    duration: '20m Scenic',
    airlinesHint: 'Tara · Summit Air',
  },
  {
    id: 'ktm-mtn',
    date: 'Daily 06:30 AM',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'MTN',
    toCity: 'Mountain Flight',
    tripType: 'Roundtrip',
    category: 'domestic',
    duration: '55m Everest',
    airlinesHint: 'Buddha · Yeti · Shree',
  },
  {
    id: 'ktm-dxb',
    date: 'Dec 15, 2026',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'DXB',
    toCity: 'Dubai',
    tripType: 'Oneway',
    category: 'international',
    duration: '4h 45m Direct',
    airlinesHint: 'Nepal Airlines · Flydubai',
  },
  {
    id: 'ktm-doh',
    date: 'Dec 18, 2026',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'DOH',
    toCity: 'Doha',
    tripType: 'Oneway',
    category: 'international',
    duration: '5h 10m Direct',
    airlinesHint: 'Qatar Airways · Himalaya',
  },
  {
    id: 'ktm-bkk',
    date: 'Dec 22, 2026',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'BKK',
    toCity: 'Bangkok',
    tripType: 'Roundtrip',
    category: 'international',
    duration: '3h 30m Direct',
    airlinesHint: 'Thai Airways · Nepal Airlines',
  },
  {
    id: 'ktm-kul',
    date: 'Dec 27, 2026',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'KUL',
    toCity: 'Kuala Lumpur',
    tripType: 'Oneway',
    category: 'international',
    duration: '4h 50m Direct',
    airlinesHint: 'Malaysia · Batik · Himalaya',
  },
  {
    id: 'ktm-syd',
    date: 'Jan 12, 2027',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'SYD',
    toCity: 'Sydney',
    tripType: 'Oneway',
    category: 'international',
    duration: 'Student 40kg',
    airlinesHint: 'Singapore · Cathay · Malaysian',
  },
  {
    id: 'ktm-lhr',
    date: 'Jan 19, 2027',
    fromCode: 'KTM',
    fromCity: 'Kathmandu',
    toCode: 'LHR',
    toCity: 'London',
    tripType: 'Roundtrip',
    category: 'international',
    duration: '1-Stop Flex',
    airlinesHint: 'Qatar · Turkish · Emirates',
  },
];

export const DIRECTORY_GROUPS = [
  {
    title: 'Flight deals by traveler type',
    items: [
      'Student & Study Abroad Fares',
      'Foreign Employment & Labor Fares',
      'Business & First Class Deals',
      'Senior Citizen Discount Flights',
      'Group Bookings (10+ Travelers)',
      'Last-Minute & Emergency Flights',
      'Dashain & Tihar Festive Fares',
      'Corporate & NGO Travel Desk',
      'Medical Travel Assistance',
      'Unaccompanied Minor Support',
      'Multi-City Stopover Itineraries',
      'Baggage Allowance Upgrades',
    ],
  },
  {
    title: 'Flights to popular cities',
    items: [
      'Flights to Sydney (SYD)',
      'Flights to Melbourne (MEL)',
      'Flights to Tokyo (NRT)',
      'Flights to Dubai (DXB)',
      'Flights to Doha (DOH)',
      'Flights to London (LHR)',
      'Flights to New Delhi (DEL)',
      'Flights to Kuala Lumpur (KUL)',
      'Flights to Pokhara (PKR)',
    ],
  },
  {
    title: 'Visa assistance by country',
    items: [
      'Australia Visitor & Student Visa',
      'Japan Tourist & Dependent Visa',
      'UK Standard Visitor & Student Visa',
      'Schengen / Europe Tourist Visa',
      'USA B1/B2 & F1 Guidance',
      'Canada Visitor & Study Visa',
      'UAE / Dubai 30 & 60-Day Visa',
      'Thailand & Singapore e-Visa',
      'Travel Insurance & Visa Itinerary',
    ],
  },
];

export const WHAT_WE_BOOK = [
  {
    lead: 'Domestic Nepal Flights:',
    desc: 'Fast booking on Buddha Air, Shree Airlines, Yeti Airlines, Saurya Airlines & Tara Air across 18 Nepal & regional sectors.',
  },
  {
    lead: 'International Air Ticketing:',
    desc: 'Competitive global fares from Kathmandu to Australia, Japan, Europe, UK, USA, India, and the Middle East with transparent taxes.',
  },
  {
    lead: 'Visa Documentation & Filing:',
    desc: 'Step-by-step tourist, visitor, student, and transit visa checklists, form filling, appointment scheduling, and itinerary support.',
  },
  {
    lead: 'Student & Extra-Baggage Fares:',
    desc: 'Special study-abroad tickets with 40kg+ baggage allowances and flexible date-change terms for Australia, Japan, UK, USA & Europe.',
  },
  {
    lead: 'Travel Insurance & Transit Check:',
    desc: 'Schengen-compliant travel medical insurance, layover guidance, and transit-visa verification before you fly.',
  },
  {
    lead: '24/7 Urgent Rebooking & Changes:',
    desc: 'Direct human support on +977 9857619999 for flight rescheduling, cancellations, and emergency last-minute departures.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: `Call ${BRAND.phoneDisplay} or WhatsApp us`,
    text: 'No AI bots or scripted menus — reach a real human specialist in Kushma, Parbat waiting to serve you 24/7.',
  },
  {
    step: '2',
    title: 'Compare live flights & visa checklists',
    text: 'We check real-time airline seats, baggage allowances, transit rules, or prepare your country-specific visa document checklist.',
  },
  {
    step: '3',
    title: 'Confirm & pay securely your way',
    text: 'Pay in NPR, USD, or AUD via Nepali bank transfer, ConnectIPS, eSewa, Khalti, Wise, remittance, or cards — ask our desk on WhatsApp when issuing from abroad.',
  },
  {
    step: '4',
    title: 'E-ticket & ongoing 24/7 support',
    text: 'Your e-tickets, visa paperwork, and itinerary arrive on email and WhatsApp — with real humans supporting you until landing.',
  },
];

export const WHO_CALLS_US = [
  { lead: 'Nepali students flying abroad', desc: 'to Australia, Japan, UK, USA, and Europe needing extra baggage and flexible dates.' },
  { lead: 'Visa applicants & families', desc: 'seeking clear document verification, flight itineraries, and travel insurance.' },
  { lead: 'Migrant & overseas professionals', desc: 'booking Gulf, Malaysia, Korea, and Europe routes with clear transit guidance.' },
  { lead: 'Domestic Nepal flyers', desc: 'booking quick seats between Kathmandu, Pokhara, Bhairahawa, Biratnagar, Lukla & Jomsom.' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is Nepal Flight Hub a real travel agency in Nepal?',
    answer:
      'Yes. Nepal Flight Hub (nepalflighthub.com) is an independent travel & visa assistance agency headquartered at Kushma 05, Parbat, Gandaki Province, Nepal. You can call us directly on +977 9857619999, message us on WhatsApp, email info@anc.com.np, or visit our Parbat office in person.',
  },
  {
    question: 'What are your support hours?',
    answer:
      'We do not use AI agents or scripted bots — a real human travel advisor is ready to serve you 24/7 by phone (+977 9857619999) and WhatsApp across all time zones. Walk-in consultations at our Kushma 05, Parbat office are open Sunday through Friday during business hours.',
  },
  {
    question: 'What services can I get through Nepal Flight Hub?',
    answer:
      'We specialize in Nepal domestic flights (18 sectors across Buddha Air, Shree, Yeti, Saurya & Tara Air), international flights worldwide (Australia, Japan, Europe, UK, USA, India & Middle East), and complete Visa Assistance including document review, appointments, and travel insurance.',
  },
  {
    question: 'Which countries do you provide Visa Assistance for?',
    answer:
      'Our visa desk assists Nepali travelers with Tourist, Visitor, Student, Dependent, and Transit visas for Australia, Japan, UK, Schengen / Europe, USA, Canada, UAE (Dubai), Thailand, Singapore, Malaysia, and South Korea.',
  },
  {
    question: 'How does payment work?',
    answer:
      'Once you approve your itinerary and locked fare over the phone or WhatsApp, we send a clear breakdown of the airfare, any service fee and third-party charges in NPR, USD or AUD, and tell you who receives each payment. Within Nepal you can pay via bank transfer, ConnectIPS, eSewa, Khalti, cash at our Kushma office, or cards; if booking from abroad, you can pay via Wise or bank remittance — just message +977 9857619999 on WhatsApp for payment instructions.',
  },
  {
    question: 'Can Nepal Flight Hub help with ticket changes or cancellations?',
    answer:
      'Yes. Unlike self-serve portals where you wait hours on hold, you call or message your dedicated Nepal Flight Hub consultant directly on +977 9857619999. We explain airline penalty rules upfront and handle date changes, reissues, or refund follow-ups for you.',
  },
  {
    question: 'Do you offer special student fares with extra baggage?',
    answer:
      'Yes! We regularly arrange student fares for travelers heading to Australia, Japan, the UK, USA, Canada, and Europe — often including extra checked baggage allowances and flexible return/change conditions.',
  },
  {
    question: 'Why are some flight fares shown as "Call for current fare"?',
    answer:
      'Airline seat classes and promo inventories shift minute by minute. Calling or messaging +977 9857619999 lets our specialists check real-time consolidator and airline fares across multiple carriers so you get the best available total price before paying.',
  },
  {
    question: 'How quickly will you call me back if I submit the online form?',
    answer:
      'A real travel or visa advisor from Nepal Flight Hub typically calls or WhatsApps you back within 15 minutes, 24/7.',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  route: string;
  rating: number;
  text: string;
}

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Suman Adhikari',
    route: 'Kathmandu → Sydney (Student Fare)',
    rating: 5,
    text: 'Nepal Flight Hub saved me over NPR 18,000 on my student ticket to Sydney and got me 40 kg baggage allowance. Having a real team in Parbat I could call anytime gave my whole family peace of mind.',
  },
  {
    id: 'r2',
    name: 'Prakriti Gurung',
    route: 'Dubai & Abu Dhabi Family Package',
    rating: 5,
    text: 'From UAE visas to Desert Safari and hotel check-in, everything was handled smoothly on WhatsApp and phone. Zero hidden costs and very prompt responses.',
  },
  {
    id: 'r3',
    name: 'Bikram Paudel',
    route: 'Pokhara – Kushma – Muktinath Tour',
    rating: 5,
    text: 'Booked a 4-day family jeep trip from Kushma to Muktinath with hotels included. Clean Scorpio, experienced mountain driver, and great hotel selection in Jomsom.',
  },
  {
    id: 'r4',
    name: 'Ramesh Thapa',
    route: 'Kathmandu → Doha Urgent Rebooking',
    rating: 5,
    text: 'My flight had a sudden schedule change late at night. I called +977 9857619999 and they sorted out my alternate connection within 20 minutes. Truly reliable 24/7 service.',
  },
  {
    id: 'r5',
    name: 'Anjali Shrestha',
    route: 'Bangkok & Pattaya Holiday',
    rating: 5,
    text: 'We wanted a hassle-free Thailand honeymoon trip from Nepal. Nepal Flight Hub customized every transfer and island tour within our budget.',
  },
];

export const FOOTER_TABS = [
  {
    id: 'quick-links',
    label: 'Quick Links',
    links: [
      'Domestic Flights (Nepal)',
      'International Flights',
      'Visa Assistance',
      'Nepal Treks',
      'Holiday Packages',
      'Online Self Check-In',
      'Travel Guides & Blog',
      'Student Extra-Baggage Fares',
      'Travel Insurance',
      'Baggage Guidelines',
      'About Nepal Flight Hub',
      'Contact Us',
      'Terms & Conditions',
      'Customer Support',
      'Privacy Policy',
      'Disclaimer',
    ],
  },
  {
    id: 'popular-deals',
    label: 'Popular Deals',
    links: [
      'Student Flight Deals',
      'Request a Fare',
      'Domestic Flights for Tourists',
      'Trekking Flights (USD)',
      'Nepal Flights for Indians',
      'Personal Travel Agent (VIP & Business)',
      'Australia to Nepal Flights',
      'Pay from Australia',
      'Australia & Japan Fares',
      'Europe & UK Flight Deals',
      'Dubai & Doha Airfares',
      'Everest Mountain Flights',
      'Group Airfare Discounts',
      'Last-Minute Flight Offers',
      'Festive Travel Specials',
    ],
  },
  {
    id: 'flights-to',
    label: 'Flights to Destination',
    links: [
      'Kathmandu to Sydney',
      'Kathmandu to Melbourne',
      'Kathmandu to Dubai',
      'Kathmandu to Doha',
      'Kathmandu to Kuala Lumpur',
      'Kathmandu to Riyadh',
      'Kathmandu to Seoul',
      'Kathmandu to Tokyo',
      'Kathmandu to London',
      'Kathmandu to New Delhi',
      'Kathmandu to Pokhara',
      'Pokhara to Jomsom',
      'Kathmandu to Bhairahawa',
    ],
  },
  {
    id: 'visa-assistance',
    label: 'Visa Assistance',
    links: [
      'Australia Visa Guidance',
      'Japan Visa Guidance',
      'UK Visa Guidance',
      'Schengen Europe Visa',
      'USA & Canada Visa Desk',
      'UAE / Dubai Tourist Visa',
      'Thailand & Singapore Visa',
      'Embassy Appointment Help',
    ],
  },
];
