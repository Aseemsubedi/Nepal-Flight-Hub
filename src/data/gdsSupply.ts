export interface GdsCarrierOption {
  carrier: string;
  routing: string;
  baggage: string;
  indicativeRange: string;
  gdsPerk: string;
}

export interface GdsRouteIntel {
  indicativeWindow: string;
  otaLoopholeTitle: string;
  otaLoopholeCopy: string;
  carriers: GdsCarrierOption[];
}

export interface OtaComparisonRow {
  feature: string;
  nepalFlightHub: string;
  typicalOta: string;
}

export const OTA_VS_GDS_COMPARISON: OtaComparisonRow[] = [
  {
    feature: '40 kg – 46 kg Student Baggage Fares',
    nepalFlightHub: 'Official airline student fare codes applied directly with your CoE / Visa',
    typicalOta: 'Often sells standard 20–30 kg tickets requiring costly extra bag fees',
  },
  {
    feature: 'Transit-Visa Safe Single Ticket',
    nepalFlightHub: 'Verified airside connections on one booking (avoids unexpected transit-visa stops)',
    typicalOta: 'Automated split connections can cause boarding denial at TIA departure',
  },
  {
    feature: 'Total Pricing & Global Payments',
    nepalFlightHub: 'Clear upfront quotes in NPR, USD, or AUD via eSewa, Khalti, bank, or Wise',
    typicalOta: 'Hidden payment gateway fees or rigid international card FX charges',
  },
  {
    feature: 'Schedule Changes & Urgent Rebooking',
    nepalFlightHub: '24/7 direct human support (+977 9857619999) fixes missed or shifted flights fast',
    typicalOta: 'Slow email tickets, chatbots, or long call wait times during delays',
  },
  {
    feature: 'Nepal Domestic Flights + Road Backup',
    nepalFlightHub: 'Domestic sectors plus direct Kushma / Parbat / Pokhara 4WD jeep transfers',
    typicalOta: 'Online ticket portal only with zero local airport or road support',
  },
];

export const GDS_ROUTE_INTEL: Record<string, GdsRouteIntel> = {
  'kathmandu-to-pokhara': {
    indicativeWindow: 'NPR 5,515 – 8,605* (Nepali) · USD 105 – 115* (Foreign)',
    otaLoopholeTitle: 'Direct Domestic Fares + Kushma & Parbat Pickup Coordination',
    otaLoopholeCopy:
      'Booking portals add checkout fees and cannot match Pokhara landing times with immediate Kushma, Baglung, Beni, or Muktinath jeep transfers — our local team arranges both together.',
    carriers: [
      {
        carrier: 'Buddha Air (U4)',
        routing: 'KTM → PKR · 25m Nonstop (ATR-72)',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 5,515 – 8,605*',
        gdsPerk: 'Most daily departures · Right-side mountain view seat request',
      },
      {
        carrier: 'Yeti Airlines (YT)',
        routing: 'KTM → PKR · 25m Nonstop (ATR-72)',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 5,515 – 8,605*',
        gdsPerk: 'Promo fare seats checked across morning & afternoon flights',
      },
      {
        carrier: 'Shree Airlines (N9)',
        routing: 'KTM → PKR · 25m Nonstop (Q400/CRJ)',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 5,515 – 8,605*',
        gdsPerk: 'Fast Q400/jet flight · Family & group seat coordination',
      },
    ],
  },
  'pokhara-to-kathmandu': {
    indicativeWindow: 'NPR 5,515 – 8,605* (Nepali) · USD 105 – 115* (Foreign)',
    otaLoopholeTitle: 'Safe Buffer Timing for Onward International Flights from Kathmandu',
    otaLoopholeCopy:
      'Afternoon wind can delay Pokhara flights. Our travel desk schedules reliable morning departures with proper buffer time before your international check-in at TIA Kathmandu.',
    carriers: [
      {
        carrier: 'Buddha Air (U4)',
        routing: 'PKR → KTM · 25m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 5,515 – 8,605*',
        gdsPerk: 'Dependable early-morning timing before international flights',
      },
      {
        carrier: 'Yeti Airlines (YT)',
        routing: 'PKR → KTM · 25m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 5,515 – 8,605*',
        gdsPerk: 'Left-side Himalayan view seating + fast e-ticket delivery',
      },
      {
        carrier: 'Shree Airlines (N9)',
        routing: 'PKR → KTM · 25m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 5,515 – 8,605*',
        gdsPerk: 'Value promo seats + doorstep cab link from Kushma',
      },
    ],
  },
  'kathmandu-to-bhairahawa': {
    indicativeWindow: 'NPR 7,006 – 11,016* (Nepali)',
    otaLoopholeTitle: 'Winter Terai Fog Buffer & Smooth Airport Transfers',
    otaLoopholeCopy:
      'During Dec–Jan winter fog, early morning slots often delay. We recommend clearer mid-day jet departures when you have international connections or fixed Lumbini schedules.',
    carriers: [
      {
        carrier: 'Buddha Air (U4)',
        routing: 'KTM → BWA · 35m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 7,006 – 11,016*',
        gdsPerk: 'Frequent daily flights + Lumbini hotel pickup options',
      },
      {
        carrier: 'Shree Airlines (N9)',
        routing: 'KTM → BWA · 30m Nonstop (CRJ/Q400)',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 7,006 – 11,016*',
        gdsPerk: 'Fast jet service with zero hidden booking charges',
      },
      {
        carrier: 'Yeti / Saurya (YT / S1)',
        routing: 'KTM → BWA · 35m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 7,006 – 11,016*',
        gdsPerk: 'All airlines compared side by side for lowest fare',
      },
    ],
  },
  'kathmandu-to-lukla': {
    indicativeWindow: 'USD 195 – 230* (Foreign) · Nepali citizen rates via desk',
    otaLoopholeTitle: 'Peak-Season Manthali (Ramechhap) Transfers & Weather Rebooking',
    otaLoopholeCopy:
      'Online apps rarely explain when flights divert from Kathmandu to Manthali Airport (4.5h drive) or help with next-morning weather priority queues. We manage Manthali transport and rebooking directly.',
    carriers: [
      {
        carrier: 'Tara Air (TB)',
        routing: 'KTM / Ramechhap → LUA · 30–35m',
        baggage: '10 kg + 5 kg (15 kg STOL total)',
        indicativeRange: 'USD 210 – 230* (Foreign)',
        gdsPerk: 'Early-morning departure slots + priority weather support',
      },
      {
        carrier: 'Summit Air',
        routing: 'KTM / Ramechhap → LUA · 30–35m',
        baggage: '10 kg + 5 kg (15 kg STOL total)',
        indicativeRange: 'USD 195 – 225* (Foreign)',
        gdsPerk: 'Shared Manthali Hiace transport & luggage storage advice',
      },
      {
        carrier: 'Sita Air',
        routing: 'KTM / Ramechhap → LUA · 30–35m',
        baggage: '10 kg + 5 kg (15 kg STOL total)',
        indicativeRange: 'USD 195 – 225* (Foreign)',
        gdsPerk: 'Shared helicopter option when mountain weather stalls',
      },
    ],
  },
  'pokhara-to-jomsom': {
    indicativeWindow: 'USD 135 – 160* (Foreign) · Nepali rates via desk',
    otaLoopholeTitle: 'Road Backup via Kushma / Parbat if Mountain Winds Stop Flights',
    otaLoopholeCopy:
      'Jomsom flights stop when Kali Gandaki winds pick up after 10:00 AM. Because our office is right on the Pokhara–Kushma–Beni–Jomsom highway, we can arrange a 4WD jeep by road (extra cost) so your Muktinath trip keeps moving.',
    carriers: [
      {
        carrier: 'Tara Air (TB)',
        routing: 'PKR → JMO · 20m Early Morning',
        baggage: '10 kg + 5 kg (15 kg total)',
        indicativeRange: 'USD 140 – 160* (Foreign)',
        gdsPerk: 'First-wave 06:15–07:30 AM departure + road contingency',
      },
      {
        carrier: 'Summit Air',
        routing: 'PKR → JMO · 20m Early Morning',
        baggage: '10 kg + 5 kg (15 kg total)',
        indicativeRange: 'USD 135 – 155* (Foreign)',
        gdsPerk: 'Muktinath jeep & Kagbeni hotel coordination available',
      },
    ],
  },
  'everest-mountain-flight': {
    indicativeWindow: 'NPR 15,000 – 18,500* (Nepali) · USD 235 – 260* (Foreign)',
    otaLoopholeTitle: 'Window Seat for Every Passenger & Weather Rescheduling',
    otaLoopholeCopy:
      'Mountain flights seat every passenger at a window. If the airline cancels for weather, you can move to another morning or take a refund under the airline’s rules; we arrange it for you.',
    carriers: [
      {
        carrier: 'Buddha Air (U4)',
        routing: 'KTM → Mt. Everest → KTM · 55m',
        baggage: 'Camera / small personal bag',
        indicativeRange: 'NPR 15,500+ / USD 245*',
        gdsPerk: 'Window seat for every passenger · Weather rescheduling per airline rules',
      },
      {
        carrier: 'Yeti / Shree Airlines',
        routing: 'KTM → Mt. Everest → KTM · 55m',
        baggage: 'Camera / small personal bag',
        indicativeRange: 'NPR 15,000+ / USD 235*',
        gdsPerk: 'Multiple 06:15–07:30 AM morning flights · Hotel pickup option',
      },
    ],
  },
  'kathmandu-to-biratnagar': {
    indicativeWindow: 'NPR 8,088 – 12,765* (Nepali)',
    otaLoopholeTitle: 'Compare Jet & ATR Fares Side by Side Without Extra Wallet Fees',
    otaLoopholeCopy:
      'Avoid per-ticket payment gateway charges on consumer portals — compare Buddha, Yeti, Shree CRJ jets, and Saurya live over phone or WhatsApp with instant e-ticket delivery.',
    carriers: [
      {
        carrier: 'Buddha Air (U4)',
        routing: 'KTM → BIR · 35m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 8,088 – 12,765*',
        gdsPerk: 'All-day morning to evening departure choices',
      },
      {
        carrier: 'Shree / Yeti / Saurya',
        routing: 'KTM → BIR · 30–35m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 8,088 – 12,765*',
        gdsPerk: 'Live promo seat comparison + festive holiday alerts',
      },
    ],
  },
  'kathmandu-to-nepalgunj': {
    indicativeWindow: 'NPR 10,800 – 17,148* (Nepali)',
    otaLoopholeTitle: 'Smooth Onward Bardia & Mountain Sector Flight Timing',
    otaLoopholeCopy:
      'Connecting onto morning mountain flights for Humla, Dolpa, or Jumla—or planning Bardia lodge pickups—requires accurate timing checked by a real specialist.',
    carriers: [
      {
        carrier: 'Shree Airlines (N9)',
        routing: 'KTM → KEP · 50m Jet / Q400',
        baggage: '20 kg + 5 kg cabin (class dependent)',
        indicativeRange: 'NPR 10,800 – 17,148*',
        gdsPerk: 'Fastest CRJ jet crossing + preferred seating help',
      },
      {
        carrier: 'Buddha / Yeti / Saurya',
        routing: 'KTM → KEP · 55m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 10,800 – 17,148*',
        gdsPerk: 'Round-trip return fare bundling',
      },
    ],
  },
  'kathmandu-to-dhangadhi': {
    indicativeWindow: 'NPR 14,457 – 23,059* (Nepali)',
    otaLoopholeTitle: 'Save 15+ Hours Road Travel with Clear Baggage Allowances Upfront',
    otaLoopholeCopy:
      'Promo ticket classes differ between 15 kg and 20–25 kg checked weight limits. We confirm exact baggage rules upfront before you pay via eSewa, Khalti, ConnectIPS, or bank transfer.',
    carriers: [
      {
        carrier: 'Buddha Air (U4)',
        routing: 'KTM → DHI · 1h 10m Nonstop',
        baggage: '20 kg + 5 kg cabin',
        indicativeRange: 'NPR 14,457 – 23,059*',
        gdsPerk: 'Morning & afternoon ATR-72 reliability',
      },
      {
        carrier: 'Shree Airlines (N9)',
        routing: 'KTM → DHI · 1h 05m Jet',
        baggage: '20 kg + 5 kg cabin',
        indicativeRange: 'NPR 14,457 – 23,059*',
        gdsPerk: 'Jet comfort · Optional Api Himal trek coordination',
      },
    ],
  },
  'kathmandu-to-janakpur': {
    indicativeWindow: 'NPR 4,565 – 7,070* (Nepali)',
    otaLoopholeTitle: 'Smart Family & Group Seat Allocation Without Sudden Price Jumps',
    otaLoopholeCopy:
      'Booking 4+ seats at once on apps often pushes every passenger into a higher price tier; we split fare buckets cleanly to keep family and pilgrimage totals lower.',
    carriers: [
      {
        carrier: 'Buddha Air / Yeti / Shree',
        routing: 'KTM → JKR · 25m Nonstop',
        baggage: '15–20 kg + 5 kg cabin',
        indicativeRange: 'NPR 4,565 – 7,070*',
        gdsPerk: 'Lower group totals for family & pilgrimage trips',
      },
    ],
  },
  'kathmandu-to-bharatpur': {
    indicativeWindow: 'NPR 3,885 – 5,973* (Nepali)',
    otaLoopholeTitle: 'Clear 15 kg Cabin/Checked Caps & Sauraha Safari Transfers',
    otaLoopholeCopy:
      'Smaller aircraft into Bharatpur enforce strict 15 kg limits. We brief flyers beforehand so there are zero surprises at TIA Domestic Terminal and arrange Sauraha resort pickups.',
    carriers: [
      {
        carrier: 'Buddha Air / Yeti Airlines',
        routing: 'KTM → BHR · 20m Nonstop',
        baggage: '15 kg + 5 kg cabin',
        indicativeRange: 'NPR 3,885 – 5,973*',
        gdsPerk: 'Direct Sauraha resort & jungle transfer support',
      },
    ],
  },
  'kathmandu-to-sydney': {
    indicativeWindow: 'NPR 84,000 – 145,000* (One-way Student / Regular)',
    otaLoopholeTitle: '40 kg – 46 kg Student Baggage Fares vs. Standard 30 kg App Tickets',
    otaLoopholeCopy:
      'Self-serve booking sites rarely apply CoE student fare codes automatically — costing Nepali students NPR 25,000+ in excess airport baggage fees. Parents in Australia can also pay us directly in AUD via Wise.',
    carriers: [
      {
        carrier: 'Malaysia Airlines (MH)',
        routing: 'KTM → KUL → SYD · 1-Stop',
        baggage: '40 kg Student (vs 30 kg Regular) + 7 kg',
        indicativeRange: 'NPR 84,000 – 128,000*',
        gdsPerk: 'Official CoE student fare with seamless airside transit',
      },
      {
        carrier: 'Singapore Airlines (SQ)',
        routing: 'KTM → SIN → SYD · 1-Stop',
        baggage: '40–46 kg Student + 7 kg cabin',
        indicativeRange: 'NPR 96,000 – 145,000*',
        gdsPerk: 'Short Changi layover · High reliability · 2×23 kg student option',
      },
      {
        carrier: 'Cathay Pacific (CX)',
        routing: 'KTM → HKG → SYD · 1-Stop',
        baggage: '46 kg (2×23 kg Student) + 7 kg',
        indicativeRange: 'NPR 92,000 – 140,000*',
        gdsPerk: 'Generous 2-bag allowance + flexible first date-change options',
      },
      {
        carrier: 'Qatar Airways (QR)',
        routing: 'KTM → DOH → SYD · 1-Stop',
        baggage: '30–40 kg Student Club + 7 kg',
        indicativeRange: 'NPR 105,000 – 160,000*',
        gdsPerk: 'Student Club extra baggage & companion benefits',
      },
    ],
  },
  'kathmandu-to-melbourne': {
    indicativeWindow: 'NPR 85,000 – 148,000* (One-way Student / Regular)',
    otaLoopholeTitle: '40–46 kg Intake Tickets & AUD Family Payment Support via Wise',
    otaLoopholeCopy:
      'Skip overseas card FX markups — our desk books 40–46 kg student seats for Melbourne university intakes while allowing parents in Australia to settle in AUD via Wise or NPR from Nepal.',
    carriers: [
      {
        carrier: 'Malaysia Airlines (MH)',
        routing: 'KTM → KUL → MEL · 1-Stop',
        baggage: '40 kg Student + 7 kg cabin',
        indicativeRange: 'NPR 85,000 – 130,000*',
        gdsPerk: 'Best-value 40 kg student baggage fare options',
      },
      {
        carrier: 'Singapore Airlines (SQ)',
        routing: 'KTM → SIN → MEL · 1-Stop',
        baggage: '40–46 kg Student + 7 kg cabin',
        indicativeRange: 'NPR 96,000 – 148,000*',
        gdsPerk: 'Smooth Changi Airport connection · Student codes applied',
      },
      {
        carrier: 'Cathay Pacific (CX)',
        routing: 'KTM → HKG → MEL · 1-Stop',
        baggage: '2×23 kg Student + 7 kg',
        indicativeRange: 'NPR 92,000 – 142,000*',
        gdsPerk: '46 kg two-piece allowance + verified airside transit',
      },
    ],
  },
  'kathmandu-to-tokyo': {
    indicativeWindow: 'NPR 68,000 – 135,000* (One-way) · 2-Piece Baggage',
    otaLoopholeTitle: 'Direct Widebody vs. 1-Stop Routes & Narita/Haneda Airport Clarity',
    otaLoopholeCopy:
      'Booking apps frequently mix Narita (NRT) and Haneda (HND) airports or omit 40–46 kg piece baggage rules. We confirm exact Tokyo terminals and student/SSW/dependent luggage allowances upfront.',
    carriers: [
      {
        carrier: 'Nepal Airlines (RA)',
        routing: 'KTM → NRT · ~7h Direct Nonstop',
        baggage: '40 kg – 46 kg (2×23 kg typical)',
        indicativeRange: 'NPR 74,000 – 122,000*',
        gdsPerk: 'Fastest nonstop Kathmandu–Narita flight with generous bags',
      },
      {
        carrier: 'Cathay Pacific (CX)',
        routing: 'KTM → HKG → NRT/HND · 1-Stop',
        baggage: '2×23 kg (46 kg) Student/Regular',
        indicativeRange: 'NPR 82,000 – 132,000*',
        gdsPerk: 'Flexible Narita, Haneda & Osaka Kansai arrivals',
      },
      {
        carrier: 'ANA / JAL / Korean Air',
        routing: 'KTM → Hub → NRT/HND · 1-Stop',
        baggage: '2×23 kg (46 kg) checked + cabin',
        indicativeRange: 'NPR 88,000 – 140,000*',
        gdsPerk: 'Through-checked luggage on single partner itineraries',
      },
    ],
  },
  'kathmandu-to-dubai': {
    indicativeWindow: 'NPR 28,000 – 68,000* (One-way) · Baggage Included',
    otaLoopholeTitle: 'Clear Luggage-Included Totals + 30 & 60-Day UAE Visa Bundling',
    otaLoopholeCopy:
      'Many discount flight apps show stripped-down fares with zero checked luggage and add steep baggage charges at the final payment screen. We quote complete bag-included totals and bundle UAE visas cleanly.',
    carriers: [
      {
        carrier: 'Nepal Airlines / Himalaya (RA / H9)',
        routing: 'KTM → DXB · 4h 45m Nonstop',
        baggage: '30 kg checked + 7 kg cabin',
        indicativeRange: 'NPR 32,000 – 62,000*',
        gdsPerk: '30 kg luggage included upfront · Full-service cabin',
      },
      {
        carrier: 'Flydubai / Air Arabia (FZ / G9)',
        routing: 'KTM → DXB / SHJ · ~4h 45m Nonstop',
        baggage: '20–30 kg (Included by Desk) + 7 kg',
        indicativeRange: 'NPR 28,000 – 58,000*',
        gdsPerk: 'Frequent daily flights · Bundled bags & immigration return ticket',
      },
      {
        carrier: 'Emirates (EK)',
        routing: 'KTM → DXB (Codeshare/Conn)',
        baggage: '30 kg + 7 kg cabin',
        indicativeRange: 'NPR 48,000 – 75,000*',
        gdsPerk: 'Terminal 3 Dubai arrivals & worldwide connections',
      },
    ],
  },
  'kathmandu-to-sharjah': {
    indicativeWindow: 'NPR 26,000 – 56,000* (One-way) · Check Live Launch Fares',
    otaLoopholeTitle: 'Direct Himalaya Airlines (Dec 23) + Air Arabia Bag-Included Quotes',
    otaLoopholeCopy:
      'Low-cost flight apps frequently display bare Sharjah fares without checked luggage or return-ticket verification. Our desk quotes total checked-bag fares side by side across Himalaya Airlines (H9) and Air Arabia (G9), plus UAE visas.',
    carriers: [
      {
        carrier: 'Himalaya Airlines (H9)',
        routing: 'KTM → SHJ · Nonstop (From Dec 23, 2026)',
        baggage: 'Checked + 7 kg cabin (confirm live tier)',
        indicativeRange: 'NPR 28,000 – 56,000*',
        gdsPerk: 'New direct Nepal carrier option to Sharjah · Desk verifies live schedule',
      },
      {
        carrier: 'Air Arabia (G9)',
        routing: 'KTM → SHJ · ~4h 45m Nonstop',
        baggage: '20–30 kg (Included by Desk) + 7 kg',
        indicativeRange: 'NPR 26,000 – 54,000*',
        gdsPerk: 'Frequent nonstop departures · Baggage & UAE return itinerary bundled',
      },
    ],
  },
  'kathmandu-to-doha': {
    indicativeWindow: 'NPR 34,000 – 76,000* (One-way)',
    otaLoopholeTitle: '24/7 Urgent Rebooking & Qatar Student Club Extra Baggage',
    otaLoopholeCopy:
      'Sudden shift changes or missed connections are stressful on Gulf corridors. Calling +977 9857619999 reaches a real travel advisor immediately instead of waiting on portal email tickets.',
    carriers: [
      {
        carrier: 'Qatar Airways (QR)',
        routing: 'KTM → DOH · 4h 50m Nonstop',
        baggage: '25–30 kg + 7 kg (40 kg Student)',
        indicativeRange: 'NPR 44,000 – 76,000*',
        gdsPerk: 'Hamad International Hub · Student Club & global connections',
      },
      {
        carrier: 'Himalaya / Nepal Airlines (H9 / RA)',
        routing: 'KTM → DOH · 4h 55m Nonstop',
        baggage: '30 kg checked + 7 kg cabin',
        indicativeRange: 'NPR 34,000 – 64,000*',
        gdsPerk: 'Value worker, family visit & return tickets',
      },
    ],
  },
  'kathmandu-to-london': {
    indicativeWindow: 'NPR 78,000 – 148,000* (One-way)',
    otaLoopholeTitle: 'Verified UK Arrival Terminals + Student Baggage & Parent Visit Help',
    otaLoopholeCopy:
      'We prevent awkward London terminal mismatches and apply UK university intake baggage perks (September & January) alongside UK Visitor Visa checklist review.',
    carriers: [
      {
        carrier: 'Qatar Airways (QR)',
        routing: 'KTM → DOH → LHR / LGW / MAN',
        baggage: '30–40 kg Student Club + 7 kg',
        indicativeRange: 'NPR 88,000 – 148,000*',
        gdsPerk: 'Fast 1-stop connections into London & Manchester',
      },
      {
        carrier: 'Turkish Airlines (TK)',
        routing: 'KTM → IST → LHR / LGW / MAN',
        baggage: '30–40 kg (class/student dependent)',
        indicativeRange: 'NPR 84,000 – 142,000*',
        gdsPerk: 'Wide UK regional airport network (BHX / EDI / MAN)',
      },
      {
        carrier: 'Air India / Emirates / Etihad',
        routing: 'KTM → Hub → LHR · 1-Stop',
        baggage: '30–46 kg on eligible student fares',
        indicativeRange: 'NPR 78,000 – 138,000*',
        gdsPerk: 'Great family visitor rates for UK graduations',
      },
    ],
  },
  'kathmandu-to-kuala-lumpur': {
    indicativeWindow: 'NPR 26,000 – 54,000* (One-way)',
    otaLoopholeTitle: 'All-In Luggage-Included Pricing Without Hidden Add-On Surprises',
    otaLoopholeCopy:
      'Bare promotional tickets on apps often omit 20 kg checked bags that cost NPR 6,000–9,000 extra later. We compare full baggage-included totals upfront.',
    carriers: [
      {
        carrier: 'Malaysia Airlines (MH)',
        routing: 'KTM → KUL · 4h 45m Nonstop',
        baggage: '20–30 kg (40 kg onward student)',
        indicativeRange: 'NPR 32,000 – 54,000*',
        gdsPerk: 'Terminal 1 full-service flight + smooth Australia transit',
      },
      {
        carrier: 'Batik Air / Nepal / Himalaya',
        routing: 'KTM → KUL · ~4h 50m Nonstop',
        baggage: '20–30 kg checked + 7 kg cabin',
        indicativeRange: 'NPR 26,000 – 48,000*',
        gdsPerk: 'Transparent baggage-included pricing upfront',
      },
    ],
  },
  'kathmandu-to-delhi': {
    indicativeWindow: 'NPR 11,500 – 24,000* (One-way)',
    otaLoopholeTitle: 'Same-Day Medical / Transit Protection & Document Guidance',
    otaLoopholeCopy:
      'Whether flying on a Nepali Citizenship card or catching a long-haul connection from Delhi Terminal 3, we verify buffer times and baggage transfer rules upfront.',
    carriers: [
      {
        carrier: 'Nepal Airlines (RA)',
        routing: 'KTM → DEL · 1h 40m Nonstop',
        baggage: '30 kg checked + 7 kg cabin',
        indicativeRange: 'NPR 13,500 – 22,000*',
        gdsPerk: 'Generous 30 kg allowance on direct KTM–DEL flights',
      },
      {
        carrier: 'Air India (AI)',
        routing: 'KTM → DEL · 1h 40m Nonstop',
        baggage: '25–30 kg checked + 7 kg cabin',
        indicativeRange: 'NPR 13,000 – 24,000*',
        gdsPerk: 'Seamless IGI Terminal 3 international onward links',
      },
      {
        carrier: 'IndiGo / SpiceJet (6E / SG)',
        routing: 'KTM → DEL · 1h 40m Nonstop',
        baggage: '15–20 kg checked + 7 kg cabin',
        indicativeRange: 'NPR 11,500 – 21,000*',
        gdsPerk: 'Budget same-day options with clear baggage terms',
      },
    ],
  },
  'kathmandu-to-seoul': {
    indicativeWindow: 'NPR 72,000 – 132,000* (One-way)',
    otaLoopholeTitle: 'Direct Korean Air + Transit-Safe EPS & Student Options',
    otaLoopholeCopy:
      'EPS workers and university students need clear 2×23 kg piece allowances and transit-safe layovers when direct Korean Air seats sell out.',
    carriers: [
      {
        carrier: 'Korean Air (KE)',
        routing: 'KTM → ICN · 6h 30m Nonstop',
        baggage: '23 kg × 2 pieces (up to 46 kg)',
        indicativeRange: 'NPR 88,000 – 132,000*',
        gdsPerk: 'Fastest nonstop Kathmandu to Seoul Incheon flight',
      },
      {
        carrier: 'Cathay / China Southern / MH',
        routing: 'KTM → Hub → ICN · 1-Stop',
        baggage: '30–46 kg (carrier dependent)',
        indicativeRange: 'NPR 72,000 – 115,000*',
        gdsPerk: 'Affordable 1-stop student & transit-checked flights',
      },
    ],
  },
  'kathmandu-to-toronto': {
    indicativeWindow: 'NPR 118,000 – 215,000* (One-way) · 2×23 kg Included',
    otaLoopholeTitle: 'Zero-US-Transit Safe Routes (Prevents Airport Boarding Denial)',
    otaLoopholeCopy:
      'Automated flight search sites often list cheap Kathmandu → Toronto tickets via New York, Chicago, or dual-airport UK layovers that deny Nepali passport holders lacking a US C-1 or UK transit visa. We only issue transit-safe single bookings.',
    carriers: [
      {
        carrier: 'Qatar Airways (QR)',
        routing: 'KTM → DOH → YYZ / YUL · 1-Stop',
        baggage: '23 kg × 2 pieces (46 kg) + 7 kg',
        indicativeRange: 'NPR 135,000 – 215,000*',
        gdsPerk: 'Airside Doha transit · No US or Schengen transit visa required',
      },
      {
        carrier: 'Emirates / Etihad (EK / EY)',
        routing: 'KTM → DXB / AUH → YYZ · 1-Stop',
        baggage: '23 kg × 2 pieces (46 kg) + 7 kg',
        indicativeRange: 'NPR 132,000 – 210,000*',
        gdsPerk: 'Comfortable UAE hub · Student & Super Visa parent options',
      },
      {
        carrier: 'Turkish Airlines (TK)',
        routing: 'KTM → IST → YYZ · 1-Stop',
        baggage: '23 kg × 2 pieces (46 kg) + 7 kg',
        indicativeRange: 'NPR 118,000 – 195,000*',
        gdsPerk: 'Value 1-stop Istanbul route with full 46 kg allowance',
      },
    ],
  },
};

export function getGdsRouteIntel(slug: string): GdsRouteIntel | undefined {
  return GDS_ROUTE_INTEL[slug];
}
