import { LEADS_ENABLED, LEADS_ENDPOINT } from '../config/siteConfig';

/** One inquiry. Saved to the private desk (nepalflighthub.com/dashboard) through LEADS_ENDPOINT in siteConfig.ts. */
export interface SheetLead {
  source: string;
  name?: string;
  phone?: string;
  email?: string;
  from?: string;
  to?: string;
  departDate?: string;
  returnDate?: string;
  tripType?: string;
  passengers?: string;
  travellerType?: string;
  nationality?: string;
  cabinClass?: string;
  airline?: string;
  notes?: string;
}

type Row = Record<string, string>;

const QUEUE_KEY = 'nfh_lead_queue_v1';
const MAX_QUEUE = 20;
const MAX_FIELD = 500;

function readQueue(): Row[] {
  try {
    const raw = window.localStorage.getItem(QUEUE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueue(items: Row[]): void {
  try {
    if (items.length) window.localStorage.setItem(QUEUE_KEY, JSON.stringify(items.slice(-MAX_QUEUE)));
    else window.localStorage.removeItem(QUEUE_KEY);
  } catch {
    // Storage blocked (private mode): WhatsApp still carries the details.
  }
}

/**
 * POST to the desk receiver on our own hosting (same site, JSON).
 * Resolves false only when it is worth trying again later (offline, server error);
 * a refused request (bad data, rate limit) is dropped, because WhatsApp still carries the details.
 */
async function post(row: Row): Promise<boolean> {
  try {
    const res = await fetch(LEADS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ a: 'lead', ...row }),
      keepalive: true,
      credentials: 'same-origin',
    });
    return res.ok || (res.status >= 400 && res.status < 500 && res.status !== 408);
  } catch {
    return false;
  }
}

/** Search details from the home page flight widget, added to the quote form lead that follows it. */
let rememberedSearch: { at: number; lead: Partial<SheetLead> } | null = null;

export function rememberSearch(lead: Partial<SheetLead>): void {
  rememberedSearch = { at: Date.now(), lead };
}

export function takeRememberedSearch(): Partial<SheetLead> {
  const r = rememberedSearch;
  rememberedSearch = null;
  return r && Date.now() - r.at < 30 * 60 * 1000 ? r.lead : {};
}

/** Save a lead in the background. Never blocks or delays WhatsApp. */
export function saveLeadToSheet(lead: SheetLead): void {
  if (!LEADS_ENABLED || typeof window === 'undefined') return;
  const cut = (v?: string) => (v ?? '').trim().slice(0, MAX_FIELD);
  const row: Row = { page: window.location.href.slice(0, MAX_FIELD) };
  for (const [k, v] of Object.entries(lead)) if (v) row[k] = cut(String(v));
  void post(row).then((ok) => {
    if (!ok) writeQueue([...readQueue(), row]);
  });
}

/** Send leads that could not be sent earlier (called once when the app starts). */
export function retryQueuedLeads(): void {
  if (!LEADS_ENABLED || typeof window === 'undefined') return;
  const queued = readQueue();
  if (!queued.length) return;
  writeQueue([]);
  void Promise.all(
    queued.map((row) => post({ ...row, source: `${row.source} (resent)` }).then((ok) => (ok ? null : row))),
  ).then((left) => writeQueue([...readQueue(), ...left.filter((r): r is Row => r !== null)]));
}
