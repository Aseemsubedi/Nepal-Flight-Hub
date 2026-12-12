import { useState, type FormEvent } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { submitLeadNotification } from '../services/leadDelivery';
import { saveLeadToSheet } from '../services/leadSheet';
import { trackEvent, whatsappLink } from '../services/tracking';
import { LEADS_ENABLED, SERVICE_PROMISES } from '../config/siteConfig';
import { BRAND } from '../data/travelData';
import { PriceMatchNote } from './PriceMatchNote';
import './FareRequestForm.css';

interface FareRequestFormProps {
  defaultFrom?: string;
  defaultTo?: string;
  routeLabel?: string;
  heading?: string;
  intro?: string;
  defaultTraveller?: string;
}

const TRAVELLER_TYPES = [
  'Student',
  'Worker (Gulf, Malaysia, Korea, Japan)',
  'Family visit / holiday',
  'Business',
  'Tourist (foreign passport)',
  'Arriving in Nepal (need a domestic flight)',
  'Personal agent / VIP / business',
];

/**
 * Simple fare request: the visitor fills a short form, it opens WhatsApp with
 * every detail prefilled, and a copy goes to the inquiry email in the background.
 */
export function FareRequestForm({
  defaultFrom = 'Kathmandu',
  defaultTo = '',
  routeLabel,
  heading = 'Get today’s fare on WhatsApp',
  defaultTraveller,
  intro = 'Fill in your trip and press send. WhatsApp opens with your details ready, and a live agent replies with fares and baggage options. Once you pay, your ticket is usually issued within minutes through our IATA-accredited ticketing partners.',
}: FareRequestFormProps) {
  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState('1');
  const [travellerType, setTravellerType] = useState(defaultTraveller ?? TRAVELLER_TYPES[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hi Nepal Flight Hub, please send me a fare.',
      `Route: ${from || '?'} to ${to || '?'}`,
      `Depart: ${departDate || 'flexible'}`,
      `Return: ${returnDate || 'one-way'}`,
      `Passengers: ${passengers}`,
      `Traveller: ${travellerType}`,
      ...(name.trim() ? [`Name: ${name.trim()}`] : []),
      ...(phone.trim() ? [`My number: ${phone.trim()}`] : []),
    ];
    const message = lines.join('\n');

    submitLeadNotification({
      category: 'Fare Request Form',
      subject: `${from} to ${to}`,
      name,
      phone,
      summary: `${departDate || 'flexible'} → ${returnDate || 'one-way'} · ${passengers} pax · ${travellerType}`,
      details: routeLabel ? `Page: ${routeLabel}` : undefined,
    });
    saveLeadToSheet({
      source: routeLabel === 'visitor-domestic' ? 'Visitor arrival form' : 'Fare request form',
      name,
      phone,
      from,
      to,
      departDate,
      returnDate,
      tripType: returnDate ? 'Return' : 'One-way',
      passengers,
      travellerType,
      notes: routeLabel ? `Form on: ${routeLabel}` : '',
    });
    trackEvent('fare_request', { route: routeLabel ?? `${from} to ${to}`, traveller_type: travellerType });
    trackEvent('whatsapp_click', { route: routeLabel ?? `${from} to ${to}`, placement: 'fare_form' });

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <section className="fare-form" id="fare-request" aria-labelledby="fare-form-heading">
      <h2 id="fare-form-heading" className="fare-form-heading">
        {heading}
      </h2>
      <p className="fare-form-intro">{intro}</p>
      <form className="fare-form-grid" onSubmit={handleSubmit}>
        <label>
          <span>From</span>
          <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="e.g. Kathmandu" required />
        </label>
        <label>
          <span>To</span>
          <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="e.g. Sydney, Dubai" required />
        </label>
        <label>
          <span>Depart date</span>
          <input type="date" value={departDate} onChange={(e) => setDepartDate(e.target.value)} />
        </label>
        <label>
          <span>Return date (optional)</span>
          <input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
        </label>
        <label>
          <span>Passengers</span>
          <select value={passengers} onChange={(e) => setPassengers(e.target.value)}>
            {['1', '2', '3', '4', '5', '6+'].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Traveller</span>
          <select value={travellerType} onChange={(e) => setTravellerType(e.target.value)}>
            {TRAVELLER_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Your name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <label>
          <span>WhatsApp / phone</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            inputMode="tel"
            autoComplete="tel"
            placeholder="98XXXXXXXX"
          />
        </label>
        <button type="submit" className="fare-form-submit">
          <MessageCircle size={17} aria-hidden="true" />
          <span>Send fare request on WhatsApp</span>
          <Send size={15} aria-hidden="true" />
        </button>
      </form>
      <PriceMatchNote route={routeLabel ?? 'form'} />
      {LEADS_ENABLED && (
        <p className="fare-form-callnote">
          Your request is also saved for our team, so we reply even if a WhatsApp message is missed.{' '}
          <a href="/terms-and-conditions">Privacy</a>
        </p>
      )}
      {SERVICE_PROMISES.missedWhatsapp && (
        <p className="fare-form-callnote">
          {SERVICE_PROMISES.missedWhatsapp}{' '}
          <a
            href={BRAND.phoneHref}
            onClick={() => trackEvent('call_click', { route: routeLabel ?? 'form', placement: 'form_callnote' })}
          >
            {BRAND.phoneDisplay}
          </a>
        </p>
      )}
      {sent && (
        <p className="fare-form-sent" role="status">
          WhatsApp should now be open with your request. If it didn’t open, message +977 9857619999 directly.
        </p>
      )}
    </section>
  );
}
