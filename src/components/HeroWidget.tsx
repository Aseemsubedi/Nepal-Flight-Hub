import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Search,
  TicketCheck,
  Umbrella,
  User,
  Users,
} from 'lucide-react';
import {
  BRAND,
  INTERNATIONAL_AIRLINES,
  NEPAL_DOMESTIC_AIRPORTS,
  PASSPORT_COUNTRIES,
  VISA_COUNTRIES,
  VISA_TYPES,
} from '../data/travelData';
import { CHECKIN_AIRLINES } from '../data/airlinesCheckin';
import { AirlineLogo } from './AirlineLogo';
import { AirportAutocomplete, loadGlobalAirports } from './AirportAutocomplete';
import { submitLeadNotification } from '../services/leadDelivery';
import { rememberSearch, saveLeadToSheet } from '../services/leadSheet';
import './HeroWidget.css';

const TOUR_TYPES = [
  'Custom Tour / Tailor-Made Trip',
  'Nepal Trekking & Hiking',
  'Nepal Holiday & Cultural Tour',
  'International Vacation Package',
  'Family / Group Tour',
  'Honeymoon & Luxury Escape',
  'Pilgrimage & Heritage Tour',
] as const;

export type WidgetTab = 'flights' | 'vacations' | 'visa' | 'checkin';
type FlightScope = 'domestic' | 'international';
type CabinClass = 'Economy' | 'Premium economy' | 'Business' | 'First';
type FareCategory = 'Regular' | 'Student' | 'Senior Citizen';

export interface SearchQuotePayload {
  title: string;
  summary: string;
  details: string[];
}

interface HeroWidgetProps {
  activeTab: WidgetTab;
  onTabChange: (tab: WidgetTab) => void;
  onSubmitSearch: (payload: SearchQuotePayload) => void;
  onNavigate?: (path: string) => void;
}

export function HeroWidget({
  activeTab,
  onTabChange,
  onSubmitSearch,
  onNavigate,
}: HeroWidgetProps) {
  const [flightScope, setFlightScope] = useState<FlightScope>('domestic');
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');

  // Domestic Nepal flight state
  const [domesticFrom, setDomesticFrom] = useState('KATHMANDU');
  const [domesticTo, setDomesticTo] = useState('POKHARA');
  const [domesticAdults, setDomesticAdults] = useState(1);
  const [domesticChildren, setDomesticChildren] = useState(0);
  const [domesticNationality, setDomesticNationality] = useState<'Nepali' | 'Indian' | 'Foreigner'>('Nepali');

  // International flight state
  const [fromCity, setFromCity] = useState('Kathmandu (KTM)');
  const [toCity, setToCity] = useState('Sydney (SYD)');
  const [intlToError, setIntlToError] = useState(false);

  useEffect(() => {
    void loadGlobalAirports();
  }, []);
  const [departDate, setDepartDate] = useState('2026-12-15');
  const [returnDate, setReturnDate] = useState('2026-12-24');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabinClass, setCabinClass] = useState<CabinClass>('Economy');
  const [paxDropdownOpen, setPaxDropdownOpen] = useState(false);
  const [directFlightOnly, setDirectFlightOnly] = useState(false);
  const [nepalCitizenBenefit, setNepalCitizenBenefit] = useState(false);
  const [fareCategory, setFareCategory] = useState<FareCategory>('Regular');
  const [preferredAirline, setPreferredAirline] = useState('Any Airline (Best Fare)');
  const [flightPreloadText, setFlightPreloadText] = useState<string | null>(null);
  const flightSearchTimerRef = useRef<number | null>(null);
  const paxPopoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab !== 'flights' && flightSearchTimerRef.current) {
      window.clearTimeout(flightSearchTimerRef.current);
      flightSearchTimerRef.current = null;
      setFlightPreloadText(null);
    }
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (flightSearchTimerRef.current) {
        window.clearTimeout(flightSearchTimerRef.current);
      }
    };
  }, []);

  // Visa Assistance state
  const [passportCountry, setPassportCountry] = useState(PASSPORT_COUNTRIES[0]);
  const [visaCountry, setVisaCountry] = useState(VISA_COUNTRIES[0]);
  const [visaType, setVisaType] = useState(VISA_TYPES[0]);
  const [visaDate, setVisaDate] = useState('2027-01-15');
  const [visaApplicants, setVisaApplicants] = useState(1);
  const [visaName, setVisaName] = useState('');
  const [visaPhone, setVisaPhone] = useState('');
  const [visaEmail, setVisaEmail] = useState('');
  const [visaSuccess, setVisaSuccess] = useState<{ msg: string; waUrl: string } | null>(null);

  // Vacations & Custom Tours Order state
  const [selectedTourOption, setSelectedTourOption] = useState('Custom Tour / Tailor-Made Trip');
  const [vacFromCity, setVacFromCity] = useState('Kathmandu / Kushma');
  const [vacDestination, setVacDestination] = useState('');
  const [vacStartDate, setVacStartDate] = useState('2026-12-20');
  const [vacEndDate, setVacEndDate] = useState('2026-12-26');
  const [vacAdults, setVacAdults] = useState(2);
  const [vacChildren, setVacChildren] = useState(0);
  const [vacStayTier, setVacStayTier] = useState('3-Star Hotel / Homestay');
  const [vacTransport, setVacTransport] = useState('Private Jeep / Car + Flights');
  const [vacName, setVacName] = useState('');
  const [vacPhone, setVacPhone] = useState('');
  const [vacEmail, setVacEmail] = useState('');
  const [vacNotes, setVacNotes] = useState('');
  const [vacSuccess, setVacSuccess] = useState<{ msg: string; waUrl: string } | null>(null);

  // Quick Self Check-In state inside hero widget
  const [heroCheckinQuery, setHeroCheckinQuery] = useState('');

  const quickCheckinMatches = heroCheckinQuery.trim()
    ? CHECKIN_AIRLINES.filter((a) => {
        const q = heroCheckinQuery.trim().toLowerCase();
        return (
          a.name.toLowerCase().includes(q) ||
          a.code.toLowerCase().includes(q) ||
          a.domain.toLowerCase().includes(q)
        );
      }).slice(0, 4)
    : CHECKIN_AIRLINES.filter((a) => a.featured).slice(0, 4);

  useEffect(() => {
    if (!paxDropdownOpen) return;
    const onPointerDown = (ev: MouseEvent) => {
      if (paxPopoverRef.current && !paxPopoverRef.current.contains(ev.target as Node)) {
        setPaxDropdownOpen(false);
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setPaxDropdownOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [paxDropdownOpen]);

  const totalIntlPassengers = adults + children + infants;
  const intlPassengerSummary = `${totalIntlPassengers} ${
    totalIntlPassengers === 1 ? 'Passenger' : 'Passengers'
  } | ${cabinClass}`;

  const handleSwapAirports = () => {
    if (activeTab === 'flights' && flightScope === 'domestic') {
      setDomesticFrom(domesticTo);
      setDomesticTo(domesticFrom);
    } else {
      setFromCity(toCity);
      setToCity(fromCity);
    }
  };

  const startPreloadedFlightQuote = (preloadMsg: string, payload: SearchQuotePayload) => {
    if (flightSearchTimerRef.current) {
      window.clearTimeout(flightSearchTimerRef.current);
    }
    setFlightPreloadText(preloadMsg);
    flightSearchTimerRef.current = window.setTimeout(() => {
      setFlightPreloadText(null);
      flightSearchTimerRef.current = null;
      onSubmitSearch(payload);
    }, 2800);
  };

  const handleFlightsSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (flightPreloadText) return;

    if (flightScope === 'domestic') {
      const origin = domesticFrom || 'KATHMANDU';
      const destination = domesticTo || 'POKHARA';
      rememberSearch({
        from: origin,
        to: destination,
        departDate,
        returnDate: tripType === 'roundtrip' ? returnDate : '',
        tripType: tripType === 'roundtrip' ? 'Return' : 'One-way',
        passengers: `${domesticAdults} adult(s), ${domesticChildren} child(ren)`,
        nationality: domesticNationality,
        travellerType: 'Domestic flight (home search)',
      });
      startPreloadedFlightQuote(
        `Checking live seats & fares for ${origin} → ${destination} across Buddha, Yeti, Shree & Tara Air...`,
        {
          title: 'Nepal Domestic Quote',
          summary: `${origin} → ${destination} (${
            tripType === 'roundtrip' ? 'Round Trip' : 'One Way'
          })`,
          details: [
            `Departure: ${departDate || 'Flexible'}${
              tripType === 'roundtrip' ? ` · Return: ${returnDate || 'Flexible'}` : ''
            }`,
            `Passengers: ${domesticAdults} Adult${domesticAdults > 1 ? 's' : ''}${
              domesticChildren > 0
                ? `, ${domesticChildren} Child${domesticChildren > 1 ? 'ren' : ''}`
                : ''
            } · Nationality: ${domesticNationality}`,
            'We compare live fares across Buddha Air, Shree Airlines, Yeti Airlines, Saurya Airlines & Tara Air.',
          ],
        },
      );
      return;
    }

    if (
      !toCity.trim() ||
      toCity.trim().toLowerCase() === fromCity.trim().toLowerCase()
    ) {
      setIntlToError(true);
      document.getElementById('flight-to')?.focus();
      return;
    }
    setIntlToError(false);

    const paxParts = [`${adults} Adult${adults > 1 ? 's' : ''}`];
    if (children > 0) paxParts.push(`${children} Child${children > 1 ? 'ren' : ''}`);
    if (infants > 0) paxParts.push(`${infants} Infant${infants > 1 ? 's' : ''}`);

    const originLabel = fromCity || 'Kathmandu (KTM)';
    const destLabel = toCity.trim();
    rememberSearch({
      from: originLabel,
      to: destLabel,
      departDate,
      returnDate: tripType === 'roundtrip' ? returnDate : '',
      tripType: tripType === 'roundtrip' ? 'Return' : 'One-way',
      passengers: paxParts.join(', '),
      travellerType: fareCategory,
      nationality: nepalCitizenBenefit ? 'Nepali (citizen fare)' : '',
      cabinClass,
      airline: preferredAirline,
      notes: directFlightOnly ? 'Direct flights only' : '',
    });

    startPreloadedFlightQuote(
      `Checking live fares & baggage for ${originLabel} → ${destLabel} across partner airlines...`,
      {
        title: 'Live International Flight Quote',
        summary: `${originLabel} → ${destLabel} (${
          tripType === 'roundtrip' ? 'Round trip' : 'One way'
        })`,
        details: [
          `Departure: ${departDate || 'Flexible'}${
            tripType === 'roundtrip' ? ` · Return: ${returnDate || 'Flexible'}` : ''
          }`,
          `Travellers & Class: ${paxParts.join(', ')} · ${cabinClass}`,
          `Fare Category: ${fareCategory}${
            nepalCitizenBenefit ? ' · Nepal Citizen Fare Benefits Applied' : ''
          }${directFlightOnly ? ' · Direct Flights Only' : ''}`,
          `Preferred Airline: ${preferredAirline}`,
          'Our Kushma & Kathmandu international desk compares live airline fares with baggage and taxes.',
        ],
      },
    );
  };

  const handleVisaSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const summaryText = [
      'Namaste Nepal Flight Hub, I would like assistance:',
      'Visa & Passport Assistance',
      `Summary: ${passportCountry} → ${visaCountry} (${visaType})`,
      'Details:',
      `- Applicants: ${visaApplicants}`,
      `- Target Date: ${visaDate || 'Flexible'}`,
      '__________________________________',
      `Name: ${visaName}`,
      `Contact Number: ${visaPhone}`,
      `Email: ${visaEmail}`,
    ].join('\n');
    const waUrl = `https://wa.me/9779857619999?text=${encodeURIComponent(summaryText)}`;

    submitLeadNotification({
      category: 'Visa Assistance',
      subject: `${visaCountry} — ${visaType}`,
      name: visaName,
      phone: visaPhone,
      email: visaEmail,
      summary: `${passportCountry} passport · ${visaApplicants} applicant(s) · Target Date: ${visaDate || 'Flexible'}`,
      details: summaryText,
    });

    saveLeadToSheet({
      source: 'Visa form',
      name: visaName,
      phone: visaPhone,
      email: visaEmail,
      to: visaCountry,
      departDate: visaDate,
      passengers: String(visaApplicants),
      nationality: passportCountry,
      notes: `Visa type: ${visaType}`,
    });
    setVisaSuccess({
      msg: `Thank you, ${visaName}! A real Nepal Flight Hub visa specialist will call ${visaPhone} within 15 minutes for ${visaCountry} (${visaType} · ${passportCountry} · ${visaApplicants} applicant${visaApplicants > 1 ? 's' : ''}).`,
      waUrl,
    });
    setVisaName('');
    setVisaPhone('');
    setVisaEmail('');
  };

  const handleVacationSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const destLabel = vacDestination.trim() || selectedTourOption;
    const orderLines = [
      'Namaste Nepal Flight Hub, I would like assistance:',
      'Full Itinerary & Tour Quote',
      `Summary: ${vacFromCity || 'Nepal'} → ${destLabel}`,
      'Details:',
      `- Tour Type: ${selectedTourOption}`,
      `- Dates: ${vacStartDate || 'Flexible'} · Return: ${vacEndDate || 'Flexible'}`,
      `- Travelers: ${vacAdults} Adult${vacAdults > 1 ? 's' : ''}${
        vacChildren > 0 ? `, ${vacChildren} Child${vacChildren > 1 ? 'ren' : ''}` : ''
      }`,
      `- Stay & Transport: ${vacStayTier} · ${vacTransport}`,
      '__________________________________',
      `Name: ${vacName}`,
      `Contact Number: ${vacPhone}`,
      `Email: ${vacEmail}`,
      `Preferred Dates / Notes: ${vacNotes.trim()}`,
    ];
    const waUrl = `https://wa.me/9779857619999?text=${encodeURIComponent(orderLines.join('\n'))}`;

    submitLeadNotification({
      category: 'Vacations & Tours',
      subject: `${selectedTourOption}: ${destLabel}`,
      name: vacName,
      phone: vacPhone,
      email: vacEmail,
      summary: `${vacFromCity || 'Nepal'} → ${destLabel} (${vacStartDate || 'Flexible'} to ${vacEndDate || 'Flexible'})`,
      details: orderLines.join('\n'),
    });

    saveLeadToSheet({
      source: 'Holiday / tour form',
      name: vacName,
      phone: vacPhone,
      email: vacEmail,
      from: vacFromCity,
      to: destLabel,
      departDate: vacStartDate,
      returnDate: vacEndDate,
      passengers: `${vacAdults} adult(s), ${vacChildren} child(ren)`,
      notes: [`Tour: ${selectedTourOption}`, `Stay: ${vacStayTier}`, `Transport: ${vacTransport}`, vacNotes.trim()]
        .filter(Boolean)
        .join(' | '),
    });
    setVacSuccess({
      msg: `Request received for ${destLabel}! Our real travel specialists will send your full itinerary & quote and call ${vacPhone} within 15 minutes.`,
      waUrl,
    });
    setVacName('');
    setVacPhone('');
    setVacEmail('');
    setVacNotes('');
  };

  return (
    <section id="hero-booking" className="hero-section on-dark">
      <div className="hero-overlay" aria-hidden="true" />
      <div className="container hero-content">
        <h1 className="hero-title">
          Air Tickets from Nepal: International &amp; Domestic Flights, Booked by Real Agents
        </h1>
        <p className="hero-subtitle">
          Kathmandu to Australia, Dubai, Qatar, Malaysia, Korea, Japan, UK and India, plus every
          domestic route. Student and work fares checked against your visa. Real travel experts at{' '}
          <a href={BRAND.phoneHref} className="hero-phone-highlight">
            {BRAND.phoneDisplay}
          </a>{' '}
          are waiting to serve you 24/7.
        </p>

        <div className="booking-widget" role="region" aria-label="Flights and Visa Assistance widget">
          <div className="widget-tabs" role="tablist" aria-label="Booking categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'flights'}
              className={`widget-tab ${activeTab === 'flights' ? 'is-active' : ''}`}
              onClick={() => {
                onTabChange('flights');
                setVisaSuccess(null);
                setVacSuccess(null);
              }}
            >
              <Plane size={17} aria-hidden="true" />
              <span>Flights</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'vacations'}
              className={`widget-tab ${activeTab === 'vacations' ? 'is-active' : ''}`}
              onClick={() => {
                onTabChange('vacations');
                setPaxDropdownOpen(false);
                setVisaSuccess(null);
              }}
            >
              <Umbrella size={17} aria-hidden="true" />
              <span>Vacations</span>
            </button>

            <button
              id="visa-assistance"
              type="button"
              role="tab"
              aria-selected={activeTab === 'visa'}
              className={`widget-tab ${activeTab === 'visa' ? 'is-active' : ''}`}
              onClick={() => {
                onTabChange('visa');
                setPaxDropdownOpen(false);
                setVacSuccess(null);
              }}
            >
              <FileCheck2 size={17} aria-hidden="true" />
              <span>Visa Assistance</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'checkin'}
              className={`widget-tab ${activeTab === 'checkin' ? 'is-active' : ''}`}
              onClick={() => {
                onTabChange('checkin');
                setPaxDropdownOpen(false);
                setVisaSuccess(null);
                setVacSuccess(null);
              }}
            >
              <TicketCheck size={17} aria-hidden="true" />
              <span>Self Check-In</span>
            </button>
          </div>

          <div className="widget-body">
            {activeTab === 'flights' && (
              <form className="widget-form" onSubmit={handleFlightsSubmit} noValidate>
                <div className="trip-controls">
                  <div className="flight-scope-toggle" role="group" aria-label="Flight type">
                    <button
                      type="button"
                      className={`scope-pill ${flightScope === 'domestic' ? 'is-active' : ''}`}
                      onClick={() => {
                        setFlightScope('domestic');
                        setPaxDropdownOpen(false);
                      }}
                    >
                      Domestic (Nepal)
                    </button>
                    <button
                      type="button"
                      className={`scope-pill ${flightScope === 'international' ? 'is-active' : ''}`}
                      onClick={() => {
                        setFlightScope('international');
                        setIntlToError(false);
                      }}
                    >
                      International
                    </button>
                  </div>

                  <label className="radio-pill">
                    <input
                      type="radio"
                      name="flightTripType"
                      checked={tripType === 'oneway'}
                      onChange={() => setTripType('oneway')}
                    />
                    <span>One way</span>
                  </label>
                  <label className="radio-pill">
                    <input
                      type="radio"
                      name="flightTripType"
                      checked={tripType === 'roundtrip'}
                      onChange={() => setTripType('roundtrip')}
                    />
                    <span>Round trip</span>
                  </label>
                </div>

                {flightScope === 'domestic' ? (
                  <div className="domestic-search-grid">
                    <div className="intl-route-pair">
                      <div className="intl-field-card">
                        <label htmlFor="domestic-from" className="intl-field-label">
                          Depart From :
                        </label>
                        <select
                          id="domestic-from"
                          className="domestic-card-select"
                          value={domesticFrom}
                          onChange={(e) => setDomesticFrom(e.target.value)}
                          required
                        >
                          <option value="" disabled>
                            From (Airport, City)
                          </option>
                          {NEPAL_DOMESTIC_AIRPORTS.map((airport) => (
                            <option key={airport.value} value={airport.value}>
                              {airport.value}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="button"
                        className="swap-btn"
                        aria-label="Swap origin and destination"
                        onClick={handleSwapAirports}
                      >
                        <ArrowLeftRight size={15} aria-hidden="true" />
                      </button>

                      <div className="intl-field-card">
                        <label htmlFor="domestic-to" className="intl-field-label">
                          Arrival To :
                        </label>
                        <select
                          id="domestic-to"
                          className="domestic-card-select"
                          value={domesticTo}
                          onChange={(e) => setDomesticTo(e.target.value)}
                          required
                        >
                          <option value="" disabled>
                            To (Airport, City)
                          </option>
                          {NEPAL_DOMESTIC_AIRPORTS.map((airport) => (
                            <option key={airport.value} value={airport.value}>
                              {airport.value}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="intl-field-card">
                      <label htmlFor="flight-depart" className="intl-field-label">
                        Departure Date :
                      </label>
                      <input
                        id="flight-depart"
                        type="date"
                        className="intl-date-input"
                        value={departDate}
                        onChange={(e) => setDepartDate(e.target.value)}
                      />
                    </div>

                    <div className={`intl-field-card ${tripType === 'oneway' ? 'is-disabled' : ''}`}>
                      <label htmlFor="flight-return" className="intl-field-label">
                        Return Date :
                      </label>
                      <input
                        id="flight-return"
                        type="date"
                        className="intl-date-input"
                        value={returnDate}
                        disabled={tripType === 'oneway'}
                        onChange={(e) => setReturnDate(e.target.value)}
                      />
                    </div>

                    <div className="domestic-pax-trio">
                      <div className="intl-field-card">
                        <label htmlFor="domestic-adult" className="intl-field-label">
                          Adult :
                        </label>
                        <select
                          id="domestic-adult"
                          className="domestic-card-select"
                          value={domesticAdults}
                          onChange={(e) => setDomesticAdults(Number(e.target.value))}
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="intl-field-card">
                        <label htmlFor="domestic-child" className="intl-field-label">
                          Child :
                        </label>
                        <select
                          id="domestic-child"
                          className="domestic-card-select"
                          value={domesticChildren}
                          onChange={(e) => setDomesticChildren(Number(e.target.value))}
                        >
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="intl-field-card">
                        <label htmlFor="domestic-nationality" className="intl-field-label">
                          Nationality :
                        </label>
                        <select
                          id="domestic-nationality"
                          className="domestic-card-select"
                          value={domesticNationality}
                          onChange={(e) =>
                            setDomesticNationality(
                              e.target.value as 'Nepali' | 'Indian' | 'Foreigner',
                            )
                          }
                        >
                          <option value="Nepali">Nepali</option>
                          <option value="Indian">Indian</option>
                          <option value="Foreigner">Foreigner</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn-primary widget-submit-btn"
                      disabled={Boolean(flightPreloadText)}
                    >
                      {flightPreloadText ? (
                        <>
                          <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                          <span>Wait...</span>
                        </>
                      ) : (
                        'Submit'
                      )}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="intl-search-grid">
                      <div className="intl-route-pair">
                        <AirportAutocomplete
                          id="flight-from"
                          label="From"
                          required
                          placeholder="From city or IATA (e.g. KTM)"
                          value={fromCity}
                          icon={<PlaneTakeoff size={15} className="intl-field-icon" aria-hidden="true" />}
                          onChange={setFromCity}
                        />

                        <button
                          type="button"
                          className="swap-btn"
                          aria-label="Swap origin and destination"
                          onClick={handleSwapAirports}
                        >
                          <ArrowLeftRight size={15} aria-hidden="true" />
                        </button>

                        <AirportAutocomplete
                          id="flight-to"
                          label="To"
                          required
                          placeholder="Where to ? (Australia, Japan, India, Europe...)"
                          value={toCity}
                          hasError={intlToError}
                          errorText="Select different destination"
                          icon={<PlaneLanding size={15} className="intl-field-icon" aria-hidden="true" />}
                          onChange={(nextVal) => {
                            setToCity(nextVal);
                            if (
                              nextVal.trim() &&
                              nextVal.trim().toLowerCase() !== fromCity.trim().toLowerCase()
                            ) {
                              setIntlToError(false);
                            }
                          }}
                        />
                      </div>

                      <div className="intl-field-card">
                        <label htmlFor="intl-depart" className="intl-field-label">
                          Departure<span>*</span>
                        </label>
                        <input
                          id="intl-depart"
                          type="date"
                          className="intl-date-input"
                          value={departDate}
                          onChange={(e) => setDepartDate(e.target.value)}
                        />
                      </div>

                      <div className={`intl-field-card ${tripType === 'oneway' ? 'is-disabled' : ''}`}>
                        <label htmlFor="intl-return" className="intl-field-label">
                          Return
                        </label>
                        <input
                          id="intl-return"
                          type="date"
                          className="intl-date-input"
                          value={returnDate}
                          disabled={tripType === 'oneway'}
                          onChange={(e) => setReturnDate(e.target.value)}
                        />
                      </div>

                      <div className="intl-pax-wrapper" ref={paxPopoverRef}>
                        <button
                          type="button"
                          className="intl-field-card intl-pax-trigger"
                          aria-expanded={paxDropdownOpen}
                          aria-haspopup="dialog"
                          onClick={() => setPaxDropdownOpen((prev) => !prev)}
                        >
                          <span className="intl-field-label">
                            Travellers | Class<span>*</span>
                          </span>
                          <span className="intl-pax-value">
                            <span>{intlPassengerSummary}</span>
                            <ChevronDown size={15} aria-hidden="true" />
                          </span>
                        </button>

                        {paxDropdownOpen && (
                          <div
                            className="intl-pax-popover"
                            role="dialog"
                            aria-label="Select passengers and cabin class"
                          >
                            <div className="pax-col">
                              <div className="pax-col-title">Select passenger</div>

                              <div className="pax-group">
                                <div className="pax-group-label">Adult age 12+</div>
                                <div className="pax-num-row">
                                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                                    <button
                                      key={n}
                                      type="button"
                                      className={`pax-num-btn ${adults === n ? 'is-selected' : ''}`}
                                      onClick={() => setAdults(n)}
                                    >
                                      {n}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="pax-group">
                                <div className="pax-group-label">Children age 2-12</div>
                                <div className="pax-num-row">
                                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                    <button
                                      key={n}
                                      type="button"
                                      className={`pax-num-btn ${children === n ? 'is-selected' : ''}`}
                                      onClick={() => setChildren(n)}
                                    >
                                      {n}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="pax-group">
                                <div className="pax-group-label">Infant age 0-2</div>
                                <div className="pax-num-row">
                                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                    <button
                                      key={n}
                                      type="button"
                                      className={`pax-num-btn ${infants === n ? 'is-selected' : ''}`}
                                      onClick={() => setInfants(n)}
                                    >
                                      {n}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="cabin-col">
                              <div className="pax-col-title">Select class</div>
                              <div className="cabin-radio-list">
                                {(
                                  [
                                    'Economy',
                                    'Premium economy',
                                    'Business',
                                    'First',
                                  ] as CabinClass[]
                                ).map((cls) => (
                                  <label key={cls} className="cabin-radio-item">
                                    <span>{cls}</span>
                                    <input
                                      type="radio"
                                      name="intlCabinClass"
                                      checked={cabinClass === cls}
                                      onChange={() => setCabinClass(cls)}
                                    />
                                  </label>
                                ))}
                              </div>
                              <button
                                type="button"
                                className="pax-done-btn"
                                onClick={() => setPaxDropdownOpen(false)}
                              >
                                Done
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="btn-primary widget-submit-btn"
                        disabled={Boolean(flightPreloadText)}
                      >
                        {flightPreloadText ? (
                          <>
                            <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                            <span>Wait...</span>
                          </>
                        ) : (
                          'Search'
                        )}
                      </button>
                    </div>

                    <div className="intl-extra-options">
                      <label className="intl-checkbox">
                        <input
                          type="checkbox"
                          checked={directFlightOnly}
                          onChange={(e) => setDirectFlightOnly(e.target.checked)}
                        />
                        <span>Direct flight</span>
                      </label>

                      <label className="intl-checkbox">
                        <input
                          type="checkbox"
                          checked={nepalCitizenBenefit}
                          onChange={(e) => setNepalCitizenBenefit(e.target.checked)}
                        />
                        <span>Nepal Citizens! Click here to avail the fare benefits</span>
                      </label>

                      <div className="intl-bottom-bar">
                        <div className="fare-category-row">
                          <span className="fare-category-label">Fare category :</span>
                          {(['Regular', 'Student', 'Senior Citizen'] as FareCategory[]).map((cat) => (
                            <label key={cat} className="radio-pill">
                              <input
                                type="radio"
                                name="intlFareCategory"
                                checked={fareCategory === cat}
                                onChange={() => setFareCategory(cat)}
                              />
                              <span>{cat}</span>
                            </label>
                          ))}
                        </div>

                        <div className="preferred-airline-wrap">
                          <label htmlFor="intl-preferred-airline" className="fare-category-label">
                            Preferred airline :
                          </label>
                          <select
                            id="intl-preferred-airline"
                            className="preferred-airline-select"
                            value={preferredAirline}
                            onChange={(e) => setPreferredAirline(e.target.value)}
                          >
                            {INTERNATIONAL_AIRLINES.map((airline) => (
                              <option key={airline} value={airline}>
                                {airline}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {flightPreloadText && (
                  <div className="flight-preload-bar" role="status" aria-live="polite">
                    <div className="flight-preload-row">
                      <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                      <span>{flightPreloadText}</span>
                    </div>
                    <div className="flight-preload-track" aria-hidden="true">
                      <div className="flight-preload-fill" />
                    </div>
                  </div>
                )}
              </form>
            )}

            {activeTab === 'vacations' && (
              <form className="widget-form" onSubmit={handleVacationSubmit} noValidate>
                <div className="trip-controls">
                  <span className="visa-intro-pill">
                    Order Any Holiday Package, Nepal Trek, or Custom Guided Tour
                  </span>
                  <span className="callback-tag">Full Itineraries or Quote in 15 Mins</span>
                </div>

                <div className="vacation-top-grid">
                  <div className="intl-field-card">
                    <label htmlFor="vac-package" className="intl-field-label">
                      Tour Type<span>*</span>
                    </label>
                    <select
                      id="vac-package"
                      className="domestic-card-select"
                      value={selectedTourOption}
                      onChange={(e) => setSelectedTourOption(e.target.value)}
                    >
                      {TOUR_TYPES.map((tourType) => (
                        <option key={tourType} value={tourType}>
                          {tourType}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="vac-from" className="intl-field-label">
                      Departure City<span>*</span>
                    </label>
                    <input
                      id="vac-from"
                      type="text"
                      required
                      className="intl-date-input"
                      placeholder="Kathmandu / Pokhara / Kushma"
                      value={vacFromCity}
                      onChange={(e) => setVacFromCity(e.target.value)}
                    />
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="vac-dest" className="intl-field-label">
                      Destination / Tour Route<span>*</span>
                    </label>
                    <input
                      id="vac-dest"
                      type="text"
                      required
                      className="intl-date-input"
                      placeholder="e.g. Mustang, Thailand, Dubai, ABC..."
                      value={vacDestination}
                      onChange={(e) => setVacDestination(e.target.value)}
                    />
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="vac-start" className="intl-field-label">
                      Start Date<span>*</span>
                    </label>
                    <input
                      id="vac-start"
                      type="date"
                      required
                      className="intl-date-input"
                      value={vacStartDate}
                      onChange={(e) => setVacStartDate(e.target.value)}
                    />
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="vac-end" className="intl-field-label">
                      Return Date
                    </label>
                    <input
                      id="vac-end"
                      type="date"
                      className="intl-date-input"
                      value={vacEndDate}
                      onChange={(e) => setVacEndDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="vacation-mid-grid">
                  <div className="domestic-pax-trio">
                    <div className="intl-field-card">
                      <label htmlFor="vac-adults" className="intl-field-label">
                        Adults
                      </label>
                      <select
                        id="vac-adults"
                        className="domestic-card-select"
                        value={vacAdults}
                        onChange={(e) => setVacAdults(Number(e.target.value))}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="intl-field-card">
                      <label htmlFor="vac-children" className="intl-field-label">
                        Children
                      </label>
                      <select
                        id="vac-children"
                        className="domestic-card-select"
                        value={vacChildren}
                        onChange={(e) => setVacChildren(Number(e.target.value))}
                      >
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="intl-field-card">
                      <label htmlFor="vac-stay" className="intl-field-label">
                        Stay / Hotel Tier
                      </label>
                      <select
                        id="vac-stay"
                        className="domestic-card-select"
                        value={vacStayTier}
                        onChange={(e) => setVacStayTier(e.target.value)}
                      >
                        <option>Budget / Teahouse / Homestay</option>
                        <option>3-Star Hotel / Homestay</option>
                        <option>4-Star Comfort Resort</option>
                        <option>5-Star Luxury</option>
                      </select>
                    </div>
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="vac-transport" className="intl-field-label">
                      Transport &amp; Inclusions
                    </label>
                    <select
                      id="vac-transport"
                      className="domestic-card-select"
                      value={vacTransport}
                      onChange={(e) => setVacTransport(e.target.value)}
                    >
                      <option>Private Jeep / Car + Flights</option>
                      <option>Land Package Only (Hotels + Transfers + Guide)</option>
                      <option>Full All-Inclusive (Flights + Visa + Hotels + Guide)</option>
                      <option>Trek Permits + Guide + Porter Only</option>
                    </select>
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="vac-notes" className="intl-field-label">
                      Special Requests / Notes
                    </label>
                    <input
                      id="vac-notes"
                      type="text"
                      className="intl-date-input"
                      placeholder="Meals, room sharing, private Scorpio..."
                      value={vacNotes}
                      onChange={(e) => setVacNotes(e.target.value)}
                    />
                  </div>
                </div>

                <div className="fields-row-callback-bottom is-vacation-row">
                  <div className="input-wrap">
                    <div className="input-box">
                      <input
                        type="text"
                        required
                        placeholder="Full Name*"
                        aria-label="Full Name"
                        value={vacName}
                        onChange={(e) => setVacName(e.target.value)}
                      />
                      <User size={16} className="input-icon" aria-hidden="true" />
                    </div>
                    <span className="field-error-msg">Please enter your name.</span>
                  </div>

                  <div className="input-wrap">
                    <div className="input-box">
                      <input
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp*"
                        aria-label="Phone or WhatsApp Number"
                        value={vacPhone}
                        onChange={(e) => setVacPhone(e.target.value)}
                      />
                      <Phone size={16} className="input-icon" aria-hidden="true" />
                    </div>
                    <span className="field-error-msg">Please enter a valid contact number.</span>
                  </div>

                  <div className="input-wrap">
                    <div className="input-box">
                      <input
                        type="email"
                        required
                        placeholder="Email*"
                        aria-label="Email Address"
                        value={vacEmail}
                        onChange={(e) => setVacEmail(e.target.value)}
                      />
                      <Mail size={16} className="input-icon" aria-hidden="true" />
                    </div>
                    <span className="field-error-msg">Please enter a valid email address.</span>
                  </div>

                  <button type="submit" className="btn-primary widget-callback-btn">
                    Request Full Itinerary or Quote
                  </button>
                </div>

                <p className="callback-footnote">
                  No AI bots — a real Nepal Flight Hub specialist sends your full itinerary or quote
                  &amp; calls within 15 minutes, 24/7.
                </p>

                {vacSuccess && (
                  <div className="callback-success visa-success-row" role="status" aria-live="polite">
                    <span>
                      {vacSuccess.msg}{' '}
                      {onNavigate && (
                        <a
                          href="/guides/human-agent-vs-booking-apps"
                          style={{ color: '#063970', fontWeight: 700 }}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/guides/human-agent-vs-booking-apps');
                          }}
                        >
                          While you wait: Why Human Experts Beat Bots →
                        </a>
                      )}
                    </span>
                    <a
                      href={vacSuccess.waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="visa-wa-send-btn"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>Send Full Itinerary / Quote Request on WhatsApp</span>
                    </a>
                  </div>
                )}
              </form>
            )}

            {activeTab === 'visa' && (
              <form className="widget-form" onSubmit={handleVisaSubmit} noValidate>
                <div className="trip-controls">
                  <span className="visa-intro-pill">
                    Australia · Japan · UK · Schengen Europe · USA · Canada · UAE
                  </span>
                  <span className="callback-tag">
                    Document Review, Appointments &amp; Travel Insurance
                  </span>
                </div>

                <div className="visa-top-grid">
                  <div className="intl-field-card">
                    <label htmlFor="visa-passport" className="intl-field-label">
                      Passport Held<span>*</span>
                    </label>
                    <select
                      id="visa-passport"
                      className="domestic-card-select"
                      value={passportCountry}
                      onChange={(e) => setPassportCountry(e.target.value)}
                      required
                    >
                      {PASSPORT_COUNTRIES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="visa-country" className="intl-field-label">
                      Destination Country<span>*</span>
                    </label>
                    <select
                      id="visa-country"
                      className="domestic-card-select"
                      value={visaCountry}
                      onChange={(e) => setVisaCountry(e.target.value)}
                      required
                    >
                      {VISA_COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="visa-type" className="intl-field-label">
                      Visa / Passport Service<span>*</span>
                    </label>
                    <select
                      id="visa-type"
                      className="domestic-card-select"
                      value={visaType}
                      onChange={(e) => setVisaType(e.target.value)}
                      required
                    >
                      {VISA_TYPES.map((vt) => (
                        <option key={vt} value={vt}>
                          {vt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="intl-field-card">
                    <label htmlFor="visa-date" className="intl-field-label">
                      Intended Travel Date
                    </label>
                    <input
                      id="visa-date"
                      type="date"
                      className="intl-date-input"
                      value={visaDate}
                      onChange={(e) => setVisaDate(e.target.value)}
                    />
                  </div>

                  <div className="intl-field-card">
                    <span className="intl-field-label">Applicants</span>
                    <div className="visa-stepper">
                      <button
                        type="button"
                        className="visa-step-btn"
                        aria-label="Decrease applicants"
                        onClick={() => setVisaApplicants((n) => Math.max(1, n - 1))}
                      >
                        −
                      </button>
                      <span className="visa-step-count">
                        <Users size={14} className="intl-field-icon" aria-hidden="true" />
                        <strong>{visaApplicants}</strong>
                      </span>
                      <button
                        type="button"
                        className="visa-step-btn"
                        aria-label="Add applicant"
                        onClick={() => setVisaApplicants((n) => Math.min(20, n + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="fields-row-callback-bottom">
                  <div className="input-wrap">
                    <div className="input-box">
                      <input
                        type="text"
                        required
                        placeholder="Full Name*"
                        aria-label="Full Name"
                        value={visaName}
                        onChange={(e) => setVisaName(e.target.value)}
                      />
                      <User size={16} className="input-icon" aria-hidden="true" />
                    </div>
                    <span className="field-error-msg">Please enter your name.</span>
                  </div>

                  <div className="input-wrap">
                    <div className="input-box">
                      <input
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp*"
                        aria-label="Phone or WhatsApp Number"
                        value={visaPhone}
                        onChange={(e) => setVisaPhone(e.target.value)}
                      />
                      <Phone size={16} className="input-icon" aria-hidden="true" />
                    </div>
                    <span className="field-error-msg">Please enter a valid phone number.</span>
                  </div>

                  <div className="input-wrap">
                    <div className="input-box">
                      <input
                        type="email"
                        required
                        placeholder="Email*"
                        aria-label="Email Address"
                        value={visaEmail}
                        onChange={(e) => setVisaEmail(e.target.value)}
                      />
                      <Mail size={16} className="input-icon" aria-hidden="true" />
                    </div>
                    <span className="field-error-msg">Please enter a valid email address.</span>
                  </div>

                  <button type="submit" className="btn-primary widget-callback-btn">
                    Request Visa Help
                  </button>
                </div>

                <p className="callback-footnote">
                  No AI bots — a real Nepal Flight Hub visa specialist calls or WhatsApps you within 15
                  minutes, 24/7.
                </p>

                {visaSuccess && (
                  <div className="callback-success visa-success-row" role="status" aria-live="polite">
                    <span>
                      {visaSuccess.msg}{' '}
                      {onNavigate && (
                        <a
                          href="/guides/human-agent-vs-booking-apps"
                          style={{ color: '#063970', fontWeight: 700 }}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/guides/human-agent-vs-booking-apps');
                          }}
                        >
                          While you wait: Why Human Experts Beat Bots →
                        </a>
                      )}
                    </span>
                    <a
                      href={visaSuccess.waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="visa-wa-send-btn"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                  </div>
                )}
              </form>
            )}

            {activeTab === 'checkin' && (
              <div className="hero-checkin-panel">
                <div className="hero-checkin-top">
                  <div className="input-box hero-checkin-search">
                    <Search size={16} className="hero-checkin-icon" aria-hidden="true" />
                    <input
                      type="search"
                      aria-label="Search airline for web check-in"
                      placeholder="Type airline name or 2-letter IATA code (e.g. Buddha Air, RA, QR, EK)"
                      value={heroCheckinQuery}
                      onChange={(e) => setHeroCheckinQuery(e.target.value)}
                    />
                  </div>

                  <a href="#self-checkin" className="btn-primary hero-checkin-all-btn">
                    Browse All {CHECKIN_AIRLINES.length} Airlines ↓
                  </a>
                </div>

                <div className="hero-checkin-quick-grid">
                  {quickCheckinMatches.length === 0 ? (
                    <p className="hero-checkin-empty">
                      No matching airline found —{' '}
                      <a href={BRAND.phoneHref}>call {BRAND.phoneDisplay}</a> for help retrieving your
                      PNR.
                    </p>
                  ) : (
                    quickCheckinMatches.map((airline) => (
                      <a
                        key={`hero-ci-${airline.code}-${airline.name}`}
                        href={airline.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-checkin-chip"
                      >
                        <AirlineLogo code={airline.code} name={airline.name} size="sm" />
                        <span className="hero-ci-name">
                          <strong>{airline.name}</strong>
                          <span>{airline.code} · {airline.domain}</span>
                        </span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
