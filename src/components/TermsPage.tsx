import { COMPANY } from '../config/siteConfig';
import { ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/travelData';
import './SeoPages.css';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <main id="main-content">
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
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>Terms &amp; Conditions</span>
          </nav>

          <h1 className="seo-hero-title">Terms &amp; Conditions</h1>
          <p className="seo-hero-lead" style={{ marginBottom: 12 }}>
            Nepal Flight Hub · All-in-One Travel Solutions · Effective Date: 30 November 2026
          </p>
          <p
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              margin: 0,
              padding: '6px 12px',
              borderRadius: 999,
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              fontSize: '0.86rem',
              fontWeight: 600,
            }}
          >
            <ShieldCheck size={16} aria-hidden="true" />
            <span>Operated by {BRAND.legalOperator} (Registered in Nepal)</span>
          </p>
        </div>
      </section>

      <div className="container seo-main-wrap">
        <div className="seo-info-box" style={{ maxWidth: 920, marginInline: 'auto' }}>
          <p style={{ marginTop: 0, color: '#334155', lineHeight: 1.65 }}>
            Welcome to <strong>Nepal Flight Hub</strong>. By accessing our website, submitting an
            enquiry or using our services, you agree to the following Terms &amp; Conditions. Please
            read them carefully before proceeding with any booking or service.
          </p>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">1. About Nepal Flight Hub</h2>
            <p style={{ margin: '0 0 8px', fontSize: '0.93rem', color: '#334155', lineHeight: 1.6 }}>
              Nepal Flight Hub is a travel-focused brand operated by{' '}
              <strong>{BRAND.legalOperator}</strong>, a company registered in Nepal.
            </p>
            <p style={{ margin: '0 0 8px', fontSize: '0.93rem', color: '#334155', lineHeight: 1.6 }}>
              Nepal Flight Hub provides travel information, booking coordination, itinerary
              preparation, travel consultation and customer assistance through its network of
              authorised and licensed travel service partners.
            </p>
            <p style={{ margin: 0, fontSize: '0.93rem', color: '#334155', lineHeight: 1.6 }}>
              Nepal Flight Hub is a brand name and does not constitute a separate legal entity.
            </p>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">2. Our Services</h2>
            <p style={{ margin: '0 0 8px', fontSize: '0.93rem', color: '#334155' }}>
              Our services may include:
            </p>
            <ul className="seo-list">
              <li>Domestic and international flight enquiries.</li>
              <li>Flight fare comparisons and booking coordination.</li>
              <li>Personalised travel itinerary preparation.</li>
              <li>Hotel and accommodation booking assistance.</li>
              <li>Tour and destination information.</li>
              <li>General travel documentation guidance.</li>
              <li>Customer support and travel-related consultation.</li>
              <li>Coordination with authorised travel service providers.</li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">3. Booking and Ticket Issuance</h2>
            <ul className="seo-list">
              <li>
                Flight enquiries, reservations and ticketing services are coordinated through
                appropriately authorised and licensed travel service partners.
              </li>
              <li>
                Actual ticket issuance and regulated booking services are undertaken by the relevant
                authorised service provider.
              </li>
              <li>
                Submitting an enquiry or receiving a quotation does not constitute a confirmed
                booking. A reservation is confirmed only after acceptance and confirmation by the
                relevant service provider.
              </li>
              <li>
                Customers may receive booking confirmations and tickets issued through the applicable
                authorised ticketing provider.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">4. Service Charges and Payments</h2>
            <ul className="seo-list">
              <li>
                Nepal Flight Hub may charge service fees for travel consultation, itinerary
                preparation, booking coordination and additional customer assistance.
              </li>
              <li>
                Applicable service charges, airfare and third-party charges will be communicated to
                customers before payment.
              </li>
              <li>
                Depending on the booking arrangement, payments may be made directly to the
                authorised service provider or through an agreed and legally permitted payment
                arrangement.
              </li>
              <li>
                Customers will be informed about the payment recipient and the purpose of each
                charge.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">5. Flight Information and Fare Changes</h2>
            <ul className="seo-list">
              <li>
                Airline fares, baggage allowances, schedules, seat availability and other flight
                details are subject to change without prior notice.
              </li>
              <li>
                All quotations are subject to availability and confirmation by the relevant airline
                or authorised ticketing partner.
              </li>
              <li>
                Airlines may independently change flight schedules, routes, baggage allowances or
                other operational arrangements.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">6. Cancellation, Modification and Refunds</h2>
            <ul className="seo-list">
              <li>
                Flight cancellations, ticket modifications and refunds are subject to the applicable
                airline fare rules and the policies of the ticket-issuing provider.
              </li>
              <li>
                Applicable cancellation fees, airline penalties, service charges and other
                deductions will be communicated to customers.
              </li>
              <li>
                Refund processing times may depend on the airline, payment provider and authorised
                ticketing partner.
              </li>
              <li>
                Any service fee for consultation, itinerary preparation or booking coordination will
                be treated according to the disclosed service terms and applicable law.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">7. Travel Itineraries and Consultation</h2>
            <ul className="seo-list">
              <li>
                Nepal Flight Hub may prepare personalised travel itineraries and provide general
                travel planning and documentation guidance.
              </li>
              <li>
                Itineraries are intended for travel planning purposes unless expressly confirmed as
                part of a purchased travel service.
              </li>
              <li>
                Customers are responsible for verifying passport validity, visa requirements, entry
                conditions, transit requirements and other applicable travel regulations before
                departure.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">8. Third-Party Service Providers</h2>
            <ul className="seo-list">
              <li>
                Certain travel services are provided or fulfilled by independent airlines, hotels,
                tour operators and authorised travel agencies.
              </li>
              <li>
                These providers operate under their respective terms, conditions, policies and
                service arrangements.
              </li>
              <li>
                Nepal Flight Hub coordinates with such providers to assist customers and facilitate
                travel-related services.
              </li>
              <li>
                The relevant service provider remains responsible for the regulated services it
                undertakes.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">9. Customer Responsibilities</h2>
            <p style={{ margin: '0 0 8px', fontSize: '0.93rem', color: '#334155' }}>
              Customers are responsible for:
            </p>
            <ul className="seo-list">
              <li>Providing accurate passenger names and personal details.</li>
              <li>Checking flight dates, destinations and booking information.</li>
              <li>Providing valid travel documents.</li>
              <li>Reviewing applicable baggage and airline conditions.</li>
              <li>Following immigration, visa and entry requirements.</li>
              <li>Informing us promptly of any errors or changes required in a booking.</li>
            </ul>
            <p style={{ margin: '8px 0 0', fontSize: '0.93rem', color: '#334155' }}>
              Additional costs arising from incorrect information supplied by customers may be their
              responsibility, subject to applicable law and provider policies.
            </p>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">10. Visa and Immigration Information</h2>
            <ul className="seo-list">
              <li>
                Nepal Flight Hub may provide general travel documentation information and assistance.
              </li>
              <li>
                Visa decisions, immigration approvals and entry permissions are exclusively
                determined by the relevant government authorities.
              </li>
              <li>
                We do not guarantee visa approval, immigration clearance or permission to enter any
                country.
              </li>
              <li>
                Customers should verify the latest requirements with the relevant official
                authorities before travelling.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">11. Limitation of Liability</h2>
            <ul className="seo-list">
              <li>
                To the extent permitted by applicable law, Nepal Flight Hub&apos;s responsibility is
                limited to the services it has expressly agreed to provide.
              </li>
              <li>
                We are not responsible for independent decisions or actions of airlines, immigration
                authorities, hotels or other third-party service providers.
              </li>
              <li>
                Nothing in these Terms &amp; Conditions excludes or limits consumer rights or legal
                responsibilities that cannot be excluded under the applicable laws of Nepal.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">12. Privacy and Personal Information</h2>
            <ul className="seo-list">
              <li>
                Customer information may be collected and shared with relevant airlines, authorised
                travel partners and service providers where necessary to process enquiries,
                reservations and travel-related services.
              </li>
              <li>
                When you send a fare request or quote form on this website, the details you enter
                (name, phone, route, dates, passengers and the page you were on) are stored in our
                private, PIN-protected inquiry desk on our own website hosting, so we can reply even
                if a WhatsApp message is missed. Only our booking team can see them. They are used only to answer
                your inquiry and book your travel, never sold. To have your details deleted, message
                us on WhatsApp or email us.
              </li>
              <li>
                Personal information will be handled in accordance with our Privacy Policy and
                applicable Nepalese laws.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">13. Website Use</h2>
            <ul className="seo-list">
              <li>Customers agree to use this website for lawful purposes.</li>
              <li>
                Website information, travel details and indicative fares are provided for general
                information and may change without notice.
              </li>
              <li>
                Unauthorised copying, misuse or reproduction of website content, branding and
                materials is prohibited.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">14. Changes to Terms &amp; Conditions</h2>
            <ul className="seo-list">
              <li>
                Nepal Flight Hub reserves the right to update or modify these Terms &amp; Conditions
                when necessary.
              </li>
              <li>
                Updated versions will be published on this website with the applicable effective
                date.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: 22 }}>
            <h2 className="seo-box-heading">15. Governing Law and Jurisdiction</h2>
            <ul className="seo-list">
              <li>
                These Terms &amp; Conditions are governed by the applicable laws of Nepal.
              </li>
              <li>
                Any dispute arising from the use of our services shall be addressed through the
                appropriate legal and judicial authorities in Nepal.
              </li>
            </ul>
          </section>

          <section
            id="legal-disclosure"
            className="seo-info-box is-tint"
            style={{ marginTop: 24 }}
          >
            <h2 className="seo-box-heading">16. Business Identity and Legal Disclosure</h2>
            <ul className="seo-list">
              <li>
                <strong>Brand Name:</strong> Nepal Flight Hub
              </li>
              <li>
                <strong>Website:</strong>{' '}
                <a href="https://nepalflighthub.com">https://nepalflighthub.com</a>
              </li>
              <li>
                <strong>Legal Operating Company:</strong> {BRAND.legalOperator}
              </li>
              <li>
                <strong>Business Registration:</strong> Registered in Nepal, Reg. No. {COMPANY.registrationNo}.
              </li>
              <li>
                <strong>PAN:</strong> {COMPANY.panVat}
              </li>
            </ul>
            <p style={{ margin: '10px 0 0', fontSize: '0.92rem', color: '#334155' }}>
              Nepal Flight Hub is a brand operated by {BRAND.legalOperator} and is not a separate
              legal entity. Travel services requiring specific regulatory authorisation are
              facilitated through appropriately licensed or authorised third-party service
              providers. The relevant service providers undertake the regulated services for which
              they are authorised. {BRAND.legalOperator} provides travel consultation, customer
              assistance, itinerary preparation and booking coordination within the scope of its
              lawful business activities.
            </p>
          </section>

          <section style={{ marginTop: 24 }}>
            <h2 className="seo-box-heading">17. Contact Information</h2>
            <p style={{ margin: '0 0 10px', fontSize: '0.93rem', color: '#334155' }}>
              For booking enquiries, customer support, complaints or other assistance, please contact
              us:
            </p>
            <ul className="seo-list">
              <li>
                <strong>Brand:</strong> Nepal Flight Hub (Operated by {BRAND.legalOperator})
              </li>
              <li>
                <strong>Website:</strong>{' '}
                <a href="https://nepalflighthub.com">https://nepalflighthub.com</a>
              </li>
              <li>
                <strong>Email:</strong> <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
              <li>
                <strong>Phone:</strong> <a href={BRAND.phoneHref}>{BRAND.phoneDisplay}</a>
              </li>
              <li>
                <strong>Country:</strong> Nepal ({BRAND.address})
              </li>
            </ul>
            <p
              style={{
                marginTop: 18,
                paddingTop: 14,
                borderTop: '1px solid #e2e8f0',
                fontWeight: 700,
                color: '#063970',
              }}
            >
              Nepal Flight Hub — Your Journey, Our Priority.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
