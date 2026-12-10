import { CHECKIN_AIRLINES, type CheckInAirline } from './airlinesCheckin';

export interface FlightRouteSeo {
  slug: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  fromCity: string;
  fromCode: string;
  toCity: string;
  toCode: string;
  category: 'Domestic Nepal' | 'International';
  flightDuration: string;
  frequency: string;
  airlines: string[];
  baggageAllowance: string;
  highlights: string[];
  bookingTips: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const FLIGHT_ROUTE_SEO_PAGES: FlightRouteSeo[] = [
  {
    slug: 'kathmandu-to-pokhara',
    titleTag: 'Kathmandu to Pokhara Flights (KTM–PKR) | Nepal Flight Hub',
    metaDescription:
      'Book live Kathmandu (KTM) to Pokhara (PKR) domestic flights on Buddha Air, Yeti Airlines & Shree Airlines with 24/7 WhatsApp/phone booking & eSewa/Khalti payment.',
    h1: 'Kathmandu to Pokhara Flights (KTM → PKR)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Pokhara',
    toCode: 'PKR',
    category: 'Domestic Nepal',
    flightDuration: '25 mins nonstop',
    frequency: '30+ daily departures',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)'],
    baggageAllowance: '15–20 kg checked + 5 kg hand carry (varies by fare class)',
    highlights: [
      'Direct morning, afternoon & evening departures into Pokhara International Airport (PKR).',
      'Right-side window seats on outbound KTM → PKR flights offer clear Annapurna, Manaslu & Langtang range views.',
      'Quick onward Scorpio/jeep & taxi transfers arranged from Pokhara to Kushma, Parbat, Baglung, and Beni.',
    ],
    bookingTips: [
      'Call +977 9857619999 to compare Nepali/Indian citizen fares vs foreign-national tourist class fares upfront.',
      'Morning flights (06:30–10:30 AM) have the highest on-time reliability during monsoon and winter fog seasons.',
      'Pay instantly via eSewa, Khalti, ConnectIPS, or bank transfer with e-ticket issued in minutes.',
    ],
    faqs: [
      {
        question: 'How long is the flight from Kathmandu to Pokhara?',
        answer:
          'A direct flight from Tribhuvan International Airport (KTM) to Pokhara International Airport (PKR) takes approximately 25 minutes.',
      },
      {
        question: 'Which airlines fly Kathmandu to Pokhara?',
        answer:
          'Buddha Air (U4), Yeti Airlines (YT), and Shree Airlines (N9) operate daily flights between Kathmandu and Pokhara. Nepal Flight Hub compares all three live so you get the best timing and fare.',
      },
      {
        question: 'Can you arrange pickup from Pokhara Airport to Kushma or Parbat?',
        answer:
          'Yes. Nepal Flight Hub is based in Kushma 05, Parbat and arranges private car or Scorpio transfers straight from Pokhara Airport.',
      },
    ],
    relatedSlugs: ['pokhara-to-jomsom', 'kathmandu-to-bhairahawa', 'everest-mountain-flight'],
  },
  {
    slug: 'kathmandu-to-bhairahawa',
    titleTag: 'Kathmandu to Bhairahawa Flights (KTM–BWA) | Nepal Flight Hub',
    metaDescription:
      'Compare Kathmandu (KTM) to Bhairahawa / Gautam Buddha Airport (BWA) flights across Buddha Air, Yeti & Shree Airlines. Instant PNR & 24/7 Nepal support.',
    h1: 'Kathmandu to Bhairahawa Flights (KTM → BWA)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Bhairahawa (Lumbini)',
    toCode: 'BWA',
    category: 'Domestic Nepal',
    flightDuration: '35 mins nonstop',
    frequency: 'Multiple daily flights',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)', 'Saurya Airlines (S1)'],
    baggageAllowance: '15–20 kg checked + 5 kg hand carry',
    highlights: [
      'Fastest air connection from Kathmandu to Lumbini Sacred Garden and Siddharthanagar.',
      'Convenient onward connections for travelers catching international flights from Gautam Buddha International Airport (BWA).',
      'Group, corporate, and family rebooking support 24/7 via phone and WhatsApp.',
    ],
    bookingTips: [
      'During winter morning fog in the Terai (Dec–Jan), mid-day departures often clear faster than early dawn slots.',
      'Leave at least 3.5+ hours buffer when connecting from a domestic flight onto an international flight at BWA.',
    ],
    faqs: [
      {
        question: 'How far is Gautam Buddha Airport (BWA) from Lumbini?',
        answer:
          'Bhairahawa Airport (BWA) is roughly 20–25 km (about 30–35 minutes by road) from Lumbini Sacred Garden.',
      },
      {
        question: 'Can I book round-trip KTM–BWA tickets with eSewa or Khalti?',
        answer:
          'Yes, Nepal Flight Hub issues verified one-way and round-trip tickets for all Nepal carriers payable via eSewa, Khalti, ConnectIPS, bank transfer, or card.',
      },
    ],
    relatedSlugs: ['kathmandu-to-pokhara', 'kathmandu-to-delhi', 'kathmandu-to-dubai'],
  },
  {
    slug: 'kathmandu-to-lukla',
    titleTag: 'Kathmandu / Manthali to Lukla Flights | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu or Manthali (Ramechhap) to Lukla (LUA) flights on Tara Air, Summit Air & Sita Air with weather rebooking help from Nepal Flight Hub.',
    h1: 'Kathmandu & Ramechhap to Lukla Flights (LUA)',
    fromCity: 'Kathmandu / Manthali',
    fromCode: 'KTM',
    toCity: 'Lukla',
    toCode: 'LUA',
    category: 'Domestic Nepal',
    flightDuration: '30–35 mins',
    frequency: 'Early morning flights (weather permitting)',
    airlines: ['Tara Air (TB)', 'Summit Air', 'Sita Air'],
    baggageAllowance: '10 kg checked + 5 kg hand carry (15 kg combined STOL limit)',
    highlights: [
      'Gateway flight to Everest Base Camp, Namche Bazaar, and Gokyo Lakes.',
      'Real human coordination during peak-season Manthali (Ramechhap) diversions and weather reschedules.',
      'Left-side window seats flying into Lukla deliver panoramic Himalayan views.',
    ],
    bookingTips: [
      'During March–May and October–November, most Lukla flights operate from Manthali Airport (Ramechhap, ~4.5h drive from Kathmandu).',
      'Always add 1–2 buffer days at the end of your Everest itinerary to cover mountain weather delays.',
    ],
    faqs: [
      {
        question: 'What is the baggage weight limit on Lukla flights?',
        answer:
          'Most STOL airlines operating Lukla limit total weight to 15 kg (10 kg checked + 5 kg cabin carry). Excess luggage can be stored in Kathmandu or charged per kg subject to aircraft load.',
      },
      {
        question: 'What happens if my Lukla flight is cancelled due to weather?',
        answer:
          'Your Nepal Flight Hub desk handles next-day priority rebooking or coordinates shared helicopter alternatives if you have tight international connections.',
      },
    ],
    relatedSlugs: ['everest-mountain-flight', 'pokhara-to-jomsom', 'kathmandu-to-pokhara'],
  },
  {
    slug: 'pokhara-to-jomsom',
    titleTag: 'Pokhara to Jomsom Flights (PKR–JMO) | Nepal Flight Hub',
    metaDescription:
      'Book morning Pokhara (PKR) to Jomsom (JMO) flights for Upper Mustang & Muktinath Darshan, or private Scorpio jeep options from Kushma & Pokhara.',
    h1: 'Pokhara to Jomsom Flights (PKR → JMO)',
    fromCity: 'Pokhara',
    fromCode: 'PKR',
    toCity: 'Jomsom (Mustang)',
    toCode: 'JMO',
    category: 'Domestic Nepal',
    flightDuration: '20 mins scenic flight',
    frequency: 'Early morning departures (06:15–09:30 AM)',
    airlines: ['Tara Air (TB)', 'Summit Air'],
    baggageAllowance: '10 kg checked + 5 kg hand carry (15 kg STOL total)',
    highlights: [
      'Flies through the dramatic Kali Gandaki Gorge between Dhaulagiri (8,167m) and Annapurna I (8,091m).',
      'Quick access to Muktinath Temple, Kagbeni, Marpha, and Upper Mustang (Lo Manthang).',
      'Backup 4WD Scorpio / jeep dispatch directly from our Kushma, Parbat office along the Beni–Jomsom highway if mountain winds delay flights.',
    ],
    bookingTips: [
      'Jomsom winds rise sharply after 10:00 AM, so always lock the earliest morning flight slot.',
      'Pair your Jomsom flight with a flexible road backup through Kushma & Beni during peak Muktinath yatra seasons.',
    ],
    faqs: [
      {
        question: 'When is the best time to fly from Pokhara to Jomsom?',
        answer:
          'March–May and late September–November offer the clearest Kali Gandaki skies and highest morning flight completion rates.',
      },
      {
        question: 'Do you arrange Muktinath jeep transfers if the Jomsom flight cancels?',
        answer:
          'Yes — being headquartered right on the highway in Kushma 05, Parbat, we regularly transition stranded flyers to comfortable 4WD Scorpio jeeps toward Muktinath and Kagbeni.',
      },
    ],
    relatedSlugs: ['kathmandu-to-pokhara', 'kathmandu-to-lukla', 'everest-mountain-flight'],
  },
  {
    slug: 'everest-mountain-flight',
    titleTag: 'Everest Mountain Scenic Flight KTM | Nepal Flight Hub',
    metaDescription:
      'Book a 55-minute Everest Experience scenic mountain flight from Kathmandu (KTM) on Buddha Air, Yeti or Shree Airlines with guaranteed window seat.',
    h1: 'Everest Mountain Scenic Flight (Kathmandu)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Mt. Everest & Himalayan Range',
    toCode: 'MTN',
    category: 'Domestic Nepal',
    flightDuration: '50–55 mins round trip',
    frequency: 'Daily 06:15–07:30 AM departures',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)'],
    baggageAllowance: 'Handbag / camera bag only',
    highlights: [
      '100% guaranteed window seat viewing Langtang, Shishapangma, Gauri Shanker, Cho Oyu, Lhotse & Mt. Everest (8,848.86 m).',
      'Flight certificate signed by the captain included after landing at Kathmandu.',
      'Full weather-cancellation protection: free date transfer or full airfare refund if clouds block visibility.',
    ],
    bookingTips: [
      'Bring a valid passport or Nepali Citizenship / ID card to Tribhuvan Domestic Terminal by 05:30 AM.',
      'Book at the start of your Kathmandu stay so you have spare mornings in case of fog.',
    ],
    faqs: [
      {
        question: 'Is a window seat guaranteed on the Everest Mountain Flight?',
        answer:
          'Yes, every passenger is assigned a guaranteed window seat on aircraft configured specifically for panoramic Himalayan viewing.',
      },
    ],
    relatedSlugs: ['kathmandu-to-lukla', 'kathmandu-to-pokhara', 'pokhara-to-jomsom'],
  },
  {
    slug: 'kathmandu-to-sydney',
    titleTag: 'Kathmandu to Sydney 40kg Student Flights | Nepal Flight Hub',
    metaDescription:
      'Compare Kathmandu to Sydney (SYD) & Melbourne flights with 40kg–46kg student baggage on Singapore, Malaysia, Qatar & Cathay. +977 9857619999.',
    h1: 'Kathmandu to Sydney Flights (KTM → SYD) & Student Fares',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Sydney / Melbourne',
    toCode: 'SYD',
    category: 'International',
    flightDuration: '14h–18h (1 stop)',
    frequency: 'Multiple daily 1-stop connections',
    airlines: [
      'Malaysia Airlines (MH)',
      'Singapore Airlines (SQ)',
      'Qatar Airways (QR)',
      'Cathay Pacific (CX)',
      'Batik Air Malaysia (OD)',
      'Thai Airways (TG)',
    ],
    baggageAllowance: 'Standard 30–35 kg · Student Fares: 40 kg to 46 kg (2×23 kg) checked',
    highlights: [
      'Special student extra-baggage fares with valid Australian CoE / Student Visa.',
      'Same-day transit protection — single-PNR through-checked luggage so you do not need transit visas in Kuala Lumpur, Singapore, or Doha.',
      'Parent / visitor tourist ticket + Australian Visitor Visa assistance coordinated under one desk.',
    ],
    bookingTips: [
      'Always share your CoE/student visa copy with our desk before ticketing so we apply official airline student fare buckets.',
      'Book 3–6 weeks ahead of February/July university intakes to lock 40kg+ baggage at lower classes.',
    ],
    faqs: [
      {
        question: 'Which airlines offer 40 kg student baggage from Kathmandu to Sydney?',
        answer:
          'Malaysia Airlines, Singapore Airlines, Qatar Airways, Cathay Pacific, and Air India frequently offer 40 kg to 46 kg (2 pieces) checked baggage on eligible student tickets. Call +977 9857619999 for today’s live student tariff.',
      },
      {
        question: 'Do Nepali passport holders need a transit visa flying Kathmandu to Sydney via Kuala Lumpur or Singapore?',
        answer:
          'For single-ticket airside transit under airline transit rules (same PNR without collecting bags through immigration), transit is normally seamless; our desk verifies exact carrier transit rules for your passport before issuing.',
      },
    ],
    relatedSlugs: ['kathmandu-to-tokyo', 'kathmandu-to-london', 'kathmandu-to-kuala-lumpur'],
  },
  {
    slug: 'kathmandu-to-tokyo',
    titleTag: 'Kathmandu to Tokyo Flights (KTM–NRT/HND) | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu to Tokyo Narita (NRT) & Haneda (HND) flights on Nepal Airlines, ANA, JAL & Cathay Pacific. Student & SSW work fares with extra baggage.',
    h1: 'Kathmandu to Tokyo Flights (KTM → NRT / HND)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Tokyo (Narita / Haneda)',
    toCode: 'NRT',
    category: 'International',
    flightDuration: '7h direct (RA) or 11h–15h (1 stop)',
    frequency: '3× weekly direct (Nepal Airlines) + daily 1-stop flights',
    airlines: [
      'Nepal Airlines (RA Direct to NRT)',
      'ANA All Nippon (NH)',
      'Japan Airlines (JL)',
      'Cathay Pacific (CX)',
      'Korean Air (KE)',
      'Thai Airways (TG)',
    ],
    baggageAllowance: 'Up to 40 kg – 46 kg (2×23 kg piece concept on RA, NH, JL, CX)',
    highlights: [
      'Nonstop Kathmandu (KTM) to Tokyo Narita (NRT) option on Nepal Airlines widebody.',
      'Piece-concept 2×23 kg baggage fares ideal for Japan Language School, University, and SSW / TITP workers.',
      'Full Japan Tourist, Dependent & Certificate of Eligibility (COE) visa guidance.',
    ],
    bookingTips: [
      'Direct Nepal Airlines flights fill quickly before April and October Japan intakes — hold seats early.',
      'Double-check Narita (NRT) vs Haneda (HND) arrival airport when arranging Japanese airport pickup.',
    ],
    faqs: [
      {
        question: 'Is there a direct flight from Kathmandu to Tokyo?',
        answer:
          'Yes, Nepal Airlines (RA) operates direct flights between Kathmandu (KTM) and Tokyo Narita (NRT), typically around 7 hours eastbound.',
      },
    ],
    relatedSlugs: ['kathmandu-to-sydney', 'kathmandu-to-london', 'kathmandu-to-kuala-lumpur'],
  },
  {
    slug: 'kathmandu-to-dubai',
    titleTag: 'Kathmandu to Dubai Flights (KTM–DXB) | Nepal Flight Hub',
    metaDescription:
      'Find competitive Kathmandu to Dubai (DXB) & Sharjah (SHJ) flight fares on Nepal Airlines, Flydubai, Emirates & Air Arabia plus UAE tourist visa help.',
    h1: 'Kathmandu to Dubai Flights (KTM → DXB)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Dubai / UAE',
    toCode: 'DXB',
    category: 'International',
    flightDuration: '4h 35m – 5h 00m direct',
    frequency: 'Multiple daily direct flights',
    airlines: [
      'Nepal Airlines (RA)',
      'Flydubai (FZ)',
      'Emirates (EK)',
      'Air Arabia (G9 via SHJ)',
      'Himalaya Airlines (H9)',
    ],
    baggageAllowance: '20–30 kg checked + 7 kg cabin (carrier/fare dependent)',
    highlights: [
      'Frequent nonstop daily departures between Kathmandu and Dubai International (DXB) plus Sharjah (SHJ) & Abu Dhabi (AUH).',
      'Special labour, return-ticket, and UAE Tourist Visa (30-day & 60-day) bundled pricing.',
      '24/7 urgent rebooking support on +977 9857619999 for schedule or visa date updates.',
    ],
    bookingTips: [
      'Tourists flying to Dubai require a confirmed return ticket, valid hotel/relative address, and pre-approved UAE visa.',
      'Compare Flydubai + Air Arabia checked-baggage add-on costs upfront — Nepal Flight Hub quotes total with bags included.',
    ],
    faqs: [
      {
        question: 'Can you book both Dubai flight tickets and UAE tourist visas together?',
        answer:
          'Yes, our desk arranges 30-day/60-day UAE visas, visa flight itineraries, hotel vouchers, and travel insurance together.',
      },
    ],
    relatedSlugs: ['kathmandu-to-sharjah', 'kathmandu-to-doha', 'kathmandu-to-london', 'kathmandu-to-delhi'],
  },
  {
    slug: 'kathmandu-to-sharjah',
    titleTag: 'Kathmandu to Sharjah Flights (KTM–SHJ) | Nepal Flight Hub',
    metaDescription:
      'Book direct Kathmandu to Sharjah flights on Himalaya Airlines (from Dec 23) and Air Arabia. Live fares, baggage rules & UAE visa help: +977 9857619999.',
    h1: 'Kathmandu to Sharjah Flights (KTM → SHJ)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Sharjah / UAE',
    toCode: 'SHJ',
    category: 'International',
    flightDuration: '~4h 40m – 4h 55m direct',
    frequency: 'Direct flights (Himalaya Airlines from Dec 23 & daily Air Arabia)',
    airlines: ['Himalaya Airlines (H9)', 'Air Arabia (G9)'],
    baggageAllowance: '20–30 kg checked + 7 kg cabin (verify live H9 & G9 fare tier)',
    highlights: [
      'Direct KTM → SHJ option from December 23, 2026 with Himalaya Airlines (H9) plus established Air Arabia (G9) nonstop departures.',
      'Sharjah Airport (SHJ) offers quick 25–40 minute road access to Dubai (Deira/Bur Dubai), Ajman, and Sharjah without DXB congestion.',
      'Full UAE 30-day & 60-day tourist e-Visa, immigration-compliant return flight reservation, and hotel voucher bundled at our desk.',
    ],
    bookingTips: [
      'Ask our desk to compare Air Arabia base vs checked-baggage bundles against Himalaya Airlines launch fares before paying.',
      'Nepali tourist visa holders flying into SHJ still need a confirmed return ticket, valid hotel booking or sponsor details, and pre-approved UAE visa.',
    ],
    faqs: [
      {
        question: 'When does Himalaya Airlines start direct Kathmandu to Sharjah flights?',
        answer:
          'Himalaya Airlines (H9) launches direct Kathmandu (KTM) to Sharjah (SHJ) service from December 23, 2026. Call or WhatsApp +977 9857619999 for today’s live launch schedule, timings, and baggage tiers.',
      },
      {
        question: 'Can I reach Dubai or Ajman easily from Sharjah International Airport (SHJ)?',
        answer:
          'Yes — Sharjah Airport sits roughly 25–40 minutes by taxi or bus from Ajman and northern Dubai (Deira, Al Nahda, Qusais), often making KTM–SHJ fares cheaper than flying directly into DXB.',
      },
    ],
    relatedSlugs: ['kathmandu-to-dubai', 'kathmandu-to-doha', 'kathmandu-to-delhi'],
  },
  {
    slug: 'kathmandu-to-doha',
    titleTag: 'Kathmandu to Doha Flights (KTM–DOH) | Nepal Flight Hub',
    metaDescription:
      'Compare Kathmandu (KTM) to Doha Hamad Airport (DOH) direct flights on Qatar Airways and Himalaya Airlines for Qatar work & global transit.',
    h1: 'Kathmandu to Doha Flights (KTM → DOH)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Doha, Qatar',
    toCode: 'DOH',
    category: 'International',
    flightDuration: '4h 50m direct',
    frequency: 'Multiple daily nonstop flights',
    airlines: ['Qatar Airways (QR)', 'Himalaya Airlines (H9)', 'Nepal Airlines (RA)'],
    baggageAllowance: '25–30 kg checked + 7 kg hand carry (40 kg on select long-haul/student)',
    highlights: [
      'Direct nonstop flights to Hamad International Airport (DOH), plus seamless one-stop connections across Europe, UK, USA & Canada.',
      'Dedicated Qatar employment, family visit, and urgent worker rebooking desk available 24/7.',
      'Transparent total fare breakdown with zero hidden agency surcharges.',
    ],
    bookingTips: [
      'Qatar Airways offers generous Student Club perks when flying via Doha onward to the UK, USA, or Australia.',
    ],
    faqs: [
      {
        question: 'Which airlines fly nonstop from Kathmandu to Doha?',
        answer:
          'Qatar Airways (QR), Himalaya Airlines (H9), and Nepal Airlines (RA) operate direct flights between KTM and DOH.',
      },
    ],
    relatedSlugs: ['kathmandu-to-dubai', 'kathmandu-to-london', 'kathmandu-to-sydney'],
  },
  {
    slug: 'kathmandu-to-london',
    titleTag: 'Kathmandu to London Flights (KTM–LHR) | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu (KTM) to London Heathrow (LHR) & Manchester flights on Qatar Airways, Turkish Airlines & Air India with student baggage & UK visa support.',
    h1: 'Kathmandu to London Flights (KTM → LHR)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'London (Heathrow / Gatwick)',
    toCode: 'LHR',
    category: 'International',
    flightDuration: '12h–15h (1 stop)',
    frequency: 'Daily 1-stop departures',
    airlines: ['Qatar Airways (QR)', 'Turkish Airlines (TK)', 'Emirates (EK)', 'Air India (AI)', 'Etihad Airways (EY)'],
    baggageAllowance: '30 kg standard · 40–46 kg on eligible student fares',
    highlights: [
      '1-stop flights into London Heathrow (LHR), Gatwick (LGW), Manchester (MAN), and Birmingham.',
      'Student fares for September & January UK university intakes with extra luggage and flexible date-change options.',
      'Complete UK Standard Visitor & Student Dependent Visa document checklist & VFS assistance.',
    ],
    bookingTips: [
      'Verify Heathrow vs Gatwick arrival terminal so your UK airport taxi or university pickup meets the right terminal.',
    ],
    faqs: [
      {
        question: 'What is the fastest route from Kathmandu to London?',
        answer:
          'Qatar Airways via Doha (DOH) and Turkish Airlines via Istanbul (IST) are typically among the fastest 1-stop itineraries from KTM to LHR.',
      },
    ],
    relatedSlugs: ['kathmandu-to-sydney', 'kathmandu-to-doha', 'kathmandu-to-dubai'],
  },
  {
    slug: 'kathmandu-to-kuala-lumpur',
    titleTag: 'Kathmandu to Kuala Lumpur Flights (KUL) | Nepal Flight Hub',
    metaDescription:
      'Compare Kathmandu to Kuala Lumpur (KUL) direct flights across Nepal Airlines, Himalaya Airlines, Malaysia Airlines & Batik Air Malaysia. Call +977 9857619999.',
    h1: 'Kathmandu to Kuala Lumpur Flights (KTM → KUL)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Kuala Lumpur, Malaysia',
    toCode: 'KUL',
    category: 'International',
    flightDuration: '4h 45m direct',
    frequency: 'Daily direct flights',
    airlines: ['Malaysia Airlines (MH)', 'Batik Air Malaysia (OD)', 'Nepal Airlines (RA)', 'Himalaya Airlines (H9)'],
    baggageAllowance: '20–30 kg checked + 7 kg hand carry',
    highlights: [
      'Direct nonstop flights serving Malaysia workers, students, tourists, and Australia transit passengers.',
      'Full baggage-included quotes compared cleanly against bare promotional fares.',
    ],
    bookingTips: [
      'Confirm whether Batik Air base fares include checked baggage — Nepal Flight Hub always quotes final luggage-included prices.',
    ],
    faqs: [
      {
        question: 'How long is a nonstop flight from Kathmandu to Kuala Lumpur?',
        answer: 'A direct flight from KTM to KUL takes approximately 4 hours 45 minutes.',
      },
    ],
    relatedSlugs: ['kathmandu-to-sydney', 'kathmandu-to-tokyo', 'kathmandu-to-dubai'],
  },
  {
    slug: 'kathmandu-to-delhi',
    titleTag: 'Kathmandu to New Delhi Flights (KTM–DEL) | Nepal Flight Hub',
    metaDescription:
      'Book direct Kathmandu to New Delhi (DEL) flights on Air India, IndiGo & Nepal Airlines. Lowest same-day & round-trip fares for medical, business & transit travel.',
    h1: 'Kathmandu to New Delhi Flights (KTM → DEL)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'New Delhi, India',
    toCode: 'DEL',
    category: 'International',
    flightDuration: '1h 40m direct',
    frequency: '8–10+ daily nonstop flights',
    airlines: ['Nepal Airlines (RA)', 'Air India (AI)', 'IndiGo (6E)', 'SpiceJet (SG)'],
    baggageAllowance: '15–30 kg checked + 7 kg hand carry (carrier dependent)',
    highlights: [
      'Fastest regional connection for medical visits, education, family travel, and Delhi IGI T3 international onward flights.',
      'Valid Nepali passport or original Nepali Citizenship ID card accepted for direct Nepal–India air travel.',
      'Immediate PNR ticketing and date-change help 24/7 via +977 9857619999.',
    ],
    bookingTips: [
      'Always carry your original valid Passport or original Nepali Citizenship Certificate (photocopies are not accepted at airport immigration).',
    ],
    faqs: [
      {
        question: 'Can Nepali citizens fly Kathmandu to Delhi with a Citizenship card?',
        answer:
          'Yes, adult Nepali citizens can travel directly between Nepal and India by air with either a valid Passport or original Nepali Citizenship Certificate.',
      },
    ],
    relatedSlugs: ['kathmandu-to-bhairahawa', 'kathmandu-to-pokhara', 'kathmandu-to-dubai'],
  },
  {
    slug: 'pokhara-to-kathmandu',
    titleTag: 'Pokhara to Kathmandu Flights (PKR–KTM) | Nepal Flight Hub',
    metaDescription:
      'Book Pokhara International Airport (PKR) to Kathmandu (KTM) return flights across Buddha Air, Yeti & Shree Airlines. Instant PNR & Kushma/Parbat transfer support.',
    h1: 'Pokhara to Kathmandu Flights (PKR → KTM)',
    fromCity: 'Pokhara',
    fromCode: 'PKR',
    toCity: 'Kathmandu',
    toCode: 'KTM',
    category: 'Domestic Nepal',
    flightDuration: '25 mins nonstop',
    frequency: '30+ daily departures',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)'],
    baggageAllowance: '15–20 kg checked + 5 kg hand carry',
    highlights: [
      'Left-side window seats on PKR → KTM flights give sweeping morning Annapurna & Manaslu views.',
      'Direct private jeep/taxi coordination from Kushma, Parbat, Baglung, and Beni straight to Pokhara Terminal.',
      'Same-day connection buffering onto evening international departures out of TIA Kathmandu.',
    ],
    bookingTips: [
      'Allow at least 4 hours between your Pokhara–Kathmandu arrival and any international check-in counter closing at TIA.',
    ],
    faqs: [
      {
        question: 'Can you arrange a private cab from Kushma to Pokhara Airport?',
        answer:
          'Yes. Our Kushma 05, Parbat office arranges direct doorstep pickup roughly 1.5–2 hours before your Pokhara flight check-in.',
      },
    ],
    relatedSlugs: ['kathmandu-to-pokhara', 'pokhara-to-jomsom', 'kathmandu-to-bhairahawa'],
  },
  {
    slug: 'kathmandu-to-biratnagar',
    titleTag: 'Kathmandu to Biratnagar Flights (BIR) | Nepal Flight Hub',
    metaDescription:
      'Book live Kathmandu (KTM) to Biratnagar (BIR) flights across Buddha Air, Yeti Airlines & Shree Airlines. Corporate, family & festive tickets with eSewa/Khalti.',
    h1: 'Kathmandu to Biratnagar Flights (KTM → BIR)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Biratnagar',
    toCode: 'BIR',
    category: 'Domestic Nepal',
    flightDuration: '35 mins nonstop',
    frequency: '12+ daily departures',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)', 'Saurya Airlines (S1)'],
    baggageAllowance: '15–20 kg checked + 5 kg hand carry',
    highlights: [
      'Fastest East Nepal air link for Morang, Sunsari, Itahari, Dharan, and Dhankuta.',
      'JET and ATR turboprop flight schedules compared side by side for morning and evening departures.',
    ],
    bookingTips: [
      'Book Dashain, Tihar, and Chhath sectors early or call +977 9857619999 for waitlist/extra-section alerts.',
    ],
    faqs: [
      {
        question: 'How long is the flight from Kathmandu to Biratnagar?',
        answer: 'Nonstop flights from KTM to BIR take about 35 minutes.',
      },
    ],
    relatedSlugs: ['kathmandu-to-bhairahawa', 'kathmandu-to-janakpur', 'kathmandu-to-nepalgunj'],
  },
  {
    slug: 'kathmandu-to-nepalgunj',
    titleTag: 'Kathmandu to Nepalgunj Flights (KTM–KEP) | Nepal Flight Hub',
    metaDescription:
      'Compare Kathmandu (KTM) to Nepalgunj (KEP) domestic flights on Buddha Air, Yeti & Shree Airlines. Gateway to Bardia, Surkhet, Dolpa & Humla.',
    h1: 'Kathmandu to Nepalgunj Flights (KTM → KEP)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Nepalgunj',
    toCode: 'KEP',
    category: 'Domestic Nepal',
    flightDuration: '55 mins nonstop',
    frequency: '8–10+ daily flights',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)', 'Saurya Airlines (S1)'],
    baggageAllowance: '15–20 kg checked + 5 kg hand carry',
    highlights: [
      'Primary West Nepal hub serving Banke, Bardia National Park, and STOL onward mountain flights to Simikot, Jumla & Dolpa.',
      'Multi-carrier schedule comparison for tight onward connections.',
    ],
    bookingTips: [
      'Shree CRJ jet flights reduce transit time slightly compared to turboprop departures.',
    ],
    faqs: [
      {
        question: 'Which airlines fly between Kathmandu and Nepalgunj?',
        answer: 'Buddha Air, Yeti Airlines, Shree Airlines, and Saurya Airlines operate daily flights on KTM–KEP.',
      },
    ],
    relatedSlugs: ['kathmandu-to-dhangadhi', 'kathmandu-to-bhairahawa', 'kathmandu-to-biratnagar'],
  },
  {
    slug: 'kathmandu-to-dhangadhi',
    titleTag: 'Kathmandu to Dhangadhi Flights (KTM–DHI) | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu (KTM) to Dhangadhi (DHI) domestic flights on Buddha Air & Shree Airlines. Instant confirmation for Kailali, Dadeldhura & Api Himal trips.',
    h1: 'Kathmandu to Dhangadhi Flights (KTM → DHI)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Dhangadhi',
    toCode: 'DHI',
    category: 'Domestic Nepal',
    flightDuration: '1h 10m nonstop',
    frequency: 'Daily jet & ATR flights',
    airlines: ['Buddha Air (U4)', 'Shree Airlines (N9)'],
    baggageAllowance: '20 kg checked + 5 kg hand carry (ticket dependent)',
    highlights: [
      'Direct air link to Far-West Nepal (Kailali, Kanchanpur, Shuklaphanta & Api Himal base routes).',
      'Saves a full 15–18 hour overnight highway journey.',
    ],
    bookingTips: [
      'Compare CRJ-700/Dash-8 jet options on Shree vs ATR-72 flights on Buddha Air via +977 9857619999.',
    ],
    faqs: [
      {
        question: 'How much time does flying KTM to Dhangadhi save?',
        answer: 'The nonstop flight takes around 70 minutes compared to 15+ hours by bus or car.',
      },
    ],
    relatedSlugs: ['kathmandu-to-nepalgunj', 'kathmandu-to-bhairahawa', 'kathmandu-to-pokhara'],
  },
  {
    slug: 'kathmandu-to-janakpur',
    titleTag: 'Kathmandu to Janakpur Flights (KTM–JKR) | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu (KTM) to Janakpur (JKR) flights on Buddha Air & Yeti Airlines. Quick 25-minute pilgrimage, business & family airfares with instant PNR.',
    h1: 'Kathmandu to Janakpur Flights (KTM → JKR)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Janakpur',
    toCode: 'JKR',
    category: 'Domestic Nepal',
    flightDuration: '25 mins nonstop',
    frequency: 'Multiple daily departures',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)', 'Shree Airlines (N9)'],
    baggageAllowance: '15–20 kg checked + 5 kg hand carry',
    highlights: [
      'Short 25-minute hop to Janakpurdham, Dhanusha, and Janaki Mandir.',
      'Convenient Nepali & Indian pilgrimage group fare bookings.',
    ],
    bookingTips: [
      'Reserve Bibaha Panchami and Ram Navami seats early to secure morning flights.',
    ],
    faqs: [
      {
        question: 'How long is the flight from Kathmandu to Janakpur?',
        answer: 'Direct flights take approximately 25 minutes from TIA Kathmandu to Janakpur Airport.',
      },
    ],
    relatedSlugs: ['kathmandu-to-bharatpur', 'kathmandu-to-biratnagar', 'kathmandu-to-bhairahawa'],
  },
  {
    slug: 'kathmandu-to-bharatpur',
    titleTag: 'Kathmandu to Bharatpur / Chitwan Flights | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu (KTM) to Bharatpur (BHR) flights for Chitwan National Park & Narayangadh. 20-minute direct Buddha Air departures & safari transfers.',
    h1: 'Kathmandu to Bharatpur / Chitwan Flights (KTM → BHR)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Bharatpur (Chitwan)',
    toCode: 'BHR',
    category: 'Domestic Nepal',
    flightDuration: '20 mins nonstop',
    frequency: 'Multiple daily flights',
    airlines: ['Buddha Air (U4)', 'Yeti Airlines (YT)'],
    baggageAllowance: '15 kg checked + 5 kg hand carry',
    highlights: [
      'Skip Prithvi & Mugling highway traffic with a crisp 20-minute flight straight into Chitwan.',
      'Quick 30-minute resort transfers to Sauraha and Meghauli lodges.',
    ],
    bookingTips: [
      'Verify checked bag allowance (15 kg standard) before flying to BHR on ATR-42/Jetstream class.',
    ],
    faqs: [
      {
        question: 'Which airport serves Chitwan National Park from Kathmandu?',
        answer: 'Bharatpur Airport (BHR) is roughly 30 minutes by car from Sauraha / Chitwan National Park.',
      },
    ],
    relatedSlugs: ['kathmandu-to-pokhara', 'kathmandu-to-bhairahawa', 'kathmandu-to-janakpur'],
  },
  {
    slug: 'kathmandu-to-melbourne',
    titleTag: 'Kathmandu to Melbourne 40kg Student Fares | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu to Melbourne (MEL) flights with 40kg–46kg student baggage & parent visitor fares on Singapore, Malaysia, Cathay & Qatar Airways. Pay NPR/AUD/Wise.',
    h1: 'Kathmandu to Melbourne Flights (KTM → MEL)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Melbourne, Australia',
    toCode: 'MEL',
    category: 'International',
    flightDuration: '14–19 hrs (1-stop)',
    frequency: 'Daily connections',
    airlines: ['Singapore Airlines (SQ)', 'Malaysia Airlines (MH)', 'Cathay Pacific (CX)', 'Qatar Airways (QR)'],
    baggageAllowance: '35–46 kg student fare / 30 kg regular fare',
    highlights: [
      '40kg student baggage deals tailored for Melbourne university intakes (Deakin, RMIT, Monash, La Trobe, UniMelb).',
      'Parent & relative payments accepted in AUD via Wise or NPR from Nepal.',
    ],
    bookingTips: [
      'Lock July & February semester intake tickets 5–8 weeks early to keep 40kg fares low.',
    ],
    faqs: [
      {
        question: 'Can my parents or family in Melbourne pay in AUD for my KTM–MEL ticket?',
        answer: 'Yes. We issue invoices in NPR or AUD with Wise and bank transfer payment support.',
      },
    ],
    relatedSlugs: ['kathmandu-to-sydney', 'kathmandu-to-tokyo', 'kathmandu-to-kuala-lumpur'],
  },
  {
    slug: 'kathmandu-to-seoul',
    titleTag: 'Kathmandu to Seoul Flights (KTM–ICN) | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu to Seoul Incheon (ICN) flights via direct Korean Air or 1-stop Asian carriers. EPS worker, student & transit-safe fares with 24/7 support.',
    h1: 'Kathmandu to Seoul Flights (KTM → ICN)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Seoul Incheon, South Korea',
    toCode: 'ICN',
    category: 'International',
    flightDuration: '6h 30m nonstop / 1-stop',
    frequency: 'Direct Korean Air + daily 1-stop',
    airlines: ['Korean Air (KE)', 'Cathay Pacific (CX)', 'China Southern (CZ)', 'Malaysia Airlines (MH)'],
    baggageAllowance: '23 kg × 2 pieces (46 kg typical on select KE/student fares)',
    highlights: [
      'Direct nonstop Korean Air options plus budget 1-stop connections via Hong Kong or Guangzhou.',
      'Dedicated assistance for Korean EPS workers, D-2/D-4 students, and family visits.',
    ],
    bookingTips: [
      'Always verify your transit visa exemption eligibility on connecting routings before issuing.',
    ],
    faqs: [
      {
        question: 'Does Korean Air fly direct from Kathmandu to Seoul Incheon?',
        answer: 'Yes, Korean Air operates nonstop scheduled flights between TIA Kathmandu (KTM) and Incheon (ICN).',
      },
    ],
    relatedSlugs: ['kathmandu-to-tokyo', 'kathmandu-to-kuala-lumpur', 'kathmandu-to-sydney'],
  },
  {
    slug: 'kathmandu-to-toronto',
    titleTag: 'Kathmandu to Toronto Flights (KTM–YYZ) | Nepal Flight Hub',
    metaDescription:
      'Book Kathmandu to Toronto Pearson (YYZ) flights via Doha, Dubai, London or Asian hubs avoiding US transit visa traps. Student, PR & Super Visa fares.',
    h1: 'Kathmandu to Toronto Flights (KTM → YYZ)',
    fromCity: 'Kathmandu',
    fromCode: 'KTM',
    toCity: 'Toronto, Canada',
    toCode: 'YYZ',
    category: 'International',
    flightDuration: '19–25 hrs (1-stop)',
    frequency: 'Daily connections',
    airlines: ['Qatar Airways (QR)', 'Emirates (EK)', 'Turkish Airlines (TK)', 'Etihad Airways (EY)'],
    baggageAllowance: '23 kg × 2 pieces (46 kg total on standard North America tickets)',
    highlights: [
      'Carefully selected 1-stop itineraries via Doha, Dubai, or Istanbul that avoid US C-1 transit visa traps.',
      'Two 23 kg checked bags standard for new students, PR landings, and Super Visa parents.',
    ],
    bookingTips: [
      'Never book a Canada ticket with a US stopover unless you already hold a valid US visa.',
    ],
    faqs: [
      {
        question: 'Which airlines avoid needing a transit visa between Kathmandu and Toronto?',
        answer:
          'Single-ticket 1-stop itineraries via Doha (Qatar Airways), Dubai (Emirates), Abu Dhabi (Etihad), or Istanbul (Turkish Airlines) keep you airside without a US or Schengen transit visa.',
      },
    ],
    relatedSlugs: ['kathmandu-to-london', 'kathmandu-to-doha', 'kathmandu-to-dubai'],
  },
];

export function getFlightRouteBySlug(slug: string): FlightRouteSeo | undefined {
  return FLIGHT_ROUTE_SEO_PAGES.find((r) => r.slug === slug);
}

export function slugifyAirlineName(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface AirlineCheckinSeo extends CheckInAirline {
  slug: string;
}

export const AIRLINE_CHECKIN_SEO_PAGES: AirlineCheckinSeo[] = CHECKIN_AIRLINES.map((airline) => ({
  ...airline,
  slug: slugifyAirlineName(airline.name),
}));

/** Only Nepal domestic, India corridor & featured Nepal-serving carriers are indexed in search engines */
export function isIndexableCheckinAirline(airline: CheckInAirline): boolean {
  return airline.region === 'Nepal Domestic' || airline.region === 'India' || Boolean(airline.featured);
}

export function getAirlineCheckinBySlug(slug: string): AirlineCheckinSeo | undefined {
  return AIRLINE_CHECKIN_SEO_PAGES.find((a) => a.slug === slug);
}

/** Internal URL mapping for Footer, Directory chips, and SEO cross-links */
export const ROUTE_LABEL_TO_PATH: Record<string, string> = {
  'Kathmandu to Pokhara': '/flights/kathmandu-to-pokhara',
  'Kathmandu → Pokhara (Buddha / Yeti / Shree)': '/flights/kathmandu-to-pokhara',
  'Flights to Pokhara (PKR)': '/flights/kathmandu-to-pokhara',
  'Pokhara to Kathmandu': '/flights/pokhara-to-kathmandu',
  'Kathmandu to Bhairahawa': '/flights/kathmandu-to-bhairahawa',
  'Kathmandu → Bhairahawa (Lumbini)': '/flights/kathmandu-to-bhairahawa',
  'Kathmandu → Lukla (Everest Region)': '/flights/kathmandu-to-lukla',
  'Pokhara to Jomsom': '/flights/pokhara-to-jomsom',
  'Pokhara → Jomsom (Mustang)': '/flights/pokhara-to-jomsom',
  'Everest Mountain Scenic Flight': '/flights/everest-mountain-flight',
  'Everest Mountain Flights': '/flights/everest-mountain-flight',
  'Kathmandu to Biratnagar': '/flights/kathmandu-to-biratnagar',
  'Kathmandu to Nepalgunj': '/flights/kathmandu-to-nepalgunj',
  'Kathmandu to Dhangadhi': '/flights/kathmandu-to-dhangadhi',
  'Kathmandu to Janakpur': '/flights/kathmandu-to-janakpur',
  'Kathmandu to Bharatpur': '/flights/kathmandu-to-bharatpur',
  'Kathmandu to Sydney': '/flights/kathmandu-to-sydney',
  'Flights to Sydney (SYD)': '/flights/kathmandu-to-sydney',
  'Sydney & Melbourne (40kg Student Fares)': '/flights/kathmandu-to-sydney',
  'Flights to Melbourne (MEL)': '/flights/kathmandu-to-melbourne',
  'Kathmandu to Tokyo': '/flights/kathmandu-to-tokyo',
  'Flights to Tokyo (NRT)': '/flights/kathmandu-to-tokyo',
  'Tokyo & Osaka (ANA / JAL / Nepal Airlines)': '/flights/kathmandu-to-tokyo',
  'Kathmandu to Seoul': '/flights/kathmandu-to-seoul',
  'Kathmandu to Toronto': '/flights/kathmandu-to-toronto',
  'Kathmandu to Dubai': '/flights/kathmandu-to-dubai',
  'Flights to Dubai (DXB)': '/flights/kathmandu-to-dubai',
  'Dubai & Abu Dhabi (Emirates / Flydubai)': '/flights/kathmandu-to-dubai',
  'Dubai & Doha Airfares': '/flights/kathmandu-to-dubai',
  'Kathmandu to Doha': '/flights/kathmandu-to-doha',
  'Flights to Doha (DOH)': '/flights/kathmandu-to-doha',
  'Doha (Qatar Airways Connections)': '/flights/kathmandu-to-doha',
  'Kathmandu to London': '/flights/kathmandu-to-london',
  'Flights to London (LHR)': '/flights/kathmandu-to-london',
  'London Heathrow (UK Student / Visitor)': '/flights/kathmandu-to-london',
  'Europe & UK Flight Deals': '/flights/kathmandu-to-london',
  'Kathmandu to Kuala Lumpur': '/flights/kathmandu-to-kuala-lumpur',
  'Flights to Kuala Lumpur (KUL)': '/flights/kathmandu-to-kuala-lumpur',
  'Kuala Lumpur & Singapore': '/flights/kathmandu-to-kuala-lumpur',
  'Kathmandu to New Delhi': '/flights/kathmandu-to-delhi',
  'Flights to New Delhi (DEL)': '/flights/kathmandu-to-delhi',
  'Delhi & Mumbai (India Connections)': '/flights/kathmandu-to-delhi',
  'Domestic Flights (Nepal)': '/flights',
  'International Flights': '/flights',
  'Nepal Treks': '/treks',
  'Holiday Packages': '/vacations',
  'Flight Deals': '/flights',
  'Student Flight Deals': '/flights/kathmandu-to-sydney',
  'Student & Study Abroad Fares': '/flights/kathmandu-to-sydney',
  'Student Extra-Baggage Fares': '/flights/kathmandu-to-sydney',
  'Australia & Japan Fares': '/flights/kathmandu-to-tokyo',
  'Foreign Employment & Labor Fares': '/flights/kathmandu-to-doha',
  'Online Self Check-In': '/web-check-in',
  'Travel Guides & Blog': '/guides',
  'Visa Assistance': '/visa-assistance',
  'Australia Visa Guidance': '/visa-assistance/australia',
  'Australia Visitor & Student Visa': '/visa-assistance/australia',
  'Japan Visa Guidance': '/visa-assistance/japan',
  'Japan Tourist & Dependent Visa': '/visa-assistance/japan',
  'UK Visa Guidance': '/visa-assistance/uk',
  'UK Standard Visitor & Student Visa': '/visa-assistance/uk',
  'Schengen Europe Visa': '/visa-assistance/schengen',
  'Schengen / Europe Tourist Visa': '/visa-assistance/schengen',
  'USA & Canada Visa Desk': '/visa-assistance/usa',
  'USA B1/B2 & F1 Guidance': '/visa-assistance/usa',
  'Canada Visitor & Study Visa': '/visa-assistance/canada',
  'UAE / Dubai Tourist Visa': '/visa-assistance/uae',
  'UAE / Dubai 30 & 60-Day Visa': '/visa-assistance/uae',
  'Thailand & Singapore Visa': '/visa-assistance/thailand',
  'Thailand & Singapore e-Visa': '/visa-assistance/thailand',
  'Travel Insurance': '/visa-assistance/schengen',
  'Travel Insurance & Visa Itinerary': '/visa-assistance/schengen',
  'Embassy Appointment Help': '/visa-assistance',
  'About Nepal Flight Hub': '/contact',
  'Contact Us': '/contact',
  'Customer Support': '/contact',
  'Terms & Conditions': '/terms-and-conditions',
  'Privacy Policy': '/terms-and-conditions',
  Disclaimer: '/terms-and-conditions',
};
