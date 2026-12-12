/*
 * Nepal Flight Hub — Simple 1-Page Flight Sales & Contact CRM
 * Tracks: From where (source), How many sales, Whom (customer), Phone & Email for future follow-up.
 * Browser-encrypted (AES-GCM 256) with automatic website inquiry inbox via /dashboard/api.php.
 */
'use strict';
(() => {
  const API = '/dashboard/api.php';
  const POLL_MS = 60 * 1000;
  const ITER = 600000;
  const TZ = 'Asia/Kathmandu';
  const IDLE_MS = 10 * 60 * 1000;
  const SOURCES = ['WhatsApp', 'Website form', 'Phone', 'Facebook', 'TikTok', 'Walk-in', 'Referral', 'Other'];
  const STATUSES = ['new', 'quoted', 'booked', 'lost'];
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
  let idleTimer = null;
  let pollTimer = null;
  let hiddenAt = 0;
  const ui = { q: '', view: 'all', source: '' };

  /* ---------- helpers ---------- */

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

  const nf = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
  const money = (n) => 'NPR ' + nf.format(Math.round(Number(n) || 0));
  const num = (v) => {
    const n = parseFloat(String(v ?? '').replace(/[,\s]/g, ''));
    return Number.isFinite(n) ? n : 0;
  };
  const lc = (s) => String(s || '').toLowerCase();

  function toast(msg, ms = 2500) {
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
        alert('Never save payment card numbers here.');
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
    if (!box || box.app !== 'nfh-desk') throw new Error('bad file');
    const s = unb64(box.salt);
    if (!k) k = (await derive(pin, s, box.iter)).key;
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: unb64(box.iv), additionalData: enc.encode('nfh-desk-v1') }, k, unb64(box.ct),
    );
    return { obj: JSON.parse(dec.decode(plain)), salt: s, iter: box.iter };
  }

  function emptyDb() {
    return { v: 1, leads: [], bookings: [], payments: [], providers: [], settlements: [], deleted: {}, meta: { created: stamp(), lastBackup: '' } };
  }
  function normalise(o) {
    const d = Object.assign(emptyDb(), o || {});
    for (const c of COLLECTIONS) if (!Array.isArray(d[c])) d[c] = [];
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
    } catch { return { status: 0, data: {} }; }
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
      const note = [w.source ? 'Form: ' + w.source : '', w.notes || '', w.page ? 'Page: ' + w.page : ''].filter(Boolean).join(' · ');
      db.leads.push({
        id: w.id, created: w.at || stamp(), u: stamp(), status: 'new', source: 'Website form',
        name: w.name || '', phone: w.phone || '', email: w.email || '',
        from: w.from || '', to: w.to || '', depart: w.departDate || '', notes: note,
      });
      added++;
    }
    return added;
  }

  async function pull(quiet) {
    const r = await api('pull');
    if (r.status === 401) { lock('Session expired.'); return false; }
    if (r.status !== 200) { if (!quiet) toast('Connection failed.'); return true; }
    if (r.data.version !== version) {
      const remote = normalise((await unseal(r.data.vault, key)).obj);
      db = dirty ? mergeDb(db, remote) : remote;
      version = r.data.version;
    }
    const added = takeInbox(r.data.inbox);
    if (added) toast(added === 1 ? '1 new website inquiry.' : added + ' new website inquiries.', 3500);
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
        if (r.status === 401) { lock('Session expired.'); return; }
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
      if (key) setStatus('Offline — retrying');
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
    renderLock(msg);
  }
  function bumpIdle() {
    if (!key) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => lock('Locked after 10 minutes idle.'), IDLE_MS);
  }
  ['click', 'keydown', 'touchstart', 'scroll'].forEach((ev) => document.addEventListener(ev, bumpIdle, { passive: true }));
  document.addEventListener('visibilitychange', () => {
    if (!key) return;
    if (document.hidden) hiddenAt = Date.now();
    else if (hiddenAt && Date.now() - hiddenAt > IDLE_MS) lock('Locked after 10 minutes idle.');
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

  const card = (...kids) => h('div', { class: 'lock' }, h('div', { class: 'card' }, kids));

  async function renderLock(msg) {
    app.replaceChildren(card(h('p', {}, 'Connecting…')));
    if (!window.crypto || !crypto.subtle) {
      app.replaceChildren(card(h('h1', {}, 'Open over HTTPS'), h('p', {}, 'https://nepalflighthub.com/dashboard')));
      return;
    }
    const st = await api('status');
    if (st.status !== 200) {
      app.replaceChildren(card(h('h1', {}, 'Desk offline'),
        h('p', {}, st.status === 0 ? 'Check internet.' : 'Code ' + st.status),
        h('button', { class: 'btn primary', onclick: () => renderLock(msg) }, 'Retry')));
      return;
    }
    if (!st.data.setup) return renderSetup();

    const pin = h('input', { type: 'password', autocomplete: 'current-password', id: 'pin', required: true });
    const out = h('p', { class: 'err', 'aria-live': 'polite' }, msg && !/^Locked/.test(msg) ? msg : '');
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
            out.textContent = r.status === 429 ? 'Too many tries. Wait a few minutes.' : 'Wrong PIN.';
            btn.disabled = false; btn.textContent = 'Unlock'; pin.select();
            return;
          }
          token = r.data.token; key = d.key; salt = s; iter = st.data.iter; pin.value = '';
          const p = await api('pull');
          if (p.status !== 200) throw new Error('pull');
          db = normalise((await unseal(p.data.vault, key)).obj);
          version = p.data.version;
          const added = takeInbox(p.data.inbox);
          if (added || pendingAck.size) await persist();
          started();
        } catch {
          key = null; token = '';
          out.textContent = 'Could not open desk.';
          btn.disabled = false; btn.textContent = 'Unlock';
        }
      },
    }, h('label', { for: 'pin' }, 'PIN'), pin, out, h('div', { class: 'row' }, btn));

    app.replaceChildren(h('div', { class: 'lock' },
      h('div', { class: 'card' }, h('h1', {}, 'NFH CRM'), msg && /^Locked/.test(msg) ? h('p', { class: 'muted' }, msg) : null, form)));
    pin.focus();
  }

  function renderSetup() {
    const p1 = h('input', { type: 'password', id: 'p1', autocomplete: 'new-password', minlength: 6, required: true });
    const p2 = h('input', { type: 'password', id: 'p2', autocomplete: 'new-password', required: true });
    const out = h('p', { class: 'err' });
    const btn = h('button', { class: 'btn primary', type: 'submit' }, 'Create PIN');
    app.replaceChildren(card(
      h('h1', {}, 'Set Desk PIN'),
      h('p', { class: 'muted' }, 'Pick a PIN (6+ characters) to lock and encrypt your CRM.'),
      h('form', {
        onsubmit: async (e) => {
          e.preventDefault();
          if (p1.value.length < 6) { out.textContent = 'Use at least 6 characters.'; return; }
          if (p1.value !== p2.value) { out.textContent = 'PINs do not match.'; return; }
          btn.disabled = true; btn.textContent = 'Saving…';
          const s = crypto.getRandomValues(new Uint8Array(16));
          const d = await derive(p1.value, s, ITER);
          const fresh = emptyDb();
          const r = await api('setup', { auth: d.auth, encSalt: b64(s), authSalt: b64(s), iter: ITER, vault: await seal(fresh, d.key, s, ITER) });
          if (r.status !== 200) { out.textContent = 'Error ' + r.status; btn.disabled = false; btn.textContent = 'Create PIN'; return; }
          p1.value = p2.value = '';
          token = r.data.token; key = d.key; salt = s; iter = ITER; db = fresh; version = r.data.version;
          started();
        },
      }, h('label', { for: 'p1' }, 'New PIN'), p1, h('label', { for: 'p2' }, 'Repeat PIN'), p2, out, h('div', { class: 'row' }, btn))));
    p1.focus();
  }

  /* ---------- shared UI ---------- */

  const stat = (label, value, sub) => h('div', { class: 'card stat' },
    h('div', { class: 'k' }, label), h('div', { class: 'v' }, value), sub ? h('div', { class: 'muted' }, sub) : null);

  function table(cols, rows, emptyText) {
    return h('div', { class: 'tw' }, h('table', { class: 'cards' },
      h('thead', {}, h('tr', {}, cols.map((c) => h('th', { class: c.n ? 'n' : '' }, c.t)))),
      h('tbody', {}, rows.length ? rows.map((r) => h('tr', { class: r.onclick ? 'click' : '', onclick: r.onclick },
        cols.map((c, i) => h('td', { class: c.n ? 'n' : '', 'data-l': c.t }, r.cells[i]))))
        : h('tr', {}, h('td', { colspan: cols.length, class: 'muted' }, emptyText || 'No records yet.')))));
  }

  const pill = (s) => h('span', { class: 'pill ' + lc(s) }, s);
  const stopBtn = (label, fn, cls = 'btn small') => h('button', { class: cls, type: 'button', onclick: (e) => { e.stopPropagation(); fn(); } }, label);
  function field(label, input, cls) {
    const id = 'f' + uid();
    input.id = id;
    return h('div', { class: cls || '' }, h('label', { for: id }, label), input);
  }
  const inp = (name, value, attrs = {}) => h('input', Object.assign({ name, value: value ?? '' }, attrs));
  const sel = (name, value, options, attrs = {}) => h('select', Object.assign({ name, value: value ?? '' }, attrs),
    options.map((o) => (Array.isArray(o) ? h('option', { value: o[0] }, o[1]) : h('option', { value: o }, o))));
  const txt = (name, value, rows = 2) => h('textarea', { name, value: value ?? '', rows });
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

  const routeOf = (l) => (l.from || l.to ? `${l.from || '?'} → ${l.to || '?'}` : (l.route || '—'));
  const waLink = (phone) => {
    let d = String(phone || '').replace(/\D/g, '');
    if (/^9[78]\d{8}$/.test(d)) d = '977' + d;
    return d.length >= 8 ? 'https://wa.me/' + d : null;
  };
  const waBtn = (phone) => {
    const url = waLink(phone);
    return url ? h('a', { class: 'btn small', href: url, target: '_blank', rel: 'noopener noreferrer', onclick: (e) => e.stopPropagation() }, 'WhatsApp') : null;
  };

  /* Combine leads + legacy bookings into 1 clean CRM list */
  function allRecords() {
    const linkedIds = new Set(db.bookings.map((b) => b.leadId).filter(Boolean));
    const list = [];
    for (const l of db.leads) {
      const booking = db.bookings.find((b) => b.leadId === l.id);
      list.push({
        kind: booking ? 'sale' : (l.status === 'booked' ? 'sale' : 'lead'),
        id: l.id,
        coll: 'leads',
        date: npDate(l.created) || today(),
        sortKey: l.created || '',
        name: l.name || (booking && booking.customer) || '',
        phone: l.phone || (booking && booking.phone) || '',
        email: l.email || '',
        source: l.source || (booking && booking.source) || 'WhatsApp',
        route: routeOf(l) !== '—' ? routeOf(l) : (booking && booking.route) || '',
        travelDate: l.depart || (booking && booking.travelDate) || '',
        status: booking ? 'booked' : (l.status || 'new'),
        amount: num(l.quoted) || (booking ? num(booking.quoted) + num(booking.fee) : 0),
        notes: l.notes || (booking && booking.notes) || '',
        rawLead: l,
      });
    }
    for (const b of db.bookings) {
      if (b.leadId && linkedIds.has(b.id)) continue;
      if (b.leadId && db.leads.some((l) => l.id === b.leadId)) continue;
      list.push({
        kind: b.status === 'cancelled' ? 'lead' : 'sale',
        id: b.id,
        coll: 'bookings',
        date: b.date || npDate(b.u) || today(),
        sortKey: (b.date || '') + (b.u || ''),
        name: b.customer || '',
        phone: b.phone || '',
        email: b.email || '',
        source: b.source || 'WhatsApp',
        route: b.route || '',
        travelDate: b.travelDate || '',
        status: b.status === 'cancelled' ? 'lost' : 'booked',
        amount: num(b.quoted) + num(b.fee),
        notes: b.notes || '',
        rawBooking: b,
      });
    }
    return list.sort((a, b) => (a.sortKey < b.sortKey ? 1 : -1));
  }

  /* ---------- SINGLE-SCREEN CRM ---------- */

  function render() {
    if (!key || !db) return renderLock();
    const scroll = window.scrollY;
    const t = today();
    const monthPrefix = t.slice(0, 7);
    const records = allRecords();

    // Essential CRM stats
    const salesAll = records.filter((r) => r.status === 'booked');
    const salesMonth = salesAll.filter((r) => r.date.startsWith(monthPrefix));
    const openCount = records.filter((r) => r.status === 'new' || r.status === 'quoted').length;
    const contactsWithEmail = records.filter((r) => r.email).length;
    const contactsWithPhone = records.filter((r) => r.phone).length;

    // From where breakdown
    const sourceCounts = new Map();
    for (const r of records) {
      const src = r.source || 'Other';
      sourceCounts.set(src, (sourceCounts.get(src) || 0) + 1);
    }
    const topSources = [...sourceCounts.entries()].sort((a, b) => b[1] - a[1]);
    const topSourceText = topSources.length ? `${topSources[0][0]} (${topSources[0][1]})` : '—';
    const sourceLine = topSources.slice(0, 4).map(([k, v]) => `${k}: ${v}`).join(' · ');

    // Filter rows
    const q = lc(ui.q);
    let rows = records;
    if (ui.view === 'open') rows = rows.filter((r) => r.status === 'new' || r.status === 'quoted');
    else if (ui.view === 'sales') rows = rows.filter((r) => r.status === 'booked');
    else if (ui.view === 'email') rows = rows.filter((r) => Boolean(r.email));
    if (ui.source) rows = rows.filter((r) => r.source === ui.source);
    if (q) rows = rows.filter((r) => lc([r.name, r.phone, r.email, r.source, r.route, r.notes].join(' ')).includes(q));

    const search = inp('q', ui.q, { type: 'search', placeholder: 'Search name, phone, email, route…' });
    search.addEventListener('input', () => {
      ui.q = search.value;
      const p = search.selectionStart; render();
      const s = document.querySelector('input[name=q]');
      if (s) { s.focus(); s.setSelectionRange(p, p); }
    });

    const main = h('main', {},
      // Header actions
      h('div', { class: 'spread' },
        h('h1', {}, 'NFH Desk · ' + t),
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: () => pasteLead() }, 'Paste WhatsApp'),
          h('button', { class: 'btn', onclick: () => editRecord() }, '+ Add Customer'),
          h('button', { class: 'btn', onclick: () => exportCrmCsv(rows) }, 'Export Contacts CSV'))),

      // 4 Clear Answers: How many sales, From where, Open inquiries, Future CRM contacts
      h('div', { class: 'grid' },
        stat('How many sales', String(salesAll.length), `${salesMonth.length} this month`),
        stat('From where (top)', topSourceText, sourceLine || 'No entries yet'),
        stat('Open inquiries', String(openCount), `${records.length} total records`),
        stat('Future CRM contacts', `${contactsWithPhone} phones`, `${contactsWithEmail} emails saved`)),

      // Single unified CRM table
      h('div', { class: 'card' },
        h('div', { class: 'spread' },
          h('div', { class: 'row' },
            [['all', `All (${records.length})`], ['open', `Open (${openCount})`], ['sales', `Sales (${salesAll.length})`], ['email', `Has Email (${contactsWithEmail})`]].map(([v, lbl]) =>
              h('button', { class: 'btn small' + (ui.view === v ? ' primary' : ''), onclick: () => { ui.view = v; render(); } }, lbl)))),
        h('div', { class: 'form my10' },
          search,
          sel('src', ui.source, [['', 'From where: All sources'], ...SOURCES], { onchange: (e) => { ui.source = e.target.value; render(); } })),
        table([{ t: 'Date' }, { t: 'Whom' }, { t: 'Phone & Email (CRM)' }, { t: 'From Where' }, { t: 'Sales / Status' }, { t: 'Quick' }],
          rows.slice(0, 100).map((r) => ({
            onclick: () => editRecord(r),
            cells: [
              r.date,
              [r.name || '—', r.travelDate ? h('div', { class: 'muted' }, 'Travel: ' + r.travelDate) : null],
              [
                r.phone || '—',
                r.email ? h('div', { class: 'muted' }, r.email) : null,
              ],
              [pill(r.source), r.route ? h('div', { class: 'muted' }, r.route) : null],
              [pill(r.status === 'booked' ? 'Sale' : r.status), r.amount > 0 ? h('div', { class: 'muted' }, money(r.amount)) : null],
              h('div', { class: 'row' },
                waBtn(r.phone),
                r.email ? h('a', { class: 'btn small', href: 'mailto:' + r.email, onclick: (e) => e.stopPropagation() }, 'Email') : null,
                r.status !== 'booked' ? stopBtn('Mark Sold', () => markSold(r), 'btn small primary') : null),
            ],
          })), 'No customers yet. Website inquiries appear here automatically, or click + Add Customer.')));

    app.replaceChildren(
      h('header', { class: 'top' }, h('div', { class: 'in' },
        h('b', {}, 'NFH Simple CRM'),
        h('span', { id: 'sync', 'aria-live': 'polite' }, dirty ? 'Saving…' : ''),
        h('button', { class: 'btn', onclick: async () => { await pull(false); if (key) { render(); toast('Synced'); } } }, 'Sync'),
        h('button', { class: 'btn', onclick: () => settingsModal() }, 'Backup & PIN'),
        h('button', { class: 'btn', onclick: () => lock() }, 'Lock'))),
      main,
    );
    window.scrollTo(0, scroll);
  }

  /* ---------- Add / Edit Customer / Sale (7 clean fields) ---------- */

  function editRecord(rec, preset) {
    const isNew = !rec;
    const isLegacyBooking = rec && rec.coll === 'bookings';
    const base = isNew
      ? Object.assign({ id: uid(), created: stamp(), status: 'new', source: 'WhatsApp' }, preset || {})
      : isLegacyBooking
        ? {
            id: rec.rawBooking.id,
            name: rec.rawBooking.customer || '',
            phone: rec.rawBooking.phone || '',
            email: rec.rawBooking.email || '',
            source: rec.rawBooking.source || 'WhatsApp',
            route: rec.rawBooking.route || '',
            depart: rec.rawBooking.travelDate || '',
            status: rec.rawBooking.status === 'cancelled' ? 'lost' : 'booked',
            quoted: rec.rawBooking.quoted || '',
            notes: rec.rawBooking.notes || '',
          }
        : Object.assign({}, rec.rawLead, { route: routeOf(rec.rawLead) === '—' ? '' : routeOf(rec.rawLead) });

    modal(isNew ? 'Add Customer / Inquiry' : (base.name || 'Customer'), (box, close) => {
      const form = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() },
        field('Whom (Full Name)', inp('name', base.name)),
        field('Phone / WhatsApp', inp('phone', base.phone, { type: 'tel' })),
        field('Email (for future CRM)', inp('email', base.email, { type: 'email', placeholder: 'name@email.com' })),
        field('From where (Source)', sel('source', base.source || 'WhatsApp', SOURCES)),
        field('Route', inp('route', base.route, { placeholder: 'Kathmandu → Pokhara' })),
        field('Travel date', inp('depart', base.depart, { placeholder: '2027-01-15' })),
        field('Status', sel('status', base.status || 'new', [['new', 'New Inquiry'], ['quoted', 'Quoted'], ['booked', 'Booked (Sale)'], ['lost', 'Lost']])),
        field('Sale / Quote (NPR, optional)', inp('quoted', base.quoted, { inputmode: 'decimal' })),
        field('Notes', txt('notes', base.notes, 2), 'wide'));

      box.append(form, h('p', {}), h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: async () => {
            const d = formData(form);
            if (!cardCheck(d)) return;
            if (isLegacyBooking) {
              const b = rec.rawBooking;
              b.customer = d.name; b.phone = d.phone; b.email = d.email; b.source = d.source;
              b.route = d.route; b.travelDate = d.depart; b.quoted = d.quoted; b.notes = d.notes;
              b.status = d.status === 'lost' ? 'cancelled' : 'issued';
              upsert('bookings', b);
            } else {
              const parts = d.route.split(/\s*(?:→|->|-|\bto\b)\s*/i).filter(Boolean);
              const l = isNew ? base : rec.rawLead;
              l.name = d.name; l.phone = d.phone; l.email = d.email; l.source = d.source;
              l.from = parts[0] || d.route; l.to = parts.slice(1).join(' - ') || '';
              l.depart = d.depart; l.status = d.status; l.quoted = d.quoted; l.notes = d.notes;
              upsert('leads', l);
            }
            close();
            await commit(isNew ? 'Saved.' : 'Updated.');
          },
        }, 'Save'),
        waLink(base.phone) ? h('a', { class: 'btn', href: waLink(base.phone), target: '_blank', rel: 'noopener noreferrer' }, 'WhatsApp') : null,
        !isNew ? h('button', {
          class: 'btn danger', onclick: async () => {
            if (!confirm('Delete this contact?')) return;
            remove(isLegacyBooking ? 'bookings' : 'leads', base.id);
            close(); await commit('Deleted.');
          },
        }, 'Delete') : null));
    });
  }

  async function markSold(rec) {
    if (rec.coll === 'bookings') return;
    const l = rec.rawLead;
    l.status = 'booked';
    upsert('leads', l);
    await commit('Marked as Sale.');
  }

  /* ---------- WhatsApp paste ---------- */

  function parseWhatsApp(text) {
    const out = { source: 'WhatsApp' };
    const extra = [];
    const setRoute = (v) => {
      const m = v.split(/\s*(?:→|->|–|—|\bto\b|\s-\s|\/)\s*/i).filter(Boolean);
      if (m.length >= 2) { out.from = out.from || m[0].trim(); out.to = out.to || m[1].replace(/\(.*\)$/, '').trim(); return true; }
      return false;
    };
    for (let raw of String(text).split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || /^_+$/.test(line) || /^namaste\b/i.test(line) || /^details:?$/i.test(line)) continue;
      const m = line.match(/^[-•*]?\s*([A-Za-z][A-Za-z /]{1,30}?)\s*:\s*(.+)$/);
      if (!m) { extra.push(line); continue; }
      const k = m[1].toLowerCase().trim();
      const v = m[2].trim();
      if (k === 'route' || k === 'summary') { setRoute(v); }
      else if (/^(depart|departure|dates?|target date|travel date)$/.test(k)) out.depart = out.depart || v.split('·')[0].trim();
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
    if (/nepal flight hub, i would like|fare request/i.test(all)) out.source = 'Website form';
    out.route = out.from || out.to ? `${out.from || ''} → ${out.to || ''}` : '';
    out.notes = extra.join(' · ');
    return out;
  }

  function pasteLead() {
    modal('Paste WhatsApp message', (box, close) => {
      const ta = h('textarea', { rows: 6, placeholder: 'Paste WhatsApp or form message here…' });
      box.append(ta, h('p', {}), h('div', { class: 'row' },
        h('button', {
          class: 'btn primary', onclick: () => {
            if (!ta.value.trim()) { ta.focus(); return; }
            const parsed = parseWhatsApp(ta.value);
            close(); editRecord(null, parsed);
          },
        }, 'Fill Details'),
        h('button', { class: 'btn', onclick: close }, 'Cancel')));
    });
  }

  /* ---------- Backup, CSV & PIN ---------- */

  function settingsModal() {
    const cur = h('input', { type: 'password', autocomplete: 'current-password' });
    const n1 = h('input', { type: 'password', autocomplete: 'new-password' });
    const err = h('p', { class: 'err' });

    modal('Backup & PIN', (box) => {
      box.append(
        h('p', { class: 'muted' }, db.meta.lastBackup ? 'Last backup: ' + npDate(db.meta.lastBackup) : 'No backup yet.'),
        h('div', { class: 'row mb10' },
          h('button', { class: 'btn primary', onclick: exportBackup }, 'Download Backup'),
          h('button', { class: 'btn', onclick: restoreFlow }, 'Restore Backup')),
        h('hr', { class: 'sep' }),
        h('h3', {}, 'Change PIN'),
        h('form', {
          onsubmit: async (e) => {
            e.preventDefault(); err.textContent = '';
            if (n1.value.length < 6) { err.textContent = 'Use at least 6 characters.'; return; }
            try {
              const old = await derive(cur.value, salt, iter);
              const t1 = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: new Uint8Array(12) }, old.key, new Uint8Array(1));
              const t2 = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: new Uint8Array(12) }, key, new Uint8Array(1));
              if (b64(new Uint8Array(t1)) !== b64(new Uint8Array(t2))) { err.textContent = 'Current PIN is wrong.'; return; }
              await saving;
              const s = crypto.getRandomValues(new Uint8Array(16));
              const d = await derive(n1.value, s, ITER);
              const r = await api('repin', { base: version, vault: await seal(db, d.key, s, ITER), auth: d.auth, encSalt: b64(s), authSalt: b64(s), iter: ITER, ack: [] });
              if (r.status !== 200) { err.textContent = 'Retry in a moment.'; return; }
              key = d.key; salt = s; iter = ITER; token = r.data.token; version = r.data.version;
              cur.value = n1.value = ''; toast('PIN updated.');
            } catch { err.textContent = 'Could not change PIN.'; }
          },
        }, h('div', { class: 'form mb10' }, field('Current PIN', cur), field('New PIN', n1)), err, h('button', { class: 'btn', type: 'submit' }, 'Update PIN')));
    });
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
    download(`nfh-crm-backup-${today()}.json`, text, 'application/json');
    toast('Backup downloaded.');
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
    return out;
  }

  function restoreFlow() {
    const fileIn = h('input', { type: 'file', accept: '.json,application/json' });
    const pin = h('input', { type: 'password', autocomplete: 'off' });
    const out = h('p', { class: 'err' });
    modal('Restore backup', (box, close) => {
      box.append(
        h('div', { class: 'form mb10' }, field('Backup file', fileIn, 'wide'), field('Backup PIN', pin, 'wide')), out,
        h('button', {
          class: 'btn primary', onclick: async () => {
            out.textContent = '';
            const f = fileIn.files && fileIn.files[0];
            if (!f) { out.textContent = 'Choose file.'; return; }
            let r;
            try { r = await unseal(await f.text(), null, pin.value); } catch { out.textContent = 'Wrong PIN or invalid file.'; return; }
            db = mergeDb(db, normalise(r.obj));
            await persist();
            close(); render(); toast('Backup restored.');
          },
        }, 'Restore'));
    });
  }

  function csvCell(v) {
    if (typeof v === 'number') return String(v);
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function exportCrmCsv(rows) {
    const head = ['Date', 'Whom', 'Phone', 'Email', 'From Where', 'Route', 'Travel Date', 'Status', 'Amount NPR', 'Notes'];
    const body = rows.map((r) => [r.date, r.name, r.phone, r.email, r.source, r.route, r.travelDate, r.status === 'booked' ? 'Sale' : r.status, r.amount || '', r.notes]);
    const text = '\uFEFF' + [head, ...body].map((row) => row.map(csvCell).join(',')).join('\r\n');
    download(`nfh-crm-contacts-${today()}.csv`, text, 'text/csv;charset=utf-8');
  }

  renderLock();
})();
