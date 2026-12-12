export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TravelGuide {
  slug: string;
  category: string;
  readTime: string;
  publishedDate: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  sections: GuideSection[];
  keyTakeaways: string[];
  relatedLinks: { label: string; path: string }[];
  faqs: { question: string; answer: string }[];
  /** html lang for non-English guides, e.g. 'ne' */
  lang?: string;
  /** Slug of the matching guide in the other language (hreflang pair) */
  pairSlug?: string;
}

const BASE_GUIDES: TravelGuide[] = [
  {
    slug: 'human-agent-vs-booking-apps',
    category: 'Smart Booking Guide',
    readTime: '4 min read',
    publishedDate: '2026-11-30',
    titleTag: 'Human Travel Expert vs. Booking Apps | Nepal Flight Hub',
    metaDescription:
      'Discover why booking flights from Nepal with a real 24/7 human advisor protects you from hidden baggage fees, transit-visa traps, and chatbot refund delays.',
    h1: 'Real Travel Expert vs. Booking Apps & Bots: Why Personal Verification Matters',
    excerpt:
      'Automated booking apps and AI chatbots look fast on the surface — until luggage fees, airport transit rules, or sudden schedule changes hit. Here is how human verification keeps your money and trip safe.',
    sections: [
      {
        heading: '1. Stripped-Down Promo Fares Hide Real Baggage Costs',
        paragraphs: [
          'Many automated flight portals sort search results by lowest bare-cabin price. Flyers often click Checkout thinking checked luggage is included, only to discover later that adding a 20–30 kg suitcase pushes the total higher than a full-service ticket.',
          'When a real Nepal Flight Hub advisor checks your dates, you receive one transparent all-in total (taxes and exact kg/piece baggage allowance clearly stated) before paying a single rupee.',
        ],
      },
      {
        heading: '2. Automated Connections Can Trigger Airport Transit-Visa Traps',
        paragraphs: [
          'Booking engines regularly stitch together cheap separate tickets through hubs like New York, London, or dual Schengen airports. If you hold a Nepali passport without a US C-1 or UK/Schengen transit visa, airline counters at Tribhuvan International Airport can deny boarding on departure day.',
          'Our specialists verify single-booking airside connections (such as Doha, Dubai, Singapore, Kuala Lumpur, Hong Kong, or Istanbul depending on your destination) so your luggage goes straight through without surprise transit visas.',
        ],
      },
      {
        heading: '3. AI Chatbots Cannot Fix Urgent Flight Changes at 2 AM',
        paragraphs: [
          'Airlines reschedule flights, Terai winter fog delays domestic sectors, and mountain weather shifts Lukla or Jomsom departures. On bot-run portals, travelers get stuck in automated email queues for days.',
          'With Nepal Flight Hub, calling +977 9857619999 connects you directly to a live person who rebooks alternate flights or arranges Kushma/Pokhara road backups immediately.',
        ],
      },
    ],
    keyTakeaways: [
      'Always confirm total price with checked baggage included before paying.',
      'Never book international layovers across two separate tickets without verifying Nepali passport transit rules.',
      'Verify before you pay — our Kushma desk issues clear quotes in NPR, USD, or AUD with zero hidden fees.',
    ],
    relatedLinks: [
      { label: 'Compare All 21 Flight Routes', path: '/flights' },
      { label: 'How to Verify Your PNR & Pay Safely', path: '/guides/verify-pnr-and-safe-payment' },
      { label: '40kg Student Baggage & Transit Guide', path: '/guides/student-40kg-baggage-and-transit-guide' },
    ],
    faqs: [
      {
        question: 'Does talking to a Nepal Flight Hub travel expert cost extra?',
        answer:
          'Asking for a quote, comparing airline options, or checking baggage and transit rules is completely free. Any service fees or ticket charges are disclosed transparently upfront before payment.',
      },
      {
        question: 'Can I still check my ticket online on the official airline website?',
        answer:
          'Yes! Every confirmed booking includes an official 6-character airline PNR that you can verify directly on the airline website or via our Web Check-In directory.',
      },
    ],
  },
  {
    slug: 'student-40kg-baggage-and-transit-guide',
    category: 'Study Abroad Guide',
    readTime: '4 min read',
    publishedDate: '2026-11-30',
    titleTag: '40kg Student Baggage & Transit Guide | Nepal Flight Hub',
    metaDescription:
      'How Nepali students heading to Australia, Japan, UK & Canada unlock 40kg–46kg baggage allowances, transit-safe layovers, and AUD/Wise family payment.',
    h1: '40kg–46kg Student Baggage & Transit Guide for Nepali Students',
    excerpt:
      'Flying abroad for university or college with only a standard 23–30 kg ticket can cost NPR 25,000+ in excess airport baggage fees. Here is how student fare rules work and how to book safely.',
    sections: [
      {
        heading: 'How Student Extra-Baggage Fares Work',
        paragraphs: [
          'Partner carriers such as Singapore Airlines, Malaysia Airlines, Cathay Pacific, Qatar Airways, Nepal Airlines, ANA, and JAL offer special student allowances (typically 40 kg total or 2 × 23 kg pieces = 46 kg) when booked using valid student fare buckets.',
          'Automated consumer apps frequently omit these student fare classes unless a human specialist verifies your CoE, COE, CAS, I-20, or student visa before ticketing.',
        ],
        bullets: [
          'Australia (Sydney / Melbourne): 40 kg – 46 kg options on Malaysia Airlines, Singapore Airlines, Cathay Pacific & Qatar Student Club.',
          'Japan (Tokyo Narita / Haneda): Piece-concept 2 × 23 kg baggage ideal for language schools, university & SSW departures.',
          'Canada (Toronto / Vancouver): Standard 2 × 23 kg with non-US 1-stop routings via Doha, Dubai, Abu Dhabi, or Istanbul.',
        ],
      },
      {
        heading: 'Parents Paying from Overseas (AUD, USD, Wise & Remittance)',
        paragraphs: [
          'Parents already settled in Australia, Japan, the UK, or North America often prefer paying directly from abroad rather than converting cards at bank markups. Nepal Flight Hub supports clear multi-currency quotes in NPR, USD, or AUD via Wise, bank remittance, eSewa, Khalti, or ConnectIPS.',
        ],
      },
    ],
    keyTakeaways: [
      'Share your CoE / Student Visa before ticketing so student baggage buckets are applied.',
      'Lock university intake flights 4–8 weeks ahead of Feb/Jul/Sep rushes.',
      'Avoid US or split-ticket UK layovers unless you already hold valid transit visas.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Sydney Flights', path: '/flights/kathmandu-to-sydney' },
      { label: 'Kathmandu to Tokyo Flights', path: '/flights/kathmandu-to-tokyo' },
      { label: 'Australia Visa Checklist', path: '/visa-assistance/australia' },
    ],
    faqs: [
      {
        question: 'Can my family in Australia or UK pay for my Nepal departure ticket?',
        answer:
          'Yes — message +977 9857619999 on WhatsApp and our desk shares clear NPR, USD, or AUD payment details via Wise or bank transfer.',
      },
    ],
  },
  {
    slug: 'verify-pnr-and-safe-payment',
    category: 'Safety & Transparency',
    readTime: '3 min read',
    publishedDate: '2026-11-30',
    titleTag: 'Verify Flight PNR & Pay Safely | Nepal Flight Hub',
    metaDescription:
      'Step-by-step guide to verifying your issued e-ticket PNR directly on airline websites and understanding transparent payments via Aseem & Consulting Pvt. Ltd.',
    h1: 'How to Verify Your Ticket (PNR) & Book Safely with Nepal Flight Hub',
    excerpt:
      'Peace of mind comes from knowing your reservation is real, verified by humans, and traceable directly on the airline website. Follow these quick checks on every trip.',
    sections: [
      {
        heading: '1. Verify Every E-Ticket Directly on the Airline Website',
        paragraphs: [
          'Every confirmed booking comes with a 6-character Airline PNR / Booking Reference and passenger surname. You can enter those exact details anytime on the official airline Manage Booking or Web Check-In portal using our 89-carrier Web Check-In Directory.',
        ],
      },
      {
        heading: '2. Zero Blind Checkout — Know Your Payment Recipient & Rules First',
        paragraphs: [
          'Nepal Flight Hub is operated by Aseem & Consulting Pvt. Ltd., a company registered in Nepal with its physical desk at Kushma 05, Parbat. Submitting an inquiry never locks you into charges: we review fare rules, baggage limits, cancellation penalties, and exact payment instructions with you before issuing tickets.',
        ],
        bullets: [
          'Domestic Nepal payments: eSewa, Khalti, ConnectIPS, Nepali bank transfer, cash at Kushma office, or cards.',
          'Overseas & NRN payments: NPR, USD, or AUD invoices via Wise or international bank remittance.',
        ],
      },
    ],
    keyTakeaways: [
      'Submitting a quote request is 100% free — you confirm before any ticket is issued.',
      'Verify any issued PNR anytime directly on the carrier portal.',
      'Real human team at Kushma 05, Parbat reachable 24/7 on +977 9857619999.',
    ],
    relatedLinks: [
      { label: 'Official Airline Web Check-In Directory', path: '/web-check-in' },
      { label: 'About & Contact Kushma Office', path: '/contact' },
      { label: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
    faqs: [
      {
        question: 'How soon do I receive my quote after submitting the form?',
        answer:
          'A real Nepal Flight Hub advisor calls or WhatsApps you within 15 minutes, 24/7.',
      },
    ],
  },
  {
    slug: 'kushma-parbat-to-pokhara-mustang-travel-guide',
    category: 'Gandaki & Parbat Guide',
    readTime: '4 min read',
    publishedDate: '2026-12-06',
    titleTag: 'Kushma, Parbat & Pokhara Travel Guide | Nepal Flight Hub',
    metaDescription:
      'Local travel guide from Kushma 05, Parbat: Pokhara Airport (PKR) cab transfers, Jomsom flights & 4WD Muktinath jeep backup, plus Kokhe Danda treks.',
    h1: 'Kushma, Parbat & Pokhara Airport Travel Guide: Flights, Jomsom & Muktinath',
    excerpt:
      'Headquartered in Kushma 05, Parbat, Nepal Flight Hub coordinates Pokhara International Airport (PKR) transfers, Jomsom mountain flights, 4WD Muktinath jeeps, and local Magar village treks.',
    sections: [
      {
        heading: 'How Far Is Kushma, Parbat from Pokhara International Airport (PKR)?',
        paragraphs: [
          'Kushma Bazaar (Parbat District headquarters) sits roughly 55–60 km west of Pokhara along the Mid-Hill / Pokhara–Baglung highway — typically 1.5 to 2 hours by private car or Scorpio jeep.',
          'When you fly Kathmandu → Pokhara (25 minutes nonstop on Buddha Air, Yeti Airlines, or Shree Airlines), Nepal Flight Hub can pair your flight with direct airport pickup straight to Kushma, Baglung, Beni, or the Kaligandaki Corridor.',
        ],
      },
      {
        heading: 'Pokhara to Jomsom Flights vs. 4WD Scorpio Road Backup',
        paragraphs: [
          'Morning STOL flights from Pokhara (PKR) to Jomsom (JMO) take just 20 minutes, but frequently pause after 10:00 AM when valley winds strengthen.',
          'Because our desk sits directly on the Pokhara–Kushma–Beni–Jomsom route, we arrange seamless 4WD Scorpio backups to Muktinath and Kagbeni whenever mountain weather delays flights.',
        ],
        bullets: [
          'Weekend Local Treks: 3-Day Kokhe Danda Hike and 5-Day Kokhe Danda Trek with Lespar Magar homestays.',
          'Adventure Stopovers: Kushma Cliff Bungee, Skywalk & Longest Suspension Bridge stopover on Mustang tours.',
          'In-Person Support: Visit our Kushma 05, Parbat office or call +977 9857619999 anytime.',
        ],
      },
    ],
    keyTakeaways: [
      'Kathmandu to Pokhara takes 25 mins by air + ~1.5–2h private cab to Kushma, Parbat.',
      'Always book early-morning (06:15–09:00 AM) Pokhara–Jomsom flight slots.',
      'Local Kushma headquarters ensures instant 4WD road backup if Jomsom weather shifts.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Pokhara Flights', path: '/flights/kathmandu-to-pokhara' },
      { label: 'Pokhara to Jomsom Flights', path: '/flights/pokhara-to-jomsom' },
      { label: 'Kokhe Danda Trek (5 Days)', path: '/treks/kokhe-danda' },
      { label: 'Pokhara, Kushma & Mustang Tour', path: '/vacations/pokhara-mustang' },
    ],
    faqs: [
      {
        question: 'Where is Nepal Flight Hub located in Parbat?',
        answer:
          'Nepal Flight Hub (operated by Aseem & Consulting Pvt. Ltd.) is located in Kushma 05, Parbat, Gandaki Province, Nepal, with 24/7 phone & WhatsApp ticketing on +977 9857619999.',
      },
      {
        question: 'Can you arrange direct pickup from Pokhara Airport to Kushma or Baglung?',
        answer:
          'Yes. We coordinate private cars, Scorpios, and group Hiace vans directly at Pokhara International Airport (PKR) timed to your Kathmandu flight landing.',
      },
    ],
  },
  {
    slug: 'transit-visa-rules-for-nepali-passports',
    category: 'Transit & Visa Rules',
    readTime: '4 min read',
    publishedDate: '2026-12-06',
    titleTag: 'Transit Visa Rules for Nepali Passports | Nepal Flight Hub',
    metaDescription:
      'Essential transit visa guide for Nepali passport holders flying to Australia, Canada, UK, Japan & Europe via Doha, Dubai, Singapore, KUL, HKG & US hubs.',
    h1: 'Transit Visa Rules for Nepali Passports: How to Avoid Airport Boarding Denial',
    excerpt:
      'Holding a valid visa for Canada, Australia, or Europe does not guarantee trouble-free layovers. Understanding airside single-PNR transit rules saves Nepali flyers from surprise airport denial.',
    sections: [
      {
        heading: 'When Do Nepali Passport Holders Usually Avoid a Transit Visa?',
        paragraphs: [
          'When flying on a single connected PNR (same airline or official partner itinerary) where bags are checked through to your final destination and you remain inside the international airside transit zone without clearing immigration, many major hubs allow smooth transit subject to airline rules and layover limits.',
        ],
        bullets: [
          'Middle East Hubs (Doha DOH, Dubai DXB, Abu Dhabi AUH, Istanbul IST): Popular single-PNR airside connections for Europe, UK, USA & Canada.',
          'Asian Hubs (Singapore SIN, Kuala Lumpur KUL, Hong Kong HKG): Widely used 1-stop connections for Australia, Japan & South Korea (verify carrier airside transit rules and max layover hours before ticketing).',
        ],
      },
      {
        heading: 'Common Layover Traps Automated Sites Still Sell',
        paragraphs: [
          'Automated flight portals often combine two separate airlines or route Canada/UK travelers through US airports (requiring a US C-1 transit visa even for airside connections) or split London Gatwick/Heathrow airport transfers requiring a UK transit visa.',
          'Before issuing any ticket, our travel desk verifies your passport, destination visa, single-PNR baggage through-check, and layover rules.',
        ],
      },
    ],
    keyTakeaways: [
      'Never buy a Kathmandu–Canada flight with a US stopover unless you already hold a valid US visa.',
      'Avoid separate-ticket "self-transfer" layovers that force you through foreign immigration to re-check bags.',
      'Always verify carrier-specific airside transit rules with a real advisor before paying.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Toronto Transit-Safe Flights', path: '/flights/kathmandu-to-toronto' },
      { label: 'Kathmandu to Sydney 40kg Student Fares', path: '/flights/kathmandu-to-sydney' },
      { label: 'Visa Assistance Desk', path: '/visa-assistance' },
    ],
    faqs: [
      {
        question: 'Do Nepali passport holders need a transit visa in the USA when flying to Canada?',
        answer:
          'Yes — all travelers transiting through US airports generally require a valid US visa (such as C-1 or B1/B2). Flying via Doha, Dubai, Abu Dhabi, or Istanbul on a single PNR avoids US transit.',
      },
      {
        question: 'What is a "self-transfer" flight risk for Nepali travelers?',
        answer:
          'A self-transfer splits two unrelated tickets, forcing you to pass immigration and re-check luggage at the layover airport — which is normally not permitted without a visa for that transit country.',
      },
    ],
  },
  {
    slug: 'himalaya-airlines-kathmandu-sharjah-flights',
    category: 'Route News & UAE Travel',
    readTime: '4 min read',
    publishedDate: '2026-12-10',
    titleTag: 'Himalaya Airlines Kathmandu–Sharjah Flights | Nepal Flight Hub',
    metaDescription:
      'Himalaya Airlines launches direct Kathmandu–Sharjah (KTM–SHJ) flights from Dec 23, 2026. Check live schedule, baggage rules & UAE visa desk: +977 9857619999.',
    h1: 'Himalaya Airlines Direct Kathmandu–Sharjah (KTM–SHJ) Flights from December 23',
    excerpt:
      'What Nepali tourists, residents, and UAE workers should know about Himalaya Airlines launching direct Kathmandu (KTM) to Sharjah (SHJ) service from December 23, 2026 — including baggage checks, Dubai transfer access, and UAE visa rules.',
    sections: [
      {
        heading: 'Direct KTM to SHJ Service Starting December 23, 2026',
        paragraphs: [
          'Himalaya Airlines (H9) is introducing direct nonstop flights connecting Kathmandu Tribhuvan International Airport (KTM) and Sharjah International Airport (SHJ) from December 23, 2026. For passengers flying to the UAE, Sharjah gives an additional direct option alongside Dubai (DXB) and existing Sharjah carrier Air Arabia (G9).',
          'Because launch frequencies, departure timings, and introductory fare buckets update directly in airline reservation systems, Nepal Flight Hub checks live seat availability, total price including checked bags, and date-change rules before you pay.',
        ],
      },
      {
        heading: 'Why Flying Into Sharjah (SHJ) Works for Dubai, Ajman & Northern Emirates',
        paragraphs: [
          'Sharjah International Airport sits roughly 25 to 40 minutes by road from Deira, Al Nahda, and Ajman, making KTM → SHJ a practical alternative when peak-season Kathmandu to Dubai (DXB) fares spike.',
          'Before locking a ticket, compare the full landed cost: Sharjah taxi transfer versus Dubai airport arrival, plus included checked baggage weight across Himalaya Airlines and Air Arabia.',
        ],
      },
      {
        heading: 'UAE Visa, Return Ticket & Immigration Checklist from Nepal',
        paragraphs: [
          'Whether you depart on a visit visa or employment visa, airline check-in counters at TIA Kathmandu strictly verify UAE entry documents, confirmed return tickets for tourists, hotel or host accommodation details, and valid passport expiry (minimum 6 months).',
          'Need both your Kathmandu–Sharjah ticket and a 30-day or 60-day UAE tourist e-Visa arranged under one desk? Call or WhatsApp +977 9857619999 for a 15-minute live quote and document review.',
        ],
      },
    ],
    keyTakeaways: [
      'Himalaya Airlines (H9) starts direct Kathmandu (KTM) to Sharjah (SHJ) flights from December 23, 2026.',
      'Compare total ticket pricing with checked luggage upfront across Himalaya Airlines (H9) and Air Arabia (G9).',
      'Sharjah Airport (SHJ) sits 25–40 minutes from Ajman and northern Dubai (Deira/Al Nahda).',
      'UAE tourist arrivals require a pre-approved UAE visa, valid hotel/sponsor details, and a confirmed return ticket.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Sharjah Flights (KTM → SHJ)', path: '/flights/kathmandu-to-sharjah' },
      { label: 'Kathmandu to Dubai Flights (KTM → DXB)', path: '/flights/kathmandu-to-dubai' },
      { label: 'UAE Tourist Visa Assistance', path: '/visa-assistance/uae' },
      { label: 'Himalaya Airlines Web Check-In', path: '/web-check-in/himalaya-airlines' },
    ],
    faqs: [
      {
        question: 'When does Himalaya Airlines start flying directly from Kathmandu to Sharjah?',
        answer:
          'Himalaya Airlines is scheduled to launch direct Kathmandu (KTM) to Sharjah (SHJ) flights starting December 23, 2026. Contact +977 9857619999 for today’s confirmed departure schedule and fare lock.',
      },
      {
        question: 'How do I compare Himalaya Airlines vs Air Arabia on Kathmandu–Sharjah?',
        answer:
          'Our travel desk compares total ticket price with checked baggage, cabin bag rules, and date-change flexibility side by side across both Himalaya Airlines (H9) and Air Arabia (G9) before issuing.',
      },
    ],
  },
];

import { EXTRA_GUIDES } from './guidesExtra';
import { MONTH2_GUIDES } from './guidesMonth2';

export const TRAVEL_GUIDES: TravelGuide[] = [...MONTH2_GUIDES, ...EXTRA_GUIDES, ...BASE_GUIDES];

export function getGuideBySlug(slug: string): TravelGuide | undefined {
  return TRAVEL_GUIDES.find((g) => g.slug === slug);
}
