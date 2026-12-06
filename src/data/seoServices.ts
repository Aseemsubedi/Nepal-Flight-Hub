import {
  FEATURED_TREKS,
  VACATION_PACKAGES,
  type FeaturedTrek,
  type VacationPackage,
} from './travelData';

export interface VisaAssistanceSeo {
  slug: string;
  country: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  visaTypes: string[];
  processingTime: string;
  submissionChannel: string;
  insuranceRequirement: string;
  checklist: string[];
  supportScope: string[];
  relatedFlightSlug: string;
  relatedFlightLabel: string;
  faqs: { question: string; answer: string }[];
}

export const VISA_ASSISTANCE_SEO_PAGES: VisaAssistanceSeo[] = [
  {
    slug: 'australia',
    country: 'Australia',
    titleTag: 'Australia Visa Assistance Nepal — Subclass 600 Tourist & Student Support | Nepal Flight Hub',
    metaDescription:
      'Step-by-step Australia Tourist (Subclass 600) & Student Visa guidance from Nepal. Document checklist review, sponsorship letter help, OSHC/OVHC & 40kg student flights. +977 9857619999.',
    h1: 'Australia Visa Assistance from Nepal (Tourist, Visitor & Student)',
    visaTypes: ['Subclass 600 Tourist / Family Sponsored', 'Subclass 500 Student File Support', 'Parent Visit'],
    processingTime: '2–5 weeks typical ImmiAccount review',
    submissionChannel: 'Online ImmiAccount + VFS Global Biometrics (Kathmandu)',
    insuranceRequirement: 'OVHC / Travel Medical Cover recommended (Mandatory for Student OSHC)',
    checklist: [
      'Valid Nepali passport (minimum 6+ months remaining validity) and old passports if any.',
      'Recent 6-month bank statement, CA/tax clearance, income source & property valuation summary.',
      'Invitation letter, citizenship/PR/visa grant copy & accommodation proof (if visiting family/children).',
      'Employer leave letter, business registration, or university enrollment / leave verification.',
      'Confirmed-format return flight itinerary and day-by-day trip plan for visa assessment.',
    ],
    supportScope: [
      'Complete document arrangement & Genuine Visitor statement alignment before online submission.',
      'VFS Global biometrics scheduling in Kathmandu after ImmiAccount lodgment.',
      'Seamless 40kg student & family airfare ticketing once visa grant arrives (+977 9857619999).',
    ],
    relatedFlightSlug: 'kathmandu-to-sydney',
    relatedFlightLabel: 'Kathmandu to Sydney & Melbourne 40kg Student Flights',
    faqs: [
      {
        question: 'Can Nepal Flight Hub review Australia Tourist Visa documents for parents or relatives?',
        answer:
          'Yes. From our Kushma, Parbat desk and online WhatsApp support, we review invitation letters, sponsor documents, financial proof, and prepare your travel itinerary before filing.',
      },
      {
        question: 'Do you book 40kg baggage student tickets to Sydney and Melbourne after visa grant?',
        answer:
          'Yes. We regularly issue special student-fare tickets via Singapore Airlines, Cathay Pacific, and Malaysia Airlines with 40kg+ checked luggage and flexible return conditions.',
      },
    ],
  },
  {
    slug: 'japan',
    country: 'Japan',
    titleTag: 'Japan Visa Assistance Nepal — Tourist, Dependent & Certificate of Eligibility | Nepal Flight Hub',
    metaDescription:
      'Japan Tourist, Family Visit & Dependent visa documentation guidance from Nepal. VFS Japan appointment, COE review, flight itinerary & NRT/HND airfares. +977 9857619999.',
    h1: 'Japan Visa Assistance from Nepal (Tourist, Dependent & COE)',
    visaTypes: ['Short-Term Visit / Sightseeing', 'Dependent / Spouse / COE', 'Business Visit'],
    processingTime: '5–10 working days via VFS Japan Kathmandu',
    submissionChannel: 'VFS Japan Visa Application Centre, Chhaya Center, Kathmandu',
    insuranceRequirement: 'Recommended international travel medical insurance for stay duration',
    checklist: [
      'Original valid passport + recent white-background 45mm x 35mm Japan specification photo.',
      'Completed Japan visa application form & daily sightseeing schedule (Taizai Yoteihyo).',
      'Certificate of Eligibility (COE) for Student / Dependent / Working categories, or sponsor Guarantee Letter.',
      '6-month bank balance & transaction certificate, tax clearance & employment proof.',
      'Round-trip flight booking itinerary matching your planned entry and exit dates.',
    ],
    supportScope: [
      'Clean daily schedule (itinerary) preparation matching embassy format rules.',
      'COE-to-visa documentation checks for students, dependents, and SSW candidates.',
      'Direct Nepal Airlines or one-stop ANA / Japan Airlines / Cathay flights to Narita, Haneda, and Kansai.',
    ],
    relatedFlightSlug: 'kathmandu-to-tokyo',
    relatedFlightLabel: 'Kathmandu to Tokyo (NRT/HND) Flights & Student Fares',
    faqs: [
      {
        question: 'Does Nepal Flight Hub prepare Japan flight itineraries and daily schedules?',
        answer:
          'Yes. We prepare matching flight itineraries and day-by-day Japan stay schedules alongside VFS appointment and airfare booking.',
      },
      {
        question: 'Which airlines offer the best baggage from Nepal to Japan?',
        answer:
          'Nepal Airlines offers direct KTM–NRT flights with generous baggage, while ANA, JAL, Cathay Pacific, and Korean Air offer smooth 1-stop connections into Narita, Haneda, Osaka, and Fukuoka.',
      },
    ],
  },
  {
    slug: 'uk',
    country: 'United Kingdom',
    titleTag: 'UK Visa Assistance Nepal — Standard Visitor, Graduation & Student Guidance | Nepal Flight Hub',
    metaDescription:
      'UK Standard Visitor, Family/Graduation Visit & Student visa guidance from Nepal. Document checks, VFS UK biometrics, travel cover & LHR/MAN airfares. +977 9857619999.',
    h1: 'UK Visa Assistance from Nepal (Standard Visitor & Family Travel)',
    visaTypes: ['Standard Visitor Visa (6 Months / 2 Years)', 'Family / Graduation Visit', 'Student Route Flight & Prep'],
    processingTime: '15 working days standard after UKVI biometrics',
    submissionChannel: 'GOV.UK Online Application + VFS Global Biometrics (Kathmandu)',
    insuranceRequirement: 'Comprehensive UK / Europe travel insurance recommended for visitors',
    checklist: [
      'Valid Nepali passport and copies of previous UK/Schengen/US travel stamps.',
      'Clear income & savings evidence (6-month salary credits, bank statement, PAN/tax proof matching deposits).',
      'Invitation letter, BRP/eVisa share code & tenancy/Council Tax letter if visiting family or UK graduates.',
      'Leave approval from employer or university graduation confirmation letter.',
      'Flight reservation and accommodation plan matching stated travel dates.',
    ],
    supportScope: [
      'Careful review of financial consistency and home-tie documentation before submission.',
      'VFS UK appointment coordination & document scanning checklist.',
      'UK Student & Visitor fares to London Heathrow (LHR), Gatwick (LGW), and Manchester (MAN).',
    ],
    relatedFlightSlug: 'kathmandu-to-london',
    relatedFlightLabel: 'Kathmandu to London Heathrow (LHR) Flights',
    faqs: [
      {
        question: 'When should Nepali applicants apply for a UK Standard Visitor Visa?',
        answer:
          'Apply at least 6 to 8 weeks before your intended travel or university graduation date to leave buffer for VFS Kathmandu biometrics and UKVI processing.',
      },
    ],
  },
  {
    slug: 'schengen',
    country: 'Schengen / Europe',
    titleTag: 'Schengen Europe Visa Assistance Nepal — Itinerary, Insurance & VFS Filing | Nepal Flight Hub',
    metaDescription:
      'Schengen Tourist & Family Visit visa assistance from Nepal (Germany, France, Portugal, Netherlands, Switzerland). Mandatory €30,000 insurance, itinerary & VFS help.',
    h1: 'Schengen / Europe Visa Assistance from Nepal',
    visaTypes: ['Schengen Type C Tourist Visa', 'Visiting Family & Friends', 'Business / Conference Visa'],
    processingTime: '15–30 calendar days after VFS / Embassy appointment',
    submissionChannel: 'VFS Global Kathmandu (Country of Longest Stay)',
    insuranceRequirement: 'Mandatory €30,000+ Schengen-compliant emergency medical & repatriation insurance',
    checklist: [
      'Valid passport (3+ months validity beyond Schengen exit, at least 2 blank pages).',
      'Mandatory €30,000 Schengen travel medical insurance covering all Schengen states.',
      'Complete day-by-day Europe itinerary, hotel reservations & flight booking summary.',
      'Personal 6-month bank statement, tax clearance, employment/business proof & cover letter.',
      'Formal municipal Sponsorship / Verpflichtungserklärung (if hosted by relatives/friends).',
    ],
    supportScope: [
      'Issuing Schengen-compliant €30,000 travel insurance certificates fast.',
      'Matching day-wise inter-city itineraries, hotel bookings, and round-trip KTM flight schedules.',
      'Clarifying which country embassy/VFS centre should receive your file based on longest stay.',
    ],
    relatedFlightSlug: 'kathmandu-to-doha',
    relatedFlightLabel: 'Kathmandu to Europe via Doha (Qatar Airways)',
    faqs: [
      {
        question: 'Is €30,000 travel medical insurance mandatory for a Schengen visa from Nepal?',
        answer:
          'Yes. Every Schengen visa file requires compliant travel medical insurance covering at least €30,000 across all Schengen countries for your exact trip dates plus buffer.',
      },
    ],
  },
  {
    slug: 'usa',
    country: 'United States (USA)',
    titleTag: 'USA Visa Assistance Nepal — B1/B2 Visitor, DS-160 & Flight Planning | Nepal Flight Hub',
    metaDescription:
      'Guidance for Nepali travelers applying for USA B1/B2 Visitor, Parent Visit & F1 Student travel: DS-160 prep review, itinerary planning & US flights.',
    h1: 'USA Visa Guidance & Travel Support from Nepal (B1/B2 & F1 Travel)',
    visaTypes: ['B1/B2 Tourist & Parent Visit', 'B1 Business / Conference', 'F1 Student Flight Coordination'],
    processingTime: 'Immediate interview outcome at US Embassy Maharajgunj',
    submissionChannel: 'CEAC DS-160 Online + US Embassy Kathmandu Interview',
    insuranceRequirement: 'Highly recommended high-coverage US visitor medical insurance',
    checklist: [
      'Valid passport and DS-160 confirmation page with accurate travel & employment history.',
      'SEVIS / I-20 (for F1 students) or conference/family invitation letter (for B1/B2).',
      'Financial & home-tie supporting documents organized clearly for consular verification.',
      'US-compliant travel medical insurance once travel dates are locked.',
    ],
    supportScope: [
      'Organizing clean, consistent travel plans and DS-160 itinerary details.',
      'Competitive F1 student extra-baggage and parent round-trip fares to JFK, IAD, DFW, ORD, and SFO.',
    ],
    relatedFlightSlug: 'kathmandu-to-doha',
    relatedFlightLabel: 'Kathmandu to USA via Doha / Istanbul / Dubai',
    faqs: [
      {
        question: 'Should I buy non-refundable USA air tickets before my B1/B2 interview?',
        answer:
          'No. Always wait until your US visa is approved and passport is returned before paying for final non-refundable tickets — Nepal Flight Hub prepares clean flight plans beforehand and locks live fares afterward.',
      },
    ],
  },
  {
    slug: 'canada',
    country: 'Canada',
    titleTag: 'Canada Visitor & Student Visa Support Nepal — IRCC Checklist & Flights | Nepal Flight Hub',
    metaDescription:
      'Canada Visitor Visa, Super Visa & Student travel support from Nepal. IRCC document checklist, travel insurance & KTM to Toronto/Vancouver flights.',
    h1: 'Canada Visa & Travel Support from Nepal (Visitor, Super Visa & Study)',
    visaTypes: ['Temporary Resident / Visitor Visa', 'Parent & Grandparent Super Visa', 'Study Permit Airfare'],
    processingTime: 'IRCC online processing + VFS Biometrics (Kathmandu)',
    submissionChannel: 'IRCC Portal Online + VFS Global Biometrics',
    insuranceRequirement: 'Mandatory CAD $100,000+ 1-year medical insurance for Super Visa',
    checklist: [
      'Valid passport, national ID, family information form & digital visa photo.',
      '6-month bank balance/history, income tax proof, and Purpose of Travel explanation letter.',
      'Canadian host PR/citizenship proof, Notice of Assessment (NOA), and Super Visa medical policy where applicable.',
      'Confirmed travel itinerary & return ticket reservation once approved.',
    ],
    supportScope: [
      'Document checklist alignment for Visitor and Parent Super Visa applications.',
      'Routing guidance avoiding unnecessary transit-visa headaches (e.g., via Doha, London, or Tokyo/Seoul depending on transit rules).',
      'Special fares to Toronto (YYZ), Vancouver (YVR), and Calgary (YYC).',
    ],
    relatedFlightSlug: 'kathmandu-to-toronto',
    relatedFlightLabel: 'Kathmandu to Toronto (YYZ) Flights & Transit Guide',
    faqs: [
      {
        question: 'Do Nepali passport holders need a transit visa when flying from Kathmandu to Canada?',
        answer:
          'Many connecting airports (US airports, some European hubs, or certain multi-terminal UK connections) require a transit visa for Nepali passports. Nepal Flight Hub selects transit-safe routings like Doha or direct Gulf/Asian hubs cleanly.',
      },
    ],
  },
  {
    slug: 'uae',
    country: 'UAE / Dubai',
    titleTag: 'Dubai & UAE Tourist Visa from Nepal — 30 & 60 Day Fast Processing | Nepal Flight Hub',
    metaDescription:
      'Apply for 30-day & 60-day Dubai / UAE Tourist Visas from Nepal along with KTM–DXB/SHJ/AUH roundtrip flights and Dubai holiday packages. +977 9857619999.',
    h1: 'UAE / Dubai Tourist Visa Assistance from Nepal (30 & 60 Days)',
    visaTypes: ['30-Day Single Entry Tourist Visa', '60-Day Single / Multiple Entry Visa', '48h / 96h Dubai Transit Visa'],
    processingTime: '2–4 working days typical electronic approval',
    submissionChannel: 'Online e-Visa coordination + Return Ticket & Hotel Bundling',
    insuranceRequirement: 'Travel medical insurance included or bundled with UAE packages',
    checklist: [
      'Clear color scan of Nepali passport front and back pages (6+ months validity).',
      'Recent white-background passport photograph.',
      'Confirmed return flight ticket and hotel booking or UAE relative Emirates ID / visa copy.',
    ],
    supportScope: [
      'End-to-end UAE tourist e-Visa, airport transfer, hotel, and Flydubai/Emirates/Nepal Airlines bundling.',
      'Immigration-ready return ticket & hotel voucher compliance for smooth TIA Kathmandu departure.',
    ],
    relatedFlightSlug: 'kathmandu-to-dubai',
    relatedFlightLabel: 'Kathmandu to Dubai (DXB) Direct & Budget Flights',
    faqs: [
      {
        question: 'How fast can I get a Dubai Tourist Visa with flights from Nepal?',
        answer:
          'UAE tourist e-Visas typically process in 2 to 4 working days once clean passport scans, photo, and itinerary details are submitted.',
      },
    ],
  },
  {
    slug: 'thailand',
    country: 'Thailand & Singapore',
    titleTag: 'Thailand & Singapore Tourist Visa Nepal — Fast Holiday & E-Visa Help | Nepal Flight Hub',
    metaDescription:
      'Thailand & Singapore tourist visa assistance from Nepal with Kathmandu–Bangkok/Singapore airfares, hotel vouchers & tour packages. +977 9857619999.',
    h1: 'Thailand & Singapore Tourist Visa Assistance from Nepal',
    visaTypes: ['Thailand Single / Multiple Entry Tourist Visa', 'Singapore Tourist e-Visa', 'Honeymoon & Family Bundled Packages'],
    processingTime: '4–7 working days typical submission cycle',
    submissionChannel: 'Official e-Visa / Authorised Centre Coordination',
    insuranceRequirement: 'Recommended Southeast Asia travel medical cover',
    checklist: [
      'Original Nepali passport (6+ months validity) + 2 recent photos (specified white background).',
      'Updated 6-month bank statement showing sufficient travel balance + account balance certificate.',
      'Confirmed round-trip flight ticket (KTM–BKK / KTM–SIN) and confirmed hotel stay vouchers.',
      'Employment / business proof or Singapore Letter of Introduction (V39A) when applicable.',
    ],
    supportScope: [
      'Bundled hotel vouchers, return airfare, Coral Island / Bangkok transfers, and documentation checks.',
      'Single-point WhatsApp coordination for solo travelers, couples, and family groups.',
    ],
    relatedFlightSlug: 'kathmandu-to-kuala-lumpur',
    relatedFlightLabel: 'Kathmandu to Southeast Asia Flights (KUL / BKK / SIN)',
    faqs: [
      {
        question: 'Can you bundle Thailand visa documents, hotels, and flights together?',
        answer:
          'Yes. Our Serene Relaxing Thailand package bundles roundtrip KTM–BKK flights, hotel stays, island excursions, and complete visa file preparation.',
      },
    ],
  },
];

export interface TrekSeoPage extends FeaturedTrek {
  slug: string;
  titleTag: string;
  metaDescription: string;
  bestSeason: string;
  startFinish: string;
  permits: string;
  accommodation: string;
  itineraryOutline: string[];
  faqs: { question: string; answer: string }[];
}

const TREK_SEO_EXTRAS: Record<
  string,
  Pick<
    TrekSeoPage,
    'titleTag' | 'metaDescription' | 'bestSeason' | 'startFinish' | 'permits' | 'accommodation' | 'itineraryOutline' | 'faqs'
  >
> = {
  'kokhe-danda': {
    titleTag: 'Kokhe Danda Trek (5 Days) — Parbat Homestay & Dhaulagiri Views | Nepal Flight Hub',
    metaDescription:
      'Book the 5-Day Kokhe Danda Trek from Kushma, Parbat or Pokhara ($350). Magar village homestays, Lespar culture, Dhaulagiri & Annapurna views + permits arranged.',
    bestSeason: 'Mar–May (Rhododendron bloom) & Sep–Dec (Crystal skies)',
    startFinish: 'Kushma / Pokhara → Lespar → Kokhe Danda → Pokhara',
    permits: 'TIMS & Local Parbat / ACAP Trail Entry',
    accommodation: 'Authentic Magar Community Homestays & Teahouses',
    itineraryOutline: [
      'Day 1: Drive from Pokhara via Kushma, Parbat to Lespar Village homestay.',
      'Day 2: Forest ascent through rhododendron ridges to Kokhe Danda Viewpoint (3,309 m).',
      'Day 3: Sunrise over Dhaulagiri, Nilgiri & Annapurna South; ridgeline village exploration.',
      'Day 4: Descend through traditional stone hamlets to riverside valley homestay.',
      'Day 5: Private 4WD drive back to Kushma (optional bungee/skywalk stop) and Pokhara.',
    ],
    faqs: [
      {
        question: 'Why book Kokhe Danda Trek directly with Nepal Flight Hub?',
        answer:
          'Our office is right in Kushma 05, Parbat at the gateway to Kokhe Danda and Lespar, giving you genuine local Magar homestay hosts, private 4WD transport, and direct flight coordination.',
      },
    ],
  },
  'khopra-ridge': {
    titleTag: 'Khopra Ridge Trek (8 Days) — Offbeat Annapurna & Khayer Lake | Nepal Flight Hub',
    metaDescription:
      '8-Day Khopra Danda Ridge Trek from Pokhara & Parbat ($590). Quiet panoramic trails facing Dhaulagiri, Khayer Lake side trip, ACAP/TIMS permits & Pokhara transfers.',
    bestSeason: 'Feb–May & Sep–Dec',
    startFinish: 'Pokhara → Ghandruk / Tadapani → Khopra Danda (3,667 m) → Tatopani / Pokhara',
    permits: 'ACAP + TIMS Card',
    accommodation: 'Community Teahouses & Mountain Lodges',
    itineraryOutline: [
      'Day 1: Pokhara drive to trailhead and gentle warm-up walk to Tadapani / Kimche.',
      'Day 2–3: Climb offbeat forest ridges past Dobato and Chistibung yak pastures.',
      'Day 4–5: Khopra Ridge (3,667 m) sunrise & optional excursion toward sacred Khayer Lake.',
      'Day 6–7: Descend to Swanta village and natural hot springs at Tatopani.',
      'Day 8: Drive back to Pokhara via Kushma / Beni.',
    ],
    faqs: [
      {
        question: 'Is Khopra Ridge less crowded than Poon Hill or ABC?',
        answer:
          'Yes. Khopra Ridge offers equally dramatic close-up views of Dhaulagiri and Annapurna South with far fewer crowds and peaceful community-run lodges.',
      },
    ],
  },
  'api-himal': {
    titleTag: 'Api Himal Base Camp Trek (14 Days) — Far-West Nepal Expedition | Nepal Flight Hub',
    metaDescription:
      '14-Day Api Himal Base Camp Trek in Darchula ($1,200). Includes Kathmandu–Dhangadhi flight coordination, permits, experienced expedition guide & camp logistics.',
    bestSeason: 'Apr–Jun & Sep–Nov',
    startFinish: 'Kathmandu → Dhangadhi (Flight) → Makarigad → Api Base Camp (4,160 m)',
    permits: 'TIMS & Api Nampa Conservation Area Permit',
    accommodation: 'Local Homestays & Full-Service Camping',
    itineraryOutline: [
      'Day 1–2: Kathmandu to Dhangadhi flight + scenic drive into Darchula foothills.',
      'Day 3–6: Trail along Chameliya River valley passing Sitoli and Dhaule Odar.',
      'Day 7–9: Acclimatization & arrival at sacred Api Himal Base Camp (4,160 m).',
      'Day 10–14: Return trek, Dhangadhi domestic flight back to Kathmandu.',
    ],
    faqs: [
      {
        question: 'Are domestic Kathmandu–Dhangadhi flights included in coordination?',
        answer:
          'Yes. Because Nepal Flight Hub handles both domestic flights and mountain logistics, your KTM–DHI sectors and ground jeeps stay tightly synchronized.',
      },
    ],
  },
  'mardi-himal': {
    titleTag: 'Mardi Himal Trek (5 Days) — Fishtail Ridge & High Camp | Nepal Flight Hub',
    metaDescription:
      'Book a 5-Day Mardi Himal Trek from Pokhara ($360). Close-up Machhapuchhre Fishtail ridge views, High Camp teahouses, ACAP/TIMS permits & Kathmandu flights.',
    bestSeason: 'Year-round except peak monsoon (Best: Oct–Dec & Mar–May)',
    startFinish: 'Pokhara → Kande → Forest Camp → High Camp → Mardi Base Camp (4,000 m)',
    permits: 'ACAP + TIMS Card',
    accommodation: 'Mountain Teahouse Lodges',
    itineraryOutline: [
      'Day 1: Drive Pokhara to Kande and trek along Deurali ridge to Forest Camp.',
      'Day 2: Climb above treeline through Low Camp to Badal Danda / High Camp.',
      'Day 3: Early morning ridge hike to Mardi Himal Viewpoint & Base Camp (4,000 m).',
      'Day 4–5: Descend to Siding village and private jeep return to Pokhara.',
    ],
    faqs: [
      {
        question: 'Can I complete Mardi Himal in 4 or 5 days from Kathmandu?',
        answer:
          'Yes. Catching a 25-minute morning flight from Kathmandu to Pokhara lets you start the trail the exact same day.',
      },
    ],
  },
  'poon-hill-4d': {
    titleTag: '4 Days Poon Hill & Lespar Homestay Trek — Scenic Parbat Trail | Nepal Flight Hub',
    metaDescription:
      '4-Day Poon Hill Trek featuring Lespar village homestay in Parbat ($280). Rhododendron forests, Annapurna & Dhaulagiri sunrise, guide & Pokhara/Kushma jeep.',
    bestSeason: 'Feb–May & Sep–Dec (Great winter trek too)',
    startFinish: 'Pokhara / Kushma → Lespar → Ghorepani / Poon Hill (3,309 m) → Pokhara',
    permits: 'ACAP + TIMS Card',
    accommodation: 'Lespar Homestay + Ghorepani Teahouses',
    itineraryOutline: [
      'Day 1: Drive via Kushma to Lespar Magar village homestay.',
      'Day 2: Forest ascent joining the serene trail toward Ghorepani.',
      'Day 3: Dawn hike to Poon Hill (3,309 m) for 360° Himalayan sunrise; trek down to Ulleri/Hille.',
      'Day 4: Return jeep drive to Pokhara Airport or Kushma.',
    ],
    faqs: [
      {
        question: 'Is this 4-day Poon Hill route beginner friendly?',
        answer:
          'Yes — it is rated Easy and ideal for families, first-time Himalayan trekkers, and travelers short on time.',
      },
    ],
  },
  'muldai-viewpoint': {
    titleTag: 'Muldai Viewpoint Trek (6 Days) — Muldai, Poon Hill & Kokhe Danda | Nepal Flight Hub',
    metaDescription:
      '6-Day Muldai Viewpoint, Poon Hill & Kokhe Danda Combo Trek ($420). Three panoramic Himalayan peaks in one guided Parbat–Annapurna journey.',
    bestSeason: 'Mar–May & Sep–Dec',
    startFinish: 'Pokhara / Kushma → Lespar → Kokhe Danda → Muldai (3,637 m) → Poon Hill → Pokhara',
    permits: 'ACAP + TIMS Card',
    accommodation: 'Teahouses & Community Homestays',
    itineraryOutline: [
      'Day 1: Pokhara/Kushma drive to Lespar trailhead.',
      'Day 2–3: Hike Kokhe Danda ridge and continue toward Dobato & Muldai Peak (3,637 m).',
      'Day 4: Sunrise from Muldai Viewpoint; traverse to Ghorepani.',
      'Day 5–6: Poon Hill sunrise + descent and transfer back to Pokhara.',
    ],
    faqs: [
      {
        question: 'How does Muldai Viewpoint compare to Poon Hill?',
        answer:
          'Muldai sits higher (3,637 m) with unobstructed views of over 25 peaks and tiny crowds — combining both viewpoints in 6 days gives the best of both worlds.',
      },
    ],
  },
  'short-kokhe-danda': {
    titleTag: '3-Day Kokhe Danda Short Hike — Weekend Parbat Ridge Trek | Nepal Flight Hub',
    metaDescription:
      'Short 3-Day Kokhe Danda Hike from Kushma & Pokhara ($240). Ideal weekend Himalayan ridge hike with rhododendron trails, homestay meals & local guide.',
    bestSeason: 'All Spring, Autumn & Clear Winter Weekends',
    startFinish: 'Kushma / Pokhara → Lespar → Kokhe Danda (3,309 m) → Pokhara',
    permits: 'Local Trail & TIMS Coordination',
    accommodation: 'Community Homestay & Ridge Camp Lodge',
    itineraryOutline: [
      'Day 1: Morning drive from Pokhara or Kushma; afternoon trek to village homestay.',
      'Day 2: Climb to Kokhe Danda ridge (3,309 m) for sunset & morning Himalayan panorama.',
      'Day 3: Descend after breakfast and private transfer back to Kushma / Pokhara.',
    ],
    faqs: [
      {
        question: 'Can Nepali families or weekend travelers from Kathmandu join this 3-day trek?',
        answer:
          'Absolutely. Pair Friday morning Kathmandu–Pokhara flights with this 3-day itinerary to be back in Kathmandu by Sunday evening.',
      },
    ],
  },
  'multiple-viewpoints': {
    titleTag: 'Multiple Viewpoints Trek (14 Days) — Grand Annapurna Ridge Circuit | Nepal Flight Hub',
    metaDescription:
      '14-Day Multiple Viewpoints Trek ($999) linking Kokhe Danda, Poon Hill, Muldai Peak, Khopra Danda & Annapurna panoramas up to 4,600 m.',
    bestSeason: 'Mar–May & Sep–Nov',
    startFinish: 'Pokhara / Kushma → Ridge Circuit (Max 4,600 m) → Pokhara',
    permits: 'ACAP + TIMS Card',
    accommodation: 'Teahouses & Community Lodges',
    itineraryOutline: [
      'Days 1–4: Kushma gateway through Lespar, Kokhe Danda & Poon Hill.',
      'Days 5–9: High traverse across Muldai Peak, Khopra Ridge & Khayer Lake trail.',
      'Days 10–14: Return alpine loop through Gurung heritage villages to Pokhara.',
    ],
    faqs: [
      {
        question: 'Can departure dates be customized for private groups?',
        answer:
          'Yes. Every trek on Nepal Flight Hub can run on private custom dates for solo hikers, couples, or friend groups.',
      },
    ],
  },
  'annapurna-base-camp': {
    titleTag: 'Annapurna Base Camp Trek (10 Days) — ABC Sanctuary & Flights | Nepal Flight Hub',
    metaDescription:
      '10-Day Annapurna Base Camp (ABC 4,130 m) Trek ($700). Includes teahouses, Jhinu hot springs, ACAP/TIMS permits & seamless Kathmandu–Pokhara airfare.',
    bestSeason: 'Mar–May & Sep–Dec',
    startFinish: 'Pokhara → Ghandruk / Chhomrong → Machhapuchhre & ABC (4,130 m) → Jhinu → Pokhara',
    permits: 'ACAP + TIMS Card',
    accommodation: 'Scenic Mountain Teahouses',
    itineraryOutline: [
      'Days 1–3: Pokhara transfer to trailhead; climb stone staircases through Chhomrong & Bamboo.',
      'Days 4–6: Ascend Modi Khola gorge past Deurali & MBC into Annapurna Base Camp (4,130 m).',
      'Days 7–10: Descend to Jhinu Danda natural hot springs and transfer back to Pokhara.',
    ],
    faqs: [
      {
        question: 'Do you handle both the Kathmandu–Pokhara flight and the ABC trek permits?',
        answer:
          'Yes — Nepal Flight Hub arranges your KTM–PKR flights, trailhead jeep, ACAP/TIMS permits, guide, and teahouse booking as one coordinated plan.',
      },
    ],
  },
  'annapurna-circuit': {
    titleTag: 'Annapurna Circuit Trek (12 Days) — Thorong La Pass & Jomsom | Nepal Flight Hub',
    metaDescription:
      '12-Day Annapurna Circuit Trek over Thorong La Pass (5,416 m) ending in Muktinath & Jomsom ($799). Includes guide, permits & Jomsom–Pokhara flight options.',
    bestSeason: 'Mar–May & Oct–Nov',
    startFinish: 'Besisahar / Chame → Manang → Thorong La (5,416 m) → Muktinath → Jomsom / Pokhara',
    permits: 'ACAP + TIMS Card',
    accommodation: 'Mountain Teahouses & Mustang Lodges',
    itineraryOutline: [
      'Days 1–4: Marshyangdi Valley drive & trek up through Chame and Upper Pisang to Manang.',
      'Days 5–7: Acclimatization in Manang + climb to Yak Kharka & Thorong Phedi.',
      'Days 8–9: Cross Thorong La Pass (5,416 m) at sunrise and descend to Muktinath Temple & Jomsom.',
      'Days 10–12: Jomsom–Pokhara mountain flight (or scenic Kaligandaki jeep via Kushma) and onwards.',
    ],
    faqs: [
      {
        question: 'Can you book the Jomsom to Pokhara return flight at the end of the circuit?',
        answer:
          'Yes! We hold live Tara Air / Summit Air seats from Jomsom (JMO) to Pokhara (PKR) or arrange private 4WD jeeps straight through Parbat.',
      },
    ],
  },
};

export const TREK_SEO_PAGES: TrekSeoPage[] = FEATURED_TREKS.map((trek) => ({
  ...trek,
  slug: trek.id,
  ...(TREK_SEO_EXTRAS[trek.id] ?? {
    titleTag: `${trek.title} (${trek.days}) | Nepal Flight Hub`,
    metaDescription: `${trek.title} (${trek.days}, ${trek.elevation}, ${trek.price}). Book guided Nepal trekking with permits and Kathmandu/Pokhara flights.`,
    bestSeason: 'Mar–May & Sep–Dec',
    startFinish: 'Pokhara / Kushma → Trail Circuit → Pokhara',
    permits: 'TIMS & Conservation Permit',
    accommodation: 'Teahouse Lodges & Homestays',
    itineraryOutline: trek.highlights,
    faqs: [],
  }),
}));

export function getTrekBySlug(slug: string): TrekSeoPage | undefined {
  return TREK_SEO_PAGES.find((t) => t.slug === slug);
}

export interface VacationSeoPage extends VacationPackage {
  slug: string;
  titleTag: string;
  metaDescription: string;
  durationSummary: string;
  inclusions: string[];
  exclusions: string[];
  itineraryDays: string[];
  faqs: { question: string; answer: string }[];
}

const VACATION_SEO_EXTRAS: Record<
  string,
  Pick<
    VacationSeoPage,
    'titleTag' | 'metaDescription' | 'durationSummary' | 'inclusions' | 'exclusions' | 'itineraryDays' | 'faqs'
  >
> = {
  'pokhara-mustang': {
    titleTag: 'Pokhara, Kushma & Mustang Tour Package (4N/5D) — NPR 24,500 | Nepal Flight Hub',
    metaDescription:
      'Explore Pokhara, Kushma Skywalk/Bungee & Jomsom–Muktinath from NPR 24,500 ($185). Private Scorpio via Kaligandaki Corridor, boutique hotels & darshan help.',
    durationSummary: '4 Nights / 5 Days',
    inclusions: [
      'Private 4WD Scorpio / Hiace transport from Pokhara via Kushma & Beni.',
      '2 Nights in Pokhara lakeside hotel + 2 Nights in Jomsom / Muktinath hotel.',
      'Daily breakfast & full Muktinath darshan coordination.',
      'Stopover coordination for Kushma Bungee / Longest Suspension Bridge / Cliff Skywalk.',
    ],
    exclusions: [
      'Adventure activity tickets (Bungee / Skywalk / Zipline) unless requested in bundle.',
      'Personal lunch, dinner & ACAP permit fees where applicable.',
    ],
    itineraryDays: [
      'Day 1: Arrive Pokhara; lakeside boat excursion & sunset viewpoints.',
      'Day 2: Drive through Kushma (Parbat skywalk/bridges stop) up the Kaligandaki Gorge to Jomsom.',
      'Day 3: Early morning jeep to Muktinath Temple (3,800 m), Kagbeni & Marpha Apple Village.',
      'Day 4: Return scenic drive along Rupse Waterfall & Kushma back to Pokhara.',
      'Day 5: Departure transfer or optional Pokhara–Kathmandu flight.',
    ],
    faqs: [
      {
        question: 'Can you add Kathmandu–Pokhara flights to the Pokhara & Mustang package?',
        answer:
          'Yes — we bundle round-trip Buddha, Yeti, or Shree flights with private Scorpio pickup directly from Pokhara Airport.',
      },
    ],
  },
  'serene-thailand': {
    titleTag: 'Thailand Tour Package from Nepal (5N/6D) — Bangkok & Pattaya NPR 64,900 | Nepal Flight Hub',
    metaDescription:
      '5N/6D Bangkok & Pattaya package from Nepal starting NPR 64,900 ($489). Includes KTM–BKK flights, Thailand visa assistance, Coral Island tour & Chao Phraya cruise.',
    durationSummary: '5 Nights / 6 Days',
    inclusions: [
      'Round-trip Kathmandu–Bangkok international airfare options.',
      '3 Nights Pattaya hotel + 2 Nights central Bangkok hotel with daily breakfast.',
      'Coral Island speedboat tour with Indian/Thai buffet lunch & Chao Phraya Dinner Cruise.',
      'Airport pickup/drop-off + Thailand tourist visa file guidance.',
    ],
    exclusions: [
      'Embassy visa fee & personal shopping/tipping expenses.',
      'Optional Alcazar Show / Safari World add-ons if chosen separately.',
    ],
    itineraryDays: [
      'Day 1: Fly Kathmandu to Bangkok & direct private transfer to Pattaya Beach.',
      'Day 2: Speedboat excursion to Coral Island (Koh Larn) with lunch.',
      'Day 3: Leisure morning in Pattaya & optional cultural show.',
      'Day 4: Transfer to Bangkok city hotel + evening Chao Phraya River Dinner Cruise.',
      'Day 5–6: Bangkok temple/shopping day & airport transfer back to Kathmandu.',
    ],
    faqs: [
      {
        question: 'Can payments be made in USD/AUD or via Wise for family gifts from abroad?',
        answer:
          'Yes — NRNs and overseas family members can book packages from abroad via Wise or remittance by messaging +977 9857619999.',
      },
    ],
  },
  'dubai-abu-dhabi': {
    titleTag: 'Dubai & Abu Dhabi Holiday Package from Nepal (5N/6D) — NPR 109,000 | Nepal Flight Hub',
    metaDescription:
      '5N/6D Dubai & Abu Dhabi Escape from Nepal (NPR 109,000 / $825). Includes UAE Tourist Visa, Desert Safari BBQ, Burj Khalifa, Marina Cruise & Sheikh Zayed Mosque.',
    durationSummary: '5 Nights / 6 Days',
    inclusions: [
      'UAE 30-day Tourist Visa + travel insurance & return KTM–DXB airfare bundling.',
      '4 Nights 4-star Dubai hotel + 1 Night Abu Dhabi stay with daily breakfast.',
      'Red Dunes Desert Safari with BBQ dinner, Burj Khalifa At The Top & Marina Dhow Cruise.',
      'Full-day Abu Dhabi Grand Mosque & city sightseeing tour.',
    ],
    exclusions: [
      'Tourism Dirham hotel fee payable directly at check-in & personal expenses.',
    ],
    itineraryDays: [
      'Day 1: Arrive Dubai DXB, meet-and-greet airport transfer & Marina Dhow Cruise dinner.',
      'Day 2: Half-day Dubai Frame & Old Dubai tour; afternoon Desert Safari BBQ.',
      'Day 3: Dubai Mall, Fountain Show & Burj Khalifa observation deck entry.',
      'Day 4: Transfer to Abu Dhabi; Sheikh Zayed Grand Mosque & Corniche drive.',
      'Day 5–6: Leisure/Ferrari World option & DXB airport drop for Kathmandu flight.',
    ],
    faqs: [
      {
        question: 'Is the UAE tourist visa included in your Dubai tour assistance?',
        answer:
          'Yes — we coordinate your UAE e-Visa, hotel vouchers, and return airfare cleanly so departure at TIA Kathmandu is hassle-free.',
      },
    ],
  },
  'tropical-bali': {
    titleTag: 'Bali Holiday Package from Nepal (5N/6D) — Kuta & Ubud NPR 89,500 | Nepal Flight Hub',
    metaDescription:
      '5N/6D Bali Honeymoon & Family Package from Nepal (NPR 89,500 / $675). Includes Nusa Penida island trip, Uluwatu Kecak sunset, Ubud rice terraces & private driver.',
    durationSummary: '5 Nights / 6 Days',
    inclusions: [
      '3 Nights Kuta/Seminyak boutique resort + 2 Nights Ubud pool resort option with breakfast.',
      'Full-day West Nusa Penida fast-boat island tour (Kelingking & Crystal Bay).',
      'Uluwatu Cliff Temple sunset + traditional Kecak Fire Dance.',
      'Ubud Tegallalang Rice Terrace, Kintamani & Tegenungan Waterfall with private chauffeur.',
    ],
    exclusions: [
      'International flights priced dynamically by season (bundled on quote) & visa-on-arrival.',
    ],
    itineraryDays: [
      'Day 1: Denpasar Airport pickup & check-in at Kuta beachfront hotel.',
      'Day 2: Full-day speedboat excursion to Nusa Penida cliffs & coves.',
      'Day 3: Southern beaches + Uluwatu Temple sunset & Kecak show.',
      'Day 4: Transfer north to Ubud — waterfalls, monkey forest & rice terraces.',
      'Day 5–6: Bali swing / spa leisure day & airport departure.',
    ],
    faqs: [
      {
        question: 'Can we upgrade to a private honeymoon pool villa in Ubud?',
        answer:
          'Yes — we customize Bali itineraries for honeymoon couples with private floating-breakfast pool villas.',
      },
    ],
  },
  'kathmandu-everest': {
    titleTag: 'Kathmandu & Everest Mountain Flight Package (3N/4D) — NPR 32,000 | Nepal Flight Hub',
    metaDescription:
      '3N/4D Kathmandu Heritage & Morning Everest Scenic Flight package (NPR 32,000 / $240). Guaranteed window seat mountain flight + Pashupatinath, Boudhanath & Nagarkot.',
    durationSummary: '3 Nights / 4 Days',
    inclusions: [
      'Guaranteed window-seat 1-hour Everest Mountain Flight (Buddha Air / Yeti Airlines).',
      '3 Nights heritage boutique hotel in Kathmandu / Nagarkot with breakfast.',
      'Guided UNESCO tour: Pashupatinath, Boudhanath Stupa, Swayambhunath & Bhaktapur.',
      'All private AC car airport & sightseeing transfers.',
    ],
    exclusions: [
      'UNESCO heritage entrance tickets & personal lunches/dinners.',
    ],
    itineraryDays: [
      'Day 1: TIA Airport arrival pickup & evening Pashupatinath Aarti visit.',
      'Day 2: 06:00 AM Everest Scenic Mountain Flight + Boudhanath & Bhaktapur Durbar Square.',
      'Day 3: Patan & Swayambhunath tour, driving up to Nagarkot for Himalayan sunset.',
      'Day 4: Nagarkot sunrise view & airport departure transfer.',
    ],
    faqs: [
      {
        question: 'What happens if the Everest mountain flight cancels due to morning clouds?',
        answer:
          'Airlines either reschedule to the next clear morning slot free of cost or provide a full airfare refund when weather prevents viewing.',
      },
    ],
  },
};

export const VACATION_SEO_PAGES: VacationSeoPage[] = VACATION_PACKAGES.map((pkg) => ({
  ...pkg,
  slug: pkg.id,
  ...(VACATION_SEO_EXTRAS[pkg.id] ?? {
    titleTag: `${pkg.title} Package | Nepal Flight Hub`,
    metaDescription: `${pkg.title} starting ${pkg.priceNpr} (${pkg.priceUsd}). Custom hotels, flights, and guided excursions from Nepal Flight Hub.`,
    durationSummary: '5 Days / 4 Nights',
    inclusions: pkg.highlights,
    exclusions: ['Personal travel expenses'],
    itineraryDays: pkg.highlights,
    faqs: [],
  }),
}));

export function getVacationBySlug(slug: string): VacationSeoPage | undefined {
  return VACATION_SEO_PAGES.find((v) => v.slug === slug);
}

export function getVisaBySlug(slug: string): VisaAssistanceSeo | undefined {
  return VISA_ASSISTANCE_SEO_PAGES.find((v) => v.slug === slug);
}
