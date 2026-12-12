import type { FlightRouteSeo } from './seoRoutes';

/**
 * Domestic airline facts used on every domestic route page and in the
 * "Buddha Air vs Yeti vs Shree" guide.
 * Sources (checked 12 Dec 2026):
 * - Passengers 2025: Kathmandu Post, 31 Jan 2026 ("domestic air traffic hits record high in 2025"):
 *   4.56M total; Buddha 2.56M, Yeti just over 1M, Shree 870,282, Summit 22,692, Tara 22,574, Sita 19,196, Nepal Airlines 11,007.
 * - Buddha Air fleet/network: Kathmandu Post, 9 Dec 2026 ("how Buddha Air outlasted its competitors"):
 *   100+ flights a day to 13 Nepali cities plus Varanasi and Kolkata; first ATR 72-600 in service from 4 Sep 2026.
 * - Fleets of Yeti, Shree, Tara, Saurya, Nepal Airlines: aviospace.org "Who are Nepal's main airlines in 2025".
 * - Saurya resumed flights after CAAN permission, Feb 2026 (Ratopati, 9 Feb 2026), starting with one aircraft.
 * - Fuel: ATF for domestic carriers up 97.63% on 1 Apr 2026; Buddha Air cut at least 25% of daily flights
 *   (Kathmandu Post, 14 Apr 2026).
 */
export interface DomesticAirlineFact {
  name: string;
  aircraft: string;
  share2025: string;
  note: string;
}

export const DOMESTIC_AIRLINES: Record<string, DomesticAirlineFact> = {
  buddha: {
    name: 'Buddha Air',
    aircraft: 'ATR 72 turboprop (new ATR 72-600s from Sept 2026)',
    share2025: 'About 56% (2.56 million passengers), the largest',
    note: 'Most flights and departure times on main routes; 13 Nepali cities plus Varanasi and Kolkata.',
  },
  yeti: {
    name: 'Yeti Airlines',
    aircraft: 'ATR 72 / ATR 42 turboprop',
    share2025: 'About 22% (just over 1 million passengers)',
    note: 'Second largest by passengers. Its sister airline Tara Air flies the mountain airstrips.',
  },
  shree: {
    name: 'Shree Airlines',
    aircraft: 'Bombardier CRJ jet or Dash 8 turboprop',
    share2025: 'About 19% (870,282 passengers, up 25% on 2024)',
    note: 'The only large domestic airline flying regional jets; fastest-growing of the big three in 2025.',
  },
  saurya: {
    name: 'Saurya Airlines',
    aircraft: 'Bombardier CRJ-200 jet',
    share2025: 'Small: flights resumed in 2026 with one aircraft',
    note: 'Limited seats and days; we check if it is flying on your date.',
  },
  tara: {
    name: 'Tara Air',
    aircraft: 'DHC-6 Twin Otter',
    share2025: 'About 0.5% (mountain routes only)',
    note: 'Yeti group airline for short mountain airstrips such as Lukla and Jomsom.',
  },
  summit: {
    name: 'Summit Air',
    aircraft: 'Small short-runway (STOL) aircraft',
    share2025: 'About 0.5% (mountain routes only)',
    note: 'Mountain airstrip specialist, including Lukla.',
  },
  sita: {
    name: 'Sita Air',
    aircraft: 'Small short-runway (STOL) aircraft',
    share2025: 'About 0.4% (mountain routes only)',
    note: 'Mountain airstrip flights.',
  },
  nepal: {
    name: 'Nepal Airlines',
    aircraft: 'DHC-6 Twin Otter on domestic routes',
    share2025: 'About 0.2% of domestic passengers',
    note: 'The state airline; domestic flights mostly to remote airstrips.',
  },
};

const KEY_BY_PREFIX: [RegExp, string][] = [
  [/^buddha/i, 'buddha'],
  [/^yeti/i, 'yeti'],
  [/^shree/i, 'shree'],
  [/^saurya/i, 'saurya'],
  [/^tara/i, 'tara'],
  [/^summit/i, 'summit'],
  [/^sita/i, 'sita'],
  [/^nepal airlines/i, 'nepal'],
];

function airlineKeys(route: FlightRouteSeo): string[] {
  return route.airlines
    .map((a) => KEY_BY_PREFIX.find(([re]) => re.test(a.trim()))?.[1])
    .filter((k): k is string => Boolean(k));
}

type Section = NonNullable<FlightRouteSeo['extraSections']>[number];

function shortCity(name: string): string {
  return name.split(/[ ,(]/)[0];
}

/** Airline comparison + delay/rebooking sections for a domestic route page. */
export function domesticSections(route: FlightRouteSeo): Section[] {
  const keys = airlineKeys(route);
  const from = shortCity(route.fromCity);
  const to = shortCity(route.toCity);
  const sections: Section[] = [];
  if (keys.length > 0) {
    const names = keys.map((k) => DOMESTIC_AIRLINES[k].name);
    const mountain = route.toCode === 'MTN' || keys.some((k) => ['tara', 'summit', 'sita'].includes(k));
    const freq = route.frequency.charAt(0).toLowerCase() + route.frequency.slice(1).replace(/\.$/, '');
    const fareLine = mountain
      ? 'Foreign passport holders pay a US dollar fare; Nepali and Indian citizens pay the NPR fare.'
      : 'Fares for each airline sit within the official domestic fare band, so the price today depends mostly on which fare class is still open on your flight.';
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}` : names[0];
    sections.push({
      heading: route.toCode === 'MTN' ? `${list}: Everest mountain flights compared` : `${list}: ${from} to ${to} flights compared`,
      paragraphs: [
        `${names.length > 1 ? `${names.length} airlines fly` : `${names[0]} flies`} ${from} to ${to}: ${freq}. Flight time is ${route.flightDuration}. ${fareLine} Send us your date and we compare ${names.length > 1 ? 'all of them' : 'every flight'} in one message.`,
      ],
      table: {
        head: ['Airline', 'Aircraft', 'Share of Nepal domestic passengers (2025)', 'Good to know'],
        rows: keys.map((k) => {
          const a = DOMESTIC_AIRLINES[k];
          return [a.name, a.aircraft, a.share2025, a.note];
        }),
      },
      note: 'Passenger figures: Kathmandu Post (Jan 2026). Since April 2026 higher fuel prices have raised fuel surcharges and airlines have cut some daily flights, so check today’s timetable before you plan a same-day connection. Aircraft can change on the day.',
    });
  }
  if (route.fromCode === 'KTM' || route.fromCode === 'PKR') {
    const airport =
      route.fromCode === 'KTM'
        ? 'the domestic terminal at Tribhuvan International Airport, Kathmandu (a separate building next to the international terminal; tell your taxi "domestic")'
        : 'Pokhara International Airport';
    sections.push({
      heading: route.toCode === 'MTN' ? 'On the day: airport steps' : `On the day: ${from} airport steps`,
      bullets: [
        `Go to ${airport}.`,
        'Arrive at least 1 hour before departure. Counters close before the flight, and a late arrival can lose the seat.',
        'Carry the original ID named on the ticket: citizenship certificate, passport, national ID or driving licence for Nepalis; a passport for visitors.',
        'Check in at your airline’s counter, drop your bag (keep to the allowance on your ticket), then go through security to the gate.',
        'Keep the e-ticket we send on WhatsApp on your phone to show at the counter.',
      ],
    });
  }
  sections.push({
    heading: route.toCode === 'MTN' ? 'What if the mountain flight is delayed or cancelled?' : `What if my ${from} to ${to} flight is delayed or cancelled?`,
    bullets: [
      'Weather is the usual reason: morning fog and haze in Kathmandu in winter, cloud on mountain routes, and monsoon storms in summer.',
      'If the airline cancels, it moves you to its next available flight or refunds you under the fare rules of your ticket.',
      'If you booked with us, message us on WhatsApp or call: our team answers 24/7 and asks the airline to rebook you, or to refund you if you no longer want to fly.',
      'Missed a connection to an international flight because of a domestic delay? Leave a few hours between flights, or fly the day before for long-haul trips.',
    ],
    note: 'Changes and refunds follow each airline’s fare rules. We tell you any fee before we make the change.',
  });
  return sections;
}
