# RECAL Hyderabad — Website Design Brief

*A build brief for the developer. Pair it with the wireframe file `RECAL_Hyderabad_Website_Wireframe.html` (open in a modern browser — it uses Google Fonts + CSS grid). The wireframe shows the visual direction and the home page + key sections; this doc covers the full sitemap, features, workflows, data, and recommended tech.*

---

## 1. What this is & who it's for
A website for the **RECAL Hyderabad chapter** (Regional Engineering College / NIT Trichy alumni in Hyderabad). It should feel **minimal yet elite**, be unmistakably on-brand with our poster system, and above all be **actionable** — every visitor should have an obvious next step.

**Primary audiences & their one job:**
- **Prospective attendee** → register for the next event.
- **Alumnus new to the city** → find their people (directory) + join.
- **Mid-career alumnus** → hire / find a co-founder / mentor / reconnect.
- **Committee** → run events and keep the directory current with minimal effort.

**Top calls-to-action** (in priority order): Register for the event · Browse/join the directory · Become a member · Get involved (mentor/volunteer/contribute).

---

## 2. Sitemap
```
Home
About            → mission · what we do · committee/office-bearers · REC→NIT→RECAL history
Events           → upcoming (list) · Event detail (register flow) · past events archive/gallery
Directory        → searchable/filterable index → links out to each alum's LinkedIn · "Add/claim profile"
Get involved     → membership · volunteer · mentorship · contribute/sponsor · post an opportunity
Stories          → alumni spotlights (reuse the featured-alumni content)
Contact          → email · WhatsApp community · socials · parent-network links
[Admin] (private)→ event manager · registrations/RSVPs · directory submissions moderation
```
Global: sticky top nav (Register button always visible), footer with parent-network links **+ policy pages (Privacy · Terms · Refund/Cancellation · Code of Conduct · FAQ)**, newsletter capture.

---

## 3. Page-by-page content

**Home** (see wireframe): hero (Trichy roots, Hyderabad home + two CTAs) → **decades band** (signature motif: 1970s→2020s) → heritage strip (REC 1964 → NIT Trichy → RECAL, with `nitt.edu` + `nittrichyalumni.org` links) → stats → four "what we do" pillars → featured event + **how-registration-works** flow → directory preview → alumni spotlights → get-involved grid → "connected to the wider network" (dark section) → newsletter → footer.

**About** (may be one page or split):
- **Mission & roadmap:** the chapter's mission statement + a **Now / Next / Later** roadmap of *chapter* goals (grow membership & meetups → mentorship, referrals & an opportunity board → register the entity, student support & 80G giving, deeper NITT ties). *(Distinct from the site's build roadmap in §9.)*
- **Office bearers:** the committee — President, Vice President, Secretary, Joint Secretary, Treasurer + leads (Events / Communications / Membership). Each card: photo or monogram, name, batch, role, optional LinkedIn. Keep it easy to update each term.
- Purpose (in-person community, not a mailing list); a REC→NIT→RECAL heritage note; link to the parent Alumni Association.

**Events:** a card grid of **upcoming** events (date, venue, one-liner, Register) and an **archive** of past events (photos, turnout, highlights). Each event has a **detail page** (below).

**Directory:** the flagship utility (section 5).

**Get involved:** membership, volunteer, mentor, contribute/sponsor, post-an-opportunity, start-a-batch-corner — each a card with a single CTA.

**Stories:** long-form/short alumni spotlights — reuse the featured-alumni posters + copy we've already produced.

**Contact:** email, WhatsApp community join link, social links, and the two parent-network links.

---

## 4. Event management workflow (the core feature)

**Attendee flow (public):**
`Event listing → Event detail page → Register (form) → Contribute (pay online) → Confirmation email + QR pass → Check-in (QR scan at door)`

Event detail page holds: title, date/time, venue (+ map + the venue wireframe), the vibe/agenda, contribution tiers, a prominent **Register**, and (after) a gallery.

**Registration form fields** (mirror the current Google Form): name, email, phone, batch year, program, branch, guests (+ guest names), t-shirt size, bar preference, "one thing you're hoping to find", "one thing you'd love to offer", consent to be featured. Support **tiered contribution** (₹1,500 / ₹2,500) and **+₹1,500 per guest**.

**Admin flow (committee, private):** create event → open registrations → live dashboard of RSVPs + payments → automated **confirmation & reminder emails** → **export guest list** (CSV) → **QR check-in** on the day → post-event: mark attendance, push photos to the archive, and (opt-in) sync registrants into the Directory.

*MVP shortcut:* keep the **existing Google Form** for registration and go **UPI-first** for payment (see below) for the first event; upgrade to an in-site form + gateway + QR check-in in v2. (Best-practice tools — RSVPify, Almabase — all follow the same register → pay → confirm → QR-check-in pattern.)

---

## 5. Alumni directory (the flagship utility)

**Purpose:** a **living, opt-in index** of Hyderabad's NIT Trichy alumni that links out to each person's **public LinkedIn** — findable by batch, branch, industry, city or company.

**Access — members only (verified + attended).** The directory is **not public**. It unlocks only for a **verified member who has attended at least one event**. Attendance is set by the event **QR check-in**, which doubles as identity verification (they showed up; the committee saw them). Flow: *anyone browses the site & registers → attends an event → is verified → signs in via email magic-link → searches the directory & connects on LinkedIn.* Before that, visitors see a **locked teaser** ("unlock by attending"). This keeps the network private and un-scrapable, protects members' data, and makes turning up the key to the network. Optionally allow a **manual committee verify** for alumni who join before their first event. Serve the directory only from an **auth-protected route/function** — the rest of the site can stay static, the directory can't.

**Profile record (data model):**
`name · batch year · program (B.Tech/M.Tech/…) · branch/dept · current role · company · industry · city · linkedin_url · photo (optional) · "open to" tags (mentoring / hiring / co-founder / job) · opt-in flag`

*(This is exactly the data we already collect for the featured-alumni cards — seed the directory from the registration form + the poster CSV.)*

**UX:** a filter/search bar (name/company search + Batch year, Branch, Industry, City filters) over a responsive grid of profile cards (photo or monogram, name, `Program · Branch · Year`, role @ company, **Connect on LinkedIn ↗**). Client-side filtering is fine at chapter scale.

**Privacy (important — matches our consent stance & India's DPDP):**
- **Opt-in only.** Nobody appears without registering/claiming.
- Publish **only** what they choose; **link to public LinkedIn only** — never publish phone/email.
- Provide an easy **"claim / edit / remove my profile"** path.
- Show a clear privacy note on the page (the wireframe includes one).

---

## 6. Design system (tokens)

**Palette** (from our poster brand):
| token | hex | use |
|---|---|---|
| cream / bg | `#FBF4DE` | page background |
| paper | `#FFFCF3` | cards, panels |
| navy | `#1B3A5E` | primary text, dark bands |
| navy-deep | `#14304E` | footer / "connected" section |
| red | `#E1382B` | primary CTA & accents (use sparingly) |
| gold | `#C29B45` | hairlines, heritage accents, dark-bg links |
| ink | `#2E2A1C` | body text |
| muted | `#6E6A58` | secondary text |

**Type:** Display = **Fraunces** (editorial serif, heritage character; used with restraint for headings). Body/UI = **Inter**. Labels/eyebrows = Inter, uppercase, letter-spaced, in red. Keep a clear scale (hero clamp ~2.6–4.6rem; h2 ~1.9–2.9rem).

**Signature element:** the **decades band** (1970s→2020s) expressing the cross-generational span (1974→2026) — reuse it subtly across pages. Second signature: the **directory-as-index** treatment.

**Components** to build: sticky nav + mobile menu · buttons (red / ghost / gold) · eyebrow label · stat block · pillar card · event card + poster panel · numbered step-flow · filter bar + chips · profile card (avatar/monogram) · dark link-cards · newsletter bar · footer. Header band on cards can echo the poster's yellow/navy/gold framing if desired.

**Quality floor:** responsive to mobile, visible keyboard focus, `prefers-reduced-motion` respected, semantic HTML, alt text. Keep motion minimal (subtle hover + maybe one gentle load reveal) — restraint reads as "elite."

**Assets available:** NIT Trichy seal, RECAL logo, the recalhyderabad wordmark, the poster kit (for spotlights & directory seeding), and the venue wireframe (for the event page).

---

## 7. Copy voice
Warm, confident, plain. Sentence case. Active verbs on buttons ("Register", "Join now", not "Submit"). Not authoritative or salesy. **Avoid the word "family"** (chapter preference — use "network", "community", "your people"). Lead with what the visitor gets, not how it's built.

---

## 8. Recommended tech (pragmatic, volunteer-run)

**Recommended MVP stack:**
- **Astro** or **Next.js** (static-first) + **Tailwind** (map the tokens above). Fast, cheap, easy for a Claude-Code dev.
- **Content/data:** events + directory in **Airtable or Google Sheets**, pulled at build time (or via a tiny serverless function for near-live updates). Low-maintenance, non-dev committee members can edit rows.
- **Registration (MVP):** embed/link the **existing Google Form**. **Payments — UPI-first:** the chapter has **no association bank account yet**, so start with a static **UPI QR / UPI ID** (treasurer) on the confirmation, reconciled manually against registrations, with transparent bookkeeping + emailed receipts. Move to **Razorpay / Cashfree** (UPI + cards, auto-reconciled) once a **current account in the association's name** exists. **v2:** in-site form → gateway → confirmation email (Resend/SendGrid) with a **QR pass**.
- **Directory submissions:** a simple opt-in form → Airtable → moderation → publish. Client-side filtering.
- **Newsletter:** Mailchimp / Buttondown / a Google Group.
- **Hosting:** **Vercel or Netlify** (free tier fine) on a custom subdomain (e.g., `hyderabad.nittrichyalumni.org` if the parent body allows, else `recalhyderabad.org`).
- **Analytics:** Plausible (privacy-friendly) or GA4.
- **Auth & members:** **required** (the directory is members-only). Magic-link email sign-in — **Supabase Auth / Clerk / Auth.js**. Keep a `members` table with `verified` + `attended` flags; set `attended` on event QR check-in. Public pages stay static; the directory is behind an auth-protected route.

**Alternative:** if the committee wants a full alumni platform (member logins, self-updating directory, mentorship matching, payments) out-of-the-box, evaluate **Almabase / Hivebrite / Vaave / Graduway** — but these are paid SaaS and heavier than a chapter needs. A custom lightweight build + Airtable backends is the sweet spot.

---

## 9. Phased roadmap
- **v0 (this):** wireframe + brief. Confirm direction.
- **v1 (MVP, ~1–2 weekends):** static site (Home, About, Events with the current Google Form, Get Involved, Contact) + a **locked "directory — unlock by attending" teaser**, on Vercel. Ship before iNITTiate 2026 to drive registrations.
- **v2:** member magic-link sign-in + the **gated directory** (verified + attended); in-site registration + Razorpay + **QR check-in that sets the "attended" flag** + admin dashboard; self-serve profile; past-events gallery; newsletter.
- **v3:** members area, mentorship/opportunity board, automated reminders, richer analytics.

---

## 10. Accessibility, SEO, performance
WCAG AA contrast (the palette passes for navy/ink on cream; keep red for accents/large text, not body). Keyboard-navigable; focus-visible; reduced-motion. Semantic headings & landmarks. Meta/OG tags (use a poster as the OG image). Compress images; lazy-load. Target Lighthouse 90+.

---

## 11. Governance, legal & handover
- **Entity + bank account (the real payment enabler):** no association bank account yet → start **UPI-first** (treasurer UPI ID/QR, reconciled manually, transparent bookkeeping + emailed receipts). Register the chapter (society/trust, or operate under the parent body) and open a **current account in the association's name** to enable Razorpay/Cashfree and, later, **80G** donations.
- **Policy pages (required):** Privacy Policy, Terms of Use, **Refund/Cancellation policy**, Contact/grievance — payment gateways require these before activation, and India's **DPDP** requires a privacy notice + grievance contact. Add a **Code of Conduct** (event & directory behaviour; no scraping/spamming the member directory).
- **Consent & media:** explicit consent for directory listing and for featuring; **photo/media consent** for event galleries; easy withdrawal.
- **Domain & email:** subdomain vs new domain; keep `recal.hyderabad.nitt@gmail.com` as contact; set SPF/DKIM for confirmation/newsletter deliverability.
- **Ownership:** repo in a chapter GitHub org (not a personal account); document deploy + Airtable access in a README. Name who maintains events vs directory.

---

## 12. External links to wire in
- Parent alumni body: **https://www.nittrichyalumni.org**
- Institute: **https://www.nitt.edu**
- Current event form: `forms.gle/xhyaTHK3G8d4W9iT6`
- Contact: `recal.hyderabad.nitt@gmail.com`

---

## 13. Open decisions to confirm (flag for the committee)
1. **Domain:** subdomain under the parent body vs standalone `recalhyderabad.org`?
2. **Payments:** confirmed **UPI-first** (no association a/c yet) → Razorpay/Cashfree after a current account is opened. Who is the interim **treasurer UPI** owner, and how is reconciliation tracked?
3. **Directory verification:** "attended" is set on event QR check-in — also allow a **manual committee verify** for members who join before their first event?
4. **Auth provider:** magic-link email — Supabase / Clerk / Auth.js — confirm the pick.
5. **Who owns/maintains** the repo, the Airtable, and the content long-term.
