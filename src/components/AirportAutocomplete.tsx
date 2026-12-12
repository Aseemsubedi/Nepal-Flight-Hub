import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import './AirportAutocomplete.css';

export interface GlobalAirport {
  code: string;
  name: string;
  city: string;
  country: string;
  region: string;
  p: number;
}

const REGION_CHIPS = ['All', 'Nepal', 'Australia', 'Japan', 'India', 'Europe'] as const;
type RegionFilter = (typeof REGION_CHIPS)[number];

let cachedAirports: GlobalAirport[] | null = null;
let fetchPromise: Promise<GlobalAirport[]> | null = null;

export function loadGlobalAirports(): Promise<GlobalAirport[]> {
  if (cachedAirports) return Promise.resolve(cachedAirports);
  if (!fetchPromise) {
    fetchPromise = fetch('/data/airports.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load airports');
        return res.json() as Promise<GlobalAirport[]>;
      })
      .then((data) => {
        cachedAirports = data;
        return data;
      })
      .catch(() => []);
  }
  return fetchPromise;
}

interface AirportAutocompleteProps {
  id: string;
  label: string;
  required?: boolean;
  placeholder: string;
  value: string;
  icon: ReactNode;
  hasError?: boolean;
  errorText?: string;
  onChange: (value: string) => void;
}

export function AirportAutocomplete({
  id,
  label,
  required,
  placeholder,
  value,
  icon,
  hasError,
  errorText,
  onChange,
}: AirportAutocompleteProps) {
  const [airports, setAirports] = useState<GlobalAirport[]>(cachedAirports ?? []);
  const [open, setOpen] = useState(false);
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('All');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load the 100 KB airport list only when the visitor opens the field (faster first load)
  useEffect(() => {
    if (!open || airports.length > 0) return;
    let active = true;
    loadGlobalAirports().then((data) => {
      if (active) setAirports(data);
    });
    return () => {
      active = false;
    };
  }, [open, airports.length]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const { matches, totalInPool } = useMemo(() => {
    const q = value.trim().toLowerCase();
    const pool =
      regionFilter === 'All'
        ? airports
        : airports.filter((a) => a.region === regionFilter);

    if (!q || (open && q.includes('(') && q.includes(')'))) {
      return { matches: pool.slice(0, 80), totalInPool: pool.length };
    }

    const exactCode: GlobalAirport[] = [];
    const prefixMatch: GlobalAirport[] = [];
    const subMatch: GlobalAirport[] = [];

    for (const ap of pool) {
      const codeL = ap.code.toLowerCase();
      const cityL = ap.city.toLowerCase();
      const countryL = ap.country.toLowerCase();
      const nameL = ap.name.toLowerCase();
      const regionL = ap.region.toLowerCase();

      if (codeL === q) {
        exactCode.push(ap);
      } else if (
        codeL.startsWith(q) ||
        cityL.startsWith(q) ||
        countryL.startsWith(q) ||
        nameL.startsWith(q)
      ) {
        prefixMatch.push(ap);
      } else if (
        cityL.includes(q) ||
        countryL.includes(q) ||
        nameL.includes(q) ||
        regionL.includes(q)
      ) {
        subMatch.push(ap);
      }
    }

    const combined = [...exactCode, ...prefixMatch, ...subMatch];
    return { matches: combined.slice(0, 80), totalInPool: combined.length };
  }, [airports, value, regionFilter, open]);

  const selectAirport = (ap: GlobalAirport) => {
    onChange(`${ap.city} (${ap.code})`);
    setOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.min(prev + 1, Math.max(0, matches.length - 1)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && matches[highlightedIndex]) {
      e.preventDefault();
      selectAirport(matches[highlightedIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="airport-ac-wrap">
      <div className={`intl-field-card ${hasError ? 'has-error' : ''}`}>
        <label htmlFor={id} className="intl-field-label">
          {label}
          {required && <span>*</span>}
        </label>
        <div className="intl-field-input-row">
          {icon}
          <input
            id={id}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-autocomplete="list"
            aria-controls={`${id}-listbox`}
            autoComplete="off"
            placeholder={placeholder}
            value={value}
            onFocus={() => {
              setHighlightedIndex(0);
              setOpen(true);
            }}
            onChange={(e) => {
              onChange(e.target.value);
              setHighlightedIndex(0);
              setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            required={required}
          />
        </div>
        {hasError && errorText && (
          <span className="intl-inline-error" role="alert">
            {errorText}
          </span>
        )}
      </div>

      {open && (
        <div className="airport-dropdown" role="region" aria-label={`${label} airport suggestions`}>
          <div className="airport-region-bar" role="tablist" aria-label="Filter airports by region">
            {REGION_CHIPS.map((region) => (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={regionFilter === region}
                className={`airport-region-chip ${regionFilter === region ? 'is-active' : ''}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setRegionFilter(region);
                  setHighlightedIndex(0);
                }}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="airport-count-bar">
            {totalInPool > 0
              ? `Showing ${matches.length} of ${totalInPool.toLocaleString()} airports (${regionFilter})`
              : 'No matching airports'}
          </div>

          <ul id={`${id}-listbox`} role="listbox" className="airport-results-list">
            {matches.length === 0 ? (
              <li className="airport-empty-msg">
                No matching airport — type any city, country, or 3-letter IATA code.
              </li>
            ) : (
              matches.map((ap, idx) => (
                <li
                  key={ap.code}
                  role="option"
                  aria-selected={idx === highlightedIndex}
                  className={`airport-option ${idx === highlightedIndex ? 'is-highlighted' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectAirport(ap);
                  }}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                >
                  <span className="airport-option-code">{ap.code}</span>
                  <div className="airport-option-info">
                    <strong>
                      {ap.city}, {ap.country}
                    </strong>
                    <span>{ap.name}</span>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
