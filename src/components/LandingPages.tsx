import { PriceMatchNote } from './PriceMatchNote';
import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { PaymentLogosInline } from './BrandBadges';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { FLIGHT_ROUTE_SEO_PAGES, getFlightRouteBySlug } from '../data/seoRoutes';
import {
  AUSTRALIA_HUB,
  FARE_REQUEST_PAGE,
  PAY_FROM_AUSTRALIA,
  STUDENT_AUSTRALIA,
  VISITOR_DOMESTIC,
  TREKKER_FLIGHTS,
  INDIA_DOMESTIC,
  VISITOR_DOMESTIC_ZH,
  VISITOR_DOMESTIC_FR,
  VISITOR_DOMESTIC_NL,
  PERSONAL_AGENT_PAGE,
  type LandingMeta,
} from '../data/landingPages';
import { FR, NL, ZH, type VisitorDict } from '../data/visitorI18n';
import { COMPANY, PERSONAL_AGENT, SERVICE_PROMISES } from '../config/siteConfig';
import {
  FX_SOURCE,
  USD_TO,
  VISITOR_ROUTES,
  inrRange,
  nprRange,
  otherCurrencies,
  usdRange,
} from '../data/visitorFares';
import { AU_CITY_KEYS } from '../data/routeExpansion';
import {
  FARES_CHECKED_ON,
  fareEquivalent,
  farePriceLine,
  getRouteFare,
} from '../data/routeFares';
import { BRAND } from '../data/travelData';
import { trackEvent, whatsappLink } from '../services/tracking';
import { FareRequestForm } from './FareRequestForm';
import './SeoPages.css';
import './FareRequestForm.css';

interface LandingProps {
  path: string;
  onNavigate: (path: string) => void;
}

const SHELL_LABELS: Record<string, { wa: string; call: string; faq: string }> = {
  en: { wa: 'Ask on WhatsApp', call: 'Call', faq: 'Frequently asked questions' },
  'zh-Hans': { wa: 'WhatsApp 咨询', call: '致电', faq: '常见问题' },
  fr: { wa: 'Demander sur WhatsApp', call: 'Appeler le', faq: 'Questions fréquentes' },
  nl: { wa: 'Vraag het via WhatsApp', call: 'Bel', faq: 'Veelgestelde vragen' },
};

function Shell({
  meta,
  lead,
  waMessage,
  onNavigate,
  children,
}: {
  meta: LandingMeta;
  lead: string;
  waMessage: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
}) {
  const L = SHELL_LABELS[meta.lang ?? 'en'] ?? SHELL_LABELS.en;
  return (
    <main id="main-content" lang={meta.lang}>
      <section className="seo-page-hero on-dark">
        <div className="container">
          <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              {meta.homeLabel ?? 'Home'}
            </a>
            <span aria-hidden="true">/</span>
            <span>{meta.breadcrumb}</span>
          </nav>
          <h1 className="seo-hero-title">{meta.h1}</h1>
          <p className="seo-hero-lead">{lead}</p>
          <div className="seo-hero-actions">
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="seo-hero-wa-btn"
              onClick={() => trackEvent('whatsapp_click', { route: meta.path, placement: 'hero' })}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{L.wa}</span>
            </a>
            <a
              href={BRAND.phoneHref}
              className="seo-hero-call-btn"
              onClick={() => trackEvent('call_click', { route: meta.path, placement: 'hero' })}
            >
              <Phone size={16} aria-hidden="true" />
              <span>{L.call} {BRAND.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
      <div className="container seo-main-wrap">
        {children}
        {meta.faqs.length > 0 && (
          <>
            <h2 className="seo-box-heading">{L.faq}</h2>
            <div className="seo-faq-stack">
              {meta.faqs.map((f) => (
                <article key={f.question} className="seo-faq-card">
                  <h3>{f.question}</h3>
                  <p>{f.answer}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function RouteLink({ slug, onNavigate }: { slug: string; onNavigate: (p: string) => void }) {
  const r = getFlightRouteBySlug(slug);
  if (!r) return null;
  return (
    <a
      href={`/flights/${slug}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(`/flights/${slug}`);
      }}
    >
      {r.fromCity.split(/ \(| \/|,/)[0]} to {r.toCity.split(/ \(| \/|,/)[0]}
    </a>
  );
}

function AustraliaHub({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <Shell
      meta={AUSTRALIA_HUB}
      lead={`Dated fares from every major Australian city to Kathmandu and back, in AUD and NPR (checked ${FARES_CHECKED_ON}). One ticket with bags checked through, student baggage, and payment in AUD or by family in Nepal.`}
      waMessage={'Hi Nepal Flight Hub, I want a fare from Australia to Kathmandu.\nCity: \nTravel date: \nPassengers: '}
      onNavigate={onNavigate}
    >
      <section className="seo-gds-section" aria-labelledby="au-fares">
        <div className="seo-gds-header">
          <h2 id="au-fares" className="seo-box-heading" style={{ margin: 0 }}>
            Australia to Kathmandu fares by city
          </h2>
        </div>
        <div className="seo-table-wrap">
          <table className="seo-gds-table landing-table">
            <thead>
              <tr>
                <th>From</th>
                <th>To Kathmandu (indicative)*</th>
                <th>Cheapest months</th>
                <th>Kathmandu to city (one-way)*</th>
              </tr>
            </thead>
            <tbody>
              {AU_CITY_KEYS.map((key) => {
                const to = getRouteFare(`${key}-to-kathmandu`);
                const back = getRouteFare(`kathmandu-to-${key}`);
                const amount = to?.returnFrom ?? to?.oneWayFrom;
                return (
                  <tr key={key}>
                    <td className="seo-gds-carrier-cell" data-label="From">
                      <RouteLink slug={`${key}-to-kathmandu`} onNavigate={onNavigate} />
                    </td>
                    <td className="seo-gds-price-cell" data-label="To Kathmandu">
                      {to ? farePriceLine(to) : 'Ask us'}
                      {amount && to ? ` (${fareEquivalent(amount, to.currency)})` : ''}
                    </td>
                    <td data-label="Cheapest months">{to?.cheapestMonths ?? '—'}</td>
                    <td data-label="Kathmandu to city">
                      <RouteLink slug={`kathmandu-to-${key}`} onNavigate={onNavigate} />
                      {back ? ` · ${farePriceLine(back)}` : ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <PaymentLogosInline note="Pay by" />
        <PriceMatchNote route="landing" />
        <p className="seo-gds-footnote">
          *Indicative low fares seen on public fare-comparison sites and our own desk quotes, checked{' '}
          {FARES_CHECKED_ON}. Not a quote: live fares change daily. Message us for today’s price.
        </p>
      </section>

      <div className="seo-two-col">
        <div className="seo-info-box">
          <h2 className="seo-box-heading">Why Nepalis in Australia book with us</h2>
          <ul className="seo-list">
            <li>A real agent on WhatsApp, in Nepali or English, who checks transit rules for your passport.</li>
            <li>One ticket with bags checked through to Kathmandu, plus your domestic flight home on the same booking.</li>
            <li>Pay in AUD from Australia, or let family in Nepal pay by eSewa, Khalti or ConnectIPS.</li>
            <li>Dashain, Tihar and Christmas seats planned early, before fares jump.</li>
          </ul>
        </div>
        <div className="seo-info-box is-tint">
          <h2 className="seo-box-heading">Useful pages</h2>
          <ul className="seo-list">
            <li>
              <a
                href={STUDENT_AUSTRALIA.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(STUDENT_AUSTRALIA.path);
                }}
              >
                Student flights from Nepal to Australia (extra baggage)
              </a>
            </li>
            <li>
              <a
                href={PAY_FROM_AUSTRALIA.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(PAY_FROM_AUSTRALIA.path);
                }}
              >
                How to pay from Australia
              </a>
            </li>
            <li>
              <RouteLink slug="kathmandu-to-pokhara" onNavigate={onNavigate} /> domestic add-on
            </li>
          </ul>
        </div>
      </div>

      <FareRequestForm defaultFrom="" defaultTo="Kathmandu" routeLabel="australia-hub" heading="Get an Australia to Nepal fare on WhatsApp" />
    </Shell>
  );
}

function StudentAustralia({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <Shell
      meta={STUDENT_AUSTRALIA}
      lead="Starting uni in Australia? We book student fares with the extra baggage your airline allows, on one transit-safe ticket, and parents can pay in NPR."
      waMessage={'Hi Nepal Flight Hub, I need a student fare to Australia.\nCity: \nCourse start date: \nVisa granted: yes/no'}
      onNavigate={onNavigate}
    >
      <section className="seo-gds-section" aria-labelledby="student-bags">
        <div className="seo-gds-header">
          <h2 id="student-bags" className="seo-box-heading" style={{ margin: 0 }}>
            Student baggage by airline (Kathmandu to Australia)
          </h2>
        </div>
        <div className="seo-table-wrap">
          <table className="seo-gds-table landing-table">
            <thead>
              <tr>
                <th>Airline</th>
                <th>Via</th>
                <th>Student baggage</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="seo-gds-carrier-cell" data-label="Airline">Cathay Pacific</td>
                <td data-label="Via">Hong Kong</td>
                <td data-label="Student baggage">One extra 23 kg bag on Economy Flex student fares (none on Economy Light)</td>
                <td data-label="Notes">Proof of study at check-in: student visa, CoE/acceptance letter or student ID. Published Cathay student fare terms, Dec 2026.</td>
              </tr>
              <tr>
                <td className="seo-gds-carrier-cell" data-label="Airline">Malaysia Airlines</td>
                <td data-label="Via">Kuala Lumpur</td>
                <td data-label="Student baggage">Often 40 kg on student fares</td>
                <td data-label="Notes">Depends on fare class; we confirm on your ticket.</td>
              </tr>
              <tr>
                <td className="seo-gds-carrier-cell" data-label="Airline">Singapore Airlines</td>
                <td data-label="Via">Singapore</td>
                <td data-label="Student baggage">Often 40 kg on student fares</td>
                <td data-label="Notes">Depends on fare class; we confirm on your ticket.</td>
              </tr>
              <tr>
                <td className="seo-gds-carrier-cell" data-label="Airline">Qatar Airways</td>
                <td data-label="Via">Doha</td>
                <td data-label="Student baggage">Student Club extra allowance</td>
                <td data-label="Notes">Longer journey; register for Student Club before booking.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="seo-gds-footnote">
          Allowances change and depend on fare class. We confirm the exact allowance in writing before you pay. Checked {FARES_CHECKED_ON}.
        </p>
      </section>

      <div className="seo-two-col">
        <div className="seo-info-box">
          <h2 className="seo-box-heading">Documents to send us</h2>
          <ol className="landing-steps">
            <li>Passport bio page (name must match exactly).</li>
            <li>Australian visa grant notice (subclass 500).</li>
            <li>CoE or offer letter with your course start date.</li>
            <li>Your preferred city and the latest date you can arrive.</li>
          </ol>
        </div>
        <div className="seo-info-box is-tint">
          <h2 className="seo-box-heading">Student routes</h2>
          <ul className="seo-list">
            {AU_CITY_KEYS.map((k) => (
              <li key={k}>
                <RouteLink slug={`kathmandu-to-${k}`} onNavigate={onNavigate} /> student fares
              </li>
            ))}
          </ul>
        </div>
      </div>

      <FareRequestForm defaultFrom="Kathmandu" routeLabel="student-australia" heading="Get a student fare on WhatsApp" />
    </Shell>
  );
}

function PayFromAustralia({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <Shell
      meta={PAY_FROM_AUSTRALIA}
      lead="Book from Australia and pay in AUD, or let family in Nepal pay in NPR. You always get a written quote first, and your ticket is issued through our authorised ticketing partner once payment is confirmed."
      waMessage={'Hi Nepal Flight Hub, I am in Australia and want to book and pay for a ticket.\nRoute: \nDate: '}
      onNavigate={onNavigate}
    >
      <h2 className="seo-box-heading">Paying from Australia, step by step</h2>
      <ol className="landing-steps">
        <li>Message us on WhatsApp with your route, dates and passenger names as on the passport.</li>
        <li>We send a written quote with the fare, baggage, and fare rules for changes and refunds.</li>
        <li>Accept the quote and we send the payment details on your invoice, including who receives the payment.</li>
        <li>Pay and send us the receipt on WhatsApp.</li>
        <li>Our authorised ticketing partner issues the e-ticket and we send it to you on WhatsApp and email, with the airline booking reference you can check on the airline’s website.</li>
      </ol>

      <h2 className="seo-box-heading" style={{ marginTop: 28 }}>
        Or let family in Nepal pay in NPR
      </h2>
      <p>
        Family in Nepal can pay the NPR amount on the same quote by eSewa, Khalti, ConnectIPS or bank
        transfer. We send the ticket to you and to them.
      </p>

      <div className="landing-warning">
        <strong>Stay safe:</strong> only pay to the account on the invoice we send from{' '}
        {BRAND.phoneDisplay}. We never change payment details by phone call or by a message from
        another number. If in doubt, call us before paying.
      </div>

      <p>
        Looking for fares first? See{' '}
        <a
          href={AUSTRALIA_HUB.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(AUSTRALIA_HUB.path);
          }}
        >
          Australia to Nepal flights
        </a>
        .
      </p>

      <FareRequestForm routeLabel="pay-from-australia" />
    </Shell>
  );
}

function FareRequestPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <Shell
      meta={FARE_REQUEST_PAGE}
      lead="Domestic or international, one-way or return: tell us the trip and a real agent replies on WhatsApp with fares and baggage options."
      waMessage={'Hi Nepal Flight Hub, I want a flight fare.\nRoute: \nDate: \nPassengers: '}
      onNavigate={onNavigate}
    >
      <FareRequestForm routeLabel="fare-request-page" heading="Your trip" />
      <h2 className="seo-box-heading">Popular routes</h2>
      <div className="seo-route-cards-grid">
        {FLIGHT_ROUTE_SEO_PAGES.filter((r) =>
          ['kathmandu-to-pokhara', 'sydney-to-kathmandu', 'melbourne-to-kathmandu', 'kathmandu-to-sydney', 'doha-to-kathmandu', 'kathmandu-to-biratnagar'].includes(r.slug),
        ).map((r) => (
          <article key={r.slug} className="seo-route-card">
            <span className="seo-route-badge">
              {r.fromCode} → {r.toCode}
            </span>
            <h3>{r.h1}</h3>
            <a
              href={`/flights/${r.slug}`}
              className="seo-route-card-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/flights/${r.slug}`);
              }}
            >
              <span>See fares</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </Shell>
  );
}



function VisitorDomestic({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <Shell
      meta={VISITOR_DOMESTIC}
      lead="Already have your international ticket? We book the domestic part of your trip: Pokhara, Lukla, Jomsom, Chitwan, Lumbini and the Everest mountain flight, with fares for your passport and flights timed to your arrival."
      waMessage={"Hi Nepal Flight Hub, I'm arriving in Nepal on [date]. I need a domestic flight.\nFrom: \nTo: \nPassport country: \nPassengers: "}
      onNavigate={onNavigate}
    >
      <section className="seo-gds-section" aria-labelledby="visitor-fares">
        <div className="seo-gds-header">
          <h2 id="visitor-fares" className="seo-box-heading" style={{ margin: 0 }}>
            Popular domestic flights for visitors
          </h2>
        </div>
        <div className="seo-table-wrap">
          <table className="seo-gds-table landing-table">
            <thead>
              <tr>
                <th>Route</th>
                <th>Foreign passport (one-way)*</th>
                <th>Nepali citizen (one-way)*</th>
                <th>Baggage</th>
                <th>Tip</th>
              </tr>
            </thead>
            <tbody>
              {VISITOR_ROUTES.map((r) => (
                <tr key={r.slug}>
                  <td className="seo-gds-carrier-cell" data-label="Route">
                    <a
                      href={`/flights/${r.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/flights/${r.slug}`);
                      }}
                    >
                      {r.label}
                    </a>
                  </td>
                  <td className="seo-gds-price-cell" data-label="Foreign passport">{usdRange(r)}</td>
                  <td data-label="Nepali citizen">{nprRange(r)}</td>
                  <td data-label="Baggage">{r.bags}</td>
                  <td data-label="Tip">{r.tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <PaymentLogosInline note="Pay by card, eSewa, Khalti or ConnectIPS:" />
        <PriceMatchNote route="landing" />
        <p className="seo-gds-footnote">
          *Indicative, checked {FARES_CHECKED_ON}. Nepali citizen fares are the official ranges published
          1 Apr 2026; foreign passport fares are our desk ranges. Fuel surcharges change, so we confirm
          the exact fare for your passport before you pay. “Ask” means send us your date for today’s fare.
        </p>
      </section>

      <nav className="seo-info-box is-tint" aria-label="Prices for your country">
        <h2 className="seo-box-heading">Prices for your country</h2>
        <ul className="seo-list">
          {[
            [TREKKER_FLIGHTS.path, 'Trekkers from the US, UK, Australia and Europe: fares with GBP, EUR and AUD estimates'],
            [INDIA_DOMESTIC.path, 'Indian citizens: you pay the Nepali fare, shown in INR'],
            [VISITOR_DOMESTIC_ZH.path, '中文：尼泊尔国内航班预订'],
            [VISITOR_DOMESTIC_FR.path, 'Français : réserver vos vols intérieurs au Népal'],
            [VISITOR_DOMESTIC_NL.path, 'Nederlands: binnenlandse vluchten in Nepal boeken'],
          ].map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                lang={href.startsWith('/zh/') ? 'zh-Hans' : href.startsWith('/fr/') ? 'fr' : href.startsWith('/nl/') ? 'nl' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="seo-two-col">
        <div className="seo-info-box">
          <h2 className="seo-box-heading">Landing in Kathmandu and flying on</h2>
          <ul className="seo-list">
            <li>The domestic terminal is next to the international terminal at Tribhuvan Airport.</li>
            <li>Immigration, visa on arrival and bags can take 1–2 hours. Leave 3–4 hours before a domestic flight, or fly the next morning.</li>
            <li>Morning domestic flights are the most reliable; afternoon flights are more often delayed by weather.</li>
            <li>Tell us your international flight number and we time the domestic flight around it.</li>
          </ul>
        </div>
        <div className="seo-info-box is-tint">
          <h2 className="seo-box-heading">Trekkers: Lukla and Jomsom</h2>
          <ul className="seo-list">
            <li>In spring and autumn many Lukla flights leave from Manthali (Ramechhap), 4–5 hours by road from Kathmandu, with a very early start. We can book the transfer.</li>
            <li>Small aircraft: about 15 kg in total. Leave extra bags at your Kathmandu hotel.</li>
            <li>Mountain weather cancels flights. Keep 1–2 spare days before your flight home.</li>
            <li>
              More:{' '}
              <a
                href="/guides/lukla-flight-delays-and-ramechhap-guide"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/guides/lukla-flight-delays-and-ramechhap-guide');
                }}
              >
                Lukla delays and Ramechhap guide
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="seo-two-col">
        <div className="seo-info-box">
          <h2 className="seo-box-heading">Before you book: what visitors ask us</h2>
          <ul className="seo-list">
            <li><strong>Foreigner fares:</strong> foreign passports pay a US dollar fare; Nepali and usually Indian citizens pay the rupee fare. Book with the passport you will travel on.</li>
            <li><strong>Baggage:</strong> about 15 kg in total on Lukla and Jomsom flights, usually 20 kg + 5 kg on main routes. Extra kilos are charged per kg if there is space.</li>
            <li><strong>Delays:</strong> mountain flights depend on the morning weather. Build 1–2 spare days into a Lukla or Jomsom trip.</li>
            <li><strong>Safety:</strong> we book scheduled airlines only and recommend the first flights of the day, when the weather is most stable.</li>
          </ul>
        </div>
        <div className="seo-info-box is-tint">
          <h2 className="seo-box-heading">Everest mountain flight</h2>
          <ul className="seo-list">
            <li>About one hour from Kathmandu, early morning, along the Himalaya to Everest and back without landing.</li>
            <li>Every passenger gets a window seat, and most flights offer a quick look from the cockpit.</li>
            <li>Weather cancellations move you to another morning, so book it early in your stay.</li>
          </ul>
        </div>
      </div>

      <AgentPromise onNavigate={onNavigate} />

      <FareRequestForm
        defaultFrom="Kathmandu"
        defaultTo=""
        defaultTraveller="Arriving in Nepal (need a domestic flight)"
        routeLabel="visitor-domestic"
        heading="Arriving in Nepal? Get your domestic flight fare"
        intro="Tell us your arrival date and where you want to fly. WhatsApp opens with your details ready and a live agent replies with fares for your passport."
      />
    </Shell>
  );
}

function navLink(href: string, onNavigate: (p: string) => void) {
  return {
    href,
    onClick: (e: ReactMouseEvent) => {
      e.preventDefault();
      onNavigate(href);
    },
  };
}

const TREKKER_ROUTES = VISITOR_ROUTES.filter((r) => r.usd);

const SOURCE_MARKETS: { title: string; points: string[] }[] = [
  {
    title: 'From the USA and Canada',
    points: [
      'Most trips connect through Doha, Dubai, Istanbul or Delhi and land in Kathmandu in the afternoon or late at night.',
      'Book your first domestic flight for the next morning, not the evening you land.',
      'Pay by US card in US dollars, so there is no currency conversion.',
    ],
  },
  {
    title: 'From the UK and Ireland',
    points: [
      'There is no non-stop flight; one stop via Doha, Dubai, Istanbul or Delhi is usual.',
      'Lukla seats for October and April go early: book when your trek dates are fixed.',
      'Your bank converts the USD fare; £ figures here are estimates.',
    ],
  },
  {
    title: 'From Australia and New Zealand',
    points: [
      'Connect via Kuala Lumpur, Singapore, Bangkok, Delhi or the Gulf.',
      'Arrivals are often late at night, so plan a hotel night in Kathmandu before flying on.',
      'Ask us for an AUD estimate on the quote; the airline charges USD.',
    ],
  },
  {
    title: 'From Germany, France and the rest of Europe',
    points: [
      'Istanbul and the Gulf hubs are the usual connections to Kathmandu.',
      'Check that your travel insurance covers Nepali airlines and helicopter rescue at altitude.',
      'Agents reply in English; short messages and dates in numbers help (e.g. 14/10).',
    ],
  },
];

function TrekkerFlights({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <Shell
      meta={TREKKER_FLIGHTS}
      lead="Lukla, Jomsom, Pokhara and the Everest mountain flight, booked by a live agent in Nepal. Fares in US dollars, with rough pound, euro and Australian dollar estimates, and flights timed to your trek and your international arrival."
      waMessage={"Hi Nepal Flight Hub, I'm trekking in Nepal and need domestic flights.\nArriving in Kathmandu on: \nRoute (e.g. Lukla): \nPassport country: \nPassengers: "}
      onNavigate={onNavigate}
    >
      <section className="seo-gds-section" aria-labelledby="trek-fares">
        <div className="seo-gds-header">
          <h2 id="trek-fares" className="seo-box-heading" style={{ margin: 0 }}>
            Trekking flight fares for foreign passports
          </h2>
        </div>
        <div className="seo-table-wrap">
          <table className="seo-gds-table landing-table">
            <thead>
              <tr>
                <th>Route</th>
                <th>One-way (USD)*</th>
                <th>About (GBP · EUR · AUD)</th>
                <th>Baggage</th>
                <th>Tip</th>
              </tr>
            </thead>
            <tbody>
              {TREKKER_ROUTES.map((r) => (
                <tr key={r.slug}>
                  <td className="seo-gds-carrier-cell" data-label="Route">
                    <a {...navLink(`/flights/${r.slug}`, onNavigate)}>{r.label}</a>
                  </td>
                  <td className="seo-gds-price-cell" data-label="USD">{usdRange(r)}</td>
                  <td data-label="GBP · EUR · AUD">{otherCurrencies(r)}</td>
                  <td data-label="Baggage">{r.bags}</td>
                  <td data-label="Tip">{r.tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <PaymentLogosInline note="Pay by" />
        <PriceMatchNote route="landing" />
        <p className="seo-gds-footnote">
          *Indicative desk ranges for foreign passports, checked {FARES_CHECKED_ON}. Airlines charge in
          US dollars; GBP, EUR and AUD are rough estimates ({FX_SOURCE}). We confirm the exact fare
          before you pay. Other domestic routes: see{' '}
          <a {...navLink(VISITOR_DOMESTIC.path, onNavigate)}>all domestic flights for visitors</a>.
        </p>
      </section>

      <div className="seo-two-col" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        {SOURCE_MARKETS.map((m) => (
          <div key={m.title} className="seo-info-box">
            <h2 className="seo-box-heading" style={{ fontSize: '1.1rem' }}>{m.title}</h2>
            <ul className="seo-list">
              {m.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="seo-info-box is-tint">
        <h2 className="seo-box-heading">Planning a Lukla flight</h2>
        <ul className="seo-list">
          <li>In peak season most Lukla flights leave from Manthali (Ramechhap), 4–5 hours by road from Kathmandu, with a very early start. We confirm the airport and can book the transfer.</li>
          <li>About 15 kg in total per person. Porters and guides usually travel on the same flight.</li>
          <li>Keep 1–2 spare days before your flight home. If weather cancels your flight you move to the next one.</li>
          <li>
            More: <a {...navLink('/guides/lukla-flight-delays-and-ramechhap-guide', onNavigate)}>Lukla delays and Ramechhap guide</a>
          </li>
        </ul>
      </div>

      <AgentPromise onNavigate={onNavigate} />

      <FareRequestForm
        defaultFrom="Kathmandu"
        defaultTo="Lukla"
        defaultTraveller="Arriving in Nepal (need a domestic flight)"
        routeLabel="trekker-flights"
        heading="Get your trekking flight fare"
        intro="Tell us your arrival date and trek route. WhatsApp opens with your details ready and a live agent replies with fares for your passport."
      />
    </Shell>
  );
}

const INDIA_ROUTES = VISITOR_ROUTES.filter((r) =>
  ['kathmandu-to-pokhara', 'kathmandu-to-bhairahawa', 'kathmandu-to-janakpur', 'kathmandu-to-bharatpur', 'kathmandu-to-bhadrapur', 'everest-mountain-flight', 'pokhara-to-jomsom', 'kathmandu-to-lukla'].includes(r.slug),
);

function IndiaDomestic({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <Shell
      meta={INDIA_DOMESTIC}
      lead="Indian citizens pay the same rupee fare as Nepalis on Nepal domestic flights, not the dollar fare for other foreigners. Pokhara, Lumbini, Janakpur, Jomsom for Muktinath and the Everest flight, booked by a live agent."
      waMessage={"Hi Nepal Flight Hub, I'm an Indian citizen and need a domestic flight in Nepal.\nFrom: \nTo: \nDate: \nPassengers: "}
      onNavigate={onNavigate}
    >
      <section className="seo-gds-section" aria-labelledby="india-fares">
        <div className="seo-gds-header">
          <h2 id="india-fares" className="seo-box-heading" style={{ margin: 0 }}>
            Nepal domestic flight prices for Indian citizens
          </h2>
        </div>
        <div className="seo-table-wrap">
          <table className="seo-gds-table landing-table">
            <thead>
              <tr>
                <th>Route</th>
                <th>Nepali/Indian fare (NPR)*</th>
                <th>About (INR)</th>
                <th>Baggage</th>
              </tr>
            </thead>
            <tbody>
              {INDIA_ROUTES.map((r) => (
                <tr key={r.slug}>
                  <td className="seo-gds-carrier-cell" data-label="Route">
                    <a {...navLink(`/flights/${r.slug}`, onNavigate)}>{r.label}</a>
                  </td>
                  <td className="seo-gds-price-cell" data-label="NPR">{nprRange(r)}</td>
                  <td data-label="INR">{inrRange(r)}</td>
                  <td data-label="Baggage">{r.bags}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <PaymentLogosInline note="Pay by" />
        <PriceMatchNote route="landing" />
        <p className="seo-gds-footnote">
          *Official one-way Nepali/Indian citizen fare ranges published 1 Apr 2026, checked{' '}
          {FARES_CHECKED_ON}. INR = NPR ÷ 1.6 (fixed peg). OCI card holders pay the foreigner USD fare.
          “Ask” means send us your date for today’s fare.
        </p>
      </section>

      <div className="seo-two-col">
        <div className="seo-info-box">
          <h2 className="seo-box-heading">Pilgrim and holiday routes</h2>
          <ul className="seo-list">
            <li><strong>Muktinath:</strong> Kathmandu → Pokhara → Jomsom by air, then road. Fly to Jomsom early morning.</li>
            <li><strong>Lumbini:</strong> fly to Bhairahawa, then about 30 minutes by road.</li>
            <li><strong>Janakpur:</strong> short flight from Kathmandu to the Janaki Mandir town.</li>
            <li><strong>Pokhara and Chitwan:</strong> the easiest holiday flights, many times a day.</li>
          </ul>
        </div>
        <div className="seo-info-box is-tint">
          <h2 className="seo-box-heading">Before you fly</h2>
          <ul className="seo-list">
            <li>Carry your Indian passport or voter ID card; we check the airline accepts your ID when we book.</li>
            <li>Children need their own ID; ask us for child and infant fares.</li>
            <li>Flying in from India? See <a {...navLink('/flights/delhi-to-kathmandu', onNavigate)}>Delhi to Kathmandu flights</a>.</li>
          </ul>
        </div>
      </div>

      <AgentPromise onNavigate={onNavigate} />

      <FareRequestForm
        defaultFrom="Kathmandu"
        defaultTo="Pokhara"
        defaultTraveller="Family visit / holiday"
        routeLabel="india-domestic"
        heading="Get your Nepal domestic flight fare"
        intro="Tell us your route and date. WhatsApp opens with your details ready and a live agent replies with the Nepali/Indian fare."
      />
    </Shell>
  );
}

function LocalVisitorPage({
  meta,
  t,
  onNavigate,
}: {
  meta: LandingMeta;
  t: VisitorDict;
  onNavigate: (p: string) => void;
}) {
  const rows = VISITOR_ROUTES.filter((r) => t.routes[r.slug]);
  return (
    <Shell meta={meta} lead={t.lead} waMessage={t.wa} onNavigate={onNavigate}>
      <section className="seo-gds-section" aria-labelledby="local-fares">
        <div className="seo-gds-header">
          <h2 id="local-fares" className="seo-box-heading" style={{ margin: 0 }}>
            {t.routeHeading}
          </h2>
        </div>
        <div className="seo-table-wrap">
          <table className="seo-gds-table landing-table">
            <thead>
              <tr>
                {t.cols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const tr = t.routes[r.slug];
                const price = r.usd
                  ? `${usdRange(r)}${t.euro ? ` (≈ €${Math.round((r.usd[0] * USD_TO.EUR) / 5) * 5}–${Math.round((r.usd[1] * USD_TO.EUR) / 5) * 5})` : ''}`
                  : t.ask;
                return (
                  <tr key={r.slug}>
                    <td className="seo-gds-carrier-cell" data-label={t.cols[0]}>
                      <a {...navLink(`/flights/${r.slug}`, onNavigate)}>{tr.label}</a>
                    </td>
                    <td className="seo-gds-price-cell" data-label={t.cols[1]}>{price}</td>
                    <td data-label={t.cols[2]}>{tr.bags}</td>
                    <td data-label={t.cols[3]}>{tr.tip}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <PaymentLogosInline note={t.payBy} />
        <p className="seo-gds-footnote">{t.footnote}</p>
      </section>

      <div className="seo-two-col">
        <div className="seo-info-box">
          <h2 className="seo-box-heading">{t.arriveHeading}</h2>
          <ul className="seo-list">
            {t.arrive.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="seo-info-box is-tint">
          <h2 className="seo-box-heading">{t.trekHeading}</h2>
          <ul className="seo-list">
            {t.trek.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="seo-info-box">
        <h2 className="seo-box-heading">{t.agentHeading}</h2>
        <ul className="seo-list">
          {t.agent.map((x) => (
            <li key={x}>{x}</li>
          ))}
          <li>
            {t.callLine} <a href={BRAND.phoneHref}>{BRAND.phoneDisplay}</a>
          </li>
        </ul>
      </div>

      <p>
        <a {...navLink(VISITOR_DOMESTIC.path, onNavigate)} lang="en">
          {t.englishLink}
        </a>
        {[
          [VISITOR_DOMESTIC_ZH.path, 'zh-Hans', '中文'],
          [VISITOR_DOMESTIC_FR.path, 'fr', 'Français'],
          [VISITOR_DOMESTIC_NL.path, 'nl', 'Nederlands'],
        ]
          .filter(([, lang]) => lang !== t.lang)
          .map(([href, lang, label]) => (
            <span key={href}>
              {' · '}
              <a {...navLink(href, onNavigate)} lang={lang} hrefLang={lang}>
                {label}
              </a>
            </span>
          ))}
      </p>
    </Shell>
  );
}

/** "Your agent handles it": supporting trust block for visitor pages. */
function AgentPromise({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <div className="seo-info-box">
      <h2 className="seo-box-heading">One agent who handles it for you</h2>
      <ul className="seo-list">
        <li>The same agent looks after all your flights and keeps you updated on WhatsApp{SERVICE_PROMISES.supportHours ? ` (${SERVICE_PROMISES.supportHours})` : ''}.</li>
        <li>If the airline cancels for weather, we move you to the next flight and tell you the backup options.</li>
        <li>{SERVICE_PROMISES.refundProcessing || 'Change and refund rules explained before you pay; we file any request with the airline for you.'}</li>
        {SERVICE_PROMISES.missedWhatsapp && (
          <li>
            {SERVICE_PROMISES.missedWhatsapp}{' '}
            <a href={BRAND.phoneHref} onClick={() => trackEvent('call_click', { route: 'agent-promise', placement: 'missed_whatsapp' })}>
              {BRAND.phoneDisplay}
            </a>
          </li>
        )}
        <li>
          Business, family or VIP trip?{' '}
          <a {...navLink(PERSONAL_AGENT_PAGE.path, onNavigate)}>Get a personal travel agent in Nepal</a>
        </li>
      </ul>
    </div>
  );
}

function PersonalAgent({ onNavigate }: { onNavigate: (p: string) => void }) {
  const companyLines = [
    COMPANY.legalName,
    COMPANY.registrationNo && `Company registration: ${COMPANY.registrationNo}`,
    COMPANY.panVat && `PAN/VAT: ${COMPANY.panVat}`,
    COMPANY.tourismLicence && `Travel agency licence: ${COMPANY.tourismLicence}`,
    COMPANY.iataNumber && `IATA code: ${COMPANY.iataNumber}`,
    COMPANY.officeAddress,
  ].filter(Boolean) as string[];
  return (
    <Shell
      meta={PERSONAL_AGENT_PAGE}
      lead="For business travellers, families, groups and visitors who want one reliable person to handle every flight in and around Nepal: planning, booking, rebooking when weather hits, and refunds. You make one message; your agent does the work."
      waMessage={'Hi Nepal Flight Hub, I would like a personal travel agent for my trip.\nDates: \nTravellers: \nCities / routes: '}
      onNavigate={onNavigate}
    >
      <div className="seo-two-col">
        <div className="seo-info-box">
          <h2 className="seo-box-heading">What your agent does</h2>
          <ul className="seo-list">
            <li>Plans and books your international and domestic flights on one quote and one invoice.</li>
            <li>Times domestic flights around your international arrival and departure.</li>
            <li>Checks the right fare for each passport (Nepali, Indian or foreign).</li>
            <li>Watches the weather on Lukla and Jomsom days and rebooks you when the airline cancels.</li>
            <li>Gives you a backup plan: next flight, road transfer, or a helicopter seat at extra cost where available.</li>
            <li>Stays on WhatsApp before and during your trip{SERVICE_PROMISES.supportHours ? `: ${SERVICE_PROMISES.supportHours}` : ''}.</li>
            {SERVICE_PROMISES.airportMeetAndGreet && <li>Meets you at Kathmandu airport on arrival.</li>}
            {SERVICE_PROMISES.refundProcessing && <li>{SERVICE_PROMISES.refundProcessing}</li>}
            {SERVICE_PROMISES.missedWhatsapp && (
              <li>
                {SERVICE_PROMISES.missedWhatsapp} <a href={BRAND.phoneHref}>{BRAND.phoneDisplay}</a>
              </li>
            )}
          </ul>
        </div>
        <div className="seo-info-box is-tint">
          <h2 className="seo-box-heading">Who you deal with</h2>
          {PERSONAL_AGENT.photo && (
            <img src={PERSONAL_AGENT.photo} alt={PERSONAL_AGENT.name || 'Your Nepal Flight Hub agent'} width={96} height={96} style={{ borderRadius: '50%' }} loading="lazy" />
          )}
          <ul className="seo-list">
            {PERSONAL_AGENT.name && <li>Your agent: {PERSONAL_AGENT.name}</li>}
            <li>Languages: {PERSONAL_AGENT.languages}</li>
            {SERVICE_PROMISES.serviceFee && <li>Service fee: {SERVICE_PROMISES.serviceFee}</li>}
            {companyLines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="seo-info-box">
        <h2 className="seo-box-heading">Popular with our clients</h2>
        <ul className="seo-list">
          <li><a {...navLink(TREKKER_FLIGHTS.path, onNavigate)}>Trekking flights: Lukla, Jomsom and Pokhara</a></li>
          <li><a {...navLink('/flights/everest-mountain-flight', onNavigate)}>Everest mountain flight</a></li>
          <li><a {...navLink(VISITOR_DOMESTIC.path, onNavigate)}>All domestic flights for visitors</a></li>
          <li><a {...navLink('/flights', onNavigate)}>International flights from Nepal</a></li>
        </ul>
      </div>

      <FareRequestForm
        defaultFrom="Kathmandu"
        defaultTo=""
        defaultTraveller="Personal agent / VIP / business"
        routeLabel="personal-agent"
        heading="Request your personal agent"
        intro="Tell us your dates and who is travelling. WhatsApp opens with your details ready and an agent takes it from there."
      />
    </Shell>
  );
}

export function NotFoundPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <main id="main-content">
      <section className="seo-page-hero on-dark">
        <div className="container">
          <h1 className="seo-hero-title">Page not found</h1>
          <p className="seo-hero-lead">
            This page doesn’t exist or has moved. Try our flight routes, or message us on WhatsApp
            and we’ll find your fare.
          </p>
          <div className="seo-hero-actions">
            <a
              href="/flights"
              className="btn-primary seo-hero-btn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/flights');
              }}
            >
              See all flight routes
            </a>
            <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" className="seo-hero-wa-btn">
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp us</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export function LandingPage({ path, onNavigate }: LandingProps) {
  if (path === AUSTRALIA_HUB.path) return <AustraliaHub onNavigate={onNavigate} />;
  if (path === STUDENT_AUSTRALIA.path) return <StudentAustralia onNavigate={onNavigate} />;
  if (path === PAY_FROM_AUSTRALIA.path) return <PayFromAustralia onNavigate={onNavigate} />;
  if (path === FARE_REQUEST_PAGE.path) return <FareRequestPage onNavigate={onNavigate} />;
  if (path === VISITOR_DOMESTIC.path) return <VisitorDomestic onNavigate={onNavigate} />;
  if (path === TREKKER_FLIGHTS.path) return <TrekkerFlights onNavigate={onNavigate} />;
  if (path === INDIA_DOMESTIC.path) return <IndiaDomestic onNavigate={onNavigate} />;
  if (path === VISITOR_DOMESTIC_ZH.path) return <LocalVisitorPage meta={VISITOR_DOMESTIC_ZH} t={ZH} onNavigate={onNavigate} />;
  if (path === VISITOR_DOMESTIC_FR.path) return <LocalVisitorPage meta={VISITOR_DOMESTIC_FR} t={FR} onNavigate={onNavigate} />;
  if (path === VISITOR_DOMESTIC_NL.path) return <LocalVisitorPage meta={VISITOR_DOMESTIC_NL} t={NL} onNavigate={onNavigate} />;
  if (path === PERSONAL_AGENT_PAGE.path) return <PersonalAgent onNavigate={onNavigate} />;
  return <NotFoundPage onNavigate={onNavigate} />;
}

