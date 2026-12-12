/**
 * OPTIONAL ALTERNATIVE (not used by the site now: the site sends leads to a Google Form, see START-HERE).
 * Nepal Flight Hub: save every website inquiry to this Google Sheet and email the team.
 *
 * Setup (also in START-HERE.md, "Save every inquiry to Google Sheets"):
 * 1. Open the Google Sheet > Extensions > Apps Script. Delete the sample code, paste this file, Save.
 * 2. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Deploy.
 * 3. Allow the permissions it asks for, copy the Web app URL (ends in /exec)
 *    and paste it into LEADS_SHEET_URL in src/config/siteConfig.ts.
 *
 * After any change to this code: Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 */

var NOTIFY_EMAIL = 'info@anc.com.np';
var SHEET_NAME = 'Leads';
var MAX_FIELD = 500;          // characters kept per field
var MAX_PER_MINUTE = 20;      // all visitors together; protects the sheet and mailbox from floods
var MAX_PER_PHONE_HOUR = 5;   // same phone number

var COLUMNS = [
  'Received (Nepal time)', 'Source', 'Name', 'Phone / WhatsApp', 'From', 'To',
  'Depart date', 'Return date', 'Passengers', 'Traveller / trip type', 'Message', 'Page URL', 'Retried', 'Status'
];

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // 1. Honeypot: the hidden "website" field is always empty for real visitors.
    if (data.website) return json_({ ok: true }); // pretend success, store nothing

    // 2. Clean and cut every field.
    var clean = {};
    ['source', 'name', 'phone', 'from', 'to', 'date', 'returnDate', 'passengers', 'tripType', 'message', 'page', 'retried']
      .forEach(function (k) { clean[k] = cut_(data[k]); });
    if (!clean.source) return json_({ ok: false, error: 'missing source' });
    if (clean.page && !/^https?:\/\/(www\.)?nepalflighthub\.com(\/|$)/i.test(clean.page) &&
        !/^http:\/\/localhost/i.test(clean.page)) {
      return json_({ ok: false, error: 'bad origin' });
    }

    // 3. Rate limits.
    var cache = CacheService.getScriptCache();
    var minuteKey = 'm' + Math.floor(Date.now() / 60000);
    var count = Number(cache.get(minuteKey) || 0);
    if (count >= MAX_PER_MINUTE) return json_({ ok: false, error: 'busy' });
    cache.put(minuteKey, String(count + 1), 120);
    if (clean.phone) {
      var phoneKey = 'p' + clean.phone.replace(/\D/g, '');
      var phoneCount = Number(cache.get(phoneKey) || 0);
      if (phoneCount >= MAX_PER_PHONE_HOUR) return json_({ ok: true, dropped: 'repeat' }); // same person, already saved
      cache.put(phoneKey, String(phoneCount + 1), 3600);
    }

    // 4. Save the row (lock so two leads at the same second don't collide).
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getSheet_();
      sheet.appendRow([
        Utilities.formatDate(new Date(), 'Asia/Kathmandu', 'yyyy-MM-dd HH:mm:ss'),
        clean.source, clean.name, safe_(clean.phone), clean.from, clean.to,
        clean.date, clean.returnDate, clean.passengers, clean.tripType, clean.message, clean.page,
        clean.retried, 'New'
      ].map(safe_));
    } finally {
      lock.releaseLock();
    }

    // 5. Email the team (a failed email must not lose the saved row).
    try {
      var subject = 'New lead: ' + (clean.from || '?') + ' to ' + (clean.to || '?') + ' (' + clean.source + ')';
      var body = [
        'Source: ' + clean.source,
        'Name: ' + (clean.name || '-'),
        'Phone / WhatsApp: ' + (clean.phone || '-'),
        'Route: ' + (clean.from || '-') + ' to ' + (clean.to || '-'),
        'Depart: ' + (clean.date || 'flexible') + '   Return: ' + (clean.returnDate || 'one-way'),
        'Passengers: ' + (clean.passengers || '-'),
        'Traveller: ' + (clean.tripType || '-'),
        'Message: ' + (clean.message || '-'),
        'Page: ' + (clean.page || '-'),
        '',
        'Saved in the Google Sheet "' + SHEET_NAME + '". Reply on WhatsApp within 5 minutes.'
      ].join('\n');
      MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
    } catch (mailErr) {
      console.error('Email failed: ' + mailErr);
    }

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

/** Open the web app URL in a browser to check it is live. */
function doGet() {
  return json_({ ok: true, service: 'Nepal Flight Hub leads' });
}

/** Run this once from the editor (select "testLead" > Run) to check the sheet and email. */
function testLead() {
  var res = doPost({ postData: { contents: JSON.stringify({
    source: 'Test from Apps Script', name: 'Test', phone: '9800000000',
    from: 'Kathmandu', to: 'Pokhara', date: '2027-01-15', passengers: '1',
    tripType: 'Test', page: 'https://nepalflighthub.com/flights/kathmandu-to-pokhara'
  }) } });
  Logger.log(res.getContent());
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return sheet;
}

function cut_(v) {
  return v === undefined || v === null ? '' : String(v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, MAX_FIELD);
}

/** Stop formula injection: a cell starting with = + - @ is stored as text. */
function safe_(v) {
  v = String(v || '');
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
