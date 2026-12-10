export type CheckInRegion =
  | 'Nepal Domestic'
  | 'India'
  | 'Gulf & Middle East'
  | 'Asia Pacific & Japan'
  | 'Australia'
  | 'Europe & UK'
  | 'Americas & Africa';

export interface CheckInAirline {
  code: string;
  name: string;
  domain: string;
  url: string;
  region: CheckInRegion;
  featured?: boolean;
}

export const CHECKIN_REGIONS: CheckInRegion[] = [
  'Nepal Domestic',
  'India',
  'Gulf & Middle East',
  'Asia Pacific & Japan',
  'Australia',
  'Europe & UK',
  'Americas & Africa',
];

export const CHECKIN_AIRLINES: CheckInAirline[] = [
  // Nepal Domestic & Flag Carriers
  { code: 'U4', name: 'Buddha Air', domain: 'buddhaair.com', url: 'https://www.buddhaair.com/ticket-status', region: 'Nepal Domestic', featured: true },
  { code: 'YT', name: 'Yeti Airlines', domain: 'yetiairlines.com', url: 'https://yetiairlines.com/flight-status', region: 'Nepal Domestic', featured: true },
  { code: 'N9', name: 'Shree Airlines', domain: 'shreeairlines.com', url: 'https://www.shreeairlines.com/ticketstatus', region: 'Nepal Domestic' },
  { code: 'S1', name: 'Saurya Airlines', domain: 'sauryaairlines.com', url: 'https://www.sauryaairlines.com/', region: 'Nepal Domestic' },
  { code: 'TB', name: 'Tara Air', domain: 'taraair.com', url: 'https://www.taraair.com/', region: 'Nepal Domestic' },
  { code: 'RA', name: 'Nepal Airlines', domain: 'nepalairlines.com.np', url: 'https://www.nepalairlines.com.np/', region: 'Nepal Domestic', featured: true },
  { code: 'H9', name: 'Himalaya Airlines', domain: 'himalaya-airlines.com', url: 'https://www.himalaya-airlines.com/', region: 'Nepal Domestic', featured: true },

  // India
  { code: '6E', name: 'IndiGo', domain: 'goindigo.in', url: 'https://www.goindigo.in/web-check-in.html', region: 'India', featured: true },
  { code: 'AI', name: 'Air India', domain: 'airindia.com', url: 'https://www.airindia.com/in/en/manage/web-checkin.html', region: 'India', featured: true },
  { code: 'IX', name: 'Air India Express', domain: 'airindiaexpress.com', url: 'https://www.airindiaexpress.com/checkin-home', region: 'India' },
  { code: 'SG', name: 'SpiceJet', domain: 'spicejet.com', url: 'https://www.spicejet.com/WebCheckIn.aspx', region: 'India' },
  { code: 'QP', name: 'Akasa Air', domain: 'akasaair.com', url: 'https://www.akasaair.com/check-in/web-check-in', region: 'India' },

  // Gulf & Middle East
  { code: 'QR', name: 'Qatar Airways', domain: 'qatarairways.com', url: 'https://www.qatarairways.com/en-us/services-checking-in.html', region: 'Gulf & Middle East', featured: true },
  { code: 'EK', name: 'Emirates', domain: 'emirates.com', url: 'https://www.emirates.com/english/manage-booking/online-check-in/', region: 'Gulf & Middle East', featured: true },
  { code: 'FZ', name: 'Flydubai', domain: 'flydubai.com', url: 'https://www.flydubai.com/en/flying-with-us/check-in/online-check-in/', region: 'Gulf & Middle East', featured: true },
  { code: 'G9', name: 'Air Arabia', domain: 'airarabia.com', url: 'https://www.airarabia.com/en/check-in', region: 'Gulf & Middle East', featured: true },
  { code: 'EY', name: 'Etihad Airways', domain: 'etihad.com', url: 'https://www.etihad.com/en-us/manage/check-in', region: 'Gulf & Middle East' },
  { code: 'J9', name: 'Jazeera Airways', domain: 'jazeeraairways.com', url: 'https://www.jazeeraairways.com/', region: 'Gulf & Middle East' },
  { code: 'KU', name: 'Kuwait Airways', domain: 'kuwaitairways.com', url: 'https://www.kuwaitairways.com/', region: 'Gulf & Middle East' },
  { code: 'WY', name: 'Oman Air', domain: 'omanair.com', url: 'https://www.omanair.com/', region: 'Gulf & Middle East' },
  { code: 'GF', name: 'Gulf Air', domain: 'gulfair.com', url: 'https://www.gulfair.com/', region: 'Gulf & Middle East' },
  { code: 'SV', name: 'Saudia', domain: 'saudia.com', url: 'https://www.saudia.com/', region: 'Gulf & Middle East' },
  { code: 'RJ', name: 'Royal Jordanian', domain: 'rj.com', url: 'https://www.rj.com/', region: 'Gulf & Middle East' },
  { code: 'ME', name: 'Middle East Airlines', domain: 'mea.com.lb', url: 'https://www.mea.com.lb/', region: 'Gulf & Middle East' },

  // Asia Pacific & Japan
  { code: 'SQ', name: 'Singapore Airlines', domain: 'singaporeair.com', url: 'https://www.singaporeair.com/en_UK/sg/travel-info/check-in/online-mobile-checkin/', region: 'Asia Pacific & Japan', featured: true },
  { code: 'TG', name: 'Thai Airways', domain: 'thaiairways.com', url: 'https://www.thaiairways.com/', region: 'Asia Pacific & Japan', featured: true },
  { code: 'NH', name: 'ANA All Nippon Airways', domain: 'ana.co.jp', url: 'https://www.ana.co.jp/en/jp/international/prepare/checkin/', region: 'Asia Pacific & Japan' },
  { code: 'JL', name: 'Japan Airlines', domain: 'jal.co.jp', url: 'https://www.jal.co.jp/jp/en/inter/boarding/qui/', region: 'Asia Pacific & Japan' },
  { code: 'MH', name: 'Malaysia Airlines', domain: 'malaysiaairlines.com', url: 'https://www.malaysiaairlines.com/us/en/travel-info/check-in.html', region: 'Asia Pacific & Japan' },
  { code: 'OD', name: 'Batik Air Malaysia', domain: 'batikair.com.my', url: 'https://www.batikair.com.my/', region: 'Asia Pacific & Japan' },
  { code: 'CX', name: 'Cathay Pacific', domain: 'cathaypacific.com', url: 'https://www.cathaypacific.com/cx/en_US/faqs/check-in.html', region: 'Asia Pacific & Japan' },
  { code: 'KE', name: 'Korean Air', domain: 'koreanair.com', url: 'https://www.koreanair.com/', region: 'Asia Pacific & Japan' },
  { code: 'OZ', name: 'Asiana Airlines', domain: 'flyasiana.com', url: 'https://flyasiana.com/', region: 'Asia Pacific & Japan' },
  { code: 'AK', name: 'AirAsia', domain: 'airasia.com', url: 'https://www.airasia.com/', region: 'Asia Pacific & Japan' },
  { code: 'TR', name: 'Scoot', domain: 'flyscoot.com', url: 'https://www.flyscoot.com/', region: 'Asia Pacific & Japan' },
  { code: 'BG', name: 'Biman Bangladesh', domain: 'biman-airlines.com', url: 'https://www.biman-airlines.com/', region: 'Asia Pacific & Japan' },
  { code: 'KB', name: 'Druk Air', domain: 'drukair.com.bt', url: 'https://www.drukair.com.bt/', region: 'Asia Pacific & Japan' },
  { code: 'UL', name: 'SriLankan Airlines', domain: 'srilankan.com', url: 'https://www.srilankan.com/', region: 'Asia Pacific & Japan' },
  { code: 'CA', name: 'Air China', domain: 'airchina.com', url: 'https://www.airchina.com/', region: 'Asia Pacific & Japan' },
  { code: 'MU', name: 'China Eastern', domain: 'ceair.com', url: 'https://www.ceair.com/', region: 'Asia Pacific & Japan' },
  { code: 'CZ', name: 'China Southern', domain: 'csair.com', url: 'https://www.csair.com/', region: 'Asia Pacific & Japan' },
  { code: 'BR', name: 'EVA Air', domain: 'evaair.com', url: 'https://www.evaair.com/', region: 'Asia Pacific & Japan' },
  { code: 'CI', name: 'China Airlines', domain: 'china-airlines.com', url: 'https://www.china-airlines.com/', region: 'Asia Pacific & Japan' },
  { code: 'VN', name: 'Vietnam Airlines', domain: 'vietnamairlines.com', url: 'https://www.vietnamairlines.com/', region: 'Asia Pacific & Japan' },
  { code: 'VJ', name: 'VietJet Air', domain: 'vietjetair.com', url: 'https://www.vietjetair.com/', region: 'Asia Pacific & Japan' },
  { code: 'PR', name: 'Philippine Airlines', domain: 'philippineairlines.com', url: 'https://www.philippineairlines.com/', region: 'Asia Pacific & Japan' },
  { code: '5J', name: 'Cebu Pacific', domain: 'cebupacificair.com', url: 'https://www.cebupacificair.com/', region: 'Asia Pacific & Japan' },
  { code: 'GA', name: 'Garuda Indonesia', domain: 'garuda-indonesia.com', url: 'https://www.garuda-indonesia.com/', region: 'Asia Pacific & Japan' },
  { code: 'KC', name: 'Air Astana', domain: 'airastana.com', url: 'https://www.airastana.com/', region: 'Asia Pacific & Japan' },

  // Australia & New Zealand
  { code: 'QF', name: 'Qantas', domain: 'qantas.com', url: 'https://www.qantas.com/au/en/travel-info/check-in.html', region: 'Australia' },
  { code: 'VA', name: 'Virgin Australia', domain: 'virginaustralia.com', url: 'https://www.virginaustralia.com/au/en/travel-info/at-the-airport/check-in/', region: 'Australia' },
  { code: 'JQ', name: 'Jetstar', domain: 'jetstar.com', url: 'https://www.jetstar.com/au/en/help/articles/web-check-in', region: 'Australia' },
  { code: 'NZ', name: 'Air New Zealand', domain: 'airnewzealand.com', url: 'https://www.airnewzealand.com/online-check-in', region: 'Australia' },
  { code: 'FJ', name: 'Fiji Airways', domain: 'fijiairways.com', url: 'https://www.fijiairways.com/', region: 'Australia' },

  // Europe & UK
  { code: 'TK', name: 'Turkish Airlines', domain: 'turkishairlines.com', url: 'https://www.turkishairlines.com/en-int/any-questions/check-in', region: 'Europe & UK' },
  { code: 'BA', name: 'British Airways', domain: 'britishairways.com', url: 'https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb', region: 'Europe & UK' },
  { code: 'LH', name: 'Lufthansa', domain: 'lufthansa.com', url: 'https://www.lufthansa.com/us/en/all-check-in', region: 'Europe & UK' },
  { code: 'AF', name: 'Air France', domain: 'airfrance.com', url: 'https://www.airfrance.com/', region: 'Europe & UK' },
  { code: 'KL', name: 'KLM Royal Dutch', domain: 'klm.com', url: 'https://www.klm.com/', region: 'Europe & UK' },
  { code: 'LX', name: 'Swiss International', domain: 'swiss.com', url: 'https://www.swiss.com/', region: 'Europe & UK' },
  { code: 'OS', name: 'Austrian Airlines', domain: 'austrian.com', url: 'https://www.austrian.com/', region: 'Europe & UK' },
  { code: 'SN', name: 'Brussels Airlines', domain: 'brusselsairlines.com', url: 'https://www.brusselsairlines.com/', region: 'Europe & UK' },
  { code: 'AY', name: 'Finnair', domain: 'finnair.com', url: 'https://www.finnair.com/', region: 'Europe & UK' },
  { code: 'IB', name: 'Iberia', domain: 'iberia.com', url: 'https://www.iberia.com/', region: 'Europe & UK' },
  { code: 'AZ', name: 'ITA Airways', domain: 'ita-airways.com', url: 'https://www.ita-airways.com/', region: 'Europe & UK' },
  { code: 'TP', name: 'TAP Air Portugal', domain: 'flytap.com', url: 'https://www.flytap.com/', region: 'Europe & UK' },
  { code: 'SK', name: 'SAS Scandinavian', domain: 'flysas.com', url: 'https://www.flysas.com/', region: 'Europe & UK' },
  { code: 'EI', name: 'Aer Lingus', domain: 'aerlingus.com', url: 'https://www.aerlingus.com/', region: 'Europe & UK' },
  { code: 'VS', name: 'Virgin Atlantic', domain: 'virginatlantic.com', url: 'https://www.virginatlantic.com/', region: 'Europe & UK' },
  { code: 'LO', name: 'LOT Polish Airlines', domain: 'lot.com', url: 'https://www.lot.com/', region: 'Europe & UK' },
  { code: 'A3', name: 'Aegean Airlines', domain: 'aegeanair.com', url: 'https://en.aegeanair.com/', region: 'Europe & UK' },
  { code: 'FR', name: 'Ryanair', domain: 'ryanair.com', url: 'https://www.ryanair.com/', region: 'Europe & UK' },
  { code: 'VY', name: 'Vueling', domain: 'vueling.com', url: 'https://www.vueling.com/', region: 'Europe & UK' },
  { code: 'W6', name: 'Wizz Air', domain: 'wizzair.com', url: 'https://wizzair.com/', region: 'Europe & UK' },
  { code: 'PC', name: 'Pegasus Airlines', domain: 'flypgs.com', url: 'https://www.flypgs.com/', region: 'Europe & UK' },
  { code: 'DY', name: 'Norwegian', domain: 'norwegian.com', url: 'https://www.norwegian.com/', region: 'Europe & UK' },
  { code: 'EW', name: 'Eurowings', domain: 'eurowings.com', url: 'https://www.eurowings.com/', region: 'Europe & UK' },

  // Americas & Africa
  { code: 'UA', name: 'United Airlines', domain: 'united.com', url: 'https://www.united.com/en/us/checkin', region: 'Americas & Africa' },
  { code: 'AA', name: 'American Airlines', domain: 'aa.com', url: 'https://www.aa.com/i18n/travel-info/check-in-and-arrival.jsp', region: 'Americas & Africa' },
  { code: 'DL', name: 'Delta Air Lines', domain: 'delta.com', url: 'https://www.delta.com/us/en/check-in-security/overview', region: 'Americas & Africa' },
  { code: 'AC', name: 'Air Canada', domain: 'aircanada.com', url: 'https://www.aircanada.com/ca/en/aco/home/fly/at-the-airport/check-in.html', region: 'Americas & Africa' },
  { code: 'WS', name: 'WestJet', domain: 'westjet.com', url: 'https://www.westjet.com/', region: 'Americas & Africa' },
  { code: 'B6', name: 'JetBlue', domain: 'jetblue.com', url: 'https://www.jetblue.com/', region: 'Americas & Africa' },
  { code: 'AS', name: 'Alaska Airlines', domain: 'alaskaair.com', url: 'https://www.alaskaair.com/', region: 'Americas & Africa' },
  { code: 'ET', name: 'Ethiopian Airlines', domain: 'ethiopianairlines.com', url: 'https://www.ethiopianairlines.com/', region: 'Americas & Africa' },
  { code: 'KQ', name: 'Kenya Airways', domain: 'kenya-airways.com', url: 'https://www.kenya-airways.com/', region: 'Americas & Africa' },
  { code: 'MS', name: 'EGYPTAIR', domain: 'egyptair.com', url: 'https://www.egyptair.com/', region: 'Americas & Africa' },
  { code: 'AT', name: 'Royal Air Maroc', domain: 'royalairmaroc.com', url: 'https://www.royalairmaroc.com/', region: 'Americas & Africa' },
  { code: 'MK', name: 'Air Mauritius', domain: 'airmauritius.com', url: 'https://www.airmauritius.com/', region: 'Americas & Africa' },
];

export const CHECKIN_WINDOWS = [
  {
    type: 'Nepal Domestic Flights (Buddha, Yeti, Shree)',
    opens: '24 hours before',
    closes: '60 minutes before (bag drop at counter)',
  },
  {
    type: 'India & Regional Carriers (IndiGo, Air India, SpiceJet)',
    opens: '48 hours before',
    closes: '60 minutes before departure',
  },
  {
    type: 'International Full-Service (Qatar, Emirates, ANA, Qantas)',
    opens: '24 to 48 hours before',
    closes: '90 minutes to 3 hours before',
  },
  {
    type: 'Multi-Airline / Student Baggage Check',
    opens: '24 hours before (first carrier)',
    closes: 'Reach airport 3.5+ hours early',
  },
];
