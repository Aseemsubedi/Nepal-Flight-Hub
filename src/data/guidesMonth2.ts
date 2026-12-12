import type { TravelGuide } from './guidesData';
import { FARES_CHECKED_ON, getRouteFare } from './routeFares';

/** "from NPR 26,000" style text from the route fare data, or '' if none. */
function from(slug: string): string {
  const f = getRouteFare(slug);
  const amount = f?.bandLow ?? f?.oneWayFrom;
  return amount && f?.currency === 'NPR' ? `from NPR ${amount.toLocaleString('en-US')}` : '';
}
function fromNe(slug: string): string {
  const f = getRouteFare(slug);
  const amount = f?.bandLow ?? f?.oneWayFrom;
  return amount && f?.currency === 'NPR' ? `रु. ${amount.toLocaleString('en-US')} देखि` : '';
}

/** Month 2 guides (Dec 2026). Facts are sourced; fares come from routeFares.ts. */
export const MONTH2_GUIDES: TravelGuide[] = [
  {
    slug: 'cheapest-month-to-fly-from-nepal',
    pairSlug: 'sasto-hawai-tikat-kahile-kinne',
    category: 'Fares',
    readTime: '5 min read',
    publishedDate: '2026-12-12',
    titleTag: 'Cheapest Month to Fly from Nepal (2027 Guide) | Nepal Flight Hub',
    metaDescription:
      'The cheapest and most expensive months to fly from Kathmandu to the Gulf, Malaysia, Australia, Japan, Korea, the UK, India and within Nepal, with 2027 festival dates.',
    h1: 'The Cheapest Month to Fly from Nepal: Route by Route (2027)',
    excerpt:
      'Fares from Kathmandu rise and fall with intakes, festivals and the trekking season. Here is when each route is usually cheapest, when it peaks, and how far ahead to book.',
    sections: [
      {
        heading: 'Gulf and Malaysia (work and family)',
        paragraphs: [
          `Usually cheapest from February to June. Fares peak from November to January, when workers fly back after Dashain, Tihar and leave. Book 2 to 4 weeks ahead, once your visa and labour approval are ready. Recent one-way fares: Kathmandu to Dubai ${from('kathmandu-to-dubai')}, Doha ${from('kathmandu-to-doha')}, Kuala Lumpur ${from('kathmandu-to-kuala-lumpur')} (checked ${FARES_CHECKED_ON}).`,
        ],
      },
      {
        heading: 'Australia (students and families)',
        paragraphs: [
          `Usually cheapest from March to May and August to October. Fares peak in January–February and June–July, when students fly for the university intakes, and again in December. Book 5 to 8 weeks before your intake date. Kathmandu to Sydney is ${from('kathmandu-to-sydney')} one-way (checked ${FARES_CHECKED_ON}).`,
        ],
      },
      {
        heading: 'Japan and Korea',
        paragraphs: [
          'Usually cheapest in May–June and November. Fares peak in March–April and September–October around the Japanese school intakes and work start dates. Book 4 to 6 weeks before you need to arrive.',
        ],
      },
      {
        heading: 'UK, Canada and India',
        paragraphs: [
          'UK and Canada: usually cheapest from February to May; peaks in August–September (autumn intake) and December. Book 6 to 8 weeks ahead.',
          'India: Kathmandu to Delhi is usually cheapest in January and busiest in October–November (Dashain, Tihar, Chhath, Diwali) and late December. Book 1 to 3 weeks ahead, or a month ahead for festival weeks.',
        ],
      },
      {
        heading: 'Domestic flights in Nepal',
        paragraphs: [
          'Usually cheapest from June to August (monsoon) and in January, outside festival weeks. Busiest in October–November (Dashain, Tihar and the trekking season) and March–April. Book 1 to 3 weeks ahead, and a month or more ahead for Dashain and Tihar.',
        ],
      },
      {
        heading: '2027 festival dates that push fares up',
        paragraphs: [
          'Dashain 2027 starts with Ghatasthapana on 30 September, with Tika on 9 October. Tihar follows, with Laxmi Puja around 29 October and Bhai Tika around 1 November. Seats home to Nepal and domestic seats in these weeks sell out first, so book by July or August.',
        ],
      },
    ],
    keyTakeaways: [
      'Gulf and Malaysia: cheapest February to June.',
      'Australia: cheapest March to May and August to October; avoid intake months if you can.',
      'Domestic: cheapest in the monsoon and January; Dashain and Tihar weeks need booking a month or more ahead.',
      'These are patterns from our desk, not promises: always ask for the fare on your date.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Dubai flights', path: '/flights/kathmandu-to-dubai' },
      { label: 'Kathmandu to Kuala Lumpur flights', path: '/flights/kathmandu-to-kuala-lumpur' },
      { label: 'Kathmandu to Sydney flights', path: '/flights/kathmandu-to-sydney' },
      { label: 'Kathmandu to Tokyo flights', path: '/flights/kathmandu-to-tokyo' },
      { label: 'Nepal domestic flight ticket prices', path: '/guides/nepal-domestic-flight-ticket-price' },
      { label: 'Dashain and Tihar 2027 flights', path: '/guides/dashain-tihar-2027-flights' },
    ],
    faqs: [
      {
        question: 'Which month is cheapest to fly from Nepal to the Gulf?',
        answer: 'Usually February to June. November to January is the most expensive period because many workers travel after Dashain, Tihar and leave.',
      },
      {
        question: 'Which month is cheapest to fly from Nepal to Australia?',
        answer: 'Usually March to May and August to October, outside the February and July university intakes and the December holidays.',
      },
      {
        question: 'How far ahead should I book a flight from Kathmandu?',
        answer: 'Gulf and Malaysia: 2 to 4 weeks. Australia, the UK and Canada: 5 to 8 weeks. Domestic: 1 to 3 weeks, and a month or more before Dashain and Tihar.',
      },
    ],
  },
  {
    slug: 'sasto-hawai-tikat-kahile-kinne',
    pairSlug: 'cheapest-month-to-fly-from-nepal',
    lang: 'ne',
    category: 'भाडा',
    readTime: '४ मिनेट',
    publishedDate: '2026-12-12',
    titleTag: 'नेपालबाट सस्तो हवाई टिकट कुन महिनामा? (२०२७) | Nepal Flight Hub',
    metaDescription:
      'खाडी, मलेसिया, अष्ट्रेलिया, जापान, कोरिया, बेलायत, भारत र आन्तरिक उडानको हवाई टिकट कुन महिनामा सस्तो र कहिले महँगो हुन्छ, कति अगाडि बुक गर्ने।',
    h1: 'नेपालबाट हवाई टिकट कुन महिनामा सस्तो हुन्छ? (२०२७)',
    excerpt:
      'काठमाडौंबाट टिकटको भाडा भर्ना (इन्टेक), चाडपर्व र पर्यटन मौसमअनुसार घटबढ हुन्छ। कुन रुटमा कहिले सस्तो हुन्छ र कति अगाडि बुक गर्ने, यहाँ हेर्नुहोस्।',
    sections: [
      {
        heading: 'खाडी र मलेसिया (काम र परिवार)',
        paragraphs: [
          `प्रायः फागुनदेखि जेठ–असार (फेब्रुअरी–जुन) सस्तो हुन्छ। दशैं, तिहार र बिदापछि कामदार फर्कने मंसिरदेखि माघ (नोभेम्बर–जनवरी) महँगो हुन्छ। भिसा र श्रम स्वीकृति तयार भएपछि २–४ हप्ता अगाडि बुक गर्नुहोस्। हालको एकतर्फी भाडा: दुबई ${fromNe('kathmandu-to-dubai')}, दोहा ${fromNe('kathmandu-to-doha')}, क्वालालम्पुर ${fromNe('kathmandu-to-kuala-lumpur')}।`,
        ],
      },
      {
        heading: 'अष्ट्रेलिया (विद्यार्थी र परिवार)',
        paragraphs: [
          `प्रायः मार्च–मे र अगस्ट–अक्टोबर सस्तो हुन्छ। विश्वविद्यालय भर्नाका बेला जनवरी–फेब्रुअरी, जुन–जुलाई र डिसेम्बरमा महँगो हुन्छ। भर्ना मितिभन्दा ५–८ हप्ता अगाडि बुक गर्नुहोस्। काठमाडौं–सिड्नी ${fromNe('kathmandu-to-sydney')} (एकतर्फी)।`,
        ],
      },
      {
        heading: 'जापान र कोरिया',
        paragraphs: ['प्रायः मे–जुन र नोभेम्बर सस्तो हुन्छ। जापानी भाषा विद्यालय भर्ना र कामको सुरुवातका बेला मार्च–अप्रिल र सेप्टेम्बर–अक्टोबर महँगो हुन्छ। ४–६ हप्ता अगाडि बुक गर्नुहोस्।'],
      },
      {
        heading: 'आन्तरिक उडान',
        paragraphs: ['प्रायः वर्षा (जुन–अगस्ट) र जनवरीमा सस्तो हुन्छ। दशैं, तिहार र पर्यटन मौसम (अक्टोबर–नोभेम्बर) तथा मार्च–अप्रिलमा भीड हुन्छ। १–३ हप्ता अगाडि, दशैं–तिहारका लागि एक महिना अगाडि बुक गर्नुहोस्।'],
      },
      {
        heading: '२०२७ का चाडपर्व',
        paragraphs: ['दशैं २०२७: घटस्थापना ३० सेप्टेम्बर, टीका ९ अक्टोबर। तिहार: लक्ष्मीपूजा करिब २९ अक्टोबर, भाइटीका करिब १ नोभेम्बर। यी हप्ताका सिट पहिले नै सकिन्छन्, त्यसैले जुलाई–अगस्टसम्म बुक गर्नुहोस्।'],
      },
    ],
    keyTakeaways: [
      'खाडी र मलेसिया: फेब्रुअरी–जुन सस्तो।',
      'अष्ट्रेलिया: भर्ना महिना छाडेर मार्च–मे र अगस्ट–अक्टोबर सस्तो।',
      'आन्तरिक: वर्षा र जनवरी सस्तो; दशैं–तिहारमा एक महिना अगाडि बुक गर्नुहोस्।',
      'यो हाम्रो अनुभवको ढाँचा हो, ग्यारेन्टी होइन: आफ्नो मितिको भाडा WhatsApp मा सोध्नुहोस्।',
    ],
    relatedLinks: [
      { label: 'काठमाडौं–दुबई हवाई टिकट', path: '/ne/flights/kathmandu-to-dubai' },
      { label: 'काठमाडौं–क्वालालम्पुर हवाई टिकट', path: '/ne/flights/kathmandu-to-kuala-lumpur' },
      { label: 'काठमाडौं–सिड्नी हवाई टिकट', path: '/ne/flights/kathmandu-to-sydney' },
      { label: 'काठमाडौं–पोखरा हवाई टिकट', path: '/ne/flights/kathmandu-to-pokhara' },
      { label: 'Read in English', path: '/guides/cheapest-month-to-fly-from-nepal' },
    ],
    faqs: [
      {
        question: 'खाडी जाने टिकट कुन महिनामा सस्तो हुन्छ?',
        answer: 'प्रायः फेब्रुअरीदेखि जुनसम्म। दशैं, तिहार र बिदापछि कामदार फर्कने नोभेम्बर–जनवरी सबैभन्दा महँगो हुन्छ।',
      },
      {
        question: 'अष्ट्रेलियाको टिकट कहिले सस्तो हुन्छ?',
        answer: 'प्रायः मार्च–मे र अगस्ट–अक्टोबर, फेब्रुअरी र जुलाईको भर्ना तथा डिसेम्बर बिदा बाहेक।',
      },
      {
        question: 'टिकट कति अगाडि बुक गर्ने?',
        answer: 'खाडी र मलेसिया: २–४ हप्ता। अष्ट्रेलिया, बेलायत, क्यानडा: ५–८ हप्ता। आन्तरिक: १–३ हप्ता, दशैं–तिहारमा एक महिना वा बढी।',
      },
    ],
  },
  {
    slug: 'eps-korea-flight-ticket-guide',
    pairSlug: 'eps-korea-hawai-tikat',
    category: 'Work Abroad',
    readTime: '4 min read',
    publishedDate: '2026-12-12',
    titleTag: 'EPS Korea Flight Ticket from Nepal: How It Works | Nepal Flight Hub',
    metaDescription:
      'How EPS Korea workers get their first flight from Nepal, what the ticket has cost, the 3-month entry rule, and booking home-leave and return flights Seoul to Kathmandu.',
    h1: 'EPS Korea Flight Ticket from Nepal: First Flight, Home Leave and Return',
    excerpt:
      'Your first flight to Korea under EPS is arranged through the EPS Korea Section, not bought on the open market. Here is how it works, and where an agent can help you after that.',
    sections: [
      {
        heading: 'Your first flight to Korea is arranged through the EPS Korea Section',
        paragraphs: [
          'For new EPS workers, the EPS Korea Section of the Department of Foreign Employment arranges air tickets through an agency chosen by tender. In early 2025 the approved fare was NPR 54,991 including VAT, with a transit stop, down from fares of up to about NPR 123,000 on direct-only flights (Ratopati, January 2025). Follow the instructions from the EPS Korea Section for your first ticket; the arrangement and price can change.',
          'Workers must enter Korea within three months of their visa being issued, so watch the EPS notices and keep your documents ready (Himal Press, December 2024).',
        ],
      },
      {
        heading: 'Where we can help',
        paragraphs: ['Once you are working in Korea, you buy your own tickets for:'],
        bullets: [
          'Home leave: Seoul to Kathmandu and back, especially for Dashain and Tihar.',
          'Your final return to Nepal at the end of your contract.',
          'Family members visiting Korea, if they hold the right visa.',
          'Domestic flights in Nepal on the same trip, for example Kathmandu to Pokhara or Biratnagar.',
        ],
      },
      {
        heading: 'Flights between Seoul and Kathmandu',
        paragraphs: [
          `Korean Air has flown Seoul (Incheon) to Kathmandu direct a few times a week; other trips connect through Hong Kong, Guangzhou or Kuala Lumpur. One-way from Kathmandu to Seoul is ${from('kathmandu-to-seoul')} (checked ${FARES_CHECKED_ON}). Seats home before Dashain sell out early, so book home leave 6 to 8 weeks ahead.`,
        ],
      },
    ],
    keyTakeaways: [
      'First EPS flight: arranged through the EPS Korea Section and its appointed agency.',
      'Enter Korea within three months of your visa being issued.',
      'Home leave, final return and family trips: you book these yourself; we can help.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Seoul flights', path: '/flights/kathmandu-to-seoul' },
      { label: 'Seoul to Kathmandu flights', path: '/flights/seoul-to-kathmandu' },
      { label: 'Foreign employment flight checklist', path: '/guides/foreign-employment-flight-checklist-nepal' },
      { label: 'Kathmandu airport departure guide', path: '/guides/kathmandu-airport-international-departure-guide' },
    ],
    faqs: [
      {
        question: 'Can I buy my first EPS Korea ticket from any agent?',
        answer: 'For new EPS workers, tickets are arranged through the EPS Korea Section of the Department of Foreign Employment and the agency it appoints. Follow their instructions. For home leave and your return to Nepal, you can book with any agent, including us.',
      },
      {
        question: 'How much is the EPS Korea flight ticket?',
        answer: 'In early 2025 the approved fare was NPR 54,991 including VAT, with a transit stop (Ratopati, January 2025). The EPS Korea Section announces the current arrangement, which can change.',
      },
      {
        question: 'How long do I have to travel after my EPS visa is issued?',
        answer: 'Workers must enter Korea within three months of visa issuance, according to officials quoted by Himal Press in December 2024.',
      },
    ],
  },
  {
    slug: 'eps-korea-hawai-tikat',
    pairSlug: 'eps-korea-flight-ticket-guide',
    lang: 'ne',
    category: 'वैदेशिक रोजगार',
    readTime: '३ मिनेट',
    publishedDate: '2026-12-12',
    titleTag: 'ईपीएस कोरिया हवाई टिकट: कसरी पाइन्छ? | Nepal Flight Hub',
    metaDescription:
      'ईपीएस कोरिया कामदारको पहिलो उडान टिकट कसरी मिल्छ, कति पर्छ, भिसापछि ३ महिनाको नियम, र बिदा तथा फिर्तीको सोल–काठमाडौं टिकट।',
    h1: 'ईपीएस कोरिया हवाई टिकट: पहिलो उडान, बिदा र फिर्ती',
    excerpt: 'ईपीएस अन्तर्गत कोरिया जाने पहिलो टिकट ईपीएस कोरिया शाखामार्फत मिल्छ। त्यसपछिका टिकटमा हामी सहयोग गर्छौं।',
    sections: [
      {
        heading: 'पहिलो टिकट ईपीएस कोरिया शाखामार्फत',
        paragraphs: [
          'नयाँ ईपीएस कामदारको हवाई टिकट वैदेशिक रोजगार विभागको ईपीएस कोरिया शाखाले टेन्डरबाट छानिएको एजेन्सीमार्फत व्यवस्था गर्छ। २०२५ को सुरुमा स्वीकृत भाडा ट्रान्जिटसहित भ्याटसहित रु. ५४,९९१ थियो, जुन पहिले सिधा उडानमा करिब रु. १,२३,००० सम्म थियो (रातोपाटी, जनवरी २०२५)। पहिलो टिकटका लागि ईपीएस शाखाको सूचना पालना गर्नुहोस्; व्यवस्था र मूल्य फेरिन सक्छ।',
          'भिसा जारी भएको तीन महिनाभित्र कोरिया प्रवेश गर्नुपर्छ (हिमाल प्रेस, डिसेम्बर २०२४)।',
        ],
      },
      {
        heading: 'हामी कहाँ सहयोग गर्छौं',
        paragraphs: ['कोरियामा काम सुरु भएपछि यी टिकट आफैं किन्नुहुन्छ:'],
        bullets: [
          'बिदा: सोल–काठमाडौं–सोल, विशेषगरी दशैं–तिहारमा।',
          'करार सकिएपछि नेपाल फर्कने टिकट।',
          'उपयुक्त भिसा भएका परिवारका सदस्यको कोरिया भ्रमण।',
          'सोही यात्रामा नेपालभित्रको उडान, जस्तै काठमाडौं–पोखरा।',
        ],
      },
      {
        heading: 'सोल–काठमाडौं उडान',
        paragraphs: [`कोरियन एयरले इन्चोन–काठमाडौं सिधा उडान हप्तामा केही पटक चलाउँदै आएको छ; अन्य उडान हङकङ, ग्वाङ्झाउ वा क्वालालम्पुर हुँदै जान्छन्। काठमाडौं–सोल ${fromNe('kathmandu-to-seoul')} (एकतर्फी)। दशैंअघि घर फर्कने सिट छिट्टै सकिन्छ, त्यसैले ६–८ हप्ता अगाडि बुक गर्नुहोस्।`],
      },
    ],
    keyTakeaways: [
      'पहिलो ईपीएस टिकट: ईपीएस कोरिया शाखा र उसले तोकेको एजेन्सीमार्फत।',
      'भिसा जारी भएको तीन महिनाभित्र कोरिया प्रवेश।',
      'बिदा, फिर्ती र परिवारको टिकट: आफैं बुक गर्नुहोस्, हामी सहयोग गर्छौं।',
    ],
    relatedLinks: [
      { label: 'काठमाडौं–सोल हवाई टिकट', path: '/ne/flights/kathmandu-to-seoul' },
      { label: 'Seoul to Kathmandu flights', path: '/flights/seoul-to-kathmandu' },
      { label: 'Read in English', path: '/guides/eps-korea-flight-ticket-guide' },
    ],
    faqs: [
      {
        question: 'पहिलो ईपीएस टिकट जुनसुकै एजेन्टबाट किन्न मिल्छ?',
        answer: 'नयाँ ईपीएस कामदारको टिकट ईपीएस कोरिया शाखा र उसले तोकेको एजेन्सीमार्फत व्यवस्था हुन्छ। बिदा र फिर्तीको टिकट जुनसुकै एजेन्टबाट, हामीबाट पनि, बुक गर्न सकिन्छ।',
      },
      {
        question: 'ईपीएस कोरियाको टिकट कति पर्छ?',
        answer: '२०२५ को सुरुमा स्वीकृत भाडा ट्रान्जिटसहित रु. ५४,९९१ (भ्याटसहित) थियो। हालको व्यवस्था ईपीएस कोरिया शाखाले सूचना गर्छ।',
      },
    ],
  },
  {
    slug: 'malaysia-work-flight-guide-nepal',
    category: 'Work Abroad',
    readTime: '4 min read',
    publishedDate: '2026-12-12',
    titleTag: 'Nepal to Malaysia Work Flight: Ticket, MDAC & KLIA | Nepal Flight Hub',
    metaDescription:
      'Flying from Kathmandu to Malaysia for work: nonstop airlines, ticket prices, labour approval, the free Malaysia Digital Arrival Card (MDAC) and KLIA Terminal 1 vs 2.',
    h1: 'Flying from Nepal to Malaysia for Work: Ticket, MDAC and Arrival',
    excerpt:
      'Kathmandu to Kuala Lumpur is one of the busiest work routes from Nepal. What to book, what to fill in before you land, and which terminal you arrive at.',
    sections: [
      {
        heading: 'Flights and prices',
        paragraphs: [
          `Malaysia Airlines, Batik Air Malaysia, Himalaya Airlines and Nepal Airlines fly Kathmandu to Kuala Lumpur. The flight takes about 4 to 5 hours, and Malaysia is 2 hours 15 minutes ahead of Nepal. One-way tickets are ${from('kathmandu-to-kuala-lumpur')} (checked ${FARES_CHECKED_ON}); baggage is usually 20 to 30 kg depending on the airline and fare.`,
        ],
      },
      {
        heading: 'Before you book',
        paragraphs: ['Issue the ticket only when these are ready, so a delay does not cost you a change fee:'],
        bullets: [
          'Passport valid for the whole contract, and your Malaysian visa or calling approval.',
          'Final labour approval from the Department of Foreign Employment, plus insurance and orientation certificate.',
          'Your name on the ticket exactly as in your passport, including middle names.',
        ],
      },
      {
        heading: 'Malaysia Digital Arrival Card (MDAC)',
        paragraphs: [
          'Most foreign visitors to Malaysia must fill in the free Malaysia Digital Arrival Card online within 3 days before arrival, on the Malaysian Immigration website (imigresen-online.imi.gov.my). Some groups are exempt; ask your recruitment agency or employer whether you need it. Never pay a website to submit it: the official form is free.',
        ],
      },
      {
        heading: 'Which terminal you land at',
        paragraphs: [
          'Kuala Lumpur International Airport has two terminals far apart: Terminal 1 for most full-service airlines and Terminal 2 for AirAsia and some others. Check your ticket and tell your employer the terminal and flight number for pick-up.',
        ],
      },
    ],
    keyTakeaways: [
      'Book only after your visa and final labour approval are issued.',
      'Fill in the free MDAC online within 3 days before arrival if it applies to you.',
      'Check whether you land at KLIA Terminal 1 or Terminal 2.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Kuala Lumpur flights', path: '/flights/kathmandu-to-kuala-lumpur' },
      { label: 'Kuala Lumpur to Kathmandu flights', path: '/flights/kuala-lumpur-to-kathmandu' },
      { label: 'Foreign employment flight checklist', path: '/guides/foreign-employment-flight-checklist-nepal' },
      { label: 'Kathmandu airport departure guide', path: '/guides/kathmandu-airport-international-departure-guide' },
    ],
    faqs: [
      {
        question: 'How much is a Kathmandu to Malaysia ticket?',
        answer: `One-way Kathmandu to Kuala Lumpur is ${from('kathmandu-to-kuala-lumpur')} (checked ${FARES_CHECKED_ON}). Fares change daily; send us your date on WhatsApp for today’s price.`,
      },
      {
        question: 'Do Nepali workers need the Malaysia Digital Arrival Card?',
        answer: 'Most foreign travellers must submit the free MDAC online within 3 days before arrival. Some groups are exempt, so confirm with your recruitment agency or employer.',
      },
      {
        question: 'Is there a direct flight from Kathmandu to Kuala Lumpur?',
        answer: 'Yes. Malaysia Airlines, Batik Air Malaysia, Himalaya Airlines and Nepal Airlines fly nonstop, in about 4 to 5 hours.',
      },
    ],
  },
  {
    slug: 'japan-student-flights-from-nepal',
    category: 'Students',
    readTime: '4 min read',
    publishedDate: '2026-12-12',
    titleTag: 'Japan Student Flights from Nepal: Intakes & Baggage | Nepal Flight Hub',
    metaDescription:
      'Flights from Kathmandu to Japan for language-school and university students: when to fly for each intake, baggage, Narita vs Haneda, and your residence card on arrival.',
    h1: 'Student Flights from Nepal to Japan: Intakes, Baggage and Arrival',
    excerpt:
      'Japanese language schools take students in January, April, July and October. When to book for each intake, what baggage to expect, and what happens at the airport in Japan.',
    sections: [
      {
        heading: 'Book around your intake',
        paragraphs: [
          `Japanese language schools usually start courses in January, April, July and October, and fares rise in the weeks before the April and October intakes. Book 4 to 6 weeks before your arrival date, once your Certificate of Eligibility and visa are issued. Kathmandu to Tokyo is ${from('kathmandu-to-tokyo')} one-way (checked ${FARES_CHECKED_ON}).`,
        ],
      },
      {
        heading: 'Airlines and baggage',
        paragraphs: [
          'Most trips connect once, for example through Hong Kong, Bangkok, Seoul or Delhi. Many of these airlines use the piece system, often 2 × 23 kg in economy, but the allowance depends on the airline and fare: we confirm it in writing before you pay. Japan is 3 hours 15 minutes ahead of Nepal.',
        ],
      },
      {
        heading: 'Narita, Haneda or Kansai',
        paragraphs: [
          'Tokyo has two airports: Narita, about an hour from the city, and Haneda, much closer. Schools in Osaka and Kyoto are nearer Kansai airport. Tell us where your school is and we choose the airport that saves you time and transport cost.',
          'At major airports such as Narita, Haneda and Kansai, mid- to long-term residents such as students receive their residence card at immigration on arrival. Keep your passport, Certificate of Eligibility and school address ready.',
        ],
      },
    ],
    keyTakeaways: [
      'Book 4 to 6 weeks before your intake, after your visa is issued.',
      'Baggage depends on the airline and fare; get it confirmed in writing.',
      'Choose Narita, Haneda or Kansai based on where your school is.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Tokyo flights', path: '/flights/kathmandu-to-tokyo' },
      { label: 'Tokyo to Kathmandu flights', path: '/flights/tokyo-to-kathmandu' },
      { label: 'Student baggage and transit guide', path: '/guides/student-40kg-baggage-and-transit-guide' },
      { label: 'Transit visa rules for Nepali passports', path: '/guides/transit-visa-rules-for-nepali-passports' },
    ],
    faqs: [
      {
        question: 'When should I book my flight to Japan for the April intake?',
        answer: 'Book 4 to 6 weeks before you need to arrive, once your visa is issued. Seats in March fill fast because many students travel for the April intake.',
      },
      {
        question: 'How much baggage can students take to Japan?',
        answer: 'It depends on the airline and fare. Many full-service airlines allow 2 × 23 kg in economy. We confirm the exact allowance on your ticket before you pay.',
      },
      {
        question: 'Should I fly to Narita or Haneda?',
        answer: 'Haneda is closer to central Tokyo; Narita is about an hour out. Pick the one nearer your school and with the better fare; we compare both.',
      },
    ],
  },
  {
    slug: 'buddha-air-vs-yeti-vs-shree-airlines',
    category: 'Domestic Flights',
    readTime: '5 min read',
    publishedDate: '2026-12-12',
    titleTag: 'Buddha Air vs Yeti vs Shree Airlines: Which to Fly? | Nepal Flight Hub',
    metaDescription:
      'Buddha Air, Yeti or Shree Airlines? Compare size, aircraft, routes and fares on Nepal domestic flights, with 2025 passenger numbers and how to get the best price.',
    h1: 'Buddha Air vs Yeti Airlines vs Shree Airlines: Nepal Domestic Flights Compared',
    excerpt:
      'Three airlines carry almost every domestic flyer in Nepal. Each airline site shows only its own flights, so here is how they compare and how to find the cheapest seat on your date.',
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Buddha Air is the biggest domestic airline in Nepal: it carried 2.56 million of the 4.56 million domestic passengers in 2025, about 56%. Yeti Airlines carried just over 1 million (about 22%) and Shree Airlines 870,282 (about 19%), according to Kathmandu Post figures from January 2026.',
          'On busy routes such as Kathmandu to Pokhara, Bhairahawa, Biratnagar and Nepalgunj all three fly, so the best choice is usually the one with the right time and the lowest open fare on your date.',
        ],
      },
      {
        heading: 'Buddha Air',
        paragraphs: [
          `Nepal's largest domestic airline, with more than 100 flights a day to 13 Nepali cities plus Varanasi and Kolkata in India (Kathmandu Post, December 2026). It flies ATR 72 turboprops and put its first new ATR 72-600 into service in September 2026. Most departure times on the main routes, so it is often the easiest to fit around your plans. Kathmandu to Pokhara ${from('kathmandu-to-pokhara')}.`,
        ],
      },
      {
        heading: 'Yeti Airlines',
        paragraphs: [
          'The second largest by passengers, flying ATR 72 and ATR 42 turboprops on the main trunk routes. Its sister airline Tara Air flies Twin Otters to mountain airstrips such as Lukla and Jomsom. Yeti and Buddha Air both run the early-morning Everest mountain flight from Kathmandu.',
        ],
      },
      {
        heading: 'Shree Airlines',
        paragraphs: [
          'The fastest-growing of the three in 2025 (passengers up 25%). It flies Bombardier CRJ regional jets and Dash 8 turboprops, so some routes, such as Kathmandu to Dhangadhi, have a jet option. Fewer daily departures than Buddha Air on most routes.',
        ],
      },
      {
        heading: 'Fares: is one airline cheaper?',
        paragraphs: [
          'Domestic fares sit within an official fare band for each route, and every airline sells several fare classes inside it. The cheapest classes sell out first, so the airline that is cheapest today can be the most expensive tomorrow. That is why comparing all three on your date matters more than picking a favourite airline.',
          'Since April 2026 jet fuel for domestic airlines has cost almost twice as much, fuel surcharges have gone up and airlines have cut some daily flights (Kathmandu Post, April 2026). Check the timetable on your date before you plan a tight connection.',
        ],
        bullets: [
          `Kathmandu to Pokhara ${from('kathmandu-to-pokhara')}`,
          `Kathmandu to Bhairahawa (Lumbini) ${from('kathmandu-to-bhairahawa')}`,
          `Kathmandu to Biratnagar ${from('kathmandu-to-biratnagar')}`,
          `Kathmandu to Bharatpur (Chitwan) ${from('kathmandu-to-bharatpur')}`,
          `Kathmandu to Dhangadhi ${from('kathmandu-to-dhangadhi')}`,
        ],
      },
      {
        heading: 'Why each airline website shows only half the picture',
        paragraphs: [
          'Buddha Air, Yeti and Shree each sell their own seats, so you need three searches to compare one route. Send us your route and date on WhatsApp and we compare all of them in one reply, then issue the ticket through our ticketing partners. If the flight is delayed or cancelled, message or call us any hour and we ask the airline to rebook or refund you under its fare rules.',
        ],
      },
    ],
    keyTakeaways: [
      'Buddha Air is the biggest (about 56% of domestic passengers in 2025), then Yeti (22%) and Shree (19%).',
      'On main routes all three fly; the cheapest airline changes by date and fare class.',
      'Shree flies regional jets; Buddha and Yeti fly ATR turboprops.',
      'Compare all three on your date before you book.',
    ],
    relatedLinks: [
      { label: 'Kathmandu to Pokhara flights', path: '/flights/kathmandu-to-pokhara' },
      { label: 'Kathmandu to Bhairahawa flights', path: '/flights/kathmandu-to-bhairahawa' },
      { label: 'Kathmandu to Bharatpur (Chitwan) flights', path: '/flights/kathmandu-to-bharatpur' },
      { label: 'Kathmandu to Dhangadhi flights', path: '/flights/kathmandu-to-dhangadhi' },
      { label: 'Kathmandu to Biratnagar flights', path: '/flights/kathmandu-to-biratnagar' },
      { label: 'Everest mountain flight', path: '/flights/everest-mountain-flight' },
    ],
    faqs: [
      {
        question: 'Which is the biggest domestic airline in Nepal?',
        answer: 'Buddha Air. It carried 2.56 million of the 4.56 million domestic passengers in 2025, about 56%. Yeti Airlines was second with just over 1 million and Shree Airlines third with 870,282.',
      },
      {
        question: 'Is Buddha Air cheaper than Yeti or Shree?',
        answer: 'Not always. All three sell within the same official fare band, and the cheapest fare class sells out first. The cheapest airline depends on your date and time, so we compare all three before you book.',
      },
      {
        question: 'Which Nepali domestic airline flies jets?',
        answer: 'Shree Airlines flies Bombardier CRJ regional jets as well as Dash 8 turboprops. Buddha Air and Yeti Airlines fly ATR turboprops.',
      },
      {
        question: 'What happens if my domestic flight is cancelled?',
        answer: 'The airline moves you to its next available flight or refunds you under your fare rules. If you booked with us, message or call us 24/7 and we make the request for you.',
      },
    ],
  },
];
