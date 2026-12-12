/*
 * Nepal Flight Hub desk: inquiries, payments, sales report, provider settlements.
 * The browser encrypts all desk data with AES-GCM 256, using a key made from the PIN (PBKDF2-SHA256),
 * and saves only the encrypted copy through dashboard/api.php on the same hosting. The server never sees
 * the PIN or the plain data. Website inquiries wait in the server inbox until the desk takes them in.
 * No card numbers are stored: text that looks like a card number is refused.
 */
'use strict';
(() => {
  const API = '/dashboard/api.php';
  const POLL_MS = 60 * 1000;
  const ITER = 600000;
  const TZ = 'Asia/Kathmandu';
  const IDLE_MS = 10 * 60 * 1000;
  const STATUSES = ['new', 'quoted', 'booked', 'lost'];
  const SOURCES = ['WhatsApp', 'Phone', 'Website form', 'Walk-in', 'Facebook', 'TikTok', 'Email', 'Referral', 'Other'];
  const METHODS = ['eSewa', 'Khalti', 'ConnectIPS', 'Bank transfer', 'Cash', 'Wise', 'Other'];
  const COLLECTIONS = ['leads', 'bookings', 'payments', 'providers', 'settlements'];

  const app = document.getElementById('app');
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  let key = null;
  let salt = null;
  let iter = ITER;
  let db = null;
  let token = '';
  let version = 0;
  let dirty = false;
  const pendingAck = new Set();
  let view = 'home';
  let idleTimer = null;
  let pollTimer = null;
  let hiddenAt = 0;
  const ui = {
    leadQ: '', leadStatus: 'open', leadAgent: '', leadMarket: '',
    saleQ: '', salePay: '', saleMonth: '',
    repFrom: '', repTo: '', repGroup: 'day', repMarket: '',
  };

  /* ---------- small helpers ---------- */

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    let value;
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'value') value = v;
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, String(v));
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    }
    if (value !== undefined) el.value = value;
    return el;
  }

  const uid = () => {
    const a = crypto.getRandomValues(new Uint8Array(8));
    return Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
  };
  const short = (id) => '#' + id.slice(0, 6).toUpperCase();
  const stamp = () => new Date().toISOString();

  function npParts(d) {
    const f = new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    });
    const p = {};
    for (const part of f.formatToParts(d)) p[part.type] = part.value;
    return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
  }
  const today = () => npParts(new Date()).date;
  const npDate = (iso) => (iso ? npParts(new Date(iso)).date : '');
  const npDateTime = (iso) => {
    if (!iso) return '';
    const p = npParts(new Date(iso));
    return `${p.date} ${p.time}`;
  };
  function addDays(ymd, n) {
    const d = new Date(ymd + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  const monthStart = (ymd) => ymd.slice(0, 8) + '01';

  const nf = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
  const money = (n) => 'NPR ' + nf.format(Math.round((Number(n) || 0) * 100) / 100);
  const num = (v) => {
    const n = parseFloat(String(v ?? '').replace(/[,\s]/g, ''));
    return Number.isFinite(n) ? Math.round(n * 100) / 100 : 0;
  };
  const lc = (s) => String(s || '').toLowerCase();

  function toast(msg, ms = 2600) {
    document.querySelectorAll('.toast').forEach((x) => x.remove());
    const t = h('div', { class: 'toast', role: 'status' }, msg);
    document.body.append(t);
    setTimeout(() => t.remove(), ms);
  }

  /* Card numbers must never be stored. Refuse 13 to 19 digit runs that pass the Luhn check. */
  function looksLikeCard(text) {
    const runs = String(text || '').match(/(?:\d[ -]?){13,19}/g) || [];
    return runs.some((r) => {
      const d = r.replace(/\D/g, '');
      if (d.length < 13 || d.length > 19) return false;
      let sum = 0;
      for (let i = 0; i < d.length; i++) {
        let x = +d[d.length - 1 - i];
        if (i % 2) { x *= 2; if (x > 9) x -= 9; }
        sum += x;
      }
      return sum % 10 === 0;
    });
  }
  function cardCheck(obj) {
    for (const v of Object.values(obj)) {
      if (typeof v === 'string' && looksLikeCard(v)) {
        alert('This looks like a payment card number. Card numbers must not be saved here. Remove it and save again.');
        return false;
      }
    }
    return true;
  }

  /* ---------- crypto ---------- */

  function b64(u8) {
    let s = '';
    for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s);
  }
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const hex = (u8) => Array.from(u8, (b) => b.toString(16).padStart(2, '0')).join('');

  /*
   * One slow PBKDF2 run gives 512 bits: the first half is the AES key (stays in this browser),
   * the second half is the login proof sent to the server (the server stores only a hash of it).
   */
  async function derive(pin, saltU8, iterations) {
    const base = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: saltU8, iterations, hash: 'SHA-256' }, base, 512));
    const k = await crypto.subtle.importKey('raw', bits.slice(0, 32), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
    const auth = hex(bits.slice(32));
    bits.fill(0);
    return { key: k, auth };
  }
  async function seal(obj, k, saltU8, iterations) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: enc.encode('nfh-desk-v1') }, k, enc.encode(JSON.stringify(obj)),
    ));
    return JSON.stringify({ app: 'nfh-desk', v: 1, iter: iterations, salt: b64(saltU8), iv: b64(iv), ct: b64(ct), savedAt: stamp() });
  }
  /* Opens a sealed box with a key (k) or a PIN. Throws on a wrong PIN or a damaged file. */
  async function unseal(text, k, pin) {
    const box = JSON.parse(text);
    if (!box || box.app !== 'nfh-desk') throw new Error('not a desk file');
    const s = unb64(box.salt);
    if (!k) k = (await derive(pin, s, box.iter)).key;
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: unb64(box.iv), additionalData: enc.encode('nfh-desk-v1') }, k, unb64(box.ct),
    );
    return { obj: JSON.parse(dec.decode(plain)), salt: s, iter: box.iter };
  }

  function emptyDb() {
    return { v: 1, leads: [], bookings: [], payments: [], providers: [], settlements: [], agents: [], deleted: {}, meta: { created: stamp(), lastBackup: '' } };
  }
  function normalise(o) {
    const d = Object.assign(emptyDb(), o || {});
    for (const c of COLLECTIONS) if (!Array.isArray(d[c])) d[c] = [];
    if (!Array.isArray(d.agents)) d.agents = [];
    if (!d.deleted || typeof d.deleted !== 'object') d.deleted = {};
    if (!d.meta) d.meta = { created: stamp(), lastBackup: '' };
    return d;
  }

  /* ---------- server ---------- */

  async function api(a, body = {}) {
    let res;
    try {
      res = await fetch(API, {
        method: 'POST', credentials: 'same-origin', cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ a, token }, body)),
      });
    } catch {
      return { status: 0, data: {} };
    }
    let data = {};
    try { data = await res.json(); } catch { data = {}; }
    return { status: res.status, data };
  }

  /* Turns website inquiries waiting on the server into desk inquiries. */
  function takeInbox(inbox) {
    let added = 0;
    for (const w of inbox || []) {
      if (!w || !w.id) continue;
      pendingAck.add(w.id);
      if (db.deleted[w.id] || db.leads.some((l) => l.id === w.id)) continue;
      const extra = [
        w.source ? 'Form: ' + w.source : '',
        w.tripType ? 'Trip: ' + w.tripType : '',
        w.nationality ? 'Nationality: ' + w.nationality : '',
        w.cabinClass ? 'Cabin: ' + w.cabinClass : '',
        w.airline ? 'Airline: ' + w.airline : '',
        w.notes || '',
        w.page ? 'Page: ' + w.page : '',
      ].filter(Boolean).join('\n');
      db.leads.push({
        id: w.id, created: w.at || stamp(), u: stamp(), source: 'Website form', status: 'new', history: [],
        name: w.name || '', phone: w.phone || '', email: w.email || '', from: w.from || '', to: w.to || '',
        depart: w.departDate || '', ret: w.returnDate || '', pax: w.passengers || '', travellerType: w.travellerType || '',
        notes: extra,
      });
      added++;
    }
    return added;
  }

  /* Downloads the latest data. Returns false when the session has ended. */
  async function pull(quiet) {
    const r = await api('pull');
    if (r.status === 401) { lock('Your session ended. Unlock again.'); return false; }
    if (r.status !== 200) { if (!quiet) toast('Could not reach the server. Check the connection.'); return true; }
    if (r.data.version !== version) {
      const remote = normalise((await unseal(r.data.vault, key)).obj);
      db = dirty ? mergeDb(db, remote) : remote;
      version = r.data.version;
    }
    const added = takeInbox(r.data.inbox);
    if (added) toast(added === 1 ? '1 new website inquiry.' : added + ' new website inquiries.', 4000);
    if (added || pendingAck.size || dirty) await persist();
    return true;
  }

  let saving = Promise.resolve();
  function persist() {
    dirty = true;
    saving = saving.then(async () => {
      for (let tries = 0; tries < 4 && key; tries++) {
        const ack = [...pendingAck];
        const r = await api('push', { base: version, vault: await seal(db, key, salt, iter), ack });
        if (r.status === 200) {
          version = r.data.version; dirty = false;
          ack.forEach((id) => pendingAck.delete(id));
          setStatus('');
          return;
        }
        if (r.status === 401) { lock('Your session ended. Unlock again; unsaved changes were not kept.'); return; }
        if (r.status === 409) {
          const p = await api('pull');
          if (p.status !== 200) break;
          db = mergeDb(db, normalise((await unseal(p.data.vault, key)).obj));
          version = p.data.version;
          takeInbox(p.data.inbox);
          continue;
        }
        break;
      }
      if (key) setStatus('Not saved yet: no connection. It will retry automatically.');
    }).catch(() => { if (key) setStatus('Not saved yet. It will retry automatically.'); });
    return saving;
  }

  function setStatus(text) {
    const el = document.getElementById('sync');
    if (el) el.textContent = text;
  }

  async function commit(msg) {
    await persist();
    render();
    if (msg && !dirty) toast(msg);
  }

  function upsert(coll, rec) {
    rec.u = stamp();
    const list = db[coll];
    const i = list.findIndex((x) => x.id === rec.id);
    if (i >= 0) list[i] = rec; else list.push(rec);
  }
  function remove(coll, id) {
    db[coll] = db[coll].filter((x) => x.id !== id);
    db.deleted[id] = stamp();
  }

  /* ---------- lock, unlock, idle ---------- */

  function lock(msg) {
    if (token) api('logout');
    key = null; db = null; salt = null; token = ''; version = 0; dirty = false; pendingAck.clear();
    clearTimeout(idleTimer); clearInterval(pollTimer);
    document.querySelectorAll('.modal-bg').forEach((m) => m.remove());
    document.title = 'Desk · Nepal Flight Hub';
    renderLock(msg);
  }
  function bumpIdle() {
    if (!key) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => lock('Locked after 10 minutes without use.'), IDLE_MS);
  }
  ['click', 'keydown', 'touchstart', 'scroll'].forEach((ev) => document.addEventListener(ev, bumpIdle, { passive: true }));
  document.addEventListener('visibilitychange', () => {
    if (!key) return;
    if (document.hidden) hiddenAt = Date.now();
    else if (hiddenAt && Date.now() - hiddenAt > IDLE_MS) lock('Locked after 10 minutes without use.');
    else pull(true).then(() => { if (key && !document.querySelector('.modal-bg')) render(); });
  });

  function started() {
    bumpIdle();
    clearInterval(pollTimer);
    pollTimer = setInterval(async () => {
      if (!key || document.hidden) return;
      const before = version;
      const n = db.leads.length;
      if (!(await pull(true))) return;
      if (key && (version !== before || db.leads.length !== n) && !document.querySelector('.modal-bg')) render();
    }, POLL_MS);
    render();
  }

  function card(...kids) {
    return h('div', { class: 'lock' }, h('div', { class: 'card' }, kids));
  }

  async function renderLock(msg) {
    app.replaceChildren(card(h('p', {}, 'Connecting…')));
    if (!window.crypto || !crypto.subtle) {
      app.replaceChildren(card(h('h1', {}, 'Open this page over https'),
        h('p', {}, 'The desk needs a secure connection. Use https://nepalflighthub.com/dashboard')));
      return;
    }
    const st = await api('status');
    if (st.status !== 200) {
      app.replaceChildren(card(h('h1', {}, 'Cannot reach the desk server'),
        h('p', {}, st.status === 0 ? 'Check your internet connection.' : 'The file dashboard/api.php is missing or PHP is off on the hosting (code ' + st.status + ').'),
        h('button', { class: 'btn primary', onclick: () => renderLock(msg) }, 'Try again')));
      return;
    }
    if (!st.data.setup) return renderSetup();

    const pin = h('input', { type: 'password', autocomplete: 'current-password', id: 'pin', required: true });
    const out = h('p', { class: 'err', 'aria-live': 'polite' }, msg && !/^Locked after|^Locked\./.test(msg) ? msg : '');
    const btn = h('button', { class: 'btn primary', type: 'submit' }, 'Unlock');
    const form = h('form', {
      onsubmit: async (e) => {
        e.preventDefault();
        btn.disabled = true; btn.textContent = 'Unlocking…'; out.textContent = '';
        try {
          const s = unb64(st.data.encSalt);
          const d = await derive(pin.value, s, st.data.iter);
          const r = await api('login', { auth: d.auth });
          if (r.status !== 200) {
            out.textContent = r.status === 429
              ? `Too many wrong PINs. Try again in ${Math.ceil((r.data.wait || 60) / 60)} minute(s).`
              : r.status === 403 && r.data.error === 'wrong'
                ? (r.data.wait ? `Wrong PIN. Locked for ${Math.ceil(r.data.wait / 60)} minute(s).` : 'Wrong PIN.')
                : 'Could not unlock (server said ' + r.status + '). Try again.';
            btn.disabled = false; btn.textContent = 'Unlock'; pin.select();
            return;
          }
          token = r.data.token; key = d.key; salt = s; iter = st.data.iter;
          pin.value = '';
          const p = await api('pull');
          if (p.status !== 200) throw new Error('pull');
          db = normalise((await unseal(p.data.vault, key)).obj);
          version = p.data.version;
          const added = takeInbox(p.data.inbox);
          if (added || pendingAck.size) await persist();
          started();
          if (added) toast(added === 1 ? '1 new website inquiry.' : added + ' new website inquiries.', 4000);
        } catch {
          key = null; token = '';
          out.textContent = 'Could not open the data. Try again.';
          btn.disabled = false; btn.textContent = 'Unlock';
        }
      },
    },
    h('label', { for: 'pin' }, 'PIN'), pin, out, h('div', { class: 'row' }, btn));

    app.replaceChildren(h('div', { class: 'lock' },
      h('div', { class: 'card' },
        h('h1', {}, 'Nepal Flight Hub desk'),
        msg && /^Locked/.test(msg) ? h('p', { class: 'muted' }, msg) : null,
        form),
      h('details', { class: 'muted' },
        h('summary', {}, 'Forgot the PIN?'),
        h('p', {}, 'The PIN cannot be recovered, because the data is encrypted with it. To start again: in Hostinger File Manager delete the folder "nfh-desk-data" (next to public_html), open this page, set a new PIN, then use Settings → Restore to load your latest backup file (you need that backup\'s PIN).'))));
    pin.focus();
  }

  function renderSetup() {
    const p1 = h('input', { type: 'password', id: 'p1', autocomplete: 'new-password', minlength: 6, required: true });
    const p2 = h('input', { type: 'password', id: 'p2', autocomplete: 'new-password', required: true });
    const out = h('p', { class: 'err', 'aria-live': 'polite' });
    const btn = h('button', { class: 'btn primary', type: 'submit' }, 'Create desk');
    app.replaceChildren(card(
      h('h1', {}, 'Set up the desk'),
      h('p', { class: 'muted' }, 'Choose the PIN your team will use. Use at least 8 characters; letters and numbers together are safest. All desk data is encrypted with it in your browser before it is saved on your hosting.'),
      h('form', {
        onsubmit: async (e) => {
          e.preventDefault();
          if (p1.value.length < 6) { out.textContent = 'Use at least 6 characters.'; return; }
          if (p1.value !== p2.value) { out.textContent = 'The two PINs do not match.'; return; }
          btn.disabled = true; btn.textContent = 'Creating…';
          const s = crypto.getRandomValues(new Uint8Array(16));
          const d = await derive(p1.value, s, ITER);
          const fresh = emptyDb();
          const vault = await seal(fresh, d.key, s, ITER);
          const r = await api('setup', { auth: d.auth, encSalt: b64(s), authSalt: b64(s), iter: ITER, vault });
          if (r.status !== 200) {
            out.textContent = r.status === 409 ? 'The desk was already set up. Reload the page.' : 'Could not save (server said ' + r.status + ').';
            btn.disabled = false; btn.textContent = 'Create desk';
            return;
          }
          p1.value = p2.value = '';
          token = r.data.token; key = d.key; salt = s; iter = ITER; db = fresh; version = r.data.version;
          started();
          toast('Desk created. Add your providers and agents next.', 4000);
        },
      },
      h('label', { for: 'p1' }, 'New PIN'), p1,
      h('label', { for: 'p2' }, 'Repeat PIN'), p2,
      out,
      h('div', { class: 'note-box' }, 'There is no "forgot PIN". Write it down somewhere safe, and download a backup every week (Settings).'),
      h('p', {}),
      h('div', { class: 'row' }, btn))));
    p1.focus();
  }

  /* ---------- layout ---------- */

  const TABS = [['home', 'Today'], ['leads', 'Inquiries'], ['sales', 'Sales & payments'], ['report', 'Reports'], ['providers', 'Providers'], ['settings', 'Settings']];

  function render() {
    if (!key || !db) return renderLock();
    const scroll = window.scrollY;
    const main = h('main', {});
    ({ home: viewHome, leads: viewLeads, sales: viewSales, report: viewReport, providers: viewProviders, settings: viewSettings }[view] || viewHome)(main);
    app.replaceChildren(
      h('header', { class: 'top' }, h('div', { class: 'in' },
        h('b', {}, 'NFH desk'),
        h('span', { id: 'sync', 'aria-live': 'polite' }, dirty ? 'Not saved yet' : ''),
        h('button', { class: 'btn', onclick: async () => { await pull(false); if (key) { render(); toast('Up to date.'); } } }, 'Refresh'),
        h('button', { class: 'btn', onclick: () => lock() }, 'Lock'))),
      h('nav', { class: 'tabs', 'aria-label': 'Sections' }, h('div', { class: 'in' },
        TABS.map(([id, label]) => h('button', { class: view === id ? 'on' : '', onclick: () => { view = id; render(); window.scrollTo(0, 0); } }, label)))),
      main,
    );
    window.scrollTo(0, scroll);
  }

  function stat(label, value, sub) {
    return h('div', { class: 'card stat' }, h('div', { class: 'k' }, label), h('div', { class: 'v' }, value), sub ? h('div', { class: 'muted' }, sub) : null);
  }
  function table(cols, rows, opts = {}) {
    return h('div', { class: 'tw' }, h('table', { class: opts.cards === false ? '' : 'cards' },
      h('thead', {}, h('tr', {}, cols.map((c) => h('th', { class: c.n ? 'n' : '' }, c.t)))),
      h('tbody', {}, rows.length ? rows.map((r) => h('tr', { class: r.onclick ? 'click' : '', onclick: r.onclick },
        cols.map((c, i) => h('td', { class: c.n ? 'n' : '', 'data-l': c.t }, r.cells[i]))))
        : h('tr', {}, h('td', { colspan: cols.length, class: 'muted' }, opts.empty || 'Nothing here yet.'))),
      opts.foot ? h('tfoot', {}, h('tr', {}, opts.foot.map((f, i) => h('td', { class: cols[i] && cols[i].n ? 'n' : '', 'data-l': cols[i] ? cols[i].t : '' }, f)))) : null));
  }
  const pill = (s) => h('span', { class: 'pill ' + lc(s) }, s);

  function field(label, input, cls) {
    const id = 'f' + uid();
    input.id = id;
    return h('div', { class: cls || '' }, h('label', { for: id }, label), input);
  }
  const inp = (name, value, attrs = {}) => h('input', Object.assign({ name, value: value ?? '' }, attrs));
  const sel = (name, value, options, attrs = {}) => h('select', Object.assign({ name, value: value ?? '' }, attrs),
    options.map((o) => (Array.isArray(o) ? h('option', { value: o[0] }, o[1]) : h('option', { value: o }, o))));
  const txt = (name, value) => h('textarea', { name, value: value ?? '' });
  function formData(form) {
    const o = {};
    for (const el of form.querySelectorAll('[name]')) o[el.name] = el.value.trim();
    return o;
  }

  function modal(title, build) {
    const close = () => { bg.remove(); document.removeEventListener('keydown', esc); };
    const esc = (e) => { if (e.key === 'Escape') close(); };
    const box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': title });
    const bg = h('div', { class: 'modal-bg', onclick: (e) => { if (e.target === bg) close(); } }, box);
    box.append(h('div', { class: 'spread' }, h('h2', { style: null }, title), h('button', { class: 'btn small', onclick: close, 'aria-label': 'Close' }, 'Close')));
    build(box, close);
    document.body.append(bg);
    document.addEventListener('keydown', esc);
    const first = box.querySelector('input,select,textarea');
    if (first) first.focus();
    return close;
  }

  /* ---------- computed values ---------- */

  /* Money per sale. Cancelled (never issued) = 0. Refunds reduce both sides. */
  const live = (b) => b.status !== 'cancelled';
  const bookingTotal = (b) => (live(b) ? num(b.quoted) + num(b.fee) - num(b.refundCust) : 0);
  const netCost = (b) => (live(b) ? num(b.cost) - num(b.refundProv) : 0);
  const marginOf = (b) => bookingTotal(b) - netCost(b);
  const ticketsOf = (b) => (b.status === 'issued' ? num(b.tickets) : 0);
  const paidFor = (id) => db.payments.filter((p) => p.bookingId === id).reduce((s, p) => s + num(p.amount), 0);
  function payState(b) {
    if (b.status === 'cancelled') return 'cancelled';
    const paid = paidFor(b.id);
    const total = bookingTotal(b);
    if (paid > total + 0.005) return 'refund due';
    if (paid <= 0) return total > 0 ? 'unpaid' : 'paid';
    return paid + 0.005 >= total ? 'paid' : 'partial';
  }
  const providerName = (id) => (db.providers.find((p) => p.id === id) || {}).name || '(no provider)';
  function providerTotals(id) {
    const owed = db.bookings.filter((b) => b.providerId === id).reduce((s, b) => s + netCost(b), 0);
    const settled = db.settlements.filter((s) => s.providerId === id).reduce((s, x) => s + num(x.amount), 0);
    return { owed, settled, balance: owed - settled };
  }
  const waLink = (phone) => {
    let d = String(phone || '').replace(/\D/g, '');
    if (/^9[78]\d{8}$/.test(d)) d = '977' + d;
    return d.length >= 8 ? 'https://wa.me/' + d : null;
  };

  /* ---------- Today ---------- */

  function viewHome(main) {
    const t = today();
    const newToday = db.leads.filter((l) => npDate(l.created) === t).length;
    const open = db.leads.filter((l) => l.status === 'new' || l.status === 'quoted');
    const sold = db.bookings.filter((b) => b.date === t && b.status !== 'cancelled');
    const rev = sold.reduce((s, b) => s + bookingTotal(b), 0);
    const margin = sold.reduce((s, b) => s + marginOf(b), 0);
    const tickets = sold.reduce((s, b) => s + ticketsOf(b), 0);
    const due = db.bookings.filter((b) => ['unpaid', 'partial'].includes(payState(b)));
    const dueSum = due.reduce((s, b) => s + bookingTotal(b) - paidFor(b.id), 0);
    const provBal = db.providers.reduce((s, p) => s + providerTotals(p.id).balance, 0);
    const days = db.meta.lastBackup ? Math.floor((Date.now() - new Date(db.meta.lastBackup)) / 86400000) : null;

    main.append(
      h('div', { class: 'spread' }, h('h1', {}, 'Today, ' + t + ' (Nepal time)'),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => pasteLead() }, 'Paste WhatsApp inquiry'),
          h('button', { class: 'btn', onclick: () => editLead() }, 'Add inquiry'),
          h('button', { class: 'btn', onclick: () => editBooking() }, 'Add sale'))),
      days === null || days >= 7 ? h('div', { class: 'note-box', style: null },
        days === null ? 'No backup yet. ' : `Last backup ${days} days ago. `,
'Keep a copy in case the hosting files are lost. ',
        h('a', { href: '#', onclick: (e) => { e.preventDefault(); exportBackup(); } }, 'Download a backup now')) : null,
      h('p', {}),
      h('div', { class: 'grid' },
        stat('New inquiries today', String(newToday)),
        stat('Open inquiries', String(open.length), 'new + quoted'),
        stat('Tickets sold today', String(tickets), money(rev) + ' revenue'),
        stat('Margin today', money(margin)),
        stat('Customers still owe', money(dueSum), due.length + ' sales'),
        stat('Owed to providers', money(provBal), 'after settlements')),
    );

    const follow = open.slice().sort((a, b) => (a.created < b.created ? -1 : 1)).slice(0, 10);
    main.append(h('div', { class: 'card' }, h('h2', {}, 'Inquiries to follow up'),
      table([{ t: 'Received' }, { t: 'Customer' }, { t: 'Route' }, { t: 'Status' }, { t: 'Agent' }],
        follow.map((l) => ({ onclick: () => editLead(l.id), cells: [npDateTime(l.created), [l.name || '—', h('div', { class: 'muted' }, l.phone || '')], routeOf(l), pill(l.status), l.agent || '—'] })),
        { empty: 'No open inquiries.' })));
    main.append(h('div', { class: 'card' }, h('h2', {}, 'Waiting for payment'),
      table([{ t: 'Sale date' }, { t: 'Customer' }, { t: 'Route' }, { t: 'Due', n: 1 }, { t: 'Status' }],
        due.slice(0, 15).map((b) => ({ onclick: () => editBooking(b.id), cells: [b.date, b.customer || '—', b.route || '—', money(bookingTotal(b) - paidFor(b.id)), pill(payState(b))] })),
        { empty: 'Every sale is paid.' })));
  }

  /* ---------- Inquiries ---------- */

  const routeOf = (l) => (l.from || l.to ? `${l.from || '?'} → ${l.to || '?'}` : '—');

  function viewLeads(main) {
    const q = lc(ui.leadQ);
    let list = db.leads.slice().sort((a, b) => (a.created < b.created ? 1 : -1));
    if (ui.leadStatus === 'open') list = list.filter((l) => l.status === 'new' || l.status === 'quoted');
    else if (ui.leadStatus) list = list.filter((l) => l.status === ui.leadStatus);
    if (ui.leadAgent) list = list.filter((l) => (l.agent || '') === (ui.leadAgent === '-' ? '' : ui.leadAgent));
    if (ui.leadMarket) list = list.filter((l) => l.market === ui.leadMarket);
    if (q) list = list.filter((l) => lc([l.name, l.phone, l.email, l.from, l.to, l.notes, l.source, l.airline].join(' ')).includes(q));

    const search = inp('q', ui.leadQ, { type: 'search', placeholder: 'Search name, phone, route…' });
    search.addEventListener('input', () => { ui.leadQ = search.value; const p = search.selectionStart; render(); const s = document.querySelector('input[name=q]'); s.focus(); s.setSelectionRange(p, p); });
    const st = sel('st', ui.leadStatus, [['open', 'Open (new + quoted)'], ['', 'All'], ...STATUSES.map((s) => [s, s[0].toUpperCase() + s.slice(1)])], { onchange: (e) => { ui.leadStatus = e.target.value; render(); } });
    const ag = sel('ag', ui.leadAgent, [['', 'All agents'], ['-', 'Not assigned'], ...db.agents], { onchange: (e) => { ui.leadAgent = e.target.value; render(); } });

    main.append(
      h('div', { class: 'spread' }, h('h1', {}, 'Inquiries'),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => pasteLead() }, 'Paste WhatsApp inquiry'),
          h('button', { class: 'btn', onclick: () => editLead() }, 'Add inquiry'),
          h('button', { class: 'btn', onclick: () => csvLeads() }, 'CSV'))),
      h('div', { class: 'card' }, h('div', { class: 'form' }, field('Search', search), field('Status', st), field('Agent', ag),
        field('Flights', sel('mk', ui.leadMarket, [['', 'All'], 'Domestic', 'International'], { onchange: (e) => { ui.leadMarket = e.target.value; render(); } })))),
      table([{ t: 'Received' }, { t: 'Passenger' }, { t: 'Route' }, { t: 'Travel date' }, { t: 'Quoted', n: 1 }, { t: 'Source' }, { t: 'Status' }, { t: 'Agent' }],
        list.map((l) => ({
          onclick: () => editLead(l.id),
          cells: [npDateTime(l.created), [l.name || '—', h('div', { class: 'muted' }, l.phone || '')], [routeOf(l), l.market ? h('div', { class: 'muted' }, l.market) : null], l.depart || '—', l.quoted ? money(l.quoted) : '—', l.source || '—', pill(l.status), l.agent || '—'],
        })), { empty: 'No inquiries match.' }),
      h('p', { class: 'muted' }, list.length + ' shown'),
    );
  }

  function editLead(id, preset) {
    const l = id ? Object.assign({}, db.leads.find((x) => x.id === id)) : Object.assign({ id: uid(), created: stamp(), status: 'new', source: 'WhatsApp', history: [] }, preset || {});
    const isNew = !id;
    modal(isNew ? 'New inquiry' : 'Inquiry ' + short(l.id), (box, close) => {
      const agents = [['', 'Not assigned'], ...db.agents];
      if (l.agent && !db.agents.includes(l.agent)) agents.push(l.agent);
      const form = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
        field('Customer name', inp('name', l.name)),
        field('Phone / WhatsApp', inp('phone', l.phone, { type: 'tel' })),
        field('Email', inp('email', l.email, { type: 'email' })),
        field('Source', sel('source', l.source, SOURCES)),
        field('Domestic or international', sel('market', l.market || '', [['', '—'], 'Domestic', 'International'])),
        field('From', inp('from', l.from)),
        field('To', inp('to', l.to)),
        field('Depart date', inp('depart', l.depart, { placeholder: 'e.g. 2027-01-15 or flexible' })),
        field('Return date', inp('ret', l.ret, { placeholder: 'blank = one-way' })),
        field('Passengers', inp('pax', l.pax, { inputmode: 'numeric' })),
        field('Traveller type', inp('travellerType', l.travellerType, { placeholder: 'student, worker, visitor…' })),
        field('Airline wanted', inp('airline', l.airline)),
        field('Quoted to customer (NPR)', inp('quoted', l.quoted, { inputmode: 'decimal' })),
        field('Status', sel('status', l.status, STATUSES)),
        field('Agent', sel('agent', l.agent || '', agents)),
        field('Customer request / details', txt('notes', l.notes), 'wide'));
      box.append(form);

      const noteIn = h('input', { placeholder: 'Add a note, e.g. "Quoted NPR 85,000 via Qatar"' });
      const hist = (l.history || []).slice().reverse();
      const actions = h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: async () => {
            const d = formData(form);
            if (!cardCheck(Object.assign({}, d, { note: noteIn.value }))) return;
            const before = db.leads.find((x) => x.id === l.id);
            l.history = (l.history || []).slice();
            if (before && before.status !== d.status) l.history.push({ at: stamp(), text: `Status ${before.status} → ${d.status}` });
            if (before && (before.agent || '') !== d.agent) l.history.push({ at: stamp(), text: `Agent: ${d.agent || 'not assigned'}` });
            if (noteIn.value.trim()) l.history.push({ at: stamp(), text: noteIn.value.trim() });
            Object.assign(l, d);
            upsert('leads', l);
            close();
            await commit(isNew ? 'Inquiry saved.' : 'Saved.');
          },
        }, 'Save'),
        !isNew && l.status !== 'lost' ? h('button', {
          class: 'btn', onclick: async () => {
            const d = formData(form);
            Object.assign(l, d);
            close();
            editBooking(null, {
              leadId: l.id, customer: l.name, phone: l.phone, market: l.market, source: l.source, airline: l.airline, quoted: l.quoted,
              route: routeOf(l) === '—' ? '' : routeOf(l).replace(' → ', ' - '),
              travelDate: /^\d{4}-\d{2}-\d{2}$/.test(l.depart || '') ? l.depart : '',
              tickets: String(num(l.pax) || 1),
            });
          },
        }, 'Record sale') : null,
        waLink(l.phone) ? h('a', { class: 'btn', href: waLink(l.phone), target: '_blank', rel: 'noopener noreferrer' }, 'Open WhatsApp') : null,
        !isNew ? h('button', {
          class: 'btn danger', onclick: async () => {
            if (!confirm('Delete this inquiry?')) return;
            remove('leads', l.id); close(); await commit('Deleted.');
          },
        }, 'Delete') : null);

      box.append(h('div', { class: 'form', style: null }, field('Note (saved with Save)', noteIn, 'wide')), h('p', {}), actions);
      const sales = isNew ? [] : db.bookings.filter((b) => b.leadId === l.id);
      if (sales.length) {
        box.append(h('h3', { style: null }, h('br'), 'Sales from this inquiry'),
          h('ul', { class: 'history' }, sales.map((b) => h('li', {}, h('a', { href: '#', onclick: (e) => { e.preventDefault(); close(); editBooking(b.id); } }, `${b.date} · ${b.route || ''} · ${money(bookingTotal(b))}`), ' ', pill(payState(b))))));
      }
      box.append(h('h3', {}, h('br'), 'History'),
        h('ul', { class: 'history' },
          hist.map((x) => h('li', {}, h('div', { class: 'muted' }, npDateTime(x.at)), x.text)),
          h('li', {}, h('div', { class: 'muted' }, npDateTime(l.created)), 'Inquiry received')));
    });
  }

  /* Reads text copied from WhatsApp (including the website's pre-filled messages) into an inquiry. */
  function parseWhatsApp(text) {
    const out = {};
    const extra = [];
    const setRoute = (v) => {
      const m = v.split(/\s*(?:→|->|–|—|\bto\b|\s-\s|\/)\s*/i).filter(Boolean);
      if (m.length >= 2) { out.from = out.from || m[0].trim(); out.to = out.to || m[1].replace(/\(.*\)$/, '').trim(); return true; }
      return false;
    };
    for (let raw of String(text).split(/\r?\n/)) {
      let line = raw.trim();
      const chat = line.match(/^\[?\d{1,2}[/.]\d{1,2}[/.]\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?\s*(?:[AaPp][Mm])?\]?\s*-?\s*([^:]{1,40}):\s*(.*)$/);
      if (chat) {
        const sender = chat[1].trim();
        if (/^\+?[\d\s-]{8,}$/.test(sender)) out.phone = out.phone || sender;
        else if (!/nepal flight hub|nfh/i.test(sender)) out.name = out.name || sender;
        line = chat[2].trim();
      }
      if (!line || /^_+$/.test(line) || /^namaste\b/i.test(line) || /^details:?$/i.test(line)) continue;
      const m = line.match(/^[-•*]?\s*([A-Za-z][A-Za-z /]{1,30}?)\s*:\s*(.+)$/);
      if (!m) { extra.push(line); continue; }
      const k = m[1].toLowerCase().trim();
      const v = m[2].trim();
      if (k === 'route') { if (!setRoute(v)) extra.push(line); }
      else if (k === 'summary') { if (!setRoute(v)) extra.push(line); else extra.push(line); }
      else if (/^(depart|departure|dates?|target date|travel date)$/.test(k)) out.depart = out.depart || v.split('·')[0].trim();
      else if (/^return/.test(k)) out.ret = v;
      else if (/^(passengers?|pax|travell?ers|applicants|adults?)$/.test(k)) { out.pax = (v.match(/\d+/) || [''])[0]; if (k !== 'passengers') extra.push(line); }
      else if (/^(traveller|traveler|traveller type)$/.test(k)) out.travellerType = v;
      else if (k === 'name') out.name = v;
      else if (/^(my number|contact number|phone|mobile|number|whatsapp)$/.test(k)) out.phone = v;
      else if (k === 'email') out.email = v;
      else if (/^from$/.test(k)) out.from = v;
      else if (/^to$/.test(k)) out.to = v;
      else extra.push(line);
    }
    const all = String(text);
    if (!out.phone) { const p = all.match(/(?:\+?977[\s-]?)?9[678]\d{8}\b/); if (p) out.phone = p[0]; }
    if (!out.email) { const e = all.match(/[\w.+-]+@[\w-]+\.[\w.-]+/); if (e) out.email = e[0]; }
    if (!out.from && !out.to) {
      for (const x of extra) { const r = x.match(/\b([A-Z][a-z]+(?: [A-Z][a-z]+)?)\s+(?:to|→|-)\s+([A-Z][a-z]+(?: [A-Z][a-z]+)?)\b/); if (r) { out.from = r[1]; out.to = r[2]; break; } }
    }
    out.notes = extra.join('\n');
    return out;
  }

  function pasteLead() {
    modal('Paste a WhatsApp inquiry', (box, close) => {
      const ta = h('textarea', { rows: 9, placeholder: 'In WhatsApp, long-press the customer\'s message, Copy, then paste it here.' });
      box.append(
        h('p', { class: 'muted' }, 'Works with the messages the website sends (route, dates, passengers, name, number) and with normal chat text. You can check and fix every field on the next screen.'),
        ta, h('p', {}),
        h('div', { class: 'row' },
          h('button', {
            class: 'btn primary', onclick: () => {
              if (!ta.value.trim()) { ta.focus(); return; }
              const parsed = parseWhatsApp(ta.value);
              close();
              editLead(null, Object.assign({ source: /website|nepal flight hub, i would like|fare request/i.test(ta.value) ? 'Website form' : 'WhatsApp' }, parsed));
            },
          }, 'Read details'),
          h('button', { class: 'btn', onclick: close }, 'Cancel')));
    });
  }

  /* ---------- Sales and payments ---------- */

  function viewSales(main) {
    const q = lc(ui.saleQ);
    let list = db.bookings.slice().sort((a, b) => (a.date === b.date ? (a.u < b.u ? 1 : -1) : a.date < b.date ? 1 : -1));
    if (ui.saleMonth) list = list.filter((b) => (b.date || '').startsWith(ui.saleMonth));
    if (ui.salePay) list = list.filter((b) => payState(b) === ui.salePay || (ui.salePay === 'due' && ['unpaid', 'partial'].includes(payState(b))));
    if (q) list = list.filter((b) => lc([b.customer, b.phone, b.route, b.airline, b.pnr, b.ticketNos, providerName(b.providerId)].join(' ')).includes(q));

    const search = inp('q', ui.saleQ, { type: 'search', placeholder: 'Search customer, PNR, route…' });
    search.addEventListener('input', () => { ui.saleQ = search.value; const p = search.selectionStart; render(); const s = document.querySelector('input[name=q]'); s.focus(); s.setSelectionRange(p, p); });
    const months = [...new Set(db.bookings.map((b) => (b.date || '').slice(0, 7)).filter(Boolean))].sort().reverse();
    const ms = sel('m', ui.saleMonth, [['', 'All months'], ...months]); ms.onchange = (e) => { ui.saleMonth = e.target.value; render(); };
    const ps = sel('p', ui.salePay, [['', 'All'], ['due', 'Not fully paid'], ['unpaid', 'Unpaid'], ['partial', 'Part paid'], ['paid', 'Paid'], ['refund due', 'Refund due to customer'], ['cancelled', 'Cancelled']]); ps.onchange = (e) => { ui.salePay = e.target.value; render(); };

    const tot = list.filter(live);
    main.append(
      h('div', { class: 'spread' }, h('h1', {}, 'Sales & payments'),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => editBooking() }, 'Add sale'),
          h('button', { class: 'btn', onclick: () => csvSales() }, 'CSV sales'),
          h('button', { class: 'btn', onclick: () => csvPayments() }, 'CSV payments'))),
      h('div', { class: 'card' }, h('div', { class: 'form' }, field('Search', search), field('Month', ms), field('Payment', ps))),
      table([{ t: 'Date' }, { t: 'Passenger' }, { t: 'Route / PNR' }, { t: 'Payment to' }, { t: 'Pax', n: 1 }, { t: 'Quoted', n: 1 }, { t: 'Received', n: 1 }, { t: 'Due', n: 1 }, { t: 'Payment' }],
        list.map((b) => {
          const paid = paidFor(b.id);
          return {
            onclick: () => editBooking(b.id),
            cells: [b.date, [b.customer || '—', h('div', { class: 'muted' }, b.market || '')], [b.route || '—', b.pnr ? h('div', { class: 'muted' }, 'PNR ' + b.pnr) : null], providerName(b.providerId), String(num(b.tickets)), money(bookingTotal(b)), money(paid), live(b) ? money(Math.max(0, bookingTotal(b) - paid)) : '—', [pill(payState(b)), b.status === 'refunded' ? pill('refunded') : null]],
          };
        }),
        {
          empty: 'No sales match.',
          foot: list.length ? ['Total', '', '', '', String(tot.reduce((s, b) => s + ticketsOf(b), 0)), money(tot.reduce((s, b) => s + bookingTotal(b), 0)), money(tot.reduce((s, b) => s + paidFor(b.id), 0)), money(tot.reduce((s, b) => s + Math.max(0, bookingTotal(b) - paidFor(b.id)), 0)), ''] : null,
        }),
    );
  }

  function editBooking(id, preset) {
    const b = id ? Object.assign({}, db.bookings.find((x) => x.id === id)) : Object.assign({ id: uid(), date: today(), status: 'issued', tickets: '1' }, preset || {});
    const isNew = !id;
    modal(isNew ? 'New sale' : 'Sale ' + short(b.id), (box, close) => {
      if (!db.providers.length) box.append(h('div', { class: 'note-box' }, 'Tip: add your ticketing providers under Providers, so you can track what you owe each one.'), h('p', {}));
      const agents = [['', '—'], ...db.agents];
      if (b.agent && !db.agents.includes(b.agent)) agents.push(b.agent);
      const liveEl = h('p', { class: 'muted' });
      const form = h('form', { class: 'form', onsubmit: (e) => e.preventDefault(), oninput: () => upd() },
        field('Sale / issue date', inp('date', b.date, { type: 'date', required: true })),
        field('Passenger name', inp('customer', b.customer)),
        field('Phone', inp('phone', b.phone, { type: 'tel' })),
        field('Domestic or international', sel('market', b.market || '', [['', '—'], 'Domestic', 'International'])),
        field('Route', inp('route', b.route, { placeholder: 'Kathmandu - Sydney' })),
        field('Travel date', inp('travelDate', b.travelDate, { type: 'date' })),
        field('Airline', inp('airline', b.airline)),
        field('PNR', inp('pnr', b.pnr)),
        field('Ticket number(s)', inp('ticketNos', b.ticketNos)),
        field('Passengers (tickets)', inp('tickets', b.tickets, { inputmode: 'numeric' })),
        field('Other passenger names', inp('paxNames', b.paxNames, { placeholder: 'if more than one' })),
        field('Customer source', sel('source', b.source || '', [['', '—'], ...SOURCES])),
        field('Flight quoted to customer (NPR)', inp('quoted', b.quoted, { inputmode: 'decimal' })),
        field('Service fee (NPR, if separate)', inp('fee', b.fee, { inputmode: 'decimal' })),
        field('Flight cost from provider (NPR)', inp('cost', b.cost, { inputmode: 'decimal', placeholder: 'net fare you pay' })),
        field('Payment to (provider)', sel('providerId', b.providerId || '', [['', '— choose —'], ...db.providers.map((p) => [p.id, p.name])])),
        field('Status', sel('status', b.status, [['issued', 'Issued'], ['refunded', 'Refunded / changed'], ['cancelled', 'Cancelled (not issued)']])),
        field('Agent', sel('agent', b.agent || '', agents)),
        field('Refund to customer (NPR)', inp('refundCust', b.refundCust, { inputmode: 'decimal', placeholder: 'only if refunded' })),
        field('Refund from provider (NPR)', inp('refundProv', b.refundProv, { inputmode: 'decimal', placeholder: 'only if refunded' })),
        field('Notes', txt('notes', b.notes), 'wide'));
      function upd() {
        const d = formData(form);
        const x = Object.assign({}, b, d);
        liveEl.textContent = `Customer pays ${money(bookingTotal(x))} · Cost ${money(netCost(x))} · Margin ${money(marginOf(x))}`;
      }
      upd();
      box.append(form, liveEl, h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: async () => {
            const d = formData(form);
            if (!d.date) { alert('Enter the sale date.'); return; }
            if (!cardCheck(d)) return;
            Object.assign(b, d);
            upsert('bookings', b);
            if (b.leadId) {
              const l = db.leads.find((x) => x.id === b.leadId);
              if (l && l.status !== 'booked') { l.history = (l.history || []).concat({ at: stamp(), text: `Status ${l.status} → booked (sale recorded)` }); l.status = 'booked'; upsert('leads', l); }
            }
            close();
            await commit('Sale saved.');
            if (isNew) editBooking(b.id);
          },
        }, 'Save'),
        !isNew ? h('button', {
          class: 'btn danger', onclick: async () => {
            const n = db.payments.filter((p) => p.bookingId === b.id).length;
            if (!confirm(n ? `Delete this sale and its ${n} payment record(s)?` : 'Delete this sale?')) return;
            db.payments.filter((p) => p.bookingId === b.id).forEach((p) => remove('payments', p.id));
            remove('bookings', b.id); close(); await commit('Deleted.');
          },
        }, 'Delete') : null,
        b.leadId ? h('button', { class: 'btn', onclick: () => { close(); editLead(b.leadId); } }, 'Open inquiry') : null));

      if (isNew) { box.append(h('p', { class: 'muted' }, 'Save first, then record payments.')); return; }

      const pays = db.payments.filter((p) => p.bookingId === b.id).sort((x, y) => (x.date < y.date ? -1 : 1));
      const paid = pays.reduce((s, p) => s + num(p.amount), 0);
      const pf = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
        field('Date', inp('date', today(), { type: 'date' })),
        field('Type', sel('kind', paid > bookingTotal(b) + 0.005 ? 'refund' : 'in', [['in', 'Received from customer'], ['refund', 'Refunded to customer']])),
        field('Amount (NPR)', inp('amount', Math.abs(bookingTotal(b) - paid) || '', { inputmode: 'decimal' })),
        field('Method', sel('method', 'eSewa', METHODS)),
        field('Reference / transaction ID', inp('reference', '', { placeholder: 'never a card number' })),
        field('Note', inp('notes', '')));
      box.append(
        h('h3', {}, h('br'), `Payments from customer: ${money(paid)} of ${money(bookingTotal(b))} `, pill(payState(b))),
        table([{ t: 'Date' }, { t: 'Method' }, { t: 'Reference' }, { t: 'Amount', n: 1 }, { t: '' }],
          pays.map((p) => ({
            cells: [p.date, num(p.amount) < 0 ? p.method + ' (refund)' : p.method, [p.reference || '—', p.notes ? h('div', { class: 'muted' }, p.notes) : null], money(p.amount),
              h('button', { class: 'btn small danger', onclick: async () => { if (!confirm('Delete this payment?')) return; remove('payments', p.id); close(); await commit('Payment deleted.'); editBooking(b.id); } }, 'Delete')],
          })), { empty: 'No payment recorded yet.' }),
        h('div', { class: 'card', style: null }, h('h3', {}, 'Record a payment'), pf, h('p', {}),
          h('button', {
            class: 'btn primary', onclick: async () => {
              const d = formData(pf);
              if (!(num(d.amount) > 0) || !d.date) { alert('Enter the date and an amount above 0.'); return; }
              if (!cardCheck(d)) return;
              const amt = Math.abs(num(d.amount)) * (d.kind === 'refund' ? -1 : 1);
              delete d.kind;
              upsert('payments', Object.assign({ id: uid(), bookingId: b.id }, d, { amount: amt }));
              close(); await commit('Payment saved.'); editBooking(b.id);
            },
          }, 'Add payment')));
    });
  }

  /* ---------- Reports ---------- */

  function reportRows(from, to, group) {
    const keyOf = (d) => (group === 'month' ? d.slice(0, 7) : d);
    const rows = new Map();
    const row = (k) => {
      if (!rows.has(k)) rows.set(k, { k, sales: 0, tickets: 0, dom: 0, intl: 0, fee: 0, refunds: 0, revenue: 0, cost: 0, margin: 0, received: 0, settled: 0 });
      return rows.get(k);
    };
    const mk = ui.repMarket;
    const inMarket = (b) => !mk || (b && b.market === mk);
    for (const b of db.bookings) {
      if (!live(b) || !b.date || b.date < from || b.date > to || !inMarket(b)) continue;
      const r = row(keyOf(b.date));
      r.sales += 1; r.tickets += ticketsOf(b);
      if (b.market === 'Domestic') r.dom += ticketsOf(b);
      if (b.market === 'International') r.intl += ticketsOf(b);
      r.fee += num(b.fee); r.refunds += num(b.refundCust);
      r.revenue += bookingTotal(b); r.cost += netCost(b); r.margin += marginOf(b);
    }
    for (const p of db.payments) {
      if (!p.date || p.date < from || p.date > to) continue;
      if (mk && !inMarket(db.bookings.find((b) => b.id === p.bookingId))) continue;
      row(keyOf(p.date)).received += num(p.amount);
    }
    if (!mk) {
      for (const x of db.settlements) {
        if (!x.date || x.date < from || x.date > to) continue;
        row(keyOf(x.date)).settled += num(x.amount);
      }
    }
    return [...rows.values()].sort((a, b) => (a.k < b.k ? 1 : -1));
  }

  function viewReport(main) {
    const t = today();
    if (!ui.repFrom) ui.repFrom = monthStart(t);
    if (!ui.repTo) ui.repTo = t;
    const from = inp('from', ui.repFrom, { type: 'date' });
    const to = inp('to', ui.repTo, { type: 'date' });
    const grp = sel('g', ui.repGroup, [['day', 'By day'], ['month', 'By month']]);
    const mkt = sel('mk', ui.repMarket, [['', 'Domestic + international'], ['Domestic', 'Domestic only'], ['International', 'International only']]);
    from.onchange = () => { ui.repFrom = from.value || ui.repFrom; render(); };
    to.onchange = () => { ui.repTo = to.value || ui.repTo; render(); };
    grp.onchange = () => { ui.repGroup = grp.value; render(); };
    mkt.onchange = () => { ui.repMarket = mkt.value; render(); };
    const quick = (label, f, tt, g) => h('button', { class: 'btn small', onclick: () => { ui.repFrom = f; ui.repTo = tt; if (g) ui.repGroup = g; render(); } }, label);
    const y = Number(t.slice(0, 4));
    const rows = reportRows(ui.repFrom, ui.repTo, ui.repGroup);
    const sum = (k) => rows.reduce((s, r) => s + r[k], 0);

    const methods = new Map();
    for (const p of db.payments) {
      if (!(p.date >= ui.repFrom && p.date <= ui.repTo)) continue;
      if (ui.repMarket && (db.bookings.find((b) => b.id === p.bookingId) || {}).market !== ui.repMarket) continue;
      methods.set(p.method, (methods.get(p.method) || 0) + num(p.amount));
    }
    const cols = [{ t: ui.repGroup === 'month' ? 'Month' : 'Day' }, { t: 'Tickets', n: 1 }, { t: 'Dom / Intl', n: 1 }, { t: 'Quoted (net of refunds)', n: 1 }, { t: 'Service fees', n: 1 }, { t: 'Flight cost', n: 1 }, { t: 'Margin', n: 1 }, { t: 'Received', n: 1 }];
    if (!ui.repMarket) cols.push({ t: 'Settled to providers', n: 1 });
    const cellsOf = (r) => {
      const c = [String(r.tickets), `${r.dom} / ${r.intl}`, money(r.revenue), money(r.fee), money(r.cost), money(r.margin), money(r.received)];
      if (!ui.repMarket) c.push(money(r.settled));
      return c;
    };
    const total = rows.reduce((a, r) => { for (const k of Object.keys(r)) if (k !== 'k') a[k] = (a[k] || 0) + r[k]; return a; }, {});

    main.append(
      h('div', { class: 'spread' }, h('h1', {}, 'Sales report'),
        h('button', { class: 'btn', onclick: () => csvReport(rows) }, 'Export CSV')),
      h('div', { class: 'card' },
        h('div', { class: 'form' }, field('From', from), field('To', to), field('Group', grp), field('Flights', mkt)),
        h('p', {}),
        h('div', { class: 'row' },
          quick('Today', t, t, 'day'), quick('Last 7 days', addDays(t, -6), t, 'day'), quick('This month', monthStart(t), t, 'day'),
          quick('Last month', monthStart(addDays(monthStart(t), -1)), addDays(monthStart(t), -1), 'day'), quick('This year', `${y}-01-01`, t, 'month'))),
      h('div', { class: 'grid' },
        stat('Tickets sold', String(sum('tickets')), `${sum('dom')} domestic · ${sum('intl')} international`),
        stat('Quoted / revenue', money(sum('revenue')), sum('refunds') ? money(sum('refunds')) + ' refunded' : null),
        stat('Flight cost', money(sum('cost'))),
        stat('Margin', money(sum('margin')), sum('revenue') ? Math.round((sum('margin') / sum('revenue')) * 1000) / 10 + '% of revenue' : null),
        stat('Payments received', money(sum('received')))),
      h('div', { class: 'card' },
        table(cols, rows.map((r) => ({ cells: [r.k, ...cellsOf(r)] })),
          { empty: 'No sales or payments in these dates.', foot: rows.length ? ['Total', ...cellsOf(total)] : null }),
        h('p', { class: 'muted' }, 'Quoted = flight price quoted + service fee − refunds to the customer. Flight cost = provider cost − refunds from the provider. Margin = quoted − flight cost. Cancelled (not issued) sales are left out; refunded tickets do not count as tickets sold. Received = customer payments dated in the period. Nepal time.')),
      h('div', { class: 'card' }, h('h2', {}, 'Payments received by method'),
        table([{ t: 'Method' }, { t: 'Amount', n: 1 }], [...methods].map(([m, a]) => ({ cells: [m, money(a)] })), { empty: 'No payments in these dates.' })),
    );
  }

  /* ---------- Providers and settlements ---------- */

  function viewProviders(main) {
    const rows = db.providers.map((p) => Object.assign({ p }, providerTotals(p.id)));
    main.append(
      h('div', { class: 'spread' }, h('h1', {}, 'Providers & settlements'),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => editProvider() }, 'Add provider'),
          h('button', { class: 'btn', onclick: () => csvSettlements() }, 'CSV settlements'))),
      table([{ t: 'Provider' }, { t: 'Owed for tickets', n: 1 }, { t: 'Settled', n: 1 }, { t: 'Balance to pay', n: 1 }],
        rows.map((r) => ({ onclick: () => editProvider(r.p.id), cells: [[r.p.name, r.p.contact ? h('div', { class: 'muted' }, r.p.contact) : null], money(r.owed), money(r.settled), h('b', {}, money(r.balance))] })),
        { empty: 'Add the ticketing providers you buy tickets from.', foot: rows.length ? ['Total', money(rows.reduce((s, r) => s + r.owed, 0)), money(rows.reduce((s, r) => s + r.settled, 0)), money(rows.reduce((s, r) => s + r.balance, 0))] : null }),
      h('p', { class: 'muted' }, 'Owed = "cost from provider" on every issued sale. Balance = owed − settled. A negative balance means you have paid in advance.'),
    );
  }

  function editProvider(id) {
    const p = id ? Object.assign({}, db.providers.find((x) => x.id === id)) : { id: uid() };
    const isNew = !id;
    modal(isNew ? 'New provider' : p.name, (box, close) => {
      const form = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
        field('Provider name', inp('name', p.name, { required: true })),
        field('Contact', inp('contact', p.contact)),
        field('Notes (account, terms)', txt('notes', p.notes), 'wide'));
      box.append(form, h('p', {}), h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: async () => {
            const d = formData(form);
            if (!d.name) { alert('Enter the provider name.'); return; }
            if (!cardCheck(d)) return;
            Object.assign(p, d); upsert('providers', p); close(); await commit('Provider saved.');
            if (isNew) editProvider(p.id);
          },
        }, 'Save'),
        !isNew ? h('button', {
          class: 'btn danger', onclick: async () => {
            if (db.bookings.some((b) => b.providerId === p.id) || db.settlements.some((s) => s.providerId === p.id)) { alert('This provider has sales or settlements, so it cannot be deleted.'); return; }
            if (!confirm('Delete this provider?')) return;
            remove('providers', p.id); close(); await commit('Deleted.');
          },
        }, 'Delete') : null));
      if (isNew) return;

      const t = providerTotals(p.id);
      const sf = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
        field('Date paid', inp('date', today(), { type: 'date' })),
        field('Amount (NPR)', inp('amount', t.balance > 0 ? t.balance : '', { inputmode: 'decimal' })),
        field('Method', sel('method', 'Bank transfer', METHODS)),
        field('Reference', inp('reference', '')),
        field('Note', inp('notes', '')));
      const ledger = [
        ...db.bookings.filter((b) => b.providerId === p.id && live(b)).map((b) => ({ date: b.date, text: `${b.status === 'refunded' ? 'Refunded: ' : 'Tickets: '}${b.customer || ''} ${b.route || ''} ${b.pnr ? 'PNR ' + b.pnr : ''}`.trim(), owe: netCost(b), paid: 0, open: () => { close(); editBooking(b.id); } })),
        ...db.settlements.filter((s) => s.providerId === p.id).map((s) => ({ date: s.date, text: `Settled by ${s.method}${s.reference ? ' · ' + s.reference : ''}${s.notes ? ' · ' + s.notes : ''}`, owe: 0, paid: num(s.amount), sid: s.id })),
      ].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.paid - b.paid));
      let run = 0;
      const lrows = ledger.map((e) => {
        run += e.owe - e.paid;
        return {
          onclick: e.open,
          cells: [e.date, e.text, e.owe ? money(e.owe) : '', e.paid ? money(e.paid) : '', money(run),
            e.sid ? h('button', { class: 'btn small danger', onclick: async (ev) => { ev.stopPropagation(); if (!confirm('Delete this settlement?')) return; remove('settlements', e.sid); close(); await commit('Deleted.'); editProvider(p.id); } }, 'Delete') : ''],
        };
      }).reverse();

      box.append(
        h('div', { class: 'grid', style: null }, h('br'), stat('Owed for tickets', money(t.owed)), stat('Settled', money(t.settled)), stat('Balance to pay', money(t.balance))),
        h('div', { class: 'card' }, h('h3', {}, 'Record a settlement (money you paid this provider)'), sf, h('p', {}),
          h('button', {
            class: 'btn primary', onclick: async () => {
              const d = formData(sf);
              if (!(num(d.amount) > 0) || !d.date) { alert('Enter the date and an amount above 0.'); return; }
              if (!cardCheck(d)) return;
              upsert('settlements', Object.assign({ id: uid(), providerId: p.id }, d, { amount: num(d.amount) }));
              close(); await commit('Settlement saved.'); editProvider(p.id);
            },
          }, 'Add settlement')),
        h('h3', {}, 'Statement (newest first)'),
        table([{ t: 'Date' }, { t: 'Entry' }, { t: 'Owed', n: 1 }, { t: 'Paid', n: 1 }, { t: 'Balance', n: 1 }, { t: '' }], lrows, { empty: 'No sales or settlements yet.' }));
    });
  }

  /* ---------- Settings, backup, CSV ---------- */

  function viewSettings(main) {
    const agentIn = h('input', { placeholder: 'Agent name' });
    main.append(
      h('h1', {}, 'Settings'),
      h('div', { class: 'card' }, h('h2', {}, 'Backup and other devices'),
        h('p', {}, 'Your data is saved, encrypted with your PIN, on your own hosting, so every phone and laptop that unlocks with the PIN sees the same desk. Still download a backup once a week and keep it in Google Drive or email, in case the hosting files are lost.'),
        h('p', { class: 'muted' }, db.meta.lastBackup ? 'Last backup: ' + npDateTime(db.meta.lastBackup) + ' (Nepal time)' : 'No backup downloaded yet.'),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: exportBackup }, 'Download encrypted backup'),
          h('button', { class: 'btn', onclick: () => restoreFlow() }, 'Restore a backup'))),
      h('div', { class: 'card' }, h('h2', {}, 'Agents'),
        h('div', { class: 'row' }, db.agents.length ? db.agents.map((a) => h('span', { class: 'pill' }, a, ' ', h('button', {
          class: 'btn small', 'aria-label': 'Remove ' + a, onclick: async () => { db.agents = db.agents.filter((x) => x !== a); db.meta.agentsU = stamp(); await commit('Removed.'); },
        }, '×'))) : h('span', { class: 'muted' }, 'No agents yet.')),
        h('p', {}),
        h('div', { class: 'row' }, h('div', { style: null }, agentIn), h('button', {
          class: 'btn', onclick: async () => {
            const n = agentIn.value.trim();
            if (!n || db.agents.includes(n)) return;
            db.agents.push(n); db.meta.agentsU = stamp(); await commit('Agent added.');
          },
        }, 'Add agent'))),
      h('div', { class: 'card' }, h('h2', {}, 'Export to Excel (CSV)'),
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick: csvLeads }, 'Inquiries'),
          h('button', { class: 'btn', onclick: csvSales }, 'Sales'),
          h('button', { class: 'btn', onclick: csvPayments }, 'Payments'),
          h('button', { class: 'btn', onclick: csvSettlements }, 'Settlements')),
        h('p', { class: 'muted' }, 'CSV files are NOT encrypted. Keep them private.')),
      h('div', { class: 'card' }, h('h2', {}, 'Change PIN'), changePinForm()),
      h('div', { class: 'card' }, h('h2', {}, 'Security'),
        h('ul', {},
          h('li', {}, 'Locks itself after 10 minutes without use. Press Lock when you step away.'),
          h('li', {}, 'After 5 wrong PINs from one place the server locks it out, longer each time.'),
          h('li', {}, 'Only an encrypted copy is stored on the hosting; without the PIN it cannot be read.'),
          h('li', {}, 'Payment card numbers are refused. Record only the transaction ID.'),
          h('li', {}, 'Use this on your own devices only, not on shared or cyber-cafe computers.'))),
    );
  }

  function changePinForm() {
    const cur = h('input', { type: 'password', autocomplete: 'current-password' });
    const n1 = h('input', { type: 'password', autocomplete: 'new-password' });
    const n2 = h('input', { type: 'password', autocomplete: 'new-password' });
    const out = h('p', { class: 'err' });
    const btn = h('button', { class: 'btn', type: 'submit' }, 'Change PIN');
    return h('form', {
      onsubmit: async (e) => {
        e.preventDefault();
        out.textContent = '';
        if (n1.value.length < 6) { out.textContent = 'Use at least 6 characters.'; return; }
        if (n1.value !== n2.value) { out.textContent = 'The new PINs do not match.'; return; }
        btn.disabled = true;
        try {
          const old = await derive(cur.value, salt, iter);
          const test = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: new Uint8Array(12) }, old.key, new Uint8Array(1));
          const mine = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: new Uint8Array(12) }, key, new Uint8Array(1));
          if (b64(new Uint8Array(test)) !== b64(new Uint8Array(mine))) { out.textContent = 'Current PIN is wrong.'; return; }
          await saving;
          const s = crypto.getRandomValues(new Uint8Array(16));
          const d = await derive(n1.value, s, ITER);
          const r = await api('repin', { base: version, vault: await seal(db, d.key, s, ITER), auth: d.auth, encSalt: b64(s), authSalt: b64(s), iter: ITER, ack: [] });
          if (r.status !== 200) { out.textContent = r.status === 409 ? 'Data changed on another device. Try again in a moment.' : 'Could not change the PIN (server said ' + r.status + ').'; if (r.status === 409) pull(true); return; }
          key = d.key; salt = s; iter = ITER; token = r.data.token; version = r.data.version;
          cur.value = n1.value = n2.value = '';
          toast('PIN changed. Other devices must unlock with the new PIN. Old backups still open with the old PIN.', 5000);
        } finally { btn.disabled = false; }
      },
    }, h('div', { class: 'form' }, field('Current PIN', cur), field('New PIN', n1), field('Repeat new PIN', n2)), out, btn);
  }

  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = h('a', { href: url, download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  async function exportBackup() {
    db.meta.lastBackup = stamp();
    await persist();
    const text = await seal(db, key, salt, iter);
    const p = npParts(new Date());
    download(`nfh-desk-backup-${p.date}-${p.time.replace(':', '')}.json`, text, 'application/json');
    render();
    toast('Backup downloaded. It opens with your current PIN.', 3500);
  }

  function mergeDb(a, b) {
    const out = normalise(JSON.parse(JSON.stringify(a)));
    for (const [id, at] of Object.entries(b.deleted || {})) if (!out.deleted[id] || out.deleted[id] < at) out.deleted[id] = at;
    for (const c of COLLECTIONS) {
      const map = new Map(out[c].map((x) => [x.id, x]));
      for (const x of b[c] || []) {
        const mine = map.get(x.id);
        if (!mine || (x.u || '') > (mine.u || '')) map.set(x.id, x);
      }
      out[c] = [...map.values()].filter((x) => !out.deleted[x.id]);
    }
    out.agents = (b.meta && a.meta && (b.meta.agentsU || '') > (a.meta.agentsU || '')) ? b.agents.slice() : [...new Set([...(a.agents || []), ...(b.agents || [])])];
    return out;
  }

  function restoreFlow() {
    const fileIn = h('input', { type: 'file', accept: '.json,application/json' });
    const pin = h('input', { type: 'password', autocomplete: 'off' });
    const out = h('p', { class: 'err' });
    modal('Restore a backup', (box, close) => {
      const go = async (mode) => {
        out.textContent = '';
        const f = fileIn.files && fileIn.files[0];
        if (!f) { out.textContent = 'Choose the backup file.'; return; }
        let r;
        try { r = await unseal(await f.text(), null, pin.value); } catch { out.textContent = 'Wrong PIN for this backup, or the file is not a desk backup.'; return; }
        const incoming = normalise(r.obj);
        if (mode === 'replace') {
          if (!confirm('Replace ALL desk data with this backup? Anything added since the backup will be lost.')) return;
          for (const c of COLLECTIONS) for (const x of db[c]) if (!incoming[c].some((y) => y.id === x.id)) incoming.deleted[x.id] = stamp();
          incoming.meta.lastBackup = db.meta.lastBackup;
          db = incoming;
          for (const c of COLLECTIONS) for (const x of db[c]) x.u = stamp();
        } else {
          db = mergeDb(db, incoming);
        }
        await persist();
        close(); render();
        toast('Backup ' + (mode === 'replace' ? 'restored' : 'merged') + '. Keep using your current PIN.', 4000);
      };
      box.append(
        h('p', { class: 'muted' }, '"Merge" adds anything missing from the backup and keeps newer edits. "Replace" makes the desk exactly like the backup.'),
        h('div', { class: 'form' }, field('Backup file (.json)', fileIn, 'wide'), field('PIN that was used when the backup was made', pin, 'wide')), out,
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => go('merge') }, 'Merge'),
          h('button', { class: 'btn danger', onclick: () => go('replace') }, 'Replace everything')));
    });
  }

  function csvCell(v) {
    if (typeof v === 'number') return String(v);
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function csv(name, head, rows) {
    const text = '﻿' + [head, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');
    download(`nfh-${name}-${today()}.csv`, text, 'text/csv;charset=utf-8');
  }
  function csvLeads() {
    csv('inquiries', ['Ref', 'Received (Nepal)', 'Source', 'Name', 'Phone', 'Email', 'Domestic/International', 'From', 'To', 'Depart', 'Return', 'Passengers', 'Traveller type', 'Airline', 'Quoted NPR', 'Status', 'Agent', 'Details', 'Notes history'],
      db.leads.slice().sort((a, b) => (a.created < b.created ? -1 : 1)).map((l) => [short(l.id), npDateTime(l.created), l.source, l.name, l.phone, l.email, l.market, l.from, l.to, l.depart, l.ret, l.pax, l.travellerType, l.airline, l.quoted ? num(l.quoted) : '', l.status, l.agent, l.notes, (l.history || []).map((x) => npDateTime(x.at) + ' ' + x.text).join(' | ')]));
  }
  function csvSales() {
    csv('sales', ['Ref', 'Sale date', 'Status', 'Passenger', 'Other passengers', 'Phone', 'Domestic/International', 'Route', 'Travel date', 'Airline', 'PNR', 'Ticket numbers', 'Passengers', 'Customer source', 'Payment to (provider)', 'Flight quoted NPR', 'Service fee NPR', 'Refund to customer NPR', 'Customer pays NPR', 'Flight cost NPR', 'Refund from provider NPR', 'Net cost NPR', 'Margin NPR', 'Received NPR', 'Due NPR', 'Payment status', 'Agent', 'Notes'],
      db.bookings.slice().sort((a, b) => (a.date < b.date ? -1 : 1)).map((b) => {
        const paid = paidFor(b.id);
        return [short(b.id), b.date, b.status, b.customer, b.paxNames, b.phone, b.market, b.route, b.travelDate, b.airline, b.pnr, b.ticketNos, num(b.tickets), b.source, providerName(b.providerId), num(b.quoted), num(b.fee), num(b.refundCust), bookingTotal(b), num(b.cost), num(b.refundProv), netCost(b), marginOf(b), paid, live(b) ? bookingTotal(b) - paid : 0, payState(b), b.agent, b.notes];
      }));
  }
  function csvPayments() {
    csv('payments', ['Date', 'Sale ref', 'Customer', 'Method', 'Reference', 'Amount NPR', 'Note'],
      db.payments.slice().sort((a, b) => (a.date < b.date ? -1 : 1)).map((p) => {
        const b = db.bookings.find((x) => x.id === p.bookingId) || {};
        return [p.date, b.id ? short(b.id) : '', b.customer, p.method, p.reference, num(p.amount), p.notes];
      }));
  }
  function csvSettlements() {
    csv('settlements', ['Date', 'Provider', 'Method', 'Reference', 'Amount NPR', 'Note'],
      db.settlements.slice().sort((a, b) => (a.date < b.date ? -1 : 1)).map((s) => [s.date, providerName(s.providerId), s.method, s.reference, num(s.amount), s.notes]));
  }
  function csvReport(rows) {
    csv(`sales-report-${ui.repMarket ? ui.repMarket.toLowerCase() + '-' : ''}${ui.repFrom}-to-${ui.repTo}`, [ui.repGroup === 'month' ? 'Month' : 'Day', 'Sales', 'Tickets', 'Domestic tickets', 'International tickets', 'Quoted net of refunds NPR', 'Service fees NPR', 'Refunds to customers NPR', 'Flight cost NPR', 'Margin NPR', 'Received NPR', 'Settled to providers NPR'],
      rows.slice().reverse().map((r) => [r.k, r.sales, r.tickets, r.dom, r.intl, r.revenue, r.fee, r.refunds, r.cost, r.margin, r.received, r.settled]));
  }


  renderLock();
})();
