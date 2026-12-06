export function PaymentAndTrustLogos() {
  return (
    <div className="hq-badges-row" aria-label="Security and accepted payment methods">
      {/* SSL / 256-Bit Secured Seal */}
      <div className="hq-badge-item hq-badge-ssl" title="256-Bit SSL Encrypted">
        <svg viewBox="0 0 132 36" width="120" height="34" role="img" aria-label="SSL Secured 256-Bit">
          <rect x="1" y="1" width="130" height="34" rx="5" fill="#ffffff" stroke="#dbe3ee" />
          <path
            d="M19 8.5L26.5 11.5V17.8C26.5 22.3 23.3 26.2 19 27.5C14.7 26.2 11.5 22.3 11.5 17.8V11.5L19 8.5Z"
            fill="#063970"
          />
          <path
            d="M16.2 18L18.1 19.9L22.1 15.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="33" y="16.5" fill="#063970" fontSize="9.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            SSL SECURED
          </text>
          <text x="33" y="26.5" fill="#0f766e" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">
            256-BIT ENCRYPTED
          </text>
        </svg>
      </div>

      {/* IATA */}
      <div className="hq-badge-item" title="IATA Accredited Travel Partner">
        <svg viewBox="0 0 92 36" width="88" height="34" role="img" aria-label="IATA">
          <rect x="1" y="1" width="90" height="34" rx="5" fill="#ffffff" stroke="#dbe3ee" />
          {/* Globe */}
          <circle cx="46" cy="11.5" r="6" fill="#004b87" />
          <ellipse cx="46" cy="11.5" rx="2.7" ry="5.8" fill="none" stroke="#ffffff" strokeWidth="0.9" />
          <path d="M40.2 11.5H51.8M41.3 8.8H50.7M41.3 14.2H50.7" stroke="#ffffff" strokeWidth="0.85" />
          {/* Left Wing */}
          <path
            d="M27.5 11.8H38.8L37.5 13.7H29.6L27.5 11.8ZM30.2 14.5H38.5L39.6 16.4H32.2L30.2 14.5ZM33.2 17.2H40.3L41.8 18.8H35.2L33.2 17.2Z"
            fill="#004b87"
          />
          {/* Right Wing */}
          <path
            d="M64.5 11.8H53.2L54.5 13.7H62.4L64.5 11.8ZM61.8 14.5H53.5L52.4 16.4H59.8L61.8 14.5ZM58.8 17.2H51.7L50.2 18.8H56.8L58.8 17.2Z"
            fill="#004b87"
          />
          {/* IATA Wordmark */}
          <text
            x="46"
            y="30"
            textAnchor="middle"
            fill="#004b87"
            fontSize="11.5"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="1.6"
            fontFamily="Outfit, sans-serif"
          >
            IATA
          </text>
        </svg>
      </div>

      {/* eSewa */}
      <div className="hq-badge-item" title="eSewa Digital Wallet">
        <svg viewBox="0 0 110 36" width="102" height="34" role="img" aria-label="eSewa">
          <rect x="1" y="1" width="108" height="34" rx="5" fill="#ffffff" stroke="#dbe3ee" />
          <circle cx="21" cy="18" r="10" fill="#60bb46" />
          <path
            d="M16.5 18.2C16.5 15.6 18.5 13.8 21 13.8C23.4 13.8 25 15.3 25 17.6H18.3C18.5 19.3 19.7 20.2 21.4 20.2C22.6 20.2 23.5 19.8 24.3 19.1L25.2 20.6C24.2 21.6 22.8 22.1 21.1 22.1C18.2 22.1 16.5 20.5 16.5 18.2ZM18.4 16.7H23.2C23.1 15.7 22.2 15.1 21 15.1C19.6 15.1 18.6 15.7 18.4 16.7Z"
            fill="#ffffff"
          />
          <text x="36" y="22.5" fill="#3a8f29" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            eSewa
          </text>
        </svg>
      </div>

      {/* Khalti */}
      <div className="hq-badge-item" title="Khalti by IME">
        <svg viewBox="0 0 108 36" width="100" height="34" role="img" aria-label="Khalti">
          <rect x="1" y="1" width="106" height="34" rx="5" fill="#ffffff" stroke="#dbe3ee" />
          <path d="M12 10H27V21.5L19.5 27L12 21.5V10Z" fill="#5c2d91" />
          <path
            d="M16.5 13.5V21.5M16.5 17.5L22.2 13.5M18.2 17.5L22.5 21.5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="33" y="22.5" fill="#5c2d91" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            Khalti
          </text>
        </svg>
      </div>

      {/* connectIPS */}
      <div className="hq-badge-item" title="connectIPS Nepal">
        <svg viewBox="0 0 124 36" width="114" height="34" role="img" aria-label="connectIPS">
          <rect x="1" y="1" width="122" height="34" rx="5" fill="#ffffff" stroke="#dbe3ee" />
          <circle cx="17" cy="18" r="7.5" fill="#00529b" />
          <path d="M14 18H20M17 15V21" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <text x="29" y="22" fill="#00529b" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
            connect
            <tspan fill="#e31837" fontWeight="800">
              IPS
            </tspan>
          </text>
        </svg>
      </div>

      {/* VISA */}
      <div className="hq-badge-item" title="Visa">
        <svg viewBox="0 0 88 36" width="84" height="34" role="img" aria-label="VISA">
          <rect x="1" y="1" width="86" height="34" rx="5" fill="#ffffff" stroke="#dbe3ee" />
          <rect x="6" y="6" width="10" height="4" rx="1" fill="#f7b600" />
          <text
            x="44"
            y="24"
            textAnchor="middle"
            fill="#1a1f71"
            fontSize="17"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="0.8"
            fontFamily="Outfit, sans-serif"
          >
            VISA
          </text>
        </svg>
      </div>

      {/* Mastercard */}
      <div className="hq-badge-item" title="Mastercard">
        <svg viewBox="0 0 114 36" width="106" height="34" role="img" aria-label="Mastercard">
          <rect x="1" y="1" width="112" height="34" rx="5" fill="#ffffff" stroke="#dbe3ee" />
          <circle cx="23" cy="18" r="8.5" fill="#eb001b" />
          <circle cx="33" cy="18" r="8.5" fill="#f79e1b" fillOpacity="0.9" />
          <text x="46" y="21.5" fill="#222222" fontSize="10.5" fontWeight="700" fontFamily="Outfit, sans-serif">
            mastercard
          </text>
        </svg>
      </div>
    </div>
  );
}
