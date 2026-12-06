import { BRAND } from '../data/travelData';
import {
  AIRLINE_CHECKIN_SEO_PAGES,
  FLIGHT_ROUTE_SEO_PAGES,
  getAirlineCheckinBySlug,
  getFlightRouteBySlug,
  isIndexableCheckinAirline,
} from '../data/seoRoutes';
import {
  TREK_SEO_PAGES,
  VACATION_SEO_PAGES,
  VISA_ASSISTANCE_SEO_PAGES,
  getTrekBySlug,
  getVacationBySlug,
  getVisaBySlug,
} from '../data/seoServices';
import { TRAVEL_GUIDES, getGuideBySlug } from '../data/guidesData';
import { buildGlobalEntityNodes, buildStructuredDataGraph } from './structuredData';

const SITE_URL = `https://${BRAND.domain}`;
const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, follow';

export interface PageMetaInfo {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  jsonLd: string;
}

function serializeJson(data: unknown): string {
  if (
    typeof data === 'object' &&
    data !== null &&
    '@graph' in data &&
    Array.isArray((data as { '@graph': unknown[] })['@graph'])
  ) {
    const graph = (data as { '@graph': unknown[] })['@graph'];
    const hasOrg = graph.some(
      (node) =>
        typeof node === 'object' &&
        node !== null &&
        '@id' in node &&
        (node as { '@id'?: string })['@id'] === `${SITE_URL}/#organization`,
    );
    if (!hasOrg) {
      return JSON.stringify({
        ...(data as Record<string, unknown>),
        '@graph': [...buildGlobalEntityNodes(), ...graph],
      }).replace(/</g, '\\u003c');
    }
  }
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function extractNumericPrice(raw: string): string | undefined {
  const digits = raw.replace(/[^\d.]/g, '');
  return digits ? digits : undefined;
}

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split(/[?#]/)[0] || '/';
  if (withoutQuery === '/') return '/';
  return withoutQuery.replace(/\/+$/, '') || '/';
}

export function getAllPrerenderPaths(): string[] {
  return [
    '/',
    '/flights',
    '/visa-assistance',
    '/treks',
    '/vacations',
    '/guides',
    '/web-check-in',
    '/contact',
    '/terms-and-conditions',
    ...FLIGHT_ROUTE_SEO_PAGES.map((r) => `/flights/${r.slug}`),
    ...VISA_ASSISTANCE_SEO_PAGES.map((v) => `/visa-assistance/${v.slug}`),
    ...TREK_SEO_PAGES.map((t) => `/treks/${t.slug}`),
    ...VACATION_SEO_PAGES.map((p) => `/vacations/${p.slug}`),
    ...TRAVEL_GUIDES.map((g) => `/guides/${g.slug}`),
    ...AIRLINE_CHECKIN_SEO_PAGES.map((a) => `/web-check-in/${a.slug}`),
  ];
}

export function getSitemapPaths(): string[] {
  return [
    '/',
    '/flights',
    '/visa-assistance',
    '/treks',
    '/vacations',
    '/guides',
    '/web-check-in',
    '/contact',
    '/terms-and-conditions',
    ...FLIGHT_ROUTE_SEO_PAGES.map((r) => `/flights/${r.slug}`),
    ...VISA_ASSISTANCE_SEO_PAGES.map((v) => `/visa-assistance/${v.slug}`),
    ...TREK_SEO_PAGES.map((t) => `/treks/${t.slug}`),
    ...VACATION_SEO_PAGES.map((p) => `/vacations/${p.slug}`),
    ...TRAVEL_GUIDES.map((g) => `/guides/${g.slug}`),
    ...AIRLINE_CHECKIN_SEO_PAGES.filter(isIndexableCheckinAirline).map(
      (a) => `/web-check-in/${a.slug}`,
    ),
  ];
}

export function getPageMetaAndSchema(rawPathname: string): PageMetaInfo {
  const pathname = normalizePathname(rawPathname);
  const orgId = `${SITE_URL}/#organization`;

  if (pathname === '/terms-and-conditions') {
    const title = 'Terms & Conditions | Nepal Flight Hub';
    const description =
      'Terms & Conditions and legal disclosure for Nepal Flight Hub (nepalflighthub.com), operated by Aseem & Consulting Pvt. Ltd., registered in Nepal.';
    const canonical = `${SITE_URL}/terms-and-conditions`;

    return {
      title,
      description,
      canonical,
      robots: INDEX_ROBOTS,
      jsonLd: serializeJson({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': orgId },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: canonical },
            ],
          },
        ],
      }),
    };
  }

  if (pathname === '/guides') {
    const title = `Nepal Flight & Travel Guides | ${BRAND.name}`;
    const description = `Read practical Nepal flight booking guides: why human travel experts beat bots, how 40kg student baggage works, and how to verify your e-ticket PNR safely.`;
    const canonical = `${SITE_URL}/guides`;

    return {
      title,
      description,
      canonical,
      robots: INDEX_ROBOTS,
      jsonLd: serializeJson({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': orgId },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Travel Guides', item: canonical },
            ],
          },
        ],
      }),
    };
  }

  if (pathname.startsWith('/guides/')) {
    const slug = pathname.replace('/guides/', '');
    const guide = getGuideBySlug(slug);
    if (guide) {
      const canonical = `${SITE_URL}/guides/${guide.slug}`;
      return {
        title: guide.titleTag,
        description: guide.metaDescription,
        canonical,
        robots: INDEX_ROBOTS,
        jsonLd: serializeJson({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              '@id': `${canonical}#article`,
              headline: guide.h1,
              description: guide.metaDescription,
              datePublished: guide.publishedDate,
              dateModified: guide.publishedDate,
              author: { '@id': orgId },
              publisher: { '@id': orgId },
              mainEntityOfPage: canonical,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Travel Guides', item: `${SITE_URL}/guides` },
                { '@type': 'ListItem', position: 3, name: guide.h1, item: canonical },
              ],
            },
            ...(guide.faqs.length > 0
              ? [
                  {
                    '@type': 'FAQPage',
                    mainEntity: guide.faqs.map((f) => ({
                      '@type': 'Question',
                      name: f.question,
                      acceptedAnswer: { '@type': 'Answer', text: f.answer },
                    })),
                  },
                ]
              : []),
          ],
        }),
      };
    }
  }

  if (pathname === '/contact') {
    const title = `About & Contact Kushma Desk | ${BRAND.name}`;
    const description = `Contact ${BRAND.name} (${BRAND.legalOperator}) in Kushma 05, Parbat, Nepal. 24/7 phone & WhatsApp ticketing (${BRAND.phoneDisplay}), Wise/remittance payment & visa desk.`;
    const canonical = `${SITE_URL}/contact`;

    return {
      title,
      description,
      canonical,
      robots: INDEX_ROBOTS,
      jsonLd: serializeJson({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ContactPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': orgId },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'About & Contact', item: canonical },
            ],
          },
        ],
      }),
    };
  }

  if (pathname === '/visa-assistance') {
    const title = `Visa Assistance Nepal — Tourist & Student | ${BRAND.name}`;
    const description = `Tourist, Visitor & Student Visa documentation assistance from Nepal for Australia, Japan, UK, Schengen, USA, Canada, UAE & Thailand. ${BRAND.phoneDisplay}.`;
    const canonical = `${SITE_URL}/visa-assistance`;

    return {
      title,
      description,
      canonical,
      robots: INDEX_ROBOTS,
      jsonLd: serializeJson({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': orgId },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Visa Assistance', item: canonical },
            ],
          },
          {
            '@type': 'ItemList',
            name: 'Visa Assistance Countries from Nepal',
            numberOfItems: VISA_ASSISTANCE_SEO_PAGES.length,
            itemListElement: VISA_ASSISTANCE_SEO_PAGES.map((v, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: v.h1,
              url: `${SITE_URL}/visa-assistance/${v.slug}`,
            })),
          },
        ],
      }),
    };
  }

  if (pathname.startsWith('/visa-assistance/')) {
    const slug = pathname.replace('/visa-assistance/', '');
    const visa = getVisaBySlug(slug);
    if (visa) {
      const canonical = `${SITE_URL}/visa-assistance/${visa.slug}`;
      return {
        title: visa.titleTag,
        description: visa.metaDescription,
        canonical,
        robots: INDEX_ROBOTS,
        jsonLd: serializeJson({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: visa.titleTag,
              description: visa.metaDescription,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              about: { '@id': orgId },
            },
            {
              '@type': 'Service',
              name: visa.h1,
              serviceType: 'Visa Application & Documentation Assistance',
              provider: {
                '@type': 'TravelAgency',
                name: BRAND.name,
                telephone: '+977-9857619999',
                url: `${SITE_URL}/`,
              },
              areaServed: ['Nepal', visa.country],
              description: visa.metaDescription,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Visa Assistance', item: `${SITE_URL}/visa-assistance` },
                { '@type': 'ListItem', position: 3, name: visa.country, item: canonical },
              ],
            },
            ...(visa.faqs.length > 0
              ? [
                  {
                    '@type': 'FAQPage',
                    mainEntity: visa.faqs.map((f) => ({
                      '@type': 'Question',
                      name: f.question,
                      acceptedAnswer: { '@type': 'Answer', text: f.answer },
                    })),
                  },
                ]
              : []),
          ],
        }),
      };
    }
  }

  if (pathname === '/treks') {
    const title = `Nepal Treks — Annapurna & Parbat | ${BRAND.name}`;
    const description = `Guided Nepal treks operated from Kushma, Parbat & Pokhara: Kokhe Danda, Khopra Ridge, Mardi Himal, Poon Hill, Annapurna Base Camp & Circuit.`;
    const canonical = `${SITE_URL}/treks`;

    return {
      title,
      description,
      canonical,
      robots: INDEX_ROBOTS,
      jsonLd: serializeJson({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': orgId },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Nepal Treks', item: canonical },
            ],
          },
          {
            '@type': 'ItemList',
            name: 'Nepal Trekking Packages',
            numberOfItems: TREK_SEO_PAGES.length,
            itemListElement: TREK_SEO_PAGES.map((t, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: t.title,
              url: `${SITE_URL}/treks/${t.slug}`,
            })),
          },
        ],
      }),
    };
  }

  if (pathname.startsWith('/treks/')) {
    const slug = pathname.replace('/treks/', '');
    const trek = getTrekBySlug(slug);
    if (trek) {
      const canonical = `${SITE_URL}/treks/${trek.slug}`;
      return {
        title: trek.titleTag,
        description: trek.metaDescription,
        canonical,
        robots: INDEX_ROBOTS,
        jsonLd: serializeJson({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: trek.titleTag,
              description: trek.metaDescription,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              about: { '@id': orgId },
            },
            {
              '@type': 'TouristTrip',
              name: `${trek.title} (${trek.days})`,
              description: trek.metaDescription,
              image: `${SITE_URL}${trek.image}`,
              touristType: 'Trekker',
              provider: {
                '@type': 'TravelAgency',
                name: BRAND.name,
                telephone: '+977-9857619999',
                url: `${SITE_URL}/`,
              },
              offers: {
                '@type': 'Offer',
                priceCurrency: 'USD',
                price: extractNumericPrice(trek.price),
                availability: 'https://schema.org/InStock',
                url: canonical,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Nepal Treks', item: `${SITE_URL}/treks` },
                { '@type': 'ListItem', position: 3, name: trek.title, item: canonical },
              ],
            },
            ...(trek.faqs.length > 0
              ? [
                  {
                    '@type': 'FAQPage',
                    mainEntity: trek.faqs.map((f) => ({
                      '@type': 'Question',
                      name: f.question,
                      acceptedAnswer: { '@type': 'Answer', text: f.answer },
                    })),
                  },
                ]
              : []),
          ],
        }),
      };
    }
  }

  if (pathname === '/vacations') {
    const title = `Holiday Tour Packages from Nepal | ${BRAND.name}`;
    const description = `Explore customizable domestic & international tour packages from Nepal: Pokhara–Kushma–Mustang, Dubai & Abu Dhabi, Thailand, Bali, and Kathmandu–Everest.`;
    const canonical = `${SITE_URL}/vacations`;

    return {
      title,
      description,
      canonical,
      robots: INDEX_ROBOTS,
      jsonLd: serializeJson({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': orgId },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Vacations & Tours', item: canonical },
            ],
          },
          {
            '@type': 'ItemList',
            name: 'Holiday Tour Packages',
            numberOfItems: VACATION_SEO_PAGES.length,
            itemListElement: VACATION_SEO_PAGES.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.title,
              url: `${SITE_URL}/vacations/${p.slug}`,
            })),
          },
        ],
      }),
    };
  }

  if (pathname.startsWith('/vacations/')) {
    const slug = pathname.replace('/vacations/', '');
    const pkg = getVacationBySlug(slug);
    if (pkg) {
      const canonical = `${SITE_URL}/vacations/${pkg.slug}`;
      return {
        title: pkg.titleTag,
        description: pkg.metaDescription,
        canonical,
        robots: INDEX_ROBOTS,
        jsonLd: serializeJson({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: pkg.titleTag,
              description: pkg.metaDescription,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              about: { '@id': orgId },
            },
            {
              '@type': 'TouristTrip',
              name: pkg.title,
              description: pkg.metaDescription,
              image: `${SITE_URL}${pkg.image}`,
              provider: {
                '@type': 'TravelAgency',
                name: BRAND.name,
                telephone: '+977-9857619999',
                url: `${SITE_URL}/`,
              },
              offers: {
                '@type': 'Offer',
                priceCurrency: 'NPR',
                price: extractNumericPrice(pkg.priceNpr),
                availability: 'https://schema.org/InStock',
                url: canonical,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Vacations', item: `${SITE_URL}/vacations` },
                { '@type': 'ListItem', position: 3, name: pkg.title, item: canonical },
              ],
            },
            ...(pkg.faqs.length > 0
              ? [
                  {
                    '@type': 'FAQPage',
                    mainEntity: pkg.faqs.map((f) => ({
                      '@type': 'Question',
                      name: f.question,
                      acceptedAnswer: { '@type': 'Answer', text: f.answer },
                    })),
                  },
                ]
              : []),
          ],
        }),
      };
    }
  }

  if (pathname === '/flights') {
    const title = 'Flight Routes Nepal — Domestic & Intl | Nepal Flight Hub';
    const description =
      'Book live domestic Nepal flights (Buddha Air, Yeti, Shree, Tara) and international airfares worldwide with 40kg student baggage & 24/7 human ticketing (+977 9857619999).';
    const canonical = `${SITE_URL}/flights`;

    return {
      title,
      description,
      canonical,
      robots: INDEX_ROBOTS,
      jsonLd: serializeJson({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': orgId },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Flight Routes', item: canonical },
            ],
          },
          {
            '@type': 'ItemList',
            name: 'Nepal Domestic & International Flight Routes',
            numberOfItems: FLIGHT_ROUTE_SEO_PAGES.length,
            itemListElement: FLIGHT_ROUTE_SEO_PAGES.map((r, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: r.h1,
              url: `${SITE_URL}/flights/${r.slug}`,
            })),
          },
        ],
      }),
    };
  }

  if (pathname.startsWith('/flights/')) {
    const slug = pathname.replace('/flights/', '');
    const route = getFlightRouteBySlug(slug);
    if (route) {
      const canonical = `${SITE_URL}/flights/${route.slug}`;
      return {
        title: route.titleTag,
        description: route.metaDescription,
        canonical,
        robots: INDEX_ROBOTS,
        jsonLd: serializeJson({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: route.titleTag,
              description: route.metaDescription,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              about: { '@id': orgId },
            },
            {
              '@type': 'Service',
              name: route.h1,
              serviceType: 'Flight Ticket Booking',
              provider: {
                '@type': 'TravelAgency',
                name: BRAND.name,
                telephone: '+977-9857619999',
                url: `${SITE_URL}/`,
              },
              areaServed: [route.fromCity, route.toCity, 'Nepal'],
              description: `${route.metaDescription} Carriers: ${route.airlines.join(', ')}. Baggage: ${route.baggageAllowance}.`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Flight Routes', item: `${SITE_URL}/flights` },
                { '@type': 'ListItem', position: 3, name: route.h1, item: canonical },
              ],
            },
            ...(route.faqs.length > 0
              ? [
                  {
                    '@type': 'FAQPage',
                    mainEntity: route.faqs.map((f) => ({
                      '@type': 'Question',
                      name: f.question,
                      acceptedAnswer: { '@type': 'Answer', text: f.answer },
                    })),
                  },
                ]
              : []),
          ],
        }),
      };
    }
  }

  if (pathname === '/web-check-in') {
    const title = `Airline Web Check-In (${AIRLINE_CHECKIN_SEO_PAGES.length} Carriers) | ${BRAND.name}`;
    const description = `Official online web check-in links, baggage counter timing, and PNR help for ${AIRLINE_CHECKIN_SEO_PAGES.length} domestic Nepal & global airlines including Buddha Air, Yeti, Nepal Airlines, Qatar & Emirates.`;
    const canonical = `${SITE_URL}/web-check-in`;

    return {
      title,
      description,
      canonical,
      robots: INDEX_ROBOTS,
      jsonLd: serializeJson({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': orgId },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Airline Web Check-In', item: canonical },
            ],
          },
        ],
      }),
    };
  }

  if (pathname.startsWith('/web-check-in/')) {
    const slug = pathname.replace('/web-check-in/', '');
    const airline = getAirlineCheckinBySlug(slug);
    if (airline) {
      const title = `${airline.name} (${airline.code}) Web Check-In | ${BRAND.name}`;
      const description = `Official ${airline.name} (${airline.code}) web check-in link, opening windows, airport counter cutoff times, and 24/7 Nepal flight booking/PNR assistance (+977 9857619999).`;
      const canonical = `${SITE_URL}/web-check-in/${airline.slug}`;

      return {
        title,
        description,
        canonical,
        robots: isIndexableCheckinAirline(airline) ? INDEX_ROBOTS : NOINDEX_ROBOTS,
        jsonLd: serializeJson({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: title,
              description,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              about: { '@id': orgId },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Web Check-In',
                  item: `${SITE_URL}/web-check-in`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: `${airline.name} (${airline.code})`,
                  item: canonical,
                },
              ],
            },
            {
              '@type': 'HowTo',
              name: `How to Complete ${airline.name} (${airline.code}) Online Web Check-In`,
              step: [
                {
                  '@type': 'HowToStep',
                  position: 1,
                  name: 'Locate your 6-character PNR',
                  text: `Find your 6-character PNR / Booking Reference and passenger Last Name on your ${airline.name} e-ticket issued by Nepal Flight Hub.`,
                },
                {
                  '@type': 'HowToStep',
                  position: 2,
                  name: `Open official ${airline.name} check-in`,
                  text: `Visit ${airline.domain} within the online check-in window (typically 24–48 hours before departure) and confirm your seat and travel documents.`,
                },
                {
                  '@type': 'HowToStep',
                  position: 3,
                  name: 'Save boarding pass & reach baggage drop',
                  text: 'Save your mobile/PDF boarding pass and arrive early at airport baggage drop (60+ mins domestic, 3+ hours international).',
                },
              ],
            },
          ],
        }),
      };
    }
  }

  return {
    title: 'Nepal Flight Hub | Nepal Domestic & International Flights',
    description:
      'Nepal 24/7 flight booking agency in Kushma, Parbat. Book Buddha, Yeti & Shree domestic flights, 40kg student international airfares, airline check-in & visas. +977 9857619999.',
    canonical: `${SITE_URL}/`,
    robots: INDEX_ROBOTS,
    jsonLd: serializeJson(buildStructuredDataGraph()),
  };
}
