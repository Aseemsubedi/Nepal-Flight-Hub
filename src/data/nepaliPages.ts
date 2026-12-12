import { getFlightRouteBySlug, type FlightRouteSeo } from './seoRoutes';
import { FARES_CHECKED_ON, getRouteFare } from './routeFares';

/**
 * Nepali-language (/ne/flights/...) versions of the top domestic and labour routes.
 * Each pairs with its English page through hreflang (en / ne).
 */

const NE_NAMES: Record<string, string> = {
  KTM: 'काठमाडौं',
  PKR: 'पोखरा',
  BWA: 'भैरहवा',
  BIR: 'विराटनगर',
  KEP: 'नेपालगन्ज',
  DHI: 'धनगढी',
  JKR: 'जनकपुर',
  BDP: 'भद्रपुर',
  BHR: 'भरतपुर',
  SIF: 'सिमरा',
  DOH: 'दोहा (कतार)',
  DXB: 'दुबई',
  KUL: 'क्वालालम्पुर (मलेसिया)',
  RUH: 'रियाद (साउदी अरब)',
  KWI: 'कुवेत',
  ICN: 'सोल (दक्षिण कोरिया)',
  SYD: 'सिड्नी (अष्ट्रेलिया)',
  MEL: 'मेलबर्न (अष्ट्रेलिया)',
  BNE: 'ब्रिस्बेन (अष्ट्रेलिया)',
  NRT: 'टोकियो (जापान)',
  DEL: 'दिल्ली (भारत)',
  LHR: 'लन्डन (बेलायत)',
};

const STUDENT_SLUGS = new Set([
  'kathmandu-to-sydney',
  'kathmandu-to-melbourne',
  'kathmandu-to-brisbane',
  'kathmandu-to-tokyo',
  'kathmandu-to-london',
]);

export const NEPALI_ROUTE_SLUGS: string[] = [
  // Top domestic
  'kathmandu-to-pokhara',
  'pokhara-to-kathmandu',
  'kathmandu-to-bhairahawa',
  'kathmandu-to-biratnagar',
  'kathmandu-to-nepalgunj',
  'kathmandu-to-dhangadhi',
  'kathmandu-to-janakpur',
  'kathmandu-to-bhadrapur',
  'kathmandu-to-bharatpur',
  'kathmandu-to-simara',
  // Students and visitors abroad
  'kathmandu-to-sydney',
  'kathmandu-to-melbourne',
  'kathmandu-to-brisbane',
  'kathmandu-to-tokyo',
  'kathmandu-to-london',
  'kathmandu-to-delhi',
  // Labour routes
  'kathmandu-to-doha',
  'kathmandu-to-dubai',
  'kathmandu-to-kuala-lumpur',
  'kathmandu-to-riyadh',
  'kathmandu-to-kuwait',
  'kathmandu-to-seoul',
];

export interface NepaliRoutePage {
  slug: string;
  route: FlightRouteSeo;
  fromNe: string;
  toNe: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  fareLine?: string;
  isLabour: boolean;
  kind: 'domestic' | 'labour' | 'student' | 'visitor';
  points: string[];
  faqs: { question: string; answer: string }[];
}

function npr(n: number): string {
  return `रु. ${n.toLocaleString('en-US')}`;
}

export function getNepaliRoutePage(slug: string): NepaliRoutePage | undefined {
  if (!NEPALI_ROUTE_SLUGS.includes(slug)) return undefined;
  const route = getFlightRouteBySlug(slug);
  if (!route) return undefined;
  const fromNe = NE_NAMES[route.fromCode] ?? route.fromCity;
  const toNe = NE_NAMES[route.toCode] ?? route.toCity;
  const fare = getRouteFare(slug);
  const kind: NepaliRoutePage['kind'] =
    route.category !== 'International'
      ? 'domestic'
      : STUDENT_SLUGS.has(slug)
        ? 'student'
        : slug === 'kathmandu-to-delhi'
          ? 'visitor'
          : 'labour';
  const isLabour = kind === 'labour';
  const isAbroad = kind !== 'domestic';
  const outboundNpr = isAbroad && fare?.currency === 'NPR' ? fare.oneWayFrom : undefined;
  const fareLine = outboundNpr
    ? `एकतर्फी टिकट ${npr(outboundNpr)} देखि (कर सहित, ${FARES_CHECKED_ON} मा जाँच गरिएको)। आजको भाडाका लागि WhatsApp गर्नुहोस्।`
    : fare?.bandLow
    ? `नेपाली नागरिकका लागि एकतर्फी भाडा ${npr(fare.bandLow)} देखि ${npr(fare.bandHigh ?? fare.bandLow)} (इन्धन शुल्क र कर सहित, ${FARES_CHECKED_ON} मा जाँच गरिएको)।`
    : undefined;

  const toShort = toNe.split(' (')[0];
  const title = kind === 'student'
    ? `${fromNe}–${toShort} हवाई टिकट मूल्य${outboundNpr ? ` ${npr(outboundNpr)} देखि` : ''} | Nepal Flight Hub`
    : kind === 'visitor'
    ? `${fromNe}–${toShort} हवाई टिकट मूल्य${outboundNpr ? ` ${npr(outboundNpr)} देखि` : ''} | Nepal Flight Hub`
    : isLabour
    ? `${fromNe}–${toShort} हवाई टिकट${outboundNpr ? ` ${npr(outboundNpr)} देखि` : ''} | Nepal Flight Hub`
    : `${fromNe}–${toNe} हवाई टिकट मूल्य${fare?.bandLow ? ` ${npr(fare.bandLow)} देखि` : ''} | Nepal Flight Hub`;

  const description = kind === 'student'
    ? `${fromNe} देखि ${toNe} हवाई टिकट${outboundNpr ? ` ${npr(outboundNpr)} देखि` : ''}। विद्यार्थीका लागि थप ब्यागेज, ट्रान्जिट जाँच र भिसा अनुसार मिति। WhatsApp मा भाडा सोध्नुहोस्।`
    : kind === 'visitor'
    ? `${fromNe} देखि ${toNe} हवाई टिकट${outboundNpr ? ` ${npr(outboundNpr)} देखि` : ''}। एयरलाइन्स, ब्यागेज र आजको भाडा WhatsApp मा। eSewa, Khalti बाट तिर्नुहोस्।`
    : isLabour
    ? `${fromNe} देखि ${toNe} हवाई टिकट: श्रम स्वीकृति अनुसार मिति, झोला (ब्यागेज) र भाडा WhatsApp मा। परिवारले eSewa, Khalti बाट तिर्न सकिन्छ।`
    : `${fromNe} देखि ${toNe} हवाई टिकट मूल्य${fare?.bandLow ? ` ${npr(fare.bandLow)} देखि` : ''}। बुद्ध एयर, यती, श्री एयरलाइन्स। WhatsApp मा बुक गर्नुहोस्, eSewa वा Khalti बाट तिर्नुहोस्।`;

  const h1 = `${fromNe} देखि ${toNe} हवाई टिकट`;

  const lead = kind === 'student'
    ? 'पढ्न जाने विद्यार्थीका लागि: तपाईंको भिसा र CoE/भर्ना पत्र हेरेर विद्यार्थी भाडा र थप ब्यागेज मिलाइदिन्छौं, एउटै टिकटमा ट्रान्जिट सुरक्षित रुट।'
    : kind === 'visitor'
    ? 'भ्रमण, उपचार वा व्यापारका लागि। आजको भाडा र ब्यागेज WhatsApp मा पठाउँछौं।'
    : isLabour
    ? `वैदेशिक रोजगार, भिजिट वा फर्किने टिकट। तपाईंको भिसा र श्रम स्वीकृतिको मिति अनुसार टिकट मिलाइदिन्छौं, र कति किलो सामान लैजान पाइन्छ भनेर पहिले नै बताउँछौं।`
    : `${route.flightDuration.replace(/mins?/, 'मिनेट').replace('nonstop', 'सिधा उडान').replace('about', 'करिब').replace(/hr/, 'घण्टा')}। ${route.airlines.join(', ')}। आजको भाडाका लागि WhatsApp गर्नुहोस्।`;

  const studentPoints = [
    'राहदानी, भिसा ग्रान्ट र CoE वा भर्ना पत्र पठाउनुहोस्; विद्यार्थी भाडा र ब्यागेज जाँचेर मात्र टिकट काटिन्छ।',
    'एउटै टिकटमा झोला सिधै गन्तव्यसम्म जाने (through-checked) रुट रोज्छौं, ताकि बीचको देशमा भिसा नचाहियोस्।',
    'कोर्स सुरु हुनुभन्दा ५–८ हप्ता अगाडि बुक गर्दा भाडा कम पर्छ।',
    'आमाबुबाले नेपालबाटै eSewa, Khalti, ConnectIPS वा बैंकबाट तिर्न सक्नुहुन्छ।',
  ];
  const delhiPoints = [
    'नेपाली नागरिकलाई भारत जान भिसा चाहिँदैन: राहदानी वा सक्कली नागरिकता प्रमाणपत्र लिएर उड्न सकिन्छ (फोटोकपी मान्य हुँदैन)।',
    'नेपाल एयरलाइन्स, एयर इन्डिया र इन्डिगोको सिधा उडान, करिब १ घण्टा ४० मिनेट।',
    'इन्डिगोको सस्तो भाडामा १५–२० किलो मात्र झोला हुन सक्छ; तिर्नुअघि नै बताउँछौं।',
    'दिल्लीबाट युरोप, अमेरिका वा खाडी जाने भए एउटै टिकटमा जोड्दा झोला सिधै पुग्छ; छुट्टै टिकट भए ४–५ घण्टा समय राख्नुहोस्।',
    'दिनमा करिब १०–१२ सिधा उडान; दिल्लीमा टर्मिनल ३ मा अवतरण। नेपाल भारतभन्दा १५ मिनेट अगाडि छ।',
    'जनवरीमा भाडा प्रायः सबैभन्दा सस्तो, दशैं–तिहार–छठ (अक्टोबर–नोभेम्बर) मा सबैभन्दा महँगो।',
    'केही एयरलाइन्स (विशेषगरी इन्डिगो) ले राहदानी वा मतदाता परिचयपत्र माग्न सक्छन्; राहदानी छ भने साथमा राख्नुहोस्।',
    'भारत हुँदै खाडी जाने नेपालीलाई दिल्लीस्थित नेपाली दूतावासको अनापत्ति पत्र (NOC) चाहिन सक्छ; बुक गर्नुअघि सोध्नुहोस्।',
  ];
  const points = kind === 'visitor'
    ? delhiPoints
    : kind === 'student'
    ? studentPoints
    : isLabour
    ? [
        'भिसा र अन्तिम श्रम स्वीकृति (लेबर) आएपछि मात्र टिकट काट्न सल्लाह दिन्छौं, ताकि मिति सर्दा थप शुल्क नलागोस्।',
        'टिकटमा नाम राहदानीमा जस्तै हुनुपर्छ।',
        'त्रिभुवन अन्तर्राष्ट्रिय विमानस्थलमा उडानभन्दा ३–४ घण्टा अगाडि पुग्नुहोस्; लेबर डेस्कमा कागजात जाँच हुन्छ।',
        'परिवारले नेपालबाटै eSewa, Khalti, ConnectIPS वा बैंकबाट भुक्तानी गर्न सक्छ।',
      ]
    : [
        'नेपाली नागरिक र विदेशीको भाडा फरक हुन्छ; नेपाली भाडा मात्र यहाँ देखाइएको छ।',
        'बिहानको उडान पहिले भरिन्छ; दशैं–तिहारमा एक महिना अगाडि बुक गर्नुहोस्।',
        'मौसमले उडान रद्द भएमा अर्को उपलब्ध उडानमा मिलाइदिन्छौं।',
        'eSewa, Khalti, ConnectIPS वा बैंक ट्रान्सफरबाट तिर्नुहोस्; ई-टिकट WhatsApp मा आउँछ।',
      ];

  const studentFaqs = [
    {
      question: `${fromNe}–${toShort} टिकट कति पर्छ?`,
      answer: fareLine ?? 'भाडा दिनहुँ फेरिन्छ। मिति पठाउनुहोस्, आजको भाडा WhatsApp मा पठाउँछौं।',
    },
    {
      question: 'विद्यार्थीले कति किलो सामान लैजान पाउँछन्?',
      answer: 'एयरलाइन र भाडाको किसिम अनुसार फरक पर्छ। सामान्यतया ३० किलो; केही एयरलाइन्सले विद्यार्थीलाई ४० किलो वा थप २३ किलोको झोला दिन्छन्। तिर्नुअघि लिखित रूपमा पुष्टि गर्छौं।',
    },
    {
      question: 'बीचको देशमा ट्रान्जिट भिसा चाहिन्छ?',
      answer: 'एउटै टिकटमा झोला सिधै पुग्ने भए प्रायः चाहिँदैन। नियम फेरिन सक्छ, त्यसैले तपाईंको राहदानी अनुसार टिकट काट्नुअघि जाँच्छौं।',
    },
    {
      question: 'विमानस्थलमा कुन कागजात चाहिन्छ?',
      answer: 'राहदानी, भिसा, ई-टिकट, र विद्यार्थीका लागि CoE वा भर्ना पत्र। फोन र कागज दुवैमा प्रति राख्नुहोस्।',
    },
  ];
  const delhiFaqs = [
    {
      question: `${fromNe}–${toShort} टिकट कति पर्छ?`,
      answer: fareLine ?? 'भाडा दिनहुँ फेरिन्छ। मिति पठाउनुहोस्, आजको भाडा WhatsApp मा पठाउँछौं।',
    },
    {
      question: 'नागरिकता लिएर दिल्ली उड्न मिल्छ?',
      answer: 'मिल्छ। वयस्क नेपाली नागरिकले राहदानी वा सक्कली नागरिकता प्रमाणपत्र लिएर भारत हवाई यात्रा गर्न सक्छन्। भिसा चाहिँदैन।',
    },
    {
      question: 'कति किलो सामान लैजान पाइन्छ?',
      answer: 'एयरलाइन र भाडा अनुसार: इन्डिगोको सस्तो भाडामा प्रायः १५–२० किलो, नेपाल एयरलाइन्स र एयर इन्डियामा २५–३० किलो, साथै ७ किलो ह्यान्ड ब्याग।',
    },
    {
      question: 'काठमाडौं–दिल्ली टिकट कुन महिनामा सस्तो हुन्छ?',
      answer: 'प्रायः जनवरीमा सबैभन्दा सस्तो र अक्टोबर–नोभेम्बर (दशैं, तिहार, छठ, दिवाली) मा सबैभन्दा महँगो हुन्छ। मंगलबार प्रायः सस्तो पर्छ।',
    },
    {
      question: 'दिल्लीबाट अर्को देश जाने उडान जोड्न सकिन्छ?',
      answer: 'सकिन्छ। एउटै टिकटमा झोला सिधै जान्छ। अन्तिम देशको भिसा चाहिन्छ, भारतको होइन।',
    },
  ];
  const faqs = kind === 'visitor'
    ? delhiFaqs
    : kind === 'student'
    ? studentFaqs
    : isLabour
    ? [
        {
          question: `${fromNe}–${toNe.split(' (')[0]} टिकट कति पर्छ?`,
          answer: 'भाडा दिनहुँ फेरिन्छ र झोलाको तौल अनुसार फरक पर्छ। मिति पठाउनुहोस्, आजको भाडा र समावेश ब्यागेज WhatsApp मा पठाउँछौं।',
        },
        {
          question: 'वैदेशिक रोजगारमा जान के-के कागजात चाहिन्छ?',
          answer: 'राहदानी, कामको भिसा, वैदेशिक रोजगार विभागको अन्तिम श्रम स्वीकृति, बीमा र अभिमुखीकरण तालिमको प्रमाणपत्र, र ई-टिकट।',
        },
        {
          question: 'छुट्टीमा आएर उही कम्पनीमा फर्किँदा के चाहिन्छ?',
          answer: 'फर्किनुअघि पुनः श्रम स्वीकृति (री-इन्ट्री) लिनुपर्छ। यो अनलाइन लिन सकिन्छ। फर्कने टिकट पनि हामी मिलाइदिन्छौं।',
        },
        {
          question: 'कति किलो सामान लैजान पाइन्छ?',
          answer: 'खाडीका एयरलाइन्समा प्रायः २०–३० किलो। सस्तो भाडामा झोला नपर्न सक्छ, त्यसैले तिर्नुअघि नै बताउँछौं।',
        },
      ]
    : [
        {
          question: `${fromNe}–${toNe} हवाई टिकट कति पर्छ?`,
          answer: fareLine ?? 'इन्धन शुल्क अनुसार भाडा फेरिन्छ। आजको भाडाका लागि WhatsApp गर्नुहोस्।',
        },
        {
          question: 'कति किलो सामान लैजान पाइन्छ?',
          answer: 'प्रायः २० किलो चेक-इन र ५ किलो हातमा (भाडाको किसिम अनुसार)। बढी भएमा विमानस्थलमा प्रति किलो शुल्क लाग्छ।',
        },
        {
          question: 'उडानका लागि कुन परिचयपत्र चाहिन्छ?',
          answer: 'नागरिकता, राहदानी, राष्ट्रिय परिचयपत्र वा सवारी चालक अनुमतिपत्र मध्ये कुनै एक। बालबालिकाका लागि जन्मदर्ता।',
        },
        {
          question: 'बुद्ध एयर, यती वा श्री एयरलाइन्स, कुन सस्तो पर्छ?',
          answer: 'सधैं एउटै सस्तो हुँदैन। तीनै एयरलाइन्सले सरकारी भाडा दायराभित्रै टिकट बेच्छन् र सस्तो कक्षा पहिले सकिन्छ। तपाईंको मितिमा सबै एयरलाइन्स तुलना गरेर एकै सन्देशमा पठाउँछौं।',
        },
        {
          question: 'उडान ढिलो वा रद्द भए के गर्ने?',
          answer: 'एयरलाइन्सले अर्को उपलब्ध उडानमा राख्छ वा भाडा नियम अनुसार फिर्ता दिन्छ। हामीबाट बुक गर्नुभएको भए जुनसुकै बेला WhatsApp वा फोन गर्नुहोस्; हामी एयरलाइन्ससँग मिलाइदिन्छौं।',
        },
        {
          question: 'टिकट कसरी बुक गर्ने?',
          answer: '+977 9857619999 मा WhatsApp वा फोन गर्नुहोस्। भुक्तानी पुष्टि भएपछि केही मिनेटमै ई-टिकट पठाइन्छ।',
        },
      ];

  return { slug, route, fromNe, toNe, title, description, h1, lead, fareLine, isLabour, kind, points, faqs };
}

export function nepaliPathFor(slug: string): string | undefined {
  return NEPALI_ROUTE_SLUGS.includes(slug) ? `/ne/flights/${slug}` : undefined;
}
