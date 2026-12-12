# Nepal Flight Hub: 50-day plan (12 Dec 2026 to 30 Jan 2027)

The website work for these 50 days is already done in this update. This plan is
the part only you can do: accounts, reviews, posting, fare updates and replying fast.

**Can you get leads in the first 50 days? Yes, but mostly not from Google search yet.**
A new site usually takes 2 to 4 months to rank well. In the first 50 days, leads come from:

| Channel | Why it works early | Expected share |
|---|---|---|
| Google Business Profile (Kushma, and Kathmandu if you have a real desk) | Shows in Maps and "air ticket near me" searches within days of verification | 20–30% |
| Facebook and TikTok in Nepali (your page + student and job groups in Nepal) | Students and workers in Nepal ask for ticket prices there every day | 25–35% |
| Student consultancies and manpower agencies | Each partner sends a steady stream of students or workers | 10–25% |
| Long-tail pages on this site (Nepali pages, "ticket price" routes, domestic fares) | Low competition, can rank in weeks | 10–20% |
| Optional small Google Ads test (Nepal only) | Clicks in Nepal are cheap; instant traffic to route pages | 10–20% |
| Referrals from past customers and Nepalis abroad sending tickets home | Cheapest lead there is | the rest |

**Realistic target: 20 to 60 inquiries in 50 days** (an inquiry = a WhatsApp chat, call or form).

| Week | Dates | Inquiry target |
|---|---|---|
| 1 | 12–18 Dec | 0–2 |
| 2 | 19–25 Dec | 2–4 |
| 3 | 26 Dec–1 Jan | 2–5 |
| 4 | 2–8 Jan | 3–7 |
| 5 | 9–15 Jan | 4–10 |
| 6 | 16–22 Jan | 5–12 |
| 7 | 23–30 Jan | 5–15 |

---

## Every day (15 minutes)
- Reply to every WhatsApp within 5 minutes during the day. Speed wins most bookings.
- Ask every new contact: "How did you find us?" and note the answer (Google, Facebook, TikTok, friend, ad).
- In WhatsApp Business, label each chat: `lead`, `quoted`, `booked`, plus the source.

## Every Monday (20 minutes): fare refresh
1. Open `src/data/routeFares.ts`.
2. Change `FARES_CHECKED_ON` (and `FARES_CHECKED_ON_ISO`) to today's date.
3. Update any fare that changed, using your own recent quotes.
4. Push to `main` (or rebuild and upload). Every title, table and Nepali page updates.

Fresh dates tell Google and customers the prices are real. Do not let the date go older than a month.

---

## Week 1 — Sat 12 Dec to Fri 18 Dec: go live and measure
- [ ] **Day 1:** Deploy this update (see START-HERE.md). Purge the Hostinger CDN cache.
- [ ] **Day 1:** Check a fake URL shows "Page not found" and returns 404.
- [ ] **Day 1:** Google Search Console: submit `https://nepalflighthub.com/sitemap.xml`.
      Request indexing (about 10 a day is the limit) for: `/`, `/flights`,
      `/flights/kathmandu-to-sydney`, `/flights/kathmandu-to-dubai`, `/flights/kathmandu-to-doha`,
      `/flights/kathmandu-to-kuala-lumpur`, `/flights/kathmandu-to-pokhara`,
      `/ne/flights/kathmandu-to-pokhara`, `/ne/flights/kathmandu-to-sydney`,
      `/guides/nepal-domestic-flight-ticket-price`. Next days: the other Kathmandu-to-abroad pages.
- [ ] **Day 2:** Bing Webmaster Tools: "Import from Google Search Console" (2 minutes).
- [ ] **Day 3:** Create the **Google Business Profile** for the Kushma office.
      Category: "Airline ticket agency"; extra: "Travel agency", "Visa consultant".
      Hours, phone +977 9857619999, website `https://nepalflighthub.com`, 10+ real photos.
      Verification can take a few days to 2 weeks: start now.
      Only add a Kathmandu profile if you have a real staffed desk there.
- [ ] **Day 4:** Switch to **WhatsApp Business** if not already: business profile, catalog with
      "Australia to Nepal", "Student fares", "Domestic flights", quick replies for fare questions.
- [ ] **Day 5:** Facebook page and Instagram/TikTok accounts named "Nepal Flight Hub".
      Add their URLs to `SAME_AS_PROFILES` in `src/config/siteConfig.ts` and push.

## Week 2 — Sat 19 Dec to Fri 25 Dec: first reviews and first posts
- [ ] Monday fare refresh starts 14 Dec.
- [ ] Message 20 past customers: ask for a Google review (send the review link from your
      Business Profile). Target: **5 reviews** by 25 Dec.
- [ ] Post in Nepali on your Facebook page every 2–3 days: one route + its NPR price + the page link
      (e.g. "Kathmandu–Dubai from NPR 28,000, baggage included"). Join student and job groups in
      Nepal (IELTS/PTE, "study in Australia Nepal", Gulf/Malaysia job groups); read each group's rules
      and post where ads are allowed.
- [ ] Optional: also post in Nepali community groups in Australia for people buying tickets for family.
- [ ] Post 3 short Nepali videos (TikTok + Reels): "Sydney to Kathmandu fare this week",
      "40 kg student baggage: what's true", "Dubai and Qatar ticket prices this week".
      Put the website link in your bio.
- [ ] Monday fare refresh (21 Dec).

## Week 3 — Sat 26 Dec to Fri 1 Jan: student intake push
- [ ] Post: "February intake to Australia: book now for student baggage fares" → link
      `/flights/kathmandu-to-sydney` and `/student-flights-nepal-to-australia`.
- [ ] Post: "Going back to the Gulf after the holidays? Tickets from NPR 28,000" → `/flights/kathmandu-to-dubai`.
- [ ] List the business on Nepali directories and Australian Nepali community directories
      (business name, phone, website the same everywhere).
- [ ] Google Business Profile: first post (weekly from now) with this week's best fare.
- [ ] Monday fare refresh (28 Dec).

## Week 4 — Sat 2 Jan to Fri 8 Jan: partnerships
- [ ] Contact 10 student consultancies in Kathmandu/Pokhara: offer to handle their students'
      tickets; ask them to link to `/student-flights-nepal-to-australia` from their website.
- [ ] Contact 5 licensed manpower agencies: offer worker tickets; ask for a link to
      `/guides/foreign-employment-flight-checklist-nepal`.
- [ ] Search Console → Pages: check how many pages are indexed. Send me the screenshot if
      many say "Crawled – currently not indexed".
- [ ] Reviews target: **10**. Monday fare refresh (4 Jan).

## Week 5 — Sat 9 Jan to Fri 15 Jan: optional Google Ads test
- [ ] Optional: Google Ads Search campaign, **Nepal only**, about NPR 1,000–1,500 a day for 3 weeks.
      Keywords (phrase match): "kathmandu to sydney ticket price", "air ticket nepal to dubai",
      "malaysia ticket price nepal", "qatar ticket price nepal", "student air ticket nepal",
      "kathmandu to pokhara flight price". Send each ad to its route page. Add a call asset.
      Count WhatsApp chats that mention the ad's route. Stop any keyword that spends NPR 5,000 without a chat.
- [ ] 3 more videos. Monday fare refresh (11 Jan).

## Week 6 — Sat 16 Jan to Fri 22 Jan: double down on what works
- [ ] Count WhatsApp chats by route (each message names the route): which pages bring chats?
- [ ] Search Console → Performance: which queries show impressions? Tell me the top 20;
      I'll add pages or sections for them.
- [ ] Reviews target: **15**. Monday fare refresh (18 Jan).

## Week 7 — Sat 23 Jan to Sat 30 Jan: review day 50
- [ ] Count inquiries by source (from your WhatsApp labels). Compare with the targets above.
- [ ] Keep only the channels that produced chats. Plan Dashain 2027 promotion for June–July.
- [ ] Reviews target: **20**. Monday fare refresh (25 Jan).

---

## After day 50 (Feb to Jun 2027)
- Weekly fare refresh and one Google Business post, forever.
- Month 2 guides are already written and live with this update (cheapest month, EPS Korea, Malaysia work, Japan students, 2 in Nepali): request indexing for them in week 2 and start the press outreach kit in START-HERE.
- Monthly: Search Console review, 2–4 new guides on queries that show impressions.
- From April: Dashain & Tihar 2027 promotion (page already live at `/guides/dashain-tihar-2027-flights`).
- More Nepali pages for routes that get traffic.

## Questions still open (please answer when you can)
1. **Kathmandu to Brisbane, Perth, Adelaide fares** show "from NPR 84,000 one-way" (copied
   from the Sydney band). Correct, or send your own quotes?
2. **AUD payment account**: which account do Australian customers pay into? Wise cannot send
   NPR to businesses in Nepal, so the pay-from-Australia page says "details on your invoice".
3. **Kathmandu address**: do you have a real Kathmandu desk? If yes, it can go on the site and
   on its own Google Business Profile, which matters for "near me" searches in Kathmandu.
4. **Email**: the site uses info@anc.com.np. An @nepalflighthub.com address would look more
   trustworthy. If you create one, tell me and I'll switch it.
