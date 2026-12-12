# Nepal Flight Hub update: start here

Everything is in this one folder. Read this file first, then open SEO-50-DAY-PLAN.md.

- **Your code (push this):** everything in this folder except `_hostinger-upload/`.
- **Built website (upload this if you don't use GitHub):** the `_hostinger-upload/` folder.
  It is ignored by git, so it will never be pushed by mistake.
- **What to do for the next 50 days:** SEO-50-DAY-PLAN.md
- **Your private inquiry and sales desk:** https://nepalflighthub.com/dashboard. Set your PIN
  right after uploading (see "Your private desk" below, 3 steps).
- **The only files you normally edit:**
  - `src/data/routeFares.ts`: fares and the "checked on" date (update every Monday)
  - `src/config/siteConfig.ts`: Google Analytics ID and social profile links

---

## How to put it live

### Option A: GitHub (recommended)
1. Unzip over your local copy of the Nepal-Flight-Hub repo (replace files when asked).
2. In that folder run:
   ```
   git add -A
   git commit -m "SEO update Dec 2026"
   git push origin main
   ```
3. GitHub → Actions: wait for "Build and Publish Live Branch" to turn green
   (it builds the site and publishes it to the `live` branch).
4. Hostinger hPanel → Websites → nepalflighthub.com → Advanced → **Git**: deploy the `live`
   branch into `public_html` (press **Deploy** if auto-deploy is off).
5. hPanel → Performance → CDN → **Purge cache**.

### Option B: Upload by hand (no GitHub)
1. hPanel → File Manager → `public_html`: download a backup first.
2. Upload the **contents** of `_hostinger-upload/` into `public_html`, replacing files.
   Turn on "show hidden files" and check `.htaccess` is there.
3. hPanel → Performance → CDN → **Purge cache**.

### Check it worked
- `https://nepalflighthub.com/flights/sydney-to-kathmandu` shows a dated price at the top.
- `https://nepalflighthub.com/ne/flights/kathmandu-to-pokhara` shows the Nepali page.
- `https://nepalflighthub.com/anything-fake` shows "Page not found" (a real 404).
- `https://nepalflighthub.com/dashboard` asks you to set a PIN (first time) or enter it.
- On your phone, tap a WhatsApp button: the chat opens with the route already typed.

If every page breaks after upload, `.htaccess` is missing or damaged: restore your backup and purge the cache.

---

## Who the site is built for
Customers **in Nepal** buying air tickets: first international tickets from Nepal (students to
Australia, Japan and the UK; workers to the Gulf, Malaysia and Korea; visitors to India and beyond),
then domestic flights. Pages for Nepalis abroad flying home (Sydney to Kathmandu, Doha to Kathmandu…)
stay live as a second audience.

- Titles follow how people in Nepal search: "Kathmandu to Sydney Flight Ticket Price from NPR 84,000".
- Home page leads with "Air ticket prices from Nepal" (students, workers, India and domestic), all in NPR.
- Header: Flights, Student Fares, Get a Fare. The fare form starts from Kathmandu.
- 22 Nepali pages under `/ne/flights/`: 10 domestic, 6 work routes, and Sydney, Melbourne,
  Brisbane, Tokyo, London and Delhi for students and visitors.
- Second group: **foreign visitors already holding an international ticket** who need a domestic
  flight. Page `/domestic-flights-nepal-for-tourists` (linked from the home page, every domestic
  route page and the footer): foreigner USD vs Nepali NPR fares, Lukla/Ramechhap, 15 kg baggage,
  delays and buffer days, safety, Everest mountain flight, airport transfer, 10 FAQs (FAQ schema).
  WhatsApp opens with "I'm arriving in Nepal on [date]. I need a domestic flight."
  Foreigner USD prices there are desk ranges: please check them before going live.
- Visitor pages by market (all with FAQ, breadcrumb and price-range markup):
  - `/nepal-trekking-flights`: US, UK, Australia and European trekkers. USD fares with rough
    GBP, EUR and AUD estimates (UK consular rates, Dec 2026) and arrival tips for each country.
  - `/nepal-domestic-flights-for-indians`: Indian citizens pay the Nepali/Indian rupee fare
    (Buddha Air fare rules; OCI holders pay USD). Prices in NPR and INR (1 INR = 1.6 NPR).
  - `/zh/nepal-domestic-flights`: simple Chinese version of the visitor page, linked to the
    English page with hreflang. Agents reply in English; Chinese travellers often use WeChat,
    so add a WeChat ID later if you open one.
  - Google titles now match visitor searches: "Lukla Flight Booking", "Pokhara to Jomsom Flight
    Booking", "Everest Mountain Flight Booking", "Book Nepal Domestic Flights Online for Tourists".
  - Price markup is valid schema.org data, but Google does not show price stars or snippets for
    flight services, so expect FAQ and breadcrumb rich results, not prices, in search.

## What changed (Dec 2026)

**Pages: 149 → 223** (180 in the sitemap; thin pages are hidden from Google). All 149 old addresses still work.
- **64 flight routes** (was 22), each with a dated price in the Google title, a fare table,
  cheapest months, FAQs, and links to the return route and nearby routes:
  - Australia ⇄ Kathmandu: Sydney, Melbourne, Brisbane, Perth, Adelaide (both ways) + Canberra.
  - Domestic: Bhadrapur, Tumlingtar, Simara, Surkhet, Rajbiraj added; return legs to Kathmandu
    from 12 cities. Official 2026 Nepali-citizen fares.
  - Workers: Kathmandu to Riyadh, Jeddah, Dammam, Kuwait, Muscat, Bahrain, Abu Dhabi; home to
    Kathmandu from Doha, Dubai, Sharjah, Kuwait, Riyadh, Kuala Lumpur, Seoul, Tokyo.
- **22 Nepali pages** (`/ne/flights/...`): top domestic, work and student routes, linked
  to the English pages with hreflang so Google shows the right language.
- **6 new guides:** domestic ticket prices 2026 (all routes), foreign-employment flight checklist,
  Dashain & Tihar 2027 flights, cheapest time to fly Australia to Nepal, Lukla delays,
  Kathmandu airport departure guide.
- **New pages:** Australia to Nepal hub, student flights to Australia, pay from Australia,
  fare request form.

**More inquiries**
- WhatsApp button on every route, already filled with the route ("I want a fare for Sydney to Kathmandu").
- WhatsApp button on each airline row of every fare table.
- Fare request form on every route page: opens WhatsApp with all details and emails you a copy.
- Sticky WhatsApp / Call bar on phones.
- Every WhatsApp message names the page's route, so you can see which pages bring chats.
  (Google Analytics is optional and switched off; nothing to set up.)
- Header: Flights, Student Fares, Get a Fare.

**Technical fixes**
- Unknown URLs return a real **404** (they used to show the home page with status 200).
- Images converted to **WebP** (about 1 MB → 40–110 KB each).
- The 100 KB airport list now loads only when someone opens the search box.
- Caching rules for faster repeat visits.
- Home title and H1 now target "flight tickets Nepal".
- 42 check-in pages for airlines Nepalis don't fly (Ryanair, JetBlue…) hidden from Google.
- Australia added to the business schema; social links (sameAs) ready in `siteConfig.ts`.
- `llms.txt` updated so AI search tools find the new pages.

**Trust near prices:** every fare table now shows the "checked on" date and eSewa, Khalti,
ConnectIPS, Visa and Mastercard logos.

**About the fares:** every price is labelled *indicative* with its "checked on" date.
Domestic: official airline fares published 1 Apr 2026. Australia: lowest fares seen on public
fare-comparison sites Sep–Dec 2026. Gulf: same, Sep–Oct 2026. Routes without a reliable source
show "fare on request" instead of a number.

## Open questions (placeholders are in place until you answer)
1. Kathmandu to Brisbane/Perth/Adelaide: is "from NPR 84,000 one-way" right?
2. Which account do Australian customers pay into in AUD? (Wise can't send NPR to Nepali businesses.)
3. Do you have a real Kathmandu desk address?
4. Can you create an @nepalflighthub.com email to replace info@anc.com.np?

## Expert SEO pass (12 Dec): what was fixed

- **One main search per page.** Tourist page = "book Nepal domestic flights online"; trekking page =
  "Nepal trekking flights"; Lukla route = "Lukla flight booking"; domestic price guide = "Nepal
  domestic flight ticket price"; flights hub = "all flight routes from Nepal"; home = "air ticket Nepal".
- **Languages:** English, 中文 (`/zh/`), Français (`/fr/vols-interieurs-nepal`) and Nederlands
  (`/nl/binnenlandse-vluchten-nepal`) visitor pages point to each other with hreflang (checked: no errors).
  Nepali route pages pair with English the same way.
- **Duplicate content:** the 7 Gulf work-route pages were about 75% identical. Each now has its own
  airport, time difference and local fact; Brisbane, Perth and Adelaide got student-city facts.
- **Internal links:** every indexable page is within 3 clicks of the home page; new Gulf routes,
  visitor, trekking, Indian and personal-agent pages are linked from the home page, footer or hubs.
- **Trust:** new `/personal-travel-agent-nepal` page (VIP, business, families, Europe) with its own
  inquiry type. "One agent who handles it" box on all visitor pages: 24/7 team, call if WhatsApp
  isn't answered in 5 minutes, changes and refunds follow each airline's rules (all confirmed by you).
  The same call note sits under every fare form.
- **Schema:** FAQ + breadcrumb on all new pages; price ranges as AggregateOffer (no fake reviews or ratings).
- **Speed:** old 1 MB JPGs are no longer loaded (kept only so old image links don't break);
  compression rule added to `.htaccess`. JavaScript is about 195 KB compressed.
- **Company details (12 Dec):** Aseem & Consulting Pvt. Ltd., Reg. No. 326626, PAN 620866943 are in
  `src/config/siteConfig.ts` and show in the footer, Terms (section 16), personal-agent page and the
  business data Google reads. Wording now matches the Terms: Nepal Flight Hub coordinates bookings and
  tickets are issued through authorised, IATA-accredited ticketing partners; quotes show who receives
  each payment; changes and refunds follow airline rules and the issuing provider's policy. The IATA
  mention is a very small text line in the footer ("Tickets via IATA-accredited partners"), not the IATA logo.

## Final check (12 Dec)
- Domestic fare tables on route pages now use the official 1 Apr 2026 bands everywhere (some rows
  still showed older, lower prices that contradicted the page title).
- Removed promises that went beyond the Terms: "guaranteed" jeep backup, "full airfare refund if
  clouds block the view", "we issue the ticket". Weather refunds now say "under the airline's rules".
- Footer: "No hidden charges: the airfare, taxes, any service fee and baggage rules are shown on
  your quote before payment."
- Please confirm the 5 customer testimonials on the home page are real customers who agreed to be
  quoted. If any are examples, delete them in `src/data/travelData.ts` (search "Prakriti").

## Launch checklist

**Day 1 (after the push)**
1. Purge the Hostinger CDN cache, then open 5 pages on your phone: home, `/flights/kathmandu-to-dubai`,
   `/domestic-flights-nepal-for-tourists`, `/fr/vols-interieurs-nepal`, and a wrong address such as
   `/abc` (it must show "Page not found").
2. Search Console → Sitemaps → submit `https://nepalflighthub.com/sitemap.xml`.
3. Search Console → URL inspection → "Request indexing" (about 10 a day), in this order.
   Day 1 = the pages that already get impressions (fastest wins):
   `/flights/kathmandu-to-pokhara`, `/flights/pokhara-to-kathmandu`, `/flights/kathmandu-to-bharatpur`,
   `/flights/kathmandu-to-bhairahawa`, `/flights/kathmandu-to-dhangadhi`, `/flights/kathmandu-to-biratnagar`,
   `/flights/kathmandu-to-sydney`, `/flights/kathmandu-to-dubai`, `/flights/everest-mountain-flight`, home.
   Day 2: `/web-check-in/qatar-airways`, `/web-check-in/buddha-air`, `/web-check-in/shree-airlines`,
   `/guides/buddha-air-vs-yeti-vs-shree-airlines`, `/flights`, `/flights/kathmandu-to-doha`,
   `/flights/kathmandu-to-kuala-lumpur`, `/domestic-flights-nepal-for-tourists`, `/flights/kathmandu-to-lukla`,
   `/nepal-trekking-flights`.
   Day 3: `/student-flights-nepal-to-australia`, `/flights/kathmandu-to-seoul`, `/flights/kathmandu-to-tokyo`,
   `/flights/kathmandu-to-riyadh`, `/nepal-domestic-flights-for-indians`, `/personal-travel-agent-nepal`,
   `/guides/nepal-domestic-flight-ticket-price`, `/ne/flights/kathmandu-to-pokhara`, the `/zh/`, `/fr/`, `/nl/` pages.
   After 7 to 10 days, check Search Console → Performance for these 12 pages: position and clicks.
4. Test Rich Results (search.google.com/test/rich-results) on one route page and one visitor page.

**Week 1**
- Search Console → Pages: watch "Indexed" grow and fix anything under "Not indexed" that should be indexed
  (the 42 hidden check-in pages and `/404` are meant to be excluded).
- Search Console → Performance: filter queries containing "ticket price", "lukla", "flight booking".
- Every Monday: update fares and `FARES_CHECKED_ON` in `src/data/routeFares.ts`, push.
- Count WhatsApp chats per page (each message names the route) and reply within 5 minutes.
- Ask every happy customer for a Google review (texts in the lead kit).

## Visitor referral kit (copy and paste)

**1. Thamel guides, trekking agencies and hostels** (visit in person or WhatsApp; leave a printed QR to the visitor page)

> Namaste! I'm from Nepal Flight Hub (Kushma, Parbat). We book domestic flights for your guests:
> Pokhara, Lukla (including Ramechhap transfers), Jomsom, Chitwan, Lumbini and the Everest mountain
> flight. Foreign-passport fares, tickets issued within minutes, and we rebook when weather cancels.
> Send guests to nepalflighthub.com/domestic-flights-nepal-for-tourists or our WhatsApp +977 9857619999.
> For every ticket you refer we pay [NPR ___ / your agreed commission]. Can I drop off a few cards?

Targets: 10 Thamel hostels, 10 trekking agencies, 5 Pokhara Lakeside guesthouses in the first 2 weeks.
Track each partner with its own WhatsApp text, e.g. "Hi, [Hostel name] sent me".

**2. TripAdvisor Nepal forum and Reddit (r/Nepal, r/travel, r/trekking, r/solotravel)**

Rules: answer the question fully first, say who you are, link only when it helps, never copy-paste
the same answer, no more than 2 to 3 answers a day. Most forums remove plain ads.

> Answer template: "[Direct answer: e.g. Allow 3–4 hours between landing at KTM and a domestic
> flight; your bags don't go through, so collect them and walk to the domestic terminal.]
> In peak season Lukla flights usually go from Ramechhap, about 4–5 hours by road, so plan to
> leave Kathmandu around 2–3 am or stay in Manthali the night before. Keep 1–2 spare days.
> Disclosure: I work at a Nepali ticket agency; our notes are here: [link to the visitor page or
> Lukla guide]."

Questions worth searching for each week: "Lukla flight cancelled", "Ramechhap transfer",
"Kathmandu to Pokhara flight or bus", "domestic flight same day as arrival", "foreigner fare Nepal".

## Month 2 guides (added 12 Dec)
- `/guides/cheapest-month-to-fly-from-nepal` + Nepali `/guides/sasto-hawai-tikat-kahile-kinne`
- `/guides/eps-korea-flight-ticket-guide` + Nepali `/guides/eps-korea-hawai-tikat`
  (first EPS flight is arranged by the EPS Korea Section; we sell home-leave and return trips)
- `/guides/malaysia-work-flight-guide-nepal` (MDAC, KLIA terminals)
- `/guides/japan-student-flights-from-nepal` (intakes, Narita vs Haneda, residence card)
Each has FAQ markup and links to its route pages; Seoul, Kuala Lumpur and Tokyo route pages link back.
Request indexing for them in Search Console in week 2.

## Backlink and press outreach kit (copy and paste)

**Who to pitch (one a day is enough)**
- Nepali news sites with travel, business or diaspora sections: Onlinekhabar English, Kathmandu Post,
  Ratopati English, Himal Press, Khabarhub, Republica, Setopati.
- Education and abroad-study sites and consultancies' blogs (Australia, Japan, UK student guides).
- Migrant-worker and diaspora sites and Facebook pages (Gulf, Malaysia, Korea communities).
- Local: Parbat and Gandaki news sites, Kushma business directories, Pokhara tourism sites.

**Story angles that editors take (each built on data already on the site)**
1. "When is the cheapest month to fly from Nepal in 2027?" Season table for Gulf, Australia, Japan,
   domestic, plus Dashain–Tihar 2027 dates. Link: /guides/cheapest-month-to-fly-from-nepal
2. "Domestic air fares after the April 2026 fuel surcharge: what every route costs now."
   Link: /guides/nepal-domestic-flight-ticket-price
3. "A Kushma, Parbat company with a 24/7 team booking tickets for students and workers": a local
   business story for Gandaki media.

**Pitch email (edit the [brackets])**

> Subject: Data for your readers: cheapest months to fly from Nepal in 2027
>
> Namaste [name],
>
> I run Nepal Flight Hub, a travel booking brand of Aseem & Consulting Pvt. Ltd. in Kushma, Parbat.
> We help students and workers in Nepal with air tickets every day, and we have put together a
> simple guide on the cheapest and most expensive months to fly from Kathmandu to the Gulf,
> Malaysia, Australia, Japan and within Nepal, with the 2027 Dashain and Tihar dates:
> https://nepalflighthub.com/guides/cheapest-month-to-fly-from-nepal
>
> You are welcome to use the table with a link to the source. I can also give a short comment on
> [topic, e.g. Dashain ticket prices] in English or Nepali.
>
> Thank you,
> [your name], Nepal Flight Hub, +977 9857619999, info@anc.com.np

**Rules:** never buy links; one personal email per site; follow up once after a week; record every
link you get in a simple list (site, page, date).

## Your private desk: nepalflighthub.com/dashboard

One PIN-locked page for the team: inquiries (new, quoted, booked, lost; agent; notes), sales with
passenger, phone, domestic/international, route, travel date, airline, PNR, flight quoted, flight cost,
margin and "payment to" provider, customer payments (eSewa, Khalti, ConnectIPS, bank, cash, Wise;
reference), refunds, a daily and monthly sales report, and what you owe each provider after settlements.
All amounts NPR, all dates Nepal time. Export any list to CSV (opens in Excel / Google Sheets).

Every website form (fare request, visitor, VIP, home search and callback, visa, holiday, price-match
click, newsletter) still opens WhatsApp as before AND lands in the desk automatically. WhatsApp chats
that start in the app: press **Paste WhatsApp inquiry**, paste the message, check the fields, Save.

### Setup: 3 steps (about 5 minutes)
1. **Upload.** Deploy this update the normal way (Option A or B above). The desk is already inside:
   `dashboard.html` and the `dashboard/` folder. No database, no Google, no new account.
   Then purge the CDN cache.
2. **Set the PIN.** Straight after the upload, open https://nepalflighthub.com/dashboard on your phone
   or laptop, choose a PIN (8 or more characters, letters and numbers) and press **Create desk**.
   Write the PIN down somewhere safe: it cannot be recovered. Then add your ticketing providers
   (Providers) and agents (Settings). Give the PIN only to your agents.
3. **Send a test inquiry.** Open https://nepalflighthub.com/flights/kathmandu-to-pokhara, fill the fare
   form with your own name and number and send it. Go back to the desk and press **Refresh**: the
   inquiry appears under Inquiries as "Website form". Delete it (open it, Delete).

### Good to know
- **Where the data is:** on your Hostinger account, in a folder `nfh-desk-data` next to `public_html`
  (not reachable from the web). The desk data is encrypted in the browser with your PIN before it is
  saved, so even someone who opens that folder cannot read it. Website inquiries wait there until
  the desk takes them in (it checks every minute while it is open).
- **Every device sees the same desk.** Unlock with the PIN on any phone or laptop.
- **Safety:** locks itself after 10 minutes without use; after 5 wrong PINs that address is locked
  out, longer each time; no card numbers are accepted (record only the eSewa/Khalti/bank reference);
  the pages are `noindex`, blocked in robots.txt and not in the sitemap. Use it only on your own
  devices, not shared computers.
- **Backups:** Settings → **Download encrypted backup** once a week; keep the file in Google Drive or
  email. It opens with the PIN you had when you made it. CSV exports are NOT encrypted.
- **Forgot the PIN?** It cannot be reset. In File Manager, delete the folder `nfh-desk-data`
  (next to `public_html`), open /dashboard, set a new PIN, then Settings → **Restore a backup**.
- **If /dashboard says "Cannot reach the desk server":** hPanel → Advanced → PHP Configuration:
  make sure PHP 8 is selected, and check that `dashboard/api.php` was uploaded.
- To stop sending website forms to the desk, set `LEADS_ENDPOINT = ''` in `src/config/siteConfig.ts`.
- `google-apps-script/Code.gs` (old Google Sheets idea) is no longer used by the site.
