import { FARES_CHECKED_ON } from './routeFares';

export interface LandingFaq {
  question: string;
  answer: string;
}

export interface LandingMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
  breadcrumb: string;
  faqs: LandingFaq[];
  /** html lang, e.g. 'zh-Hans' (default en) */
  lang?: string;
  /** Text for the "Home" breadcrumb in this page's language */
  homeLabel?: string;
  /** hreflang alternates */
  alternates?: { hreflang: string; href: string }[];
  /** Price ranges emitted as schema.org AggregateOffer on a Service */
  offers?: { name: string; low: number; high: number; currency: string }[];
}

const SITE = 'https://nepalflighthub.com';
const VISITOR_EN = '/domestic-flights-nepal-for-tourists';
const VISITOR_ZH = '/zh/nepal-domestic-flights';
const VISITOR_FR = '/fr/vols-interieurs-nepal';
const VISITOR_NL = '/nl/binnenlandse-vluchten-nepal';
const VISITOR_ALTERNATES = [
  { hreflang: 'en', href: `${SITE}${VISITOR_EN}` },
  { hreflang: 'zh-Hans', href: `${SITE}${VISITOR_ZH}` },
  { hreflang: 'fr', href: `${SITE}${VISITOR_FR}` },
  { hreflang: 'nl', href: `${SITE}${VISITOR_NL}` },
  { hreflang: 'x-default', href: `${SITE}${VISITOR_EN}` },
];
const VISITOR_USD_OFFERS = [
  { name: 'Kathmandu to Pokhara flight (foreign passport, one-way)', low: 105, high: 115, currency: 'USD' },
  { name: 'Kathmandu or Ramechhap to Lukla flight (foreign passport, one-way)', low: 195, high: 230, currency: 'USD' },
  { name: 'Pokhara to Jomsom flight (foreign passport, one-way)', low: 135, high: 160, currency: 'USD' },
  { name: 'Everest mountain flight from Kathmandu (foreign passport)', low: 235, high: 260, currency: 'USD' },
];

export const AUSTRALIA_HUB: LandingMeta = {
  path: '/australia-to-nepal-flights',
  title: 'Cheap Flights Australia to Nepal from AU$1,076 Return | Nepal Flight Hub',
  description: `Australia to Nepal flights from Sydney, Melbourne, Brisbane, Perth and Adelaide, with dated AUD and NPR fares (checked ${FARES_CHECKED_ON}), student baggage and WhatsApp quotes.`,
  h1: 'Flights from Australia to Nepal (and back)',
  breadcrumb: 'Australia to Nepal flights',
  faqs: [
    {
      question: 'What is the cheapest city in Australia to fly to Nepal from?',
      answer: `Perth and Sydney usually have the lowest fares to Kathmandu. Recently we saw returns from about AU$1,076 from Perth and AU$1,081 from Sydney (checked ${FARES_CHECKED_ON}). Brisbane and Adelaide are usually a little dearer.`,
    },
    {
      question: 'Is there a direct flight from Australia to Nepal?',
      answer:
        'No. Every trip has at least one stop, most often in Kuala Lumpur, Singapore, Bangkok, Hong Kong or Guangzhou. The quickest trips take about 12 to 20 hours depending on your city.',
    },
    {
      question: 'When is the cheapest time to fly from Australia to Nepal?',
      answer:
        'Usually February to May and August, outside the Christmas holidays and Dashain. Fares are highest from mid-December to January and from September to October.',
    },
    {
      question: 'When should I book flights home for Dashain and Tihar?',
      answer:
        'Book by July. In 2027 Dashain runs from 30 September (Ghatasthapana) and Tihar from 27 October, and seats in late September sell first.',
    },
    {
      question: 'Can I pay in Australian dollars?',
      answer:
        'Yes. You can pay in AUD from Australia, or family in Nepal can pay in NPR by eSewa, Khalti, ConnectIPS or bank transfer. See our pay-from-Australia page for the steps.',
    },
  ],
};

export const STUDENT_AUSTRALIA: LandingMeta = {
  path: '/student-flights-nepal-to-australia',
  title: 'Student Flights Nepal to Australia: 40kg Baggage Fares | Nepal Flight Hub',
  description:
    'Student flights from Kathmandu to Sydney, Melbourne, Brisbane, Perth and Adelaide. Which airlines give extra student baggage, documents you need, and fares on WhatsApp.',
  h1: 'Student flights from Nepal to Australia',
  breadcrumb: 'Student flights to Australia',
  faqs: [
    {
      question: 'How much baggage do students get flying from Nepal to Australia?',
      answer:
        'It depends on the airline and the fare class. Standard economy is usually about 30 kg. Several airlines offer students 40 kg, or one extra 23 kg bag, on eligible fares with proof of study. We confirm the exact allowance on your ticket before you pay.',
    },
    {
      question: 'What proof of study do airlines ask for?',
      answer:
        'Usually your student visa (subclass 500) grant, your CoE or offer letter, or a student ID card. Carry it at check-in: without it, the airline can refuse the student fare and ask you to buy a regular ticket.',
    },
    {
      question: 'When should I book for the February or July intake?',
      answer:
        'Five to eight weeks before your course starts. Fares and student seats tighten in late January, February, June and July.',
    },
    {
      question: 'Do I need a transit visa on the way to Australia?',
      answer:
        'On one ticket with your bags checked through, Nepali students normally stay airside at the main Asian hubs. Rules change, so we check your route before ticketing.',
    },
    {
      question: 'Can my parents pay in Nepal?',
      answer:
        'Yes. Parents can pay in NPR by eSewa, Khalti, ConnectIPS or bank transfer, and we send the e-ticket to you and to them on WhatsApp.',
    },
  ],
};

export const PAY_FROM_AUSTRALIA: LandingMeta = {
  path: '/pay-from-australia',
  title: 'Pay for Nepal Flight Tickets from Australia (AUD) | Nepal Flight Hub',
  description:
    'How to pay Nepal Flight Hub from Australia in AUD, or have family in Nepal pay in NPR by eSewa, Khalti or ConnectIPS. When your ticket is issued, and how refunds work.',
  h1: 'How to pay for your ticket from Australia',
  breadcrumb: 'Pay from Australia',
  faqs: [
    {
      question: 'Can I pay a Nepali travel agent from Australia?',
      answer:
        'Yes. We send a written quote and payment details on WhatsApp. You can pay in AUD from Australia, or family in Nepal can pay in NPR.',
    },
    {
      question: 'When is my ticket issued?',
      answer:
        'As soon as your payment is confirmed, through our authorised ticketing partner. Fares are only held for a short time, so pay soon after you accept the quote; if the fare changes before payment we tell you first.',
    },
    {
      question: 'Can I use Wise?',
      answer:
        'Wise is a good way to send money internationally, but Wise does not allow NPR transfers to businesses in Nepal. Use the AUD payment option on your invoice, or ask family in Nepal to pay in NPR.',
    },
    {
      question: 'How do refunds work?',
      answer:
        'Refunds follow the airline’s fare rules for your ticket. We explain them before you pay and process any refund to the account that paid.',
    },
  ],
};

export const FARE_REQUEST_PAGE: LandingMeta = {
  path: '/fare-request',
  title: 'Request a Flight Fare on WhatsApp | Nepal Flight Hub',
  description:
    'Tell us your route, dates and passengers. WhatsApp opens with your request ready and a real agent replies with fares for domestic and international flights.',
  h1: 'Request a flight fare',
  breadcrumb: 'Fare request',
  faqs: [
    {
      question: 'Do you match prices from other agents?',
      answer:
        'We try to. If you found a lower fare with another agent, send us the route, date, price and agent on WhatsApp and we will try to match it. Matching depends on seat availability and the airline’s fare rules.',
    },
  ],
};

export const VISITOR_DOMESTIC: LandingMeta = {
  path: VISITOR_EN,
  title: 'Book Nepal Domestic Flights Online for Tourists | Nepal Flight Hub',
  description:
    'Book Nepal domestic flights online with a live agent: Kathmandu to Pokhara flights for tourists, Lukla flight booking, Jomsom and the Everest mountain flight. USD fares.',
  alternates: VISITOR_ALTERNATES,
  offers: VISITOR_USD_OFFERS,
  h1: 'Domestic flights in Nepal for visitors and trekkers',
  breadcrumb: 'Domestic flights for visitors',
  faqs: [
    {
      question: 'Do foreigners pay more for domestic flights in Nepal?',
      answer:
        'Yes. Foreign passport holders pay a separate US dollar fare, which is higher than the Nepali citizen fare in rupees. Indian citizens usually pay the Nepali fare. We quote the right fare for your passport.',
    },
    {
      question: 'Can I book a domestic flight on the same day I land in Kathmandu?',
      answer:
        'Yes, if there is enough time. The domestic terminal is next to the international terminal, but immigration, visa on arrival and baggage can take 1 to 2 hours. Allow at least 3 to 4 hours between your international arrival and a domestic departure, or fly the next morning.',
    },
    {
      question: 'How much baggage can I take on domestic flights?',
      answer:
        'Usually 20 kg checked plus 5 kg hand baggage on Pokhara, Bharatpur and Bhairahawa flights. Lukla and Jomsom flights use small aircraft with about 15 kg in total. Extra baggage can often stay at your Kathmandu hotel.',
    },
    {
      question: 'Do Lukla flights leave from Kathmandu?',
      answer:
        'In the busy spring and autumn seasons many Lukla flights leave from Manthali (Ramechhap), about 4 to 5 hours by road from Kathmandu, usually with a very early start. We tell you which airport your flight uses and can book the road transfer.',
    },
    {
      question: 'Can my bags go straight from my international flight to my domestic flight?',
      answer:
        'Usually not. In Nepal your international and domestic tickets are separate, so you collect your bags, clear customs, walk a few minutes to the domestic terminal and check in again. Domestic check-in usually closes about 1 hour before departure.',
    },
    {
      question: 'What happens if my Lukla flight is delayed or cancelled?',
      answer:
        'Weather in the mountains often delays or cancels Lukla flights, sometimes for several days. You move to the next available flight, usually the next morning, at no extra fare. Helicopter seats are sometimes possible at extra cost. Keep 1 to 2 spare days before your flight home, and check that your travel insurance covers delays.',
    },
    {
      question: 'When do Lukla flights leave from Ramechhap instead of Kathmandu?',
      answer:
        'In the busy trekking seasons, usually autumn (about October to November) and spring (about March to May), the aviation authority moves most Lukla flights to Manthali (Ramechhap) to ease congestion at Kathmandu airport. Dates change each season, so we confirm the departure airport when we book and can arrange the early-morning road transfer.',
    },
    {
      question: 'Are domestic flights in Nepal safe?',
      answer:
        'Mountain flying always carries more weather risk than flying on flat land. Nepali airlines remain on the EU Air Safety List, which stops them flying into Europe but does not stop you flying with them in Nepal. Main routes such as Pokhara, Chitwan and Lumbini use larger twin-engine aircraft; mountain airstrips such as Lukla and Jomsom use small planes. We book scheduled airlines, recommend early-morning flights and never push you to fly in bad weather. Check that your travel insurance covers domestic flights in Nepal.',
    },
    {
      question: 'What is the Everest mountain flight?',
      answer:
        'A sightseeing flight of about one hour from Kathmandu, early in the morning, along the Himalaya to view Mount Everest and back to Kathmandu without landing. Every passenger gets a window seat. If weather cancels it, the airline moves you to another morning or refunds you, so book it early in your stay.',
    },
    {
      question: 'How do I pay from abroad?',
      answer:
        'Send us your dates on WhatsApp. We confirm the fare for your passport and send payment options before the ticket is issued; tickets are usually issued within minutes of payment through our IATA-accredited ticketing partners.',
    },
  ],
};

export const TREKKER_FLIGHTS: LandingMeta = {
  path: '/nepal-trekking-flights',
  title: 'Nepal Trekking Flights: Lukla, Jomsom, Pokhara in USD | Nepal Flight Hub',
  description:
    'Lukla flight booking and Nepal trekking flights for visitors from the US, UK, Australia and Europe. Fares in USD with GBP, EUR and AUD estimates, baggage and delay tips.',
  h1: 'Nepal trekking flights for visitors from the US, UK, Australia and Europe',
  breadcrumb: 'Nepal trekking flights',
  offers: VISITOR_USD_OFFERS,
  faqs: [
    {
      question: 'How much is a Lukla flight for a foreigner?',
      answer: `Our desk range for a one-way Lukla flight on a foreign passport is about US$195 to US$230 (checked ${FARES_CHECKED_ON}), roughly £145 to £170, €180 to €210 or A$295 to A$345. The airline charges in US dollars; your bank converts it. We confirm the exact fare before you pay.`,
    },
    {
      question: 'Should I book my Lukla flight before I arrive in Nepal?',
      answer:
        'Yes in October, November, March and April, when morning seats sell out. Send us your trek dates and we book the flight and tell you whether it leaves from Kathmandu or Ramechhap. Outside the peak months a few days ahead is usually enough.',
    },
    {
      question: 'How many buffer days do I need for a Lukla flight?',
      answer:
        'Plan at least 1 to 2 spare days between flying out of Lukla and your international flight home. Cloud and wind can stop flights for a day or more, especially in spring and winter.',
    },
    {
      question: 'Does my travel insurance cover Nepal domestic flights?',
      answer:
        'Check your policy. Many trekking policies cover scheduled domestic flights and helicopter rescue up to a set altitude, but some exclude airlines on the EU Air Safety List, which includes Nepali airlines. Ask your insurer in writing before you travel.',
    },
    {
      question: 'Can I pay in pounds, euros or Australian dollars?',
      answer:
        'Fares for foreign passports are in US dollars. You can pay by Visa or Mastercard and your bank converts the amount; the GBP, EUR and AUD figures on this page are rough estimates only.',
    },
  ],
};

export const INDIA_DOMESTIC: LandingMeta = {
  path: '/nepal-domestic-flights-for-indians',
  title: 'Nepal Domestic Flights for Indians: Nepali Fare in INR | Nepal Flight Hub',
  description:
    'Indian citizens pay the Nepali fare on Nepal domestic flights, not the dollar fare. Pokhara, Lumbini, Janakpur, Jomsom (Muktinath) and Everest flight prices in INR.',
  h1: 'Nepal domestic flights for Indian citizens',
  breadcrumb: 'Nepal flights for Indian citizens',
  offers: [
    { name: 'Kathmandu to Pokhara flight (Nepali/Indian fare, one-way)', low: 5515, high: 8605, currency: 'NPR' },
    { name: 'Kathmandu to Bhairahawa (Lumbini) flight (Nepali/Indian fare, one-way)', low: 7006, high: 11016, currency: 'NPR' },
    { name: 'Kathmandu to Janakpur flight (Nepali/Indian fare, one-way)', low: 4565, high: 7070, currency: 'NPR' },
  ],
  faqs: [
    {
      question: 'Do Indian citizens pay the dollar fare on Nepal domestic flights?',
      answer:
        'No. Nepali airlines sell a "Nepali/Indian" fare in Nepali rupees for citizens of Nepal and India, which is much lower than the US dollar fare for other foreigners. OCI card holders pay the foreigner (USD) fare.',
    },
    {
      question: 'Which ID do Indian citizens need for a domestic flight in Nepal?',
      answer:
        'Carry an Indian passport or Election Commission voter ID card that proves Indian citizenship; children carry their own ID. Tell us which ID you have when you book and we check that the airline accepts it.',
    },
    {
      question: 'How do I fly to Muktinath?',
      answer:
        'Fly Kathmandu to Pokhara, then Pokhara to Jomsom on an early-morning flight, then go by road or on foot to Muktinath. Jomsom flights often stop for wind after mid-morning, so keep a spare day.',
    },
    {
      question: 'How are prices shown in rupees?',
      answer:
        'Airlines charge in Nepali rupees (NPR). The Indian rupee is pegged at 1 INR = 1.6 NPR, so the INR figures on this page are NPR divided by 1.6. We confirm the final NPR fare before you pay.',
    },
  ],
};

export const VISITOR_DOMESTIC_ZH: LandingMeta = {
  path: VISITOR_ZH,
  lang: 'zh-Hans',
  homeLabel: '首页',
  title: '尼泊尔国内航班预订：卢卡拉、博卡拉、珠峰观光航班 | Nepal Flight Hub',
  description:
    '即将抵达尼泊尔？向真人客服在线预订尼泊尔国内机票：博卡拉、卢卡拉、久姆索姆、奇特旺、蓝毗尼和珠峰观光航班。外国护照美元票价，行李与延误提示。',
  h1: '尼泊尔国内航班预订（游客）',
  breadcrumb: '尼泊尔国内航班',
  alternates: VISITOR_ALTERNATES,
  offers: VISITOR_USD_OFFERS,
  faqs: [
    {
      question: '中国游客乘坐尼泊尔国内航班需要支付美元票价吗？',
      answer: '是的。除尼泊尔和印度公民外，持外国护照（包括中国护照）的旅客支付美元票价。我们会按您的护照报出准确票价。',
    },
    {
      question: '抵达加德满都当天可以转乘国内航班吗？',
      answer:
        '可以，但时间要充足。国际和国内机票是分开的：您需要取行李、过海关，再步行几分钟到国内航站楼重新值机。建议预留 3 至 4 小时，或改订第二天早上的航班。',
    },
    {
      question: '卢卡拉航班的行李限额是多少？',
      answer: '卢卡拉和久姆索姆航线使用小型飞机，托运加手提合计约 15 公斤。多余行李可以寄存在加德满都的酒店。',
    },
    {
      question: '卢卡拉航班从哪里起飞？',
      answer:
        '旺季（约 10–11 月和 3–5 月）大多数卢卡拉航班改从拉梅查普（曼塔利）机场起飞，距加德满都约 4–5 小时车程，通常需要凌晨出发。预订时我们会确认起飞机场。',
    },
    {
      question: '如何付款？',
      answer: '通过 WhatsApp 发送您的日期，我们确认票价后发送付款方式（可用 Visa 或 Mastercard），付款后通常几分钟内由我们的授权出票合作方出票。',
    },
  ],
};

export const VISITOR_DOMESTIC_FR: LandingMeta = {
  path: VISITOR_FR,
  lang: 'fr',
  homeLabel: 'Accueil',
  title: 'Vols intérieurs au Népal : réserver Lukla, Pokhara | Nepal Flight Hub',
  description:
    'Réservez vos vols intérieurs au Népal avec un agent : Pokhara, Lukla, Jomsom, Chitwan et vol de l’Everest. Tarifs passeport étranger en USD et en euros, bagages, retards.',
  h1: 'Réserver vos vols intérieurs au Népal',
  breadcrumb: 'Vols intérieurs au Népal',
  alternates: VISITOR_ALTERNATES,
  offers: VISITOR_USD_OFFERS,
  faqs: [
    {
      question: 'Les étrangers paient-ils plus cher les vols intérieurs au Népal ?',
      answer: 'Oui. Les passeports étrangers (dont français, belges et suisses) paient un tarif en dollars US, plus élevé que le tarif en roupies des citoyens népalais et indiens. Nous vous donnons le tarif exact pour votre passeport.',
    },
    {
      question: 'Puis-je prendre un vol intérieur le jour de mon arrivée à Katmandou ?',
      answer: 'Oui, si le délai est suffisant. Vos bagages ne sont pas transférés : récupérez-les, passez la douane et réenregistrez-vous au terminal intérieur. Prévoyez 3 à 4 heures, ou volez le lendemain matin.',
    },
    {
      question: 'Combien de bagages pour Lukla ?',
      answer: 'Environ 15 kg au total (soute et cabine) sur les vols Lukla et Jomsom. Le surplus peut rester à votre hôtel de Katmandou.',
    },
    {
      question: 'Que se passe-t-il si mon vol pour Lukla est annulé ?',
      answer: 'La météo annule souvent les vols de montagne. Vous êtes replacé sur le vol suivant, en général le lendemain matin. Gardez 1 à 2 jours de marge avant votre vol international.',
    },
    {
      question: 'Comment payer depuis la France ou l’Europe ?',
      answer: 'Par carte Visa ou Mastercard ; le tarif est en dollars US et votre banque fait la conversion. Nous confirmons le montant avant paiement et le billet est généralement émis en quelques minutes par notre partenaire de billetterie agréé.',
    },
  ],
};

export const VISITOR_DOMESTIC_NL: LandingMeta = {
  path: VISITOR_NL,
  lang: 'nl',
  homeLabel: 'Home',
  title: 'Binnenlandse vluchten Nepal boeken: Lukla, Pokhara | Nepal Flight Hub',
  description:
    'Boek binnenlandse vluchten in Nepal via een agent: Pokhara, Lukla, Jomsom, Chitwan en de Everest-rondvlucht. Tarieven in USD en euro, bagage en vertragingstips.',
  h1: 'Binnenlandse vluchten in Nepal boeken',
  breadcrumb: 'Binnenlandse vluchten Nepal',
  alternates: VISITOR_ALTERNATES,
  offers: VISITOR_USD_OFFERS,
  faqs: [
    {
      question: 'Betalen buitenlanders meer voor binnenlandse vluchten in Nepal?',
      answer: 'Ja. Buitenlandse paspoorten (ook Nederlandse en Belgische) betalen een tarief in Amerikaanse dollars, hoger dan het roepietarief voor Nepalese en Indiase burgers. Wij geven u het juiste tarief voor uw paspoort.',
    },
    {
      question: 'Kan ik op mijn aankomstdag in Kathmandu doorvliegen?',
      answer: 'Ja, als er genoeg tijd is. Uw bagage gaat niet automatisch door: haal hem op, ga door de douane en check opnieuw in bij de binnenlandse terminal. Houd 3 tot 4 uur aan, of vlieg de volgende ochtend.',
    },
    {
      question: 'Hoeveel bagage mag mee naar Lukla?',
      answer: 'Ongeveer 15 kg in totaal (ruimbagage en handbagage) op vluchten naar Lukla en Jomsom. De rest kunt u bij uw hotel in Kathmandu laten.',
    },
    {
      question: 'Wat als mijn vlucht naar Lukla wordt geannuleerd?',
      answer: 'Bergweer annuleert vaak vluchten. U gaat mee met de volgende vlucht, meestal de volgende ochtend. Plan 1 à 2 reservedagen vóór uw internationale vlucht.',
    },
    {
      question: 'Hoe betaal ik vanuit Nederland of België?',
      answer: 'Met Visa of Mastercard; het tarief is in dollars en uw bank rekent om. Wij bevestigen het bedrag vóór betaling en het ticket wordt meestal binnen enkele minuten uitgegeven door onze erkende ticketpartner.',
    },
  ],
};

export const PERSONAL_AGENT_PAGE: LandingMeta = {
  path: '/personal-travel-agent-nepal',
  title: 'Personal Travel Agent in Nepal for VIP & Business Trips | Nepal Flight Hub',
  description:
    'One personal travel agent in Nepal who books and manages all your flights: domestic and international, rebooking when weather cancels, refunds handled for you.',
  h1: 'Your personal travel agent in Nepal',
  breadcrumb: 'Personal travel agent',
  faqs: [
    {
      question: 'How is a personal agent different from booking online?',
      answer:
        'You deal with one person who knows your whole trip. They choose flights that fit your arrival and plans, check the fare for your passport, and when an airline delays or cancels, they rebook you instead of leaving you to queue at the counter.',
    },
    {
      question: 'What happens if my Lukla or Jomsom flight is cancelled?',
      answer:
        'Your agent moves you to the next available flight and tells you the options: wait for the next morning, travel by road where possible, or a helicopter seat at extra cost where one is available. You decide; we arrange it.',
    },
    {
      question: 'Who handles refunds and changes?',
      answer:
        'Changes and refunds follow the airline’s fare rules and the ticket-issuing provider’s policy. We tell you the fees and deductions before you pay, make the request for you and keep you updated on WhatsApp. Refund timing depends on the airline, the payment provider and the ticketing partner.',
    },
    {
      question: 'Do you book for companies, groups and families?',
      answer:
        'Yes. Send the traveller list and dates and we quote the whole trip on one invoice, with domestic and international flights together.',
    },
    {
      question: 'Is there a service fee?',
      answer: 'Nepal Flight Hub may charge a service fee for consultation, itinerary preparation and booking coordination. The airfare, any service fee and third-party charges are shown on your quote before you pay, together with who receives each payment.',
    },
  ],
};

export const LANDING_PAGES: LandingMeta[] = [
  VISITOR_DOMESTIC_FR,
  VISITOR_DOMESTIC_NL,
  PERSONAL_AGENT_PAGE,
  TREKKER_FLIGHTS,
  INDIA_DOMESTIC,
  VISITOR_DOMESTIC_ZH,
  AUSTRALIA_HUB,
  STUDENT_AUSTRALIA,
  PAY_FROM_AUSTRALIA,
  FARE_REQUEST_PAGE,
  VISITOR_DOMESTIC,
];

export function getLandingPage(path: string): LandingMeta | undefined {
  return LANDING_PAGES.find((p) => p.path === path);
}
