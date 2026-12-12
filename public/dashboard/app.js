/*
 * Nepal Flight Hub desk (Simple V2): inquiries, sales, payments, and providers.
 * All desk data is encrypted in the browser (AES-GCM 256 + PBKDF2-SHA256) before saving via /dashboard/api.php.
 * Website form inquiries auto-arrive in the Inquiries inbox. Card numbers are never stored.
 */
'use strict';
(() => {
  const API = '/dashboard/api.php';
  const POLL_MS = 60 * 1000;
  const ITER = 600000;
  const TZ = 'Asia/Kathmandu';
  const IDLE_MS = 10 * 60 * 1000;
  const STATUSES = ['new', 'quoted', 'booked', 'lost'];
  const SOURCES = ['WhatsApp', 'Phone', 'Website form', 'Walk-in', 'Facebook', 'TikTok', 'Referral', 'Other'];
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
    leadQ: '', leadStatus: 'open',
    saleQ: '', saleMonth: '', salePay: '',
  };

  /* ---------- tiny helpers ---------- */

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

  const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join('');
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
        alert('This looks like a payment card number. Never save card numbers here.');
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

  /* ---------- server sync ---------- */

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

  async function pull(quiet) {
    const r = await api('pull');
    if (r.status === 401) { lock('Session ended. Unlock again.'); return false; }
    if (r.status !== 200) { if (!quiet) toast('Could not reach server.'); return true; }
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
        if (r.status === 401) { lock('Session ended. Unlock again.'); return; }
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
      if (key) setStatus('Offline — retrying save');
    }).catch(() => { if (key) setStatus('Save pending'); });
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

  /* ---------- lock & setup ---------- */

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
      app.replaceChildren(card(h('h1', {}, 'Open over HTTPS'),
        h('p', {}, 'Use https://nepalflighthub.com/dashboard')));
      return;
    }
    const st = await api('status');
    if (st.status !== 200) {
      app.replaceChildren(card(h('h1', {}, 'Cannot reach desk server'),
        h('p', {}, st.status === 0 ? 'Check internet connection.' : 'Server returned code ' + st.status + '. Check dashboard/api.php & PHP 8.'),
        h('button', { class: 'btn primary', onclick: () => renderLock(msg) }, 'Try again')));
      return;
    }
    if (!st.data.setup) return renderSetup();

    const pin = h('input', { type: 'password', autocomplete: 'current-password', id: 'pin', required: true });
    const out = h('p', { class: 'err', 'aria-live': 'polite' }, msg && !/^Locked after|^Locked\./.test(msg) ? msg : '');
    const btn = h('button', { class: 'btn primary', type: 'submit' }, 'Unlock Desk');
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
              ? `Too many tries. Wait ${Math.ceil((r.data.wait || 60) / 60)} min.`
              : r.status === 403 && r.data.error === 'wrong'
                ? (r.data.wait ? `Wrong PIN. Wait ${Math.ceil(r.data.wait / 60)} min.` : 'Wrong PIN.')
                : 'Could not unlock (' + r.status + ').';
            btn.disabled = false; btn.textContent = 'Unlock Desk'; pin.select();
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
          out.textContent = 'Could not open desk data. Try again.';
          btn.disabled = false; btn.textContent = 'Unlock Desk';
        }
      },
    }, h('label', { for: 'pin' }, 'PIN'), pin, out, h('div', { class: 'row' }, btn));

    app.replaceChildren(h('div', { class: 'lock' },
      h('div', { class: 'card' },
        h('h1', {}, 'Nepal Flight Hub Desk'),
        msg && /^Locked/.test(msg) ? h('p', { class: 'muted' }, msg) : null,
        form),
      h('details', { class: 'muted' },
        h('summary', {}, 'Forgot PIN?'),
        h('p', {}, 'Delete folder "nfh-desk-data" next to public_html in Hostinger File Manager, reload this page, set a new PIN, then restore your weekly backup under Desk Settings.'))));
    pin.focus();
  }

  function renderSetup() {
    const p1 = h('input', { type: 'password', id: 'p1', autocomplete: 'new-password', minlength: 6, required: true });
    const p2 = h('input', { type: 'password', id: 'p2', autocomplete: 'new-password', required: true });
    const out = h('p', { class: 'err', 'aria-live': 'polite' });
    const btn = h('button', { class: 'btn primary', type: 'submit' }, 'Create Desk');
    app.replaceChildren(card(
      h('h1', {}, 'Set up NFH Desk'),
      h('p', { class: 'muted' }, 'Pick a PIN (6+ characters; letters + numbers recommended). Everything encrypts in your browser before saving.'),
      h('form', {
        onsubmit: async (e) => {
          e.preventDefault();
          if (p1.value.length < 6) { out.textContent = 'Use at least 6 characters.'; return; }
          if (p1.value !== p2.value) { out.textContent = 'PINs do not match.'; return; }
          btn.disabled = true; btn.textContent = 'Creating…';
          const s = crypto.getRandomValues(new Uint8Array(16));
          const d = await derive(p1.value, s, ITER);
          const fresh = emptyDb();
          const vault = await seal(fresh, d.key, s, ITER);
          const r = await api('setup', { auth: d.auth, encSalt: b64(s), authSalt: b64(s), iter: ITER, vault });
          if (r.status !== 200) {
            out.textContent = r.status === 409 ? 'Already set up — reload.' : 'Error ' + r.status;
            btn.disabled = false; btn.textContent = 'Create Desk';
            return;
          }
          p1.value = p2.value = '';
          token = r.data.token; key = d.key; salt = s; iter = ITER; db = fresh; version = r.data.version;
          started();
          toast('Desk ready!', 3500);
        },
      },
      h('label', { for: 'p1' }, 'New PIN'), p1,
      h('label', { for: 'p2' }, 'Repeat PIN'), p2,
      out,
      h('div', { class: 'row' }, btn))));
    p1.focus();
  }

  /* ---------- simple layout (4 tabs) ---------- */

  const TABS = [
    ['home', 'Today'],
    ['leads', 'Inquiries'],
    ['sales', 'Sales'],
    ['more', 'Providers & Settings'],
  ];

  function render() {
    if (!key || !db) return renderLock();
    const scroll = window.scrollY;
    const main = h('main', {});
    ({ home: viewHome, leads: viewLeads, sales: viewSales, more: viewMore }[view] || viewHome)(main);
    const openCount = db.leads.filter((l) => l.status === 'new' || l.status === 'quoted').length;

    app.replaceChildren(
      h('header', { class: 'top' }, h('div', { class: 'in' },
        h('b', {}, 'NFH Desk'),
        h('span', { id: 'sync', 'aria-live': 'polite' }, dirty ? 'Saving…' : ''),
        h('button', { class: 'btn', onclick: async () => { await pull(false); if (key) { render(); toast('Synced'); } } }, 'Sync'),
        h('button', { class: 'btn', onclick: () => lock() }, 'Lock'))),
      h('nav', { class: 'tabs', 'aria-label': 'Sections' }, h('div', { class: 'in' },
        TABS.map(([id, label]) => h('button', {
          class: view === id ? 'on' : '',
          onclick: () => { view = id; render(); window.scrollTo(0, 0); },
        }, id === 'leads' && openCount ? `${label} (${openCount})` : label)))),
      main,
    );
    window.scrollTo(0, scroll);
  }

  /* ---------- UI building blocks ---------- */

  function stat(label, value, sub, accent) {
    return h('div', { class: 'card stat' + (accent ? ' ' + accent : '') },
      h('div', { class: 'k' }, label),
      h('div', { class: 'v' }, value),
      sub ? h('div', { class: 'muted' }, sub) : null);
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
  const stopBtn = (label, fn, cls = 'btn small') => h('button', {
    class: cls, type: 'button',
    onclick: (e) => { e.stopPropagation(); fn(); },
  }, label);

  function field(label, input, cls) {
    const id = 'f' + uid();
    input.id = id;
    return h('div', { class: cls || '' }, h('label', { for: id }, label), input);
  }
  const inp = (name, value, attrs = {}) => h('input', Object.assign({ name, value: value ?? '' }, attrs));
  const sel = (name, value, options, attrs = {}) => h('select', Object.assign({ name, value: value ?? '' }, attrs),
    options.map((o) => (Array.isArray(o) ? h('option', { value: o[0] }, o[1]) : h('option', { value: o }, o))));
  const txt = (name, value, rows = 3) => h('textarea', { name, value: value ?? '', rows });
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
    box.append(h('div', { class: 'spread' }, h('h2', {}, title), h('button', { class: 'btn small', onclick: close }, 'Close')));
    build(box, close);
    document.body.append(bg);
    document.addEventListener('keydown', esc);
    const first = box.querySelector('input,select,textarea');
    if (first) first.focus();
    return close;
  }

  /* ---------- math helpers ---------- */

  const live = (b) => b.status !== 'cancelled';
  const bookingTotal = (b) => (live(b) ? num(b.quoted) + num(b.fee) - num(b.refundCust) : 0);
  const netCost = (b) => (live(b) ? num(b.cost) - num(b.refundProv) : 0);
  const marginOf = (b) => bookingTotal(b) - netCost(b);
  const paidFor = (id) => db.payments.filter((p) => p.bookingId === id).reduce((s, p) => s + num(p.amount), 0);
  function payState(b) {
    if (b.status === 'cancelled') return 'cancelled';
    const paid = paidFor(b.id);
    const total = bookingTotal(b);
    if (paid > total + 0.005) return 'refund due';
    if (paid <= 0) return total > 0 ? 'unpaid' : 'paid';
    return paid + 0.005 >= total ? 'paid' : 'partial';
  }
  const providerName = (id) => (db.providers.find((p) => p.id === id) || {}).name || '—';
  function providerTotals(id) {
    const owed = db.bookings.filter((b) => b.providerId === id).reduce((s, b) => s + netCost(b), 0);
    const settled = db.settlements.filter((s) => s.providerId === id).reduce((s, x) => s + num(x.amount), 0);
    return { owed, settled, balance: owed - settled };
  }
  const routeOf = (l) => (l.from || l.to ? `${l.from || '?'} → ${l.to || '?'}` : '—');
  const waLink = (phone) => {
    let d = String(phone || '').replace(/\D/g, '');
    if (/^9[678]\d{8}$/.test(d)) d = '977' + d;
    return d.length >= 8 ? 'https://wa.me/' + d : null;
  };
  const waBtn = (phone) => {
    const url = waLink(phone);
    return url ? h('a', {
      class: 'btn small', href: url, target: '_blank', rel: 'noopener noreferrer',
      onclick: (e) => e.stopPropagation(),
    }, 'WhatsApp') : null;
  };

  /* ---------- 1. Today ---------- */

  function viewHome(main) {
    const t = today();
    const open = db.leads.filter((l) => l.status === 'new' || l.status === 'quoted');
    const sold = db.bookings.filter((b) => b.date === t && live(b));
    const margin = sold.reduce((s, b) => s + marginOf(b), 0);
    const due = db.bookings.filter((b) => ['unpaid', 'partial'].includes(payState(b)));
    const dueSum = due.reduce((s, b) => s + Math.max(0, bookingTotal(b) - paidFor(b.id)), 0);
    const provBal = db.providers.reduce((s, p) => s + providerTotals(p.id).balance, 0);
    const days = db.meta.lastBackup ? Math.floor((Date.now() - new Date(db.meta.lastBackup)) / 86400000) : null;

    main.append(
      h('div', { class: 'spread' }, h('h1', {}, 'Today · ' + t),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => pasteLead() }, 'Paste WhatsApp'),
          h('button', { class: 'btn', onclick: () => editLead() }, '+ Inquiry'),
          h('button', { class: 'btn', onclick: () => editBooking() }, '+ Sale'))),
      days === null || days >= 7 ? h('div', { class: 'note-box' },
        days === null ? 'No backup saved yet. ' : `Last backup was ${days} days ago. `,
        h('a', { href: '#', onclick: (e) => { e.preventDefault(); exportBackup(); } }, 'Download backup')) : null,
      h('div', { class: 'grid' },
        stat('Open inquiries', String(open.length), 'new + quoted'),
        stat('Booked today', String(sold.length), 'Profit ' + money(margin)),
        stat('Customers owe', money(dueSum), due.length + ' unpaid'),
        stat('Owed to providers', money(provBal), 'after settlements')),
    );

    const follow = open.slice().sort((a, b) => (a.created < b.created ? -1 : 1)).slice(0, 12);
    main.append(h('div', { class: 'card' },
      h('div', { class: 'spread' }, h('h2', {}, 'Follow up now'),
        open.length > 12 ? h('button', { class: 'btn small', onclick: () => { view = 'leads'; render(); } }, 'View all') : null),
      table([{ t: 'Customer' }, { t: 'Route & Date' }, { t: 'Status' }, { t: 'Actions' }],
        follow.map((l) => ({
          onclick: () => editLead(l.id),
          cells: [
            [l.name || '—', h('div', { class: 'muted' }, l.phone || '')],
            [routeOf(l), h('div', { class: 'muted' }, l.depart || npDateTime(l.created))],
            [pill(l.status), l.quoted ? h('div', { class: 'muted' }, money(l.quoted)) : null],
            h('div', { class: 'row' },
              waBtn(l.phone),
              stopBtn('Book', () => leadToSale(l), 'btn small primary')),
          ],
        })),
        { empty: 'All caught up — no open inquiries.' })));

    main.append(h('div', { class: 'card' }, h('h2', {}, 'Waiting for payment'),
      table([{ t: 'Customer' }, { t: 'Route' }, { t: 'Due', n: 1 }, { t: 'Action' }],
        due.slice(0, 12).map((b) => {
          const left = Math.max(0, bookingTotal(b) - paidFor(b.id));
          return {
            onclick: () => editBooking(b.id),
            cells: [
              [b.customer || '—', h('div', { class: 'muted' }, b.date)],
              [b.route || '—', b.pnr ? h('div', { class: 'muted' }, 'PNR ' + b.pnr) : null],
              money(left),
              stopBtn('Mark paid', () => quickPay(b, left), 'btn small'),
            ],
          };
        }),
        { empty: 'Every sale is paid.' })));
  }

  async function quickPay(b, amount) {
    if (!(amount > 0)) return;
    if (!confirm(`Mark ${money(amount)} received from ${b.customer || 'customer'}?`)) return;
    upsert('payments', { id: uid(), bookingId: b.id, date: today(), method: 'eSewa', amount, reference: '', notes: 'Quick paid' });
    await commit('Marked paid.');
  }

  function leadToSale(l) {
    editBooking(null, {
      leadId: l.id, customer: l.name, phone: l.phone, market: l.market, source: l.source, airline: l.airline, quoted: l.quoted,
      route: routeOf(l) === '—' ? '' : routeOf(l).replace(' → ', ' - '),
      travelDate: /^\d{4}-\d{2}-\d{2}$/.test(l.depart || '') ? l.depart : '',
      tickets: String(num(l.pax) || 1),
    });
  }

  /* ---------- 2. Inquiries ---------- */

  function viewLeads(main) {
    const q = lc(ui.leadQ);
    let list = db.leads.slice().sort((a, b) => (a.created < b.created ? 1 : -1));
    if (ui.leadStatus === 'open') list = list.filter((l) => l.status === 'new' || l.status === 'quoted');
    else if (ui.leadStatus) list = list.filter((l) => l.status === ui.leadStatus);
    if (q) list = list.filter((l) => lc([l.name, l.phone, l.from, l.to, l.notes, l.airline].join(' ')).includes(q));

    const search = inp('q', ui.leadQ, { type: 'search', placeholder: 'Search name, phone, route…' });
    search.addEventListener('input', () => {
      ui.leadQ = search.value;
      const p = search.selectionStart; render();
      const s = document.querySelector('input[name=q]');
      if (s) { s.focus(); s.setSelectionRange(p, p); }
    });

    const filterBtns = [['open', 'Open'], ['', 'All'], ['new', 'New'], ['quoted', 'Quoted'], ['booked', 'Booked'], ['lost', 'Lost']];

    main.append(
      h('div', { class: 'spread' }, h('h1', {}, 'Inquiries'),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => pasteLead() }, 'Paste WhatsApp'),
          h('button', { class: 'btn', onclick: () => editLead() }, '+ Inquiry'))),
      h('div', { class: 'card' },
        h('div', { class: 'row mb10' },
          filterBtns.map(([val, lbl]) => h('button', {
            class: 'btn small' + (ui.leadStatus === val ? ' primary' : ''),
            onclick: () => { ui.leadStatus = val; render(); },
          }, lbl))),
        search),
      table([{ t: 'Received' }, { t: 'Customer' }, { t: 'Route & Date' }, { t: 'Quoted', n: 1 }, { t: 'Status' }, { t: 'Actions' }],
        list.map((l) => ({
          onclick: () => editLead(l.id),
          cells: [
            [npDateTime(l.created), h('div', { class: 'muted' }, l.source || '—')],
            [l.name || '—', h('div', { class: 'muted' }, l.phone || '')],
            [routeOf(l), h('div', { class: 'muted' }, l.depart || '—')],
            l.quoted ? money(l.quoted) : '—',
            pill(l.status),
            h('div', { class: 'row' },
              waBtn(l.phone),
              l.status !== 'booked' ? stopBtn('Book', () => leadToSale(l), 'btn small primary') : null),
          ],
        })),
        { empty: 'No inquiries here yet.' }),
      h('p', { class: 'muted' }, list.length + ' shown'),
    );
  }

  function editLead(id, preset) {
    const l = id ? Object.assign({}, db.leads.find((x) => x.id === id)) : Object.assign({ id: uid(), created: stamp(), status: 'new', source: 'WhatsApp', history: [] }, preset || {});
    const isNew = !id;
    modal(isNew ? 'New inquiry' : (l.name || 'Inquiry') + ' · ' + short(l.id), (box, close) => {
      const agents = [['', 'Not assigned'], ...db.agents];
      if (l.agent && !db.agents.includes(l.agent)) agents.push(l.agent);
      const form = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
        field('Customer name', inp('name', l.name)),
        field('Phone / WhatsApp', inp('phone', l.phone, { type: 'tel' })),
        field('From', inp('from', l.from, { placeholder: 'Kathmandu' })),
        field('To', inp('to', l.to, { placeholder: 'Pokhara / Sydney' })),
        field('Travel date', inp('depart', l.depart, { placeholder: 'e.g. 2027-01-15' })),
        field('Quoted fare (NPR)', inp('quoted', l.quoted, { inputmode: 'decimal' })),
        field('Status', sel('status', l.status, STATUSES.map((s) => [s, s[0].toUpperCase() + s.slice(1)]))),
        field('Source', sel('source', l.source, SOURCES)),
        field('Notes / request', txt('notes', l.notes, 3), 'wide'),
        h('details', { class: 'wide extra-box' },
          h('summary', {}, 'Optional details (return date, passengers, airline, agent)'),
          h('div', { class: 'form mt10' },
            field('Return date', inp('ret', l.ret, { placeholder: 'blank = one-way' })),
            field('Passengers', inp('pax', l.pax, { inputmode: 'numeric' })),
            field('Airline wanted', inp('airline', l.airline)),
            field('Flight type', sel('market', l.market || '', [['', '—'], 'Domestic', 'International'])),
            field('Traveller type', inp('travellerType', l.travellerType, { placeholder: 'student, tourist, worker' })),
            field('Email', inp('email', l.email, { type: 'email' })),
            field('Agent', sel('agent', l.agent || '', agents)))));
      box.append(form, h('p', {}), h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: async () => {
            const d = formData(form);
            if (!cardCheck(d)) return;
            const before = db.leads.find((x) => x.id === l.id);
            l.history = (l.history || []).slice();
            if (before && before.status !== d.status) l.history.push({ at: stamp(), text: `Status ${before.status} → ${d.status}` });
            Object.assign(l, d);
            upsert('leads', l);
            close();
            await commit(isNew ? 'Inquiry saved.' : 'Saved.');
          },
        }, 'Save'),
        !isNew && l.status !== 'lost' ? h('button', {
          class: 'btn', onclick: () => {
            Object.assign(l, formData(form));
            close();
            leadToSale(l);
          },
        }, 'Convert to Sale') : null,
        waLink(l.phone) ? h('a', { class: 'btn', href: waLink(l.phone), target: '_blank', rel: 'noopener noreferrer' }, 'WhatsApp') : null,
        !isNew ? h('button', {
          class: 'btn danger', onclick: async () => {
            if (!confirm('Delete this inquiry?')) return;
            remove('leads', l.id); close(); await commit('Deleted.');
          },
        }, 'Delete') : null));

      if (!isNew && l.history && l.history.length) {
        box.append(h('details', { class: 'extra-box mt10' },
          h('summary', {}, 'Activity (' + l.history.length + ')'),
          h('ul', { class: 'history' }, l.history.slice().reverse().map((x) => h('li', {}, npDateTime(x.at) + ' — ' + x.text)))));
      }
    });
  }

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
      if (k === 'route' || k === 'summary') { setRoute(v); if (k === 'summary') extra.push(line); }
      else if (/^(depart|departure|dates?|target date|travel date)$/.test(k)) out.depart = out.depart || v.split('·')[0].trim();
      else if (/^return/.test(k)) out.ret = v;
      else if (/^(passengers?|pax|travell?ers|applicants|adults?)$/.test(k)) out.pax = (v.match(/\d+/) || [''])[0];
      else if (k === 'name') out.name = v;
      else if (/^(my number|contact number|phone|mobile|number|whatsapp)$/.test(k)) out.phone = v;
      else if (k === 'email') out.email = v;
      else if (/^from$/.test(k)) out.from = v;
      else if (/^to$/.test(k)) out.to = v;
      else extra.push(line);
    }
    const all = String(text);
    if (!out.phone) { const p = all.match(/(?:\+?977[\s-]?)?9[678]\d{8}\b/); if (p) out.phone = p[0]; }
    if (!out.from && !out.to) {
      for (const x of extra) { const r = x.match(/\b([A-Z][a-z]+(?: [A-Z][a-z]+)?)\s+(?:to|→|-)\s+([A-Z][a-z]+(?: [A-Z][a-z]+)?)\b/); if (r) { out.from = r[1]; out.to = r[2]; break; } }
    }
    out.notes = extra.join('\n');
    return out;
  }

  function pasteLead() {
    modal('Paste WhatsApp message', (box, close) => {
      const ta = h('textarea', { rows: 7, placeholder: 'Paste customer WhatsApp message or website inquiry text here…' });
      box.append(ta, h('p', {}), h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: () => {
            if (!ta.value.trim()) { ta.focus(); return; }
            const parsed = parseWhatsApp(ta.value);
            close();
            editLead(null, Object.assign({ source: /nepal flight hub, i would like|fare request/i.test(ta.value) ? 'Website form' : 'WhatsApp' }, parsed));
          },
        }, 'Fill Inquiry'),
        h('button', { class: 'btn', onclick: close }, 'Cancel')));
    });
  }

  /* ---------- 3. Sales & Payments ---------- */

  function viewSales(main) {
    const q = lc(ui.saleQ);
    let list = db.bookings.slice().sort((a, b) => (a.date === b.date ? (a.u < b.u ? 1 : -1) : a.date < b.date ? 1 : -1));
    if (ui.saleMonth) list = list.filter((b) => (b.date || '').startsWith(ui.saleMonth));
    if (ui.salePay === 'due') list = list.filter((b) => ['unpaid', 'partial'].includes(payState(b)));
    else if (ui.salePay) list = list.filter((b) => payState(b) === ui.salePay);
    if (q) list = list.filter((b) => lc([b.customer, b.phone, b.route, b.airline, b.pnr, providerName(b.providerId)].join(' ')).includes(q));

    const search = inp('q', ui.saleQ, { type: 'search', placeholder: 'Search name, PNR, route…' });
    search.addEventListener('input', () => {
      ui.saleQ = search.value;
      const p = search.selectionStart; render();
      const s = document.querySelector('input[name=q]');
      if (s) { s.focus(); s.setSelectionRange(p, p); }
    });
    const months = [...new Set(db.bookings.map((b) => (b.date || '').slice(0, 7)).filter(Boolean))].sort().reverse();
    const ms = sel('m', ui.saleMonth, [['', 'All months'], ...months], { onchange: (e) => { ui.saleMonth = e.target.value; render(); } });
    const ps = sel('p', ui.salePay, [['', 'All status'], ['due', 'Unpaid / Partial'], ['paid', 'Paid'], ['cancelled', 'Cancelled']], { onchange: (e) => { ui.salePay = e.target.value; render(); } });

    const active = list.filter(live);
    const totalBilled = active.reduce((s, b) => s + bookingTotal(b), 0);
    const totalCost = active.reduce((s, b) => s + netCost(b), 0);
    const totalProfit = totalBilled - totalCost;
    const totalPaid = active.reduce((s, b) => s + paidFor(b.id), 0);
    const totalDue = active.reduce((s, b) => s + Math.max(0, bookingTotal(b) - paidFor(b.id)), 0);

    main.append(
      h('div', { class: 'spread' }, h('h1', {}, 'Sales'),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => editBooking() }, '+ New Sale'),
          h('button', { class: 'btn', onclick: csvSales }, 'Export CSV'))),
      h('div', { class: 'grid' },
        stat('Total billed', money(totalBilled), active.length + ' sales'),
        stat('Your cost', money(totalCost)),
        stat('Profit', money(totalProfit)),
        stat('Still due', money(totalDue))),
      h('div', { class: 'card' }, h('div', { class: 'form' }, field('Search', search), field('Month', ms), field('Payment', ps))),
      table([{ t: 'Date' }, { t: 'Customer' }, { t: 'Route / PNR' }, { t: 'Billed', n: 1 }, { t: 'Profit', n: 1 }, { t: 'Paid', n: 1 }, { t: 'Status' }],
        list.map((b) => {
          const paid = paidFor(b.id);
          return {
            onclick: () => editBooking(b.id),
            cells: [
              b.date,
              [b.customer || '—', h('div', { class: 'muted' }, providerName(b.providerId))],
              [b.route || '—', b.pnr ? h('div', { class: 'muted' }, 'PNR ' + b.pnr) : null],
              money(bookingTotal(b)),
              live(b) ? money(marginOf(b)) : '—',
              money(paid),
              pill(payState(b)),
            ],
          };
        }),
        {
          empty: 'No sales match.',
          foot: list.length ? ['Total', '', '', money(totalBilled), money(totalProfit), money(totalPaid), ''] : null,
        }),
    );
  }

  function editBooking(id, preset) {
    const b = id ? Object.assign({}, db.bookings.find((x) => x.id === id)) : Object.assign({ id: uid(), date: today(), status: 'issued', tickets: '1' }, preset || {});
    const isNew = !id;
    modal(isNew ? 'New sale' : (b.customer || 'Sale') + ' · ' + short(b.id), (box, close) => {
      const agents = [['', '—'], ...db.agents];
      if (b.agent && !db.agents.includes(b.agent)) agents.push(b.agent);
      const liveEl = h('div', { class: 'note-box my10' });

      const form = h('form', { class: 'form', onsubmit: (e) => e.preventDefault(), oninput: () => upd() },
        field('Sale date', inp('date', b.date, { type: 'date', required: true })),
        field('Customer name', inp('customer', b.customer)),
        field('Phone', inp('phone', b.phone, { type: 'tel' })),
        field('Route', inp('route', b.route, { placeholder: 'KTM - PKR / KTM - SYD' })),
        field('Travel date', inp('travelDate', b.travelDate, { type: 'date' })),
        field('Airline & PNR', inp('pnr', b.pnr, { placeholder: 'e.g. U4 · ABC123' })),
        field('Customer pays (NPR)', inp('quoted', b.quoted, { inputmode: 'decimal' })),
        field('Provider cost (NPR)', inp('cost', b.cost, { inputmode: 'decimal' })),
        field('Provider', sel('providerId', b.providerId || '', [['', '— Optional —'], ...db.providers.map((p) => [p.id, p.name])])),
        field('Status', sel('status', b.status, [['issued', 'Issued'], ['refunded', 'Refunded'], ['cancelled', 'Cancelled']])),
        isNew ? field('Paid now (NPR, optional)', inp('payNow', '', { inputmode: 'decimal', placeholder: 'Leave blank if unpaid' })) : null,
        isNew ? field('Payment method', sel('payMethod', 'eSewa', METHODS)) : null,
        h('details', { class: 'wide extra-box' },
          h('summary', {}, 'More options (airline, tickets, fee, refund, notes)'),
          h('div', { class: 'form mt10' },
            field('Airline', inp('airline', b.airline)),
            field('Ticket number(s)', inp('ticketNos', b.ticketNos)),
            field('Flight type', sel('market', b.market || '', [['', '—'], 'Domestic', 'International'])),
            field('Passengers', inp('tickets', b.tickets, { inputmode: 'numeric' })),
            field('Extra service fee (NPR)', inp('fee', b.fee, { inputmode: 'decimal' })),
            field('Agent', sel('agent', b.agent || '', agents)),
            field('Customer refund (NPR)', inp('refundCust', b.refundCust, { inputmode: 'decimal' })),
            field('Provider refund (NPR)', inp('refundProv', b.refundProv, { inputmode: 'decimal' })),
            field('Notes', txt('notes', b.notes, 2), 'wide'))));

      function upd() {
        const d = formData(form);
        const x = Object.assign({}, b, d);
        liveEl.textContent = `Customer total: ${money(bookingTotal(x))}  |  Cost: ${money(netCost(x))}  |  Profit: ${money(marginOf(x))}`;
      }
      upd();

      box.append(form, liveEl, h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: async () => {
            const d = formData(form);
            if (!d.date) { alert('Enter sale date.'); return; }
            if (!cardCheck(d)) return;
            const payNow = num(d.payNow);
            const payMethod = d.payMethod || 'eSewa';
            delete d.payNow; delete d.payMethod;
            Object.assign(b, d);
            upsert('bookings', b);
            if (isNew && payNow > 0) {
              upsert('payments', { id: uid(), bookingId: b.id, date: d.date, method: payMethod, amount: payNow, reference: '', notes: '' });
            }
            if (b.leadId) {
              const l = db.leads.find((x) => x.id === b.leadId);
              if (l && l.status !== 'booked') {
                l.history = (l.history || []).concat({ at: stamp(), text: `Booked sale ${short(b.id)}` });
                l.status = 'booked';
                upsert('leads', l);
              }
            }
            close();
            await commit(isNew ? 'Sale saved.' : 'Saved.');
          },
        }, isNew ? 'Save Sale' : 'Save Changes'),
        !isNew ? h('button', {
          class: 'btn danger', onclick: async () => {
            if (!confirm('Delete this sale and its payment entries?')) return;
            db.payments.filter((p) => p.bookingId === b.id).forEach((p) => remove('payments', p.id));
            remove('bookings', b.id);
            close();
            await commit('Deleted.');
          },
        }, 'Delete') : null));

      if (!isNew) {
        const pays = db.payments.filter((p) => p.bookingId === b.id).sort((x, y) => (x.date < y.date ? -1 : 1));
        const paid = pays.reduce((s, p) => s + num(p.amount), 0);
        const left = Math.max(0, bookingTotal(b) - paid);
        const pf = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
          field('Date', inp('date', today(), { type: 'date' })),
          field('Amount (NPR)', inp('amount', left || '', { inputmode: 'decimal' })),
          field('Method', sel('method', 'eSewa', METHODS)),
          field('Reference', inp('reference', '', { placeholder: 'eSewa / bank ref (no card #)' })));
        box.append(
          h('hr', { class: 'sep' }),
          h('div', { class: 'spread' },
            h('h3', {}, `Payments: ${money(paid)} of ${money(bookingTotal(b))} `, pill(payState(b))),
            left > 0 ? h('button', {
              class: 'btn small primary', onclick: async () => {
                upsert('payments', { id: uid(), bookingId: b.id, date: today(), method: 'eSewa', amount: left, reference: '', notes: '' });
                close(); await commit('Marked paid.');
              },
            }, `Mark Full Paid (${money(left)})`) : null),
          table([{ t: 'Date' }, { t: 'Method' }, { t: 'Ref' }, { t: 'Amount', n: 1 }, { t: '' }],
            pays.map((p) => ({
              cells: [p.date, p.method, p.reference || '—', money(p.amount),
                h('button', { class: 'btn small danger', onclick: async () => { if (!confirm('Remove payment?')) return; remove('payments', p.id); close(); await commit('Removed.'); editBooking(b.id); } }, '×')],
            })),
            { empty: 'No payments recorded yet.' }),
          h('div', { class: 'card mt10' },
            pf, h('p', {}),
            h('button', {
              class: 'btn', onclick: async () => {
                const d = formData(pf);
                if (!(num(d.amount) > 0) || !d.date) { alert('Enter date and amount.'); return; }
                if (!cardCheck(d)) return;
                upsert('payments', Object.assign({ id: uid(), bookingId: b.id }, d, { amount: num(d.amount) }));
                close(); await commit('Payment added.'); editBooking(b.id);
              },
            }, 'Add Payment')));
      }
    });
  }

  /* ---------- 4. Providers, Reports & Settings ---------- */

  function viewMore(main) {
    const provRows = db.providers.map((p) => Object.assign({ p }, providerTotals(p.id)));
    const agentIn = h('input', { placeholder: 'Agent name' });

    main.append(
      h('h1', {}, 'Providers & Settings'),
      h('div', { class: 'card' },
        h('div', { class: 'spread' }, h('h2', {}, 'Ticketing Providers'),
          h('button', { class: 'btn primary small', onclick: () => editProvider() }, '+ Add Provider')),
        table([{ t: 'Provider' }, { t: 'Owed', n: 1 }, { t: 'Paid', n: 1 }, { t: 'Balance', n: 1 }],
          provRows.map((r) => ({
            onclick: () => editProvider(r.p.id),
            cells: [[r.p.name, r.p.contact ? h('div', { class: 'muted' }, r.p.contact) : null], money(r.owed), money(r.settled), h('b', {}, money(r.balance))],
          })),
          { empty: 'No providers yet. Add airlines or partner agencies you buy tickets from.' })),
      h('div', { class: 'card' }, h('h2', {}, 'Team Agents'),
        h('div', { class: 'row mb10' },
          db.agents.length ? db.agents.map((a) => h('span', { class: 'pill' }, a, ' ',
            h('button', { class: 'btn small', onclick: async () => { db.agents = db.agents.filter((x) => x !== a); db.meta.agentsU = stamp(); await commit('Removed.'); } }, '×')))
            : h('span', { class: 'muted' }, 'No agents added yet.')),
        h('div', { class: 'row' }, h('div', { class: 'grow-sm' }, agentIn),
          h('button', {
            class: 'btn', onclick: async () => {
              const n = agentIn.value.trim();
              if (!n || db.agents.includes(n)) return;
              db.agents.push(n); db.meta.agentsU = stamp(); await commit('Agent added.');
            },
          }, 'Add Agent'))),
      h('div', { class: 'card' }, h('h2', {}, 'Backup & CSV Export'),
        h('p', { class: 'muted' }, db.meta.lastBackup ? 'Last backup: ' + npDateTime(db.meta.lastBackup) : 'No backup downloaded yet.'),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: exportBackup }, 'Download Encrypted Backup'),
          h('button', { class: 'btn', onclick: restoreFlow }, 'Restore Backup'),
          h('button', { class: 'btn', onclick: csvLeads }, 'CSV Inquiries'),
          h('button', { class: 'btn', onclick: csvSales }, 'CSV Sales'),
          h('button', { class: 'btn', onclick: csvPayments }, 'CSV Payments'),
          h('button', { class: 'btn', onclick: csvSettlements }, 'CSV Settlements'))),
      h('div', { class: 'card' }, h('h2', {}, 'Change PIN'), changePinForm()),
    );
  }

  function editProvider(id) {
    const p = id ? Object.assign({}, db.providers.find((x) => x.id === id)) : { id: uid() };
    const isNew = !id;
    modal(isNew ? 'Add provider' : p.name, (box, close) => {
      const form = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
        field('Provider name', inp('name', p.name, { required: true })),
        field('Phone / Email', inp('contact', p.contact)),
        field('Notes', txt('notes', p.notes, 2), 'wide'));
      box.append(form, h('p', {}), h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: async () => {
            const d = formData(form);
            if (!d.name) { alert('Enter provider name.'); return; }
            if (!cardCheck(d)) return;
            Object.assign(p, d); upsert('providers', p); close(); await commit('Provider saved.');
          },
        }, 'Save'),
        !isNew ? h('button', {
          class: 'btn danger', onclick: async () => {
            if (db.bookings.some((b) => b.providerId === p.id) || db.settlements.some((s) => s.providerId === p.id)) {
              alert('Provider has sales or settlements and cannot be deleted.'); return;
            }
            if (!confirm('Delete provider?')) return;
            remove('providers', p.id); close(); await commit('Deleted.');
          },
        }, 'Delete') : null));
      if (isNew) return;

      const t = providerTotals(p.id);
      const setts = db.settlements.filter((s) => s.providerId === p.id).sort((a, b) => (a.date < b.date ? 1 : -1));
      const sf = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
        field('Date paid', inp('date', today(), { type: 'date' })),
        field('Amount (NPR)', inp('amount', t.balance > 0 ? t.balance : '', { inputmode: 'decimal' })),
        field('Method', sel('method', 'Bank transfer', METHODS)),
        field('Reference', inp('reference', '')));
      box.append(
        h('hr', { class: 'sep' }),
        h('div', { class: 'grid' }, stat('Owed', money(t.owed)), stat('Paid', money(t.settled)), stat('Balance', money(t.balance))),
        h('div', { class: 'card' }, h('h3', {}, 'Record Settlement Payment'), sf, h('p', {}),
          h('button', {
            class: 'btn primary', onclick: async () => {
              const d = formData(sf);
              if (!(num(d.amount) > 0) || !d.date) { alert('Enter date and amount.'); return; }
              if (!cardCheck(d)) return;
              upsert('settlements', Object.assign({ id: uid(), providerId: p.id }, d, { amount: num(d.amount) }));
              close(); await commit('Settlement saved.'); editProvider(p.id);
            },
          }, 'Add Payment')),
        setts.length ? table([{ t: 'Date' }, { t: 'Method' }, { t: 'Ref' }, { t: 'Amount', n: 1 }, { t: '' }],
          setts.map((s) => ({
            cells: [s.date, s.method, s.reference || '—', money(s.amount),
              h('button', { class: 'btn small danger', onclick: async () => { if (!confirm('Delete settlement?')) return; remove('settlements', s.id); close(); await commit('Deleted.'); editProvider(p.id); } }, '×')],
          }))) : null);
    });
  }

  /* ---------- PIN, backup, merge, CSV ---------- */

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
        if (n1.value !== n2.value) { out.textContent = 'New PINs do not match.'; return; }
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
          if (r.status !== 200) { out.textContent = r.status === 409 ? 'Syncing… retry in a moment.' : 'Error ' + r.status; if (r.status === 409) pull(true); return; }
          key = d.key; salt = s; iter = ITER; token = r.data.token; version = r.data.version;
          cur.value = n1.value = n2.value = '';
          toast('PIN updated across desk.', 4000);
        } finally { btn.disabled = false; }
      },
    }, h('div', { class: 'form' }, field('Current PIN', cur), field('New PIN', n1), field('Repeat new PIN', n2)), out, h('p', {}), btn);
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
    toast('Backup downloaded.', 3000);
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
    modal('Restore backup', (box, close) => {
      const go = async (mode) => {
        out.textContent = '';
        const f = fileIn.files && fileIn.files[0];
        if (!f) { out.textContent = 'Choose backup file.'; return; }
        let r;
        try { r = await unseal(await f.text(), null, pin.value); } catch { out.textContent = 'Wrong PIN or invalid file.'; return; }
        const incoming = normalise(r.obj);
        if (mode === 'replace') {
          if (!confirm('Replace all current desk data with this backup?')) return;
          for (const c of COLLECTIONS) for (const x of db[c]) if (!incoming[c].some((y) => y.id === x.id)) incoming.deleted[x.id] = stamp();
          incoming.meta.lastBackup = db.meta.lastBackup;
          db = incoming;
          for (const c of COLLECTIONS) for (const x of db[c]) x.u = stamp();
        } else {
          db = mergeDb(db, incoming);
        }
        await persist();
        close(); render();
        toast('Backup restored.', 3500);
      };
      box.append(
        h('div', { class: 'form' }, field('Backup file (.json)', fileIn, 'wide'), field('Backup PIN', pin, 'wide')), out,
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => go('merge') }, 'Merge'),
          h('button', { class: 'btn danger', onclick: () => go('replace') }, 'Replace all')));
    });
  }

  function csvCell(v) {
    if (typeof v === 'number') return String(v);
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function csv(name, head, rows) {
    const text = '\uFEFF' + [head, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');
    download(`nfh-${name}-${today()}.csv`, text, 'text/csv;charset=utf-8');
  }
  function csvLeads() {
    csv('inquiries', ['Ref', 'Received', 'Source', 'Name', 'Phone', 'From', 'To', 'Date', 'Quoted NPR', 'Status', 'Notes'],
      db.leads.slice().sort((a, b) => (a.created < b.created ? -1 : 1)).map((l) => [short(l.id), npDateTime(l.created), l.source, l.name, l.phone, l.from, l.to, l.depart, l.quoted ? num(l.quoted) : '', l.status, l.notes]));
  }
  function csvSales() {
    csv('sales', ['Ref', 'Date', 'Status', 'Customer', 'Phone', 'Route', 'Travel Date', 'PNR', 'Provider', 'Billed NPR', 'Cost NPR', 'Profit NPR', 'Paid NPR', 'Due NPR', 'Payment'],
      db.bookings.slice().sort((a, b) => (a.date < b.date ? -1 : 1)).map((b) => {
        const paid = paidFor(b.id);
        return [short(b.id), b.date, b.status, b.customer, b.phone, b.route, b.travelDate, b.pnr, providerName(b.providerId), bookingTotal(b), netCost(b), marginOf(b), paid, live(b) ? bookingTotal(b) - paid : 0, payState(b)];
      }));
  }
  function csvPayments() {
    csv('payments', ['Date', 'Sale Ref', 'Customer', 'Method', 'Reference', 'Amount NPR'],
      db.payments.slice().sort((a, b) => (a.date < b.date ? -1 : 1)).map((p) => {
        const b = db.bookings.find((x) => x.id === p.bookingId) || {};
        return [p.date, b.id ? short(b.id) : '', b.customer, p.method, p.reference, num(p.amount)];
      }));
  }
  function csvSettlements() {
    csv('settlements', ['Date', 'Provider', 'Method', 'Reference', 'Amount NPR'],
      db.settlements.slice().sort((a, b) => (a.date < b.date ? -1 : 1)).map((s) => [s.date, providerName(s.providerId), s.method, s.reference, num(s.amount)]));
  }

  renderLock();
})();
