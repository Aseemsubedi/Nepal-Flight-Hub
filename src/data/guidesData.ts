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
}

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    slug: 'human-agent-vs-booking-apps',
    category: 'Smart Booking Guide',
    readTime: '4 min read',
    publishedDate: '2026-11-30',
    titleTag: 'Real Travel Expert vs. Booking Apps & Bots: 5 Things Flyers Wish They Knew | Nepal Flight Hub',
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
    titleTag: '40kg–46kg Student Baggage & Transit-Visa Guide for Nepali Flyers | Nepal Flight Hub',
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
    titleTag: 'How to Verify Your Airline Ticket (PNR) & Pay Safely | Nepal Flight Hub',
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
];

export function getGuideBySlug(slug: string): TravelGuide | undefined {
  return TRAVEL_GUIDES.find((g) => g.slug === slug);
}
