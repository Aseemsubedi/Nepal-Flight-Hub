import { useState } from 'react';

interface AirlineLogoProps {
  code: string;
  name: string;
  size?: 'sm' | 'md';
  eager?: boolean;
}

export function AirlineLogo({ code, name, size = 'md', eager = false }: AirlineLogoProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  if (status === 'error') {
    return (
      <span
        className={`airline-iata-fallback ${size === 'sm' ? 'is-sm' : ''}`}
        aria-hidden="true"
      >
        {code}
      </span>
    );
  }

  return (
    <span className={`airline-logo-box ${size === 'sm' ? 'is-sm' : ''}`}>
      {status === 'loading' && (
        <span className="airline-logo-placeholder" aria-hidden="true">
          {code}
        </span>
      )}
      <img
        src={`https://pics.avs.io/120/60/${encodeURIComponent(code)}.png`}
        alt={`${name} logo`}
        loading={eager ? 'eager' : 'lazy'}
        style={{ opacity: status === 'loaded' ? 1 : 0 }}
        onError={() => setStatus('error')}
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth <= 2) {
            setStatus('error');
          } else {
            setStatus('loaded');
          }
        }}
      />
    </span>
  );
}
