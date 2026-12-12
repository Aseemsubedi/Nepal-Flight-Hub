import { COMPANY } from '../config/siteConfig';
import { SAME_AS_PROFILES } from '../config/siteConfig';
import {
  BRAND,
  FAQ_ITEMS,
  FEATURED_TREKS,
  HOW_IT_WORKS_STEPS,
  VACATION_PACKAGES,
} from '../data/travelData';

const SITE_URL = `https://${BRAND.domain}`;

function extractNumericPrice(raw: string): string | undefined {
  const digits = raw.replace(/[^\d.]/g, '');
  return digits ? digits : undefined;
}

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildOrganizationNode() {
  return {
    '@type': ['TravelAgency', 'LocalBusiness'],
    '@id': ORG_ID,
    name: BRAND.name,
    legalName: BRAND.legalOperator,
    taxID: COMPANY.panVat,
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'Company registration (Nepal)', value: COMPANY.registrationNo },
      { '@type': 'PropertyValue', propertyID: 'PAN (Nepal)', value: COMPANY.panVat },
    ],
    slogan: BRAND.tagline,
    alternateName: ['Nepal Flight Hub Nepal', 'Nepal Flight Hub Kushma Parbat'],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/favicon.svg`,
    },
    image: `${SITE_URL}/images/hero-bg.webp`,
    description:
      'Nepal Flight Hub (nepalflighthub.com) is a full-service travel agency in Kushma 05, Parbat, Nepal offering 24/7 domestic & international flight ticketing, Australia/Japan/UK/USA/Schengen visa assistance, custom holiday packages, Nepal treks, and airline web check-in.',
    telephone: '+977-9857619999',
    email: BRAND.email,
    priceRange: '$$',
    currenciesAccepted: 'NPR, USD, AUD',
    paymentAccepted:
      'Cash, Bank Transfer, ConnectIPS, eSewa, Khalti, Wise, International Remittance, Visa, Mastercard',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kushma 05',
      addressLocality: 'Kushma',
      addressRegion: 'Parbat, Gandaki Province',
      addressCountry: 'NP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.2194,
      longitude: 83.6797,
    },
    areaServed: [
      { '@type': 'Country', name: 'Nepal' },
      { '@type': 'AdministrativeArea', name: 'Parbat District, Gandaki Province' },
      { '@type': 'City', name: 'Kushma' },
      { '@type': 'City', name: 'Pokhara' },
      { '@type': 'City', name: 'Kathmandu' },
      { '@type': 'Country', name: 'Australia' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    ...(SAME_AS_PROFILES.length > 0 ? { sameAs: SAME_AS_PROFILES } : {}),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+977-9857619999',
        contactType: 'reservations and visa assistance',
        areaServed: 'NP',
        availableLanguage: ['English', 'Nepali', 'Hindi'],
        contactOption: 'TollFree',
      },
    ],
    knowsAbout: [
      'Domestic Flights in Nepal',
      'International Airfare from Kathmandu and Pokhara',
      'Student Extra-Baggage Fares (Australia, Japan, UK, USA, Canada)',
      'Visa Assistance & Documentation',
      'Nepal Trekking Packages (Parbat & Annapurna Region)',
      'Online Airline Web Check-In',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Nepal Flight Hub Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Nepal Domestic & International Flight Booking',
            description:
              '24/7 live airfare search and ticketing across 18 Nepal domestic sectors and worldwide international routes.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Visa Assistance & Travel Documentation',
            description:
              'End-to-end Tourist, Visitor, Student, and Transit visa file review, embassy appointments, and travel insurance.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Holiday Tours & Nepal Treks',
            description:
              'Fixed-departure and tailor-made Nepal treks and international vacation packages with custom itineraries.',
          },
        },
      ],
    },
  };
}

export function buildWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: `${BRAND.name} (${BRAND.domain})`,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

export function buildGlobalEntityNodes() {
  return [buildOrganizationNode(), buildWebsiteNode()];
}

export function buildStructuredDataGraph() {
  const orgId = ORG_ID;
  const websiteId = WEBSITE_ID;
  const webpageId = `${SITE_URL}/#webpage`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(),
      buildWebsiteNode(),
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: `${SITE_URL}/`,
        name: 'Nepal Flight Hub | Nepal Domestic & International Flights',
        description:
          "Nepal's 24/7 flight booking agency in Kushma, Parbat. Book Buddha, Yeti & Shree domestic flights, 40kg student international airfares, airline check-in & visas. +977 9857619999.",
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        breadcrumb: { '@id': `${SITE_URL}/#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/images/hero-bg.webp`,
        },
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Flights & Visa Assistance',
            item: `${SITE_URL}/#hero-booking`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Vacations & Featured Treks in Nepal',
            item: `${SITE_URL}/#vacations`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Airline Web Check-In',
            item: `${SITE_URL}/#self-checkin`,
          },
        ],
      },
      {
        '@type': 'HowTo',
        '@id': `${SITE_URL}/#booking-howto`,
        name: 'How Booking Flights, Visas & Tours with Nepal Flight Hub Works',
        description:
          'Simple 4-step process to book Nepal domestic or international flights, visa support, custom holiday itineraries, and treks.',
        step: HOW_IT_WORKS_STEPS.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.title,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq-schema`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#vacation-packages`,
        name: 'Popular Vacation Packages by Nepal Flight Hub',
        numberOfItems: VACATION_PACKAGES.length,
        itemListElement: VACATION_PACKAGES.map((pkg, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'TouristTrip',
            name: pkg.title,
            description: pkg.highlights.join(' '),
            image: `${SITE_URL}${pkg.image}`,
            provider: { '@id': orgId },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'NPR',
              price: extractNumericPrice(pkg.priceNpr),
              availability: 'https://schema.org/InStock',
              url: `${SITE_URL}/#vacations`,
            },
          },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#nepal-treks-list`,
        name: 'Featured Treks in Nepal — Parbat & Annapurna Region',
        numberOfItems: FEATURED_TREKS.length,
        itemListElement: FEATURED_TREKS.map((trek, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'TouristTrip',
            name: `${trek.title} (${trek.days})`,
            description: `${trek.subtitle} · ${trek.difficulty} · ${trek.elevation}. ${trek.highlights.join(' ')}`,
            image: `${SITE_URL}${trek.image}`,
            touristType: 'Trekker',
            provider: { '@id': orgId },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'USD',
              price: extractNumericPrice(trek.price),
              availability: 'https://schema.org/InStock',
              url: `${SITE_URL}/#nepal-treks`,
            },
          },
        })),
      },
    ],
  };
}

export function buildStructuredDataJson(): string {
  return JSON.stringify(buildStructuredDataGraph()).replace(/</g, '\\u003c');
}
