# The Athlete Lab maintenance

## Regular training packages (2026-12-29)

Intro to Speed & Agility and Youth Sports Performance share [5 sessions for $100](https://www.theathletelab.net/buy/shared-5-pack) and [10 sessions for $200](https://www.theathletelab.net/buy/shared-10-pack). The ten-pack is a one-time payment with ten visits total, no expiration and separate class reservations. Mini Soccer is excluded.

Use the stable ten-pack link in Spaces and on the website. It points to Wix checkout template `7030a8bd-7ff9-499e-a1e0-6c59265ed1f7` for plan `816b93ed-8cc7-42c5-bc84-6d919fdbce0e`. Keep the monthly membership and seasonal plans separate. Check the plan name and price at checkout without completing a purchase.

## December promotions retired (2026-12-29)

The homepage now starts with the usual hero. The sale banner, Christmas packs, winter clinic and Mini Soccer trial no longer appear on the homepage or program pages. The three original flyers are archived in `archive/promotions/2026-12/` outside the public site. The December entries below describe past promotions. Keep the regular class, drop-in, enrollment and shared five-pack links intact. Removing ads does not cancel Wix plans, sessions, bookings or previously purchased credits.

## Mini Soccer Christmas trial (December 2026)

Share [the trial section](https://www.theathletelab.net/programs/mini-soccer#free-mini-soccer) or use the Mini Soccer card on the homepage. Both render `app/components/MiniSoccerTrial.tsx`. The dates and [Wix registration link](https://bookings.theathletelab.net/service-page/free-mini-soccer-trial-ages-3-5) are in `app/lib/data.ts`. Each date disappears at 10:30 AM Eastern on December 21 and 23. After the second start the promotion disappears automatically.

Wix manages the 20 trial spots per date separately from paid bookings. Check for duplicate names across both trial rosters to enforce one free visit per new athlete. The ordinary drop-in, course and prorated options are unchanged.

## Direct package purchases (2026-12-05)

Owner preference: never send purchase buttons or promotions to the outdated Wix training-plan listing. The Christmas offer has two separate buttons: **Buy 5 Sessions — $90** and **Buy 10 Sessions — $175**. Both existing sale plans are associated with Intro to Speed & Agility and Sports Performance Training Drop In. The standard shared five-pack remains $100 and has its own direct purchase link.

`next.config.ts` maps these stable website URLs to Wix checkout templates. Each visit creates a fresh checkout for that visitor; never replace them with a checkout URL containing a reusable `checkoutId`.

| Website path | Existing plan | Checkout template |
| --- | --- | --- |
| `/buy/christmas-5-sessions` | `6c0146ea-ff11-4352-a6cd-a25b507162a1` | `7e0a4116-d536-4af0-b754-1f17e353a482` |
| `/buy/christmas-10-sessions` | `f5d986c9-85e5-4846-9c2d-d891ed550244` | `1bcf505e-b08e-4724-b84d-82ccd820eb04` |
| `/buy/shared-5-pack` | `41106373-e3ad-402b-b917-f5127ae0df3f` | `88b024b4-6d68-4c25-8f65-df47d45a5c72` |

The templates reference real Wix plan catalog items and their pricing variants, so Wix retains package fulfillment and scheduled pricing. They do not charge custom one-off items. Sale overrides remain $90/$175 through December 25 Eastern; ordinary prices remain $100/$200. The `/checkout` redirect forwards Wix-generated main-domain checkouts to the bookings subdomain with their query parameters intact. Without it, generated checkout links returned 404. Main-domain `/pricing-plans/list` now returns visitors to the current program section. Use ordinary anchors for purchase links, avoiding checkout creation by prefetching.

Website changes are in `app/components/HolidayPromotions.tsx`, `app/lib/data.ts`, and `next.config.ts`. Spaces Home was published with the same two purchase buttons immediately beneath the sale flyer, replacing the two regular-class web shortcuts from the preceding update. The flyer action is now **Do nothing**, so purchases use the separate buttons below it. The Mini Soccer shortcuts, native Book Now action, Services and Schedule screens remain. After December 25, remove the Spaces sale flyer and sale-labelled buttons; website sale content already hides automatically. These notes supersede the old link destinations in the historical entries below.

Validation: all nine tests, ESLint, TypeScript and the Windows production build passed. A Vercel preview was inspected at normal and 390px mobile widths; the two buttons fit without horizontal overflow. Local preview networking timed out, so visual verification used the hosted preview. Source commit `7d2f357cc4daea5fa1abf45d8a9d6e7e0a95d73a` was verified on GitHub master. Production deployment `dpl_695WYEE6gJLi6J1EMogSJN9yxnFt` at https://athlete-6h0kjwjaw-the-athlete-lab.vercel.app is READY and assigned to both public domains.

Live checks followed all three stable purchase URLs through fresh checkout creation and the main-domain redirect to the bookings subdomain. The correct plans showed one-time totals of $90, $175 and $100 respectively, with no old plans listing in the flow. The live homepage contains zero links to `/pricing-plans/list`. Wix's Spaces overview displayed **Live** and both new buttons after publishing and leaving its editor. A physical phone's Spaces-to-browser handoff was not independently tested. No customer data, order or payment was submitted.

Rollback for this release: the preceding production is `dpl_7MZVYswyXLdyoKXMLyN2K3HLrSYg`. Rolling back the website would also remove the new checkout redirect and purchase routes, so update Spaces buttons before doing so. Do not delete existing plans, purchases or bookings as part of a rollback.

## Spaces registration checks and shortcuts (2026-12-05)

The owner reported that some parents could not register for regular classes or Mini Soccer in Spaces. The precise error and affected phone flow are still unknown; do not describe the native-app issue as fully resolved.

Published four full-width buttons on Spaces Home, immediately below the holiday flyers:

- Youth Performance (9–18): `https://bookings.theathletelab.net/booking-calendar/sports-performance-training-drop-in`
- Speed & Agility (5–8): `https://bookings.theathletelab.net/booking-calendar/intro-to-speed-agility`
- Mini Soccer Drop-In (3–5): `https://bookings.theathletelab.net/booking-calendar/mini-soccer-drop-in`
- Mini Soccer: Call to Join: native phone action to the existing business number, +1 617-888-9854, for the owner's prorated-invoice enrollment process.

The original header Book Now action is still the native **Book a service** action, and the existing Services and Schedule screens remain. Wix's overview displayed **Live** and all four new buttons after publication and leaving the editor. These web-calendar shortcuts provide an alternative registration route from Spaces; a physical phone's app-to-browser handoff has not been independently tested.

Read-only service checks confirmed all seven visible regular/course/clinic services have online booking enabled. The shared booking policy does not impose an enabled early/late booking window and does not allow booking courses after they start. The Monday Mini Soccer public course page explicitly reports that the course has started and is unavailable to book. Preserve the approved late-enrollment arrangement: confirm the start date and issue a prorated invoice at $17.50 per remaining class; single drop-ins stay $25. No booking policy, service price, payment setting, calendar session or existing booking was changed.

Public browser checks reached the registration forms for December 14 Youth Performance (5 PM; 6 PM also selectable), December 14 Intro (4 PM), and December 14/16 Mini Soccer drop-ins (10:30 AM). Selecting **Pay now** on Youth/Intro showed a $25 total; Mini Soccer showed $25 directly. The Youth/Intro form initially selected a package instead of a single drop-in, which may confuse customers but was not changed. No customer information, booking, waiver acceptance or payment was submitted. The main-domain Mini Soccer calendar route correctly redirected to the bookings subdomain. Holiday package totals and all three clinic times were verified separately in the section below.

Unresolved verification limits: the native phone-app failure was not reproduced, and the exact parent error is still needed. An earlier December 7 calendar check showed a booking-closed message while December 14 was bookable; the environment and Wix backend presented inconsistent dates, so do not claim every upcoming session was verified or alter clocks/policies on that evidence alone. The public calendar and course page showed December 5 as today. No Next.js source or production deployment changed during this app-only repair.

## Christmas offers (2026-12-05)

The homepage holiday section is in `app/components/HolidayPromotions.tsx` and its CSS module. Original owner-supplied flyers are in `public/promotions/`. It presents the Christmas package sale and December 29 clinic together above the existing homepage. Package links are also available on the two older programs. Regular schedules, prices, Mini Soccer, reviews and coach content are unchanged.

- Sale: five sessions for $90 (regular $100), ten for $175 (regular $200); new and existing members; sessions never expire. Website sale content hides after December 25 at midnight Eastern. The clinic promotion hides after December 29 at 1 PM Eastern. These client checks also run on focus and every minute; update the dates and `promo` together for future campaigns.
- Clinic: December 29, 2026 at City Arena, 10–11 AM for ages 5–8, 11 AM–noon or noon–1 PM for ages 9–18. Free for new athletes; existing members must bring a new athlete. Registration required.
- Wix already contained the matching public sale plans `6c0146ea-ff11-4352-a6cd-a25b507162a1` and `f5d986c9-85e5-4846-9c2d-d891ed550244`. Read-only verification confirmed one-time, non-expiring five/ten-session benefits linked to both older programs, with automatic $90/$175 overrides through December 25 Eastern. No duplicate plans were created.
- Wix already contained clinic services `1f56fd39-e1b5-412f-bc46-e5451aa9ad29` (ages 5–8) and `675e0e32-75ee-4a61-9ff5-8c71f82d4a13` (ages 9–18). Read-only calendar verification confirmed all three December 29 times, City Arena, zero fee and available capacity. No bookings or payments were made.
- Validation: Windows webpack production build, TypeScript, ESLint and all nine existing tests passed. The obsolete summer-promo test now checks the current holiday campaign.

Published source commit `ba0630283a9d7930a917595066efb4a0fe456757` was saved and verified on GitHub `master`. The existing Vercel project produced READY production deployment `dpl_7MZVYswyXLdyoKXMLyN2K3HLrSYg`, https://athlete-ielr1i7pt-the-athlete-lab.vercel.app, assigned to both `www.theathletelab.net` and `theathletelab.net`. The user briefly stopped work after the deployment was submitted; stopping the local CLI did not stop the cloud build, which completed. The owner then authorized finishing verification. Vercel login was renewed; Git integration remains disconnected, so future production releases still use the authenticated CLI.

Live homepage verification confirmed both flyers, the two prices, December 29 times, eligibility text and booking links. Desktop and responsive preview layouts were inspected; the live 390px DOM check showed no horizontal overflow. Both live flyers and all four existing videos loaded. Public Wix checkout showed one-time totals of $90 and $175 without entering customer data or paying. The public clinic calendar offered 10 AM for ages 5–8 and 11 AM/noon for ages 9–18 on December 29; the older-athlete registration form opened successfully. No test registration or purchase was submitted.

Spaces by Wix: the two existing interactive flyers were moved above the all-sports text on Home. The sale flyer uses the owner-supplied original (`22615e_091b54ebc04141ee8753c5f9b4f14ced~mv2.png`) and links to `https://bookings.theathletelab.net/pricing-plans/list`; the clinic flyer (`22615e_3f1c38f6afaf47d4a96ba2348228ecb8~mv2.png`) links to `https://www.theathletelab.net/#free-clinic-heading`. After Publish and leaving the editor, Wix's Spaces overview showed Live and both updated banners in its app preview. A physical phone app was not independently inspected. No email campaign or push notification was sent. Unlike the website's timed section, these Spaces banners require removal after their respective offers end.

Rollback: previous production `dpl_D7GURwqYx98rdAJ328qAY2QyBQ3J`, https://athlete-dufb4sb5k-the-athlete-lab.vercel.app. Use the existing project's Vercel rollback control after checking for subsequent releases. That does not undo Spaces banner edits or Wix offers; manage those separately and preserve any real registrations and purchases.

Separate follow-up: the shared Wix booking waiver still describes soccer on the performance clinic form. Its legal wording was left unchanged. The Wix package list displays the regular prices prominently, while its descriptions explain the discount and checkout correctly applies $90/$175. Wix booking pages retain their older design; the main Next.js website remains at `https://www.theathletelab.net/`.

## Published SEO and security update (2026-11-18)

The owner approved production publication. Source commit `a0322792c64d1b0b849f627ad8f3efb0a85dff76` was verified on local and GitHub `master` before deployment. Existing Vercel project `athlete-lab` produced READY production deployment **`dpl_D7GURwqYx98rdAJ328qAY2QyBQ3J`**, https://athlete-dufb4sb5k-the-athlete-lab.vercel.app. Vercel's normal Next.js 16.4.6 build and TypeScript checks succeeded. Both `www.theathletelab.net` and `theathletelab.net` are assigned to this deployment; the apex redirects to the canonical www site. No DNS, booking, billing or domain configuration was changed.

The three program pages, search metadata, sitemap, internal program links, City Arena footer correction and compatible dependency security updates described below are now live. This section supersedes the earlier preview-only, pending-verification and GitHub-blocker notes; those are historical records.

Google Search Console ownership for `https://www.theathletelab.net/` was verified using its HTML meta tag. The updated `https://www.theathletelab.net/sitemap.xml` was submitted and Google immediately reported **Success, five discovered pages, last read November 18, 2026**. Bing's matching site verification succeeded and its sitemap submission is accepted with status **Processing**. Keep both public verification tags in `app/layout.tsx`. Verification and submission do not mean that the new pages are indexed or that rankings have improved. Existing search performance shown by the dashboards predates this release.

Vercel Web Analytics is now verified collecting production traffic: the dashboard displayed two visitors and two page views, including the new Youth Sports Performance page, during verification. This small initial sample includes verification activity and is not a measure of campaign performance. It uses the included Hobby tier; no paid upgrade or custom booking-click tracking was enabled.

Live verification passed for the homepage, schedule and three program pages: HTTP 200, canonical URLs, one H1, valid structured data, both verification tags and no unintended noindex. The five-page sitemap and robots file load; the review form loads with noindex; unknown program URLs return 404; the old `/soccer` route permanently redirects to `/#programs`. Both class videos loaded, local photos loaded, and all five Wix booking destinations returned the expected service titles. Desktop and actual 390px mobile layouts were inspected without horizontal overflow. No review, booking or payment was submitted. Results: `../outputs/SEO-live-checks-2026-11-18.json`. Proof includes `SEO-Live-Homepage-2026-11-18.jpg`, `SEO-Live-Phone-2026-11-18.jpg`, `Google-Sitemap-Success-2026-11-18.jpg`, `Bing-Sitemap-Submitted-2026-11-18.jpg` and `SEO-Analytics-Collecting-2026-11-18.jpg` in `../outputs/`.

Rollback target captured immediately before publication: **`dpl_EmSM5keM2xuZgmWdh7EF4Zk7GoHs`**, https://athlete-nld9kygj5-the-athlete-lab.vercel.app. Use Vercel's rollback control on the existing project after checking for later releases. That rollback would remove the new verification tags and analytics code, so search ownership may subsequently need repair. It does not undo the separate Wix noindex setting described below.

Future edits: use this checkout and `https://github.com/WRISTER-AI/athlete-lab.git`, whose write access was verified for the current owner account. Save and sync with `scripts/Sync-GitHub.ps1`. Vercel's automatic Git integration remains disconnected; use the established authenticated CLI deployment to this existing project when publication is authorized. The production dependency audit has zero known vulnerabilities. The one unresolved development-only `picomatch` advisory is documented below and still has no upstream patched release.

Individual indexing requests for the homepage and all three new program URLs were accepted by both Google and Bing. Their inspection reports initially showed the new program URLs as not indexed; accepted requests only place them in a crawl queue. Google's pre-release homepage inspection (last crawl November 17) reported `Duplicate without user-selected canonical` and selected the non-www homepage. The newly published canonical and apex redirect are verified live, but Google's stored record requires recrawling before that warning can be considered resolved. Google's first homepage request returned a temporary submission error; its subsequent live test reported **URL is available to Google / Page can be indexed**, and the request then succeeded. Proof: `../outputs/Google-Homepage-Live-Test-2026-11-18.jpg` and `Google-Homepage-Indexing-Requested-2026-11-18.jpg`.

Bing already reported the homepage indexed before the new crawl request. Its stored report still showed an old meta-description warning and no markup; the live release has a new description and validated JSON-LD. Do not claim those historical report warnings are cleared until Bing recrawls. No search ranking or traffic improvement is claimed from this setup alone.

## Security updates and validation (2026-11-18; preview only)

Updated `next` and `eslint-config-next` from 16.2.3 to 16.4.6 and applied compatible dependency security updates in `package-lock.json`. React remains 19.2.4. No program content, schedules, prices, booking destinations, review behavior, Wix data or domains changed in this repair.

The production dependency audit (`npm audit --omit=dev`) reports **zero known vulnerabilities**. The full audit still reports 14 high-severity dependency entries, all tracing to one development-only `picomatch` advisory, [GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf). The advisory lists no patched release as of this check. `npm ls picomatch --omit=dev` is empty. Do not describe the full audit as clean, downgrade the Next.js lint configuration just to hide the warning, or add an unreviewed package override. These tools process repository-controlled file patterns during development; do not expose them to user-supplied patterns. Reports: `../outputs/SEO-production-audit-after-2026-11-18.json` and `../outputs/SEO-full-audit-after-2026-11-18.json`.

Full ESLint, all nine existing tests and TypeScript passed. Windows Turbopack compilation/type-checking succeeded, but prerendering repeatedly hit `EPERM` creating a generated schedule segment directory, including after clearing `.next`. The supported `next build --webpack` completed successfully. Use **`npm run build:windows`** for local Windows production builds; keep `npm run build` for Vercel, where the normal Turbopack production-mode build passed on 16.4.6. If `npm` is not on this machine's PATH, use `node ../work/package/bin/npm-cli.js run build:windows` from this checkout. No certificate checks, sandbox settings or operating-system protections were disabled.

READY patched preview: https://athlete-gawzwmmyw-the-athlete-lab.vercel.app (`dpl_Ak27TMzqAihiuF72zDyyDYm8vgmd`, target preview). All three program layouts and the homepage program links were inspected at an actual 390px viewport without horizontal overflow, resolving the earlier mobile-check blocker. Phone screenshots include `../outputs/SEO-Mini-Phone-2026-11-18.jpg`, `SEO-Intro-Phone-2026-11-18.jpg` and `Security-Update-Phone-2026-11-18.jpg`.

GitHub access is restored using the existing authenticated CLI. GitHub identifies the account as `theathletelab` with write access to `WRISTER-AI/athlete-lab`; that is the only matching repository returned for this account, so the verified existing origin was retained. Fetch succeeded and confirmed the remote master is an ancestor of the local work. Vercel's Git settings explicitly report that the project is not connected to a repository; this repair does not enable automatic production deployment. Use the existing authenticated manual deployment workflow when the owner requests publication. Google/Bing website verification remains pending publication of the prepared meta tags. The live website has not received these security or SEO changes yet.

The patch and all preceding local commits were pushed successfully to GitHub `master`, verified at `6a945bdf8ce9cdd8c14c898749d05e4c65165e14` using `scripts/Sync-GitHub.ps1`. This supersedes the historical GitHub-sync blockers below. The final built-output checks passed for all five canonical pages, both verification tags, structured data, sitemap and legacy redirect; all five Wix booking destinations again returned HTTP 200 with the intended service titles. The patched preview's review form loads normally; no review or booking was submitted. The production dependency audit is clean, while the documented development-only advisory remains unresolved upstream.

## Search visibility improvements (2026-11-18; preview, not production)

Saved source commit: `aef9829`. Final READY preview: https://athlete-jux353biu-the-athlete-lab.vercel.app (`dpl_71di7cbkk15VDg9YEyxd3s8VxFJ7`, target preview). Start with `/programs/mini-soccer`, `/programs/intro-speed-agility` or `/programs/youth-sports-performance`. No production deployment was made for this work.

Added `/programs/mini-soccer`, `/programs/intro-speed-agility`, and `/programs/youth-sports-performance`. Copy and approved media are in `app/lib/program-pages.ts`; the shared page and responsive styles are in `app/programs/[slug]/`. Prices, schedules, ages and booking destinations still come from the unchanged `app/lib/data.ts`. Mini Soccer and Intro use the existing class videos with local poster images; Youth uses the saved strength-class photograph. The older remote Mini/Intro image URLs returned 403 during verification, so the new pages do not depend on them. Existing homepage media was not changed.

Homepage cards and footer link to the new pages. The footer now identifies City Arena as the class location and removes the obsolete Riverside reference. `app/lib/seo.ts`, `StructuredData.tsx`, `app/sitemap.ts` and `app/robots.ts` supply canonical metadata, social previews, Organization/Service/Breadcrumb structured data and a five-page sitemap. City Arena is described as a rented class location, not an owned storefront. The review form is excluded from indexing and the sitemap. `/soccer` on the main domain redirects permanently to `/#programs`; existing Wix booking redirects remain intact.

Google Search Console and Bing Webmaster Tools sign-ins succeeded. Both URL-prefix properties for `https://www.theathletelab.net/` are **unverified**: their public verification meta tags are prepared in `app/layout.tsx`, but must reach production before verification. After an authorized deployment, verify both properties and submit `https://www.theathletelab.net/sitemap.xml`; then inspect/request indexing of the homepage and three program URLs. Account sign-in is not proof of website verification, indexing or ranking.

Vercel Web Analytics was enabled on the existing project's included Hobby tier. `WebsiteAnalytics.tsx` mounts only when `VERCEL_ENV=production`, strips URL parameters/fragments and excludes API/review-form paths. No customer form content is tracked. It is not live or verified collecting data yet. The current plan does not include custom booking-click events; those remain unconfigured. No paid upgrade or advertising was purchased. Current plan documentation: https://vercel.com/docs/analytics/limits-and-pricing.

Wix change already published: disabled search indexing only for `https://bookings.theathletelab.net/soccer`, whose visible content contains obsolete schedules/prices. Confirmed the public page emits `noindex`; search removal depends on recrawling. The page itself remains accessible and its content was not rewritten. Booking services, registrations, calendars, pricing and history were not changed.

The owner confirmed City Arena is rented class space without permanent Athlete Lab signage. No Google Maps, Bing Places or Apple Maps business listing was created. A truthful eligible location/service-area arrangement must be confirmed before proceeding; do not use the facility as an owned storefront or invent a home address.

Validation: all nine existing tests, full ESLint, TypeScript and local/Vercel production-mode builds passed. Built output checks confirmed five canonical pages, one H1 each, valid JSON-LD, both verification tags, sitemap and the legacy redirect. All five distinct Wix booking destinations returned HTTP 200 with the expected service titles; no booking/payment was submitted. Desktop preview pages and loaded media were inspected. A 390px viewport request did not take effect (actual width stayed 764px); phone visual verification is still pending. The browser blocked a data-URL test harness, so no alternate route around that restriction was used. Direct unauthenticated preview requests reached Vercel sign-in; local HTTP was unreachable in this environment, so those checks are not claimed. Results: `../outputs/SEO-preview-checks-2026-11-18.json`.

Separate maintenance issue: the dependency audit reports vulnerabilities in the existing Next.js 16.2.3 dependency tree, including critical advisories. No forced audit fix or framework upgrade was performed within this SEO work. Review and update dependencies before the next production release. Audit: `../outputs/SEO-dependency-audit-2026-11-18.json`.

Git remote remains `https://github.com/WRISTER-AI/athlete-lab.git`; do not assume a transfer destination without verifying access. Vercel still reports the GitHub connection missing. This work is saved locally and preview-deployed, not verified pushed to GitHub. Existing project: `athlete-lab`, `prj_ZcMFCmpNOW5ZShmXixnQLuJiuos8`, team `team_Wnfukra5nz4jVP1A84SBNx0a`. Before publishing, review the preview, record the current production deployment as the rollback target, verify the correct Git destination, and deploy only to this existing project. A Vercel rollback does not undo the Wix noindex setting; that can be reversed by re-enabling indexing for the one Wix page and publishing.

## Booking-page cleanup and first-visit information (2026-10-21)

Owner approved the recommended cleanup. Published the existing Wix site with these changes:

- Shared footer: Youth Sports Performance now says `Mon–Thu: 5–6pm or 6–7pm`.
- FAQs: current three age groups, all-sports positioning, $25 drop-ins, the $100 shared five-session pack, $140 eight-week Mini Soccer, and owner-confirmed late enrollment at $17.50 per remaining class. Removed the obsolete monthly-membership and adult-training answers.
- First-visit FAQ: City Arena, 708 Washington Street, Pembroke, MA 02359; comfortable athletic clothes, water, and Francis's existing phone number. Address source: https://www.city-arena.com/page/show/6577627-directions. Entrance/field directions for Mini Soccer, footwear, and parent-stay policy still need the owner's answer; no policy was invented.
- Book Today: removed five duplicate freestanding Mini Soccer paragraphs. All service cards, booking buttons, videos, prices and schedules were retained.
- Booking Calendar: changed the secondary text color from dark red (`#C21917`) to white. Primary text was already white. Public calendar labels and service details were visually checked after publication.

The Next.js homepage adds the same verified first-visit information, a Google Maps directions link, and the Wix FAQ link beside each program's booking buttons. Source commit `bb5b1d3195a5bce784134bc284e7f4fb34fb6ec1` was saved locally. Targeted ESLint, all nine existing tests, diff check and the local production build including TypeScript passed. Desktop and 390px phone layouts were inspected without horizontal overflow. Deployment `dpl_EmSM5keM2xuZgmWdh7EF4Zk7GoHs`, https://athlete-nld9kygj5-the-athlete-lab.vercel.app, is READY production with the matching commit and both public domains assigned. Live homepage, Wix FAQs, service list and booking calendar were inspected. Proof: `../outputs/First-Visit-Homepage-Live-2026-10-21.png`, `Booking-FAQ-Cleanup-Live-2026-10-21.png`, and `Booking-Calendar-Contrast-Live-2026-10-21.png`.

Updated the existing Wix **Send clients an email confirmation when they book** app automation. Original app rule was `f732bd7a-985b-4949-9420-9f62ccfad2ac`; Wix's editable customization is `6d423619-dbfa-4c55-bb60-7b7b39f548c1`, email template `0eaede15-0808-4d82-a284-3468989d01a6`. Added one unconditional first-visit text block after the greeting, with water/clothes, the address conditional in wording ("For classes at City Arena"), a reminder to check the booking's location, the FAQ link, and Francis's phone. Existing dynamic booking/payment details, trigger, conditions, calendar attachment and recipient settings were preserved. Wix required sender setup to edit: saved **The Athlete Lab** with reply-to **theathletelab@yahoo.com**, replacing the default no-reply sender for this confirmation. Wix accepted the address without a verification challenge. Desktop/mobile email previews were checked, then Apply and Publish Changes produced **Changes published**. No test email, customer campaign, real booking or payment was sent; post-change inbox delivery has not been tested.

GitHub sync remains blocked by certificate validation (`CERT_NOT_YET_VALID`), reconfirmed by the sync script and a standard validated HTTPS request. No certificate bypass or OS-clock change was made. This work is saved locally and deployed, **not verified as pushed to GitHub**. The existing Vercel Git integration remains disconnected. Frontend rollback target: `dpl_DS2oDvjXuKYEWYQUrBSnUSsFPjnh`, https://athlete-2kc5m8tg7-the-athlete-lab.vercel.app. A frontend rollback does not undo Wix edits. For Wix, use Site History to restore the preceding published version only after checking for subsequent edits; edit the confirmation template separately to remove the new text block if required.

Separate follow-up: the main site's existing locations footer still lists Riverside alongside City Arena, and the Wix booking homepage has older general copy. Those were outside the specific approved edits and were not silently rewritten.

## Mini Soccer Session 2 and late enrollment (2026-10-21)

Owner-authorized next session: ages 3–5, City Arena, 10:30–11:15 AM, $140 for eight weekly classes with no skipped dates. Mondays run November 23, 2026–January 11, 2027; Wednesdays run November 25, 2026–January 13, 2027. The existing $25 Mini Soccer drop-in service is retained.

New Wix courses were created separately so existing registrations and history remain intact:

| Day | Service ID | Public path on bookings.theathletelab.net |
| --- | --- | --- |
| Monday | `d27a0921-d427-4554-ac02-11c5f09cdfeb` | `/service-page/mini-soccer-monday-ages-3-5-session-2` |
| Wednesday | `4968c6ac-9790-4b9c-b886-002e308c34e6` | `/service-page/mini-soccer-wednesday-ages-3-5-session-2` |

Both courses show eight sessions and $140 online checkout; the booking forms were inspected without entering customer details or placing orders. The old September course listings were hidden using the site/app visibility checkbox, not deleted. Their schedules and bookings were retained. Existing Monday/Wednesday contact-label automations were published with both the old and new matching service IDs, preserving the established labels and actions. No test booking, invoice, payment, or customer email was sent.

Late enrollment is by owner-confirmed Wix invoice, at $17.50 times the number of remaining classes on the selected day. Wix's standard fixed-price course checkout does not automatically prorate. Parents are told to text Francis at 617-888-9854 with their preferred day and first class date before paying. The homepage includes an SMS request link; the full schedule and both Wix course descriptions explain the option. A single drop-in remains $25. When handling a real request, confirm dates and capacity, send the invoice only with authorization, and add the participant to the appropriate course once arranged; an invoice alone is not a booking.

The homepage, footer, full schedule, and schedule metadata now advertise the new courses. Other programs, prices, coach content, images, and review features are unchanged. TypeScript, targeted ESLint, all nine existing tests, diff check, and the local production build passed. Desktop and 390px mobile program layouts were inspected. Preview screenshots are in `../outputs/Mini-Soccer-Session-2-Desktop-Preview-2026-10-21.png` and `Mini-Soccer-Session-2-Mobile-Preview-2026-10-21.png`.

The existing drop-in service `6f802ca3-f62a-4933-9765-c6a267875ca8` retains its $25 price and existing registrations. Its City Arena schedule now includes Mondays November 23–January 11 and Wednesdays November 25–January 13 at 10:30 AM for 45 minutes. Public calendar checks confirmed November 23 and 25 each offer a $25 slot at City Arena; existing October/November drop-in dates were also preserved. The older Monday series remains September 21–November 9. The owner subsequently confirmed that all remaining Wednesday drop-ins are at City Arena. Updated the older Wednesday recurrence effective October 21 through its existing November 18 end date, preserving 10:30–11:15 AM, capacity 30, staff, price and bookings. After reloading Wix, the October 21–November 18 recurrence appears under City Arena alongside the separate November 25–January 13 recurrence. The public November 18 slot confirms City Arena, $25, 10:30 AM and 45 minutes. Screenshot: `../outputs/Mini-Soccer-Wednesday-City-Arena-Public-2026-10-21.png`. Notify clients via email remained unchecked; no change-notification email was sent. This location correction was made in Wix and required no website redeployment.

Source commit `427db7b132adcdd21c0a725b4e5e3210a1f90429` was saved locally and deployed through the existing authenticated Vercel CLI. Production deployment `dpl_DS2oDvjXuKYEWYQUrBSnUSsFPjnh`, https://athlete-2kc5m8tg7-the-athlete-lab.vercel.app, is READY with the matching source commit and both `www.theathletelab.net` and `theathletelab.net` assigned. The production build passed. Live homepage and full schedule checks confirm the new dates, booking destinations, $140/$25 prices, and prorated invoice request. The live desktop screenshot is `../outputs/Mini-Soccer-Session-2-Live-Desktop-2026-10-21.png`; the mobile layout was verified on the local preview. A later live mobile viewport override did not take effect, so a separate live phone check is not claimed.

GitHub sync did not complete: GitHub API and Git HTTPS certificate verification both reported that the certificate was not yet valid (`CERT_NOT_YET_VALID`). Certificate checks were not disabled. The source and this verification record are committed locally; do not claim they are pushed until a later verified sync succeeds. The existing Vercel project remains `prj_ZcMFCmpNOW5ZShmXixnQLuJiuos8` in team `team_Wnfukra5nz4jVP1A84SBNx0a`; Git integration was still disconnected (`link: null`) when checked. Previous production for rollback: `dpl_7AdxGeg95f5oiSHL4b8uWbP3mFXo`, https://athlete-oeezs7y6w-the-athlete-lab.vercel.app. A frontend rollback does not undo Wix changes; preserve any new customer bookings before changing service visibility or schedules.

## Spaces all-sports messaging (2026-10-17)

Updated the existing Spaces by Wix app on site `9cc93184-95fb-492d-9187-1d4ce30db037`. The first Home content box is now **Training for every sport**, with **Speed. Strength. Agility. For every sport.**, examples spanning basketball, football, hockey, lacrosse, baseball, softball and soccer, the ages for Intro to Speed & Agility (5–8) and Youth Sports Performance (9–18), and Francis Mulkern's Merrimack College experience. It identifies Mini Soccer as a separate introduction for ages 3–5. Publish was clicked and the complete title/body persisted after reloading the editor. The app's Services screen still lists the existing program categories and booking cards. The physical Spaces phone app has not been inspected. Screenshot: `../outputs/Spaces-All-Sports-Home-2026-10-17.png`.

The shared Wix short business description was saved as: "Speed, strength and agility for every sport, led by a former college athlete. Training for ages 5–18, plus Mini Soccer for ages 3–5." It also appears in the app's Contact section. Its previous value was: "Structured, coach-led performance training for youth athletes and adults. Built for speed, strength, agility, and confidence."

Saved the following existing Wix Booking service text, with explicit Save success messages:

- **Sports Performance Training Drop In** (`c3e50817-42b2-4b1b-8b66-100890558451`): tagline **Ages 9–18 | All sports | Speed, strength, agility & conditioning**. The new description explains the athletic foundation across sports, structured speed/strength/agility/conditioning sessions, and Francis's collegiate preparation and discipline. It ends "All sports welcome. Each booking is for one class." Previous tagline: "Ages 9 & Older"; previous description was empty.
- **Intro To Speed & Agility** (`e5ad4019-9b43-45ed-bfb8-34de8e9e3c73`): tagline **Ages 5–8 | All sports | Movement, coordination & confidence**. The description adds an all-sports introduction and age-appropriate collegiate coaching context around the original paragraph: "Fun and energetic environment with focus on building fundamentals, learning correct running mechanics, body control and coordination." Previous tagline: "Ages 5-8"; that paragraph was the entire previous description.

These service descriptions are shared by Wix booking surfaces, including Spaces. Service names/IDs, prices, schedules, locations, capacities, booking settings and Mini Soccer services were not changed. No customer message or push notification was sent, and no Next.js source change or Vercel deployment was needed. To roll back, remove only the new Home content box and publish, restore the previous business description, and restore each service's previous tagline/description above. A website rollback does not undo Wix content.

The existing **Write a review** button is present after the app editor reload, resolving the earlier persistence uncertainty below. The separate **Bring a friend to class for free** app banner still says October 12–18, 2026 and was left unchanged; it has no configured automatic expiry.

## All-sports messaging (published, 2026-10-17)

The hero now says "Speed. Strength. Agility. For every sport." and names basketball, football, hockey, lacrosse, baseball, softball and soccer. The owner clarified that his primary selling point is firsthand collegiate playing experience and understanding the demands, discipline and sacrifices of reaching and succeeding at that level. The coach section now leads with "Train with someone who's been where you want to go." Its biography names Merrimack College and connects that experience to athletes' goals, preparation and training habits, while keeping age-appropriate training for every sport explicit. Existing Merrimack/Boston Bolts credentials appear beneath the class photos under Experience behind the coaching. To clarify that the training serves all sports, this background now includes "Different sports. Same athletic foundation," an explanation of speed, strength, agility and conditioning across court, field and ice, and an explicit sports list. A Find your program button uses the existing section-navigation handler. Original class photos, programs, prices, schedules, booking links and approved reviews are unchanged. No new testimonials, guarantees, competitor claims or credentials were added.

Approved preview: https://athlete-71woemtdv-the-athlete-lab.vercel.app/#coaches (`dpl_YPa1jwNpm75xVj3QPR6DPv9g399w`, READY). Local TypeScript, targeted ESLint, all nine tests, diff check and the Vercel production-mode preview build passed. Coach layouts were inspected at 1440px and 390px; all three coach photos loaded with no horizontal overflow. Screenshots: `../outputs/Coach-College-All-Sports-Preview-2026-10-17.png` and `Coach-College-All-Sports-Mobile-2026-10-17.png`. The hero was checked at both sizes on the initial preview, https://athlete-78r1f1c37-the-athlete-lab.vercel.app.

The owner explicitly requested publication on October 17. Source commit `6b4167bfa78356fac2dab2abcd8b5cfe0d4eb126` was pushed and verified on GitHub master. The existing Vercel project's Git integration remains disconnected (`link: null`), so publication used its authenticated CLI. The production build passed. Deployment `dpl_7AdxGeg95f5oiSHL4b8uWbP3mFXo`, https://athlete-oeezs7y6w-the-athlete-lab.vercel.app, is READY with target production, the matching source commit, and both www.theathletelab.net and theathletelab.net assigned.

The public homepage displays the approved hero and coaching copy. Live desktop and 390px phone layouts were inspected; all three coach photos loaded with no horizontal overflow. Find your program navigated to the program section with the correct header offset. Existing approved reviews loaded. Homepage, apex redirect and full schedule returned HTTP 200; the separate 5 PM and 6 PM class times remain. Live screenshots: `../outputs/Coach-College-All-Sports-Live-2026-10-17.png` and `Coach-College-All-Sports-Live-Mobile-2026-10-17.png`. Rollback target: `dpl_Ex8z4KdtnxsPXf6PAo3YebEgARXg`, https://athlete-fvj0yqys0-the-athlete-lab.vercel.app. No Wix, booking, domain or billing settings were changed.

## Bring-a-friend website banner removed (published, 2026-10-17)

At the owner's request, removed the `LocationNotice` import and rendering from the homepage and full schedule page. The old banner component and its styles remain unused; no active promotion is displayed. This removal applies to the Next.js website; Wix/Spaces content was not changed.

Targeted ESLint, all nine tests, diff check, and the production build including TypeScript passed. Source commit `cd08226` was pushed and verified on GitHub master. Production deployment `dpl_Ex8z4KdtnxsPXf6PAo3YebEgARXg`, https://athlete-fvj0yqys0-the-athlete-lab.vercel.app, is READY and assigned to www.theathletelab.net. Live homepage and `/schedule` contain neither the promotion text nor its banner element. Desktop homepage and phone layouts were inspected; no phone overflow was present. All three program cards and separate performance class times remain. Screenshot: `../outputs/Bring-Friend-Banner-Removed-2026-10-17.png`. Rollback target: `dpl_94k7eJpm711UR7iR72Bi9cJCE6nn`, https://athlete-mthmagm43-the-athlete-lab.vercel.app.

## Separate performance class times (published, 2026-10-17)

The owner clarified that Youth Sports Performance offers separate 5 PM and 6 PM classes, not one two-hour class. `app/lib/data.ts` now has distinct Monday-Thursday entries for 5:00-6:00 PM and 6:00-7:00 PM. The homepage card says "Choose a class" and lists both times. Its full details, homepage schedule, `/schedule` (two entries per weekday), and footer now reflect that distinction. Duplicate weekday labels are suppressed on the program card. Prices, booking links and Wix settings are unchanged. The existing schedule regression checks were updated to require both classes and reject the combined 5:00-7:00 PM label.

TypeScript, targeted ESLint, all nine tests, diff check, and the Vercel production build passed. Source commit `0d38109` was pushed and verified on GitHub master. Production deployment `dpl_94k7eJpm711UR7iR72Bi9cJCE6nn`, https://athlete-mthmagm43-the-athlete-lab.vercel.app, is READY. The live homepage was inspected on desktop and phone; both times and the corrected footer are present, with no horizontal overflow. The live full schedule shows both one-hour classes on every Monday-Thursday and no combined two-hour label. Screenshot: `../outputs/Performance-Class-Times-Live-2026-10-17.png`. Rollback target: `dpl_9w3Z14xbeY6szSh5NpdsZsLhb2pg`, https://athlete-7g845jyce-the-athlete-lab.vercel.app.

## All three programs visible (published, 2026-10-17)

The owner approved publishing the three-card program layout. `app/components/AthleteLab.tsx` now shows Youth Sports Performance, Intro to Speed & Agility, and Mini Soccer together instead of tabs. The first two carry an "All sports" label. `app/components/Programs.module.css` places the cards side by side on desktop and stacks them on phones. Each card keeps the existing age range, video, price, schedule and booking links; full descriptions and schedules expand independently. Youth Sports Performance uses the existing strength-class photograph as its video poster. Program data and Wix settings are unchanged.

TypeScript, targeted ESLint, diff check, all nine existing tests, and the Vercel production-mode preview build passed. Desktop (1440px), tablet (820px), and phone (390px) were inspected, with all three videos loaded and no card/page horizontal overflow. The Mini Soccer detail panel retained both course date ranges. Final READY preview: https://athlete-1qspqx25f-the-athlete-lab.vercel.app/#programs (`dpl_9pWte9MQrP4oDPQB2qKMuPytVFkv`). Screenshots are saved outside Git in `../outputs/Three-Programs-Desktop-2026-10-17.png` and `Three-Programs-Mobile-2026-10-17.png`. The existing local Windows SWC build limitation remains; Vercel's production-mode build succeeded.

Source commit `3217828` was pushed and verified on GitHub master. The existing Vercel project still has no Git integration (`link: null`), so publication used the authenticated CLI. Production deployment `dpl_9w3Z14xbeY6szSh5NpdsZsLhb2pg` is READY at https://athlete-7g845jyce-the-athlete-lab.vercel.app, with both www.theathletelab.net and theathletelab.net assigned and the matching Git commit recorded. Live desktop and phone views show all three cards; videos loaded and there was no phone overflow. Homepage, apex redirect, schedule, review form, the new video poster, and all five distinct booking destinations returned HTTP 200 with the expected page titles. No booking or payment was submitted. Live screenshots: `../outputs/Three-Programs-Live-2026-10-17.png` and `Three-Programs-Live-Mobile-2026-10-17.png`. Rollback target: `dpl_12icBTaBH2Ave5MGZWEY6FzDRu8a`, https://athlete-2tuljamqi-the-athlete-lab.vercel.app.

## Coach class photographs (published, 2026-10-09)

Replaced the cliff portrait and two old soccer photographs in the coach section with three existing class photos from this site's Wix media library. Original files are copied into `public/coach/`: `francis-class-instruction.png` (Wix `speed 2.png`, media ID `5abe16_d680d666893c4c699744163186e23a4c~mv2.png`), `francis-class-speed-drills.jpg` (`speed pic_edited_edited.jpg`, `22615e_ad24193aa85d4bce94259a20b812361a~mv2.jpg`), and `francis-class-strength.png` (`speed 5.png`, `5abe16_b6d1667bde504514986119da84b5e9b0~mv2.png`). No generated imagery or edits to the originals. The source Wix library and older local photos are retained.

`app/lib/data.ts` selects the images and descriptive alt text. `Coaches` in `app/components/AthleteLab.tsx` uses a wide main photo with two supporting photos, stacked on phones. Fixed aspect ratios preserve layout while native lazy loading defers downloads. The existing direct-image rendering pattern is retained; the preview browser blocked the optional Next.js image-optimization endpoint. Coach biography, programs, schedules, prices, bookings and reviews are unchanged.

TypeScript, targeted ESLint, all nine existing tests and the Vercel production-mode build passed. All three photographs loaded on the desktop and 390px phone preview without horizontal overflow. READY preview: https://athlete-ev5cbooi5-the-athlete-lab.vercel.app/#coaches (`dpl_HMrQ9Per4HBRKwtWu7cQXMhwwUsL`). Desktop and phone screenshots are saved outside Git in `../outputs/Coach-Class-Photos-Desktop-2026-10-09.png` and `Coach-Class-Photos-Mobile-2026-10-09.png`.

The owner approved publishing. Source commit `4ac4788` was saved and verified on GitHub master. Promotion built READY production deployment `dpl_12icBTaBH2Ave5MGZWEY6FzDRu8a`, https://athlete-2tuljamqi-the-athlete-lab.vercel.app, assigned to both existing public domains. The live coach section displays all three new images, and the cliff portrait is absent. All homepage images loaded; homepage, apex domain, schedule, review form and bookings homepage returned HTTP 200. Live screenshot: `../outputs/Coach-Class-Photos-Live-2026-10-09.png`. Rollback target: `dpl_3WJEZrNh8G6fQnTwnYSZwdNg4XFG`, https://athlete-ldy90puuh-the-athlete-lab.vercel.app. No Wix, domain or booking settings were changed.

## New-review notifications in Wix (2026-10-09)

Wix automation **Website reviews — notify Francis** (`a1e69c8d-87fa-4c14-81c1-4f3a4fab6102`) is ACTIVE. Its Wix CMS **Item added** trigger is limited to **Website Reviews — approval inbox** (`WebsiteReviews`). It sends a **Custom notification** push to the **Owner** collaborator role only, using Wix mobile apps and the dashboard site feed. It does not notify customers or other collaborator roles, and does not approve or publish reviews.

Alert title: **New website review**. Message: "A new review is waiting. Open Wix CMS > Website Reviews — approval inbox to read it and choose whether to publish it." Phone delivery requires the owner's Wix app and device notification permissions to allow notifications; physical phone receipt has not been verified.

Verified with a submission through the live `/write-review` form. The form confirmed receipt, and Wix run `dee8bd1a-2566-44d7-a5d4-8870186ac5fa` ended successfully with both the item-added trigger and push-notification action checked. The new-review alert was also visibly received in the owner's Wix notification bell feed. A third private test entry, **SETUP TEST — notification**, remains unapproved; the public review feed remains empty. This Wix-only setup required no website source change or deployment. Manage or disable it through Wix Automations. Proof: `../outputs/Wix-Review-Notification-Run-2026-10-09.png`.

## Website review form and Wix approval inbox (2026-10-09)

This workflow supersedes the historical Yahoo/mailto review instructions below. Visitors use `/write-review`, linked from the homepage Testimonials section. They enter their own display name, program and review, and confirm publication permission. No email application or visitor account is required. Keep the public section minimal; do not add wording about vetting or the private approval process.

Francis manages submissions in [Wix CMS: Website Reviews — approval inbox](https://manage.wix.com/dashboard/9cc93184-95fb-492d-9187-1d4ce30db037/wix-cms/data/WebsiteReviews). Open an item, read the review and permission, check **Approved for website**, then **Save** to publish it. Uncheck that field and save to remove it. Changes appear on the next homepage load; no Git commit or deployment is needed. Leave unwanted reviews unchecked. Do not approve the clearly marked SETUP TEST entries. Do not invent reviews or approve real customer submissions on the owner's behalf.

The private collection ID is `WebsiteReviews` on the existing Wix site `9cc93184-95fb-492d-9187-1d4ce30db037`. Read, insert, update and remove permissions are ADMIN only. The website server inserts reviews with `approved: false` regardless of submitted fields. Its public endpoint returns only approved, consented reviews with an allowlist of public fields. Names, programs and quotes are validated; private records and credentials never go into Git or browser bundles.

The owner explicitly authorized a dedicated Wix key named **Athlete Lab website reviews**, scoped to this site and Wix Data (plus Wix's required basic site-list permission). It is stored as the secret `WIX_REVIEWS_API_KEY` in the existing Vercel project's Production and Preview environments. The temporary transfer file and clipboard contents were cleared. Never print the key or add it to a `NEXT_PUBLIC_` variable. The key has no bookings, payments or contacts permissions. Local previews without the key show a disabled form; use the protected Vercel preview for connected tests.

Relevant files: `app/write-review/page.tsx`, `ReviewForm.tsx`, `ReviewForm.module.css`; `app/api/reviews/route.ts`; `app/lib/review-store.ts` and `testimonials.ts`; `app/components/Testimonials.tsx`. The endpoint uses same-origin validation, bounded request bodies, a signed expiring form token, a honeypot and an atomic per-IP/per-hour insertion limit. Only a keyed hash is stored, not the raw IP. Rotating IPs can bypass a network limit; this is basic abuse protection, not a CAPTCHA. Static approved-testimonial fallback remains empty.

Verification: all nine tests, TypeScript, targeted ESLint and the production-mode Vercel preview build passed. Connected preview `dpl_2XqNQjz797dA3FZs5mB9kGM3KQRu` successfully saved a website submission. The pending sample was absent from the homepage, appeared after checking approval in Wix, and disappeared after unchecking approval. Two clearly marked setup entries remain private; neither is a customer review. Wix rejected a repeated insert ID with HTTP 409, confirming the atomic duplicate protection. Desktop and phone form layouts were inspected. The local Windows SWC build limitation recorded below remains; Vercel's production-mode build succeeded.

Source commit `ed95b9c` was pushed to GitHub master and the remote HEAD was verified. Vercel promotion created READY production deployment `dpl_3WJEZrNh8G6fQnTwnYSZwdNg4XFG`, https://athlete-ldy90puuh-the-athlete-lab.vercel.app, with both existing public domains attached. The live form and JSON review feed returned HTTP 200; the feed correctly returned no unapproved reviews. The live submission test reached Wix and correctly hit the hourly duplicate limit from the test network. New-item insertion, approval and removal were verified on the connected preview before promotion. Homepage, root domain, schedule and bookings returned 200; all eight homepage images loaded. Screenshots are in `../outputs/Review-Form-Live-Desktop-2026-10-09.png`, `Review-Form-Live-Mobile-2026-10-09.png`, and `Wix-Website-Reviews-Inbox-2026-10-09.png`.

Rollback target: `dpl_5di1aSdfr2Keh9jCDZ9BtC1PQG1S` (https://athlete-aoys2aknh-the-athlete-lab.vercel.app). Promote this existing deployment if a rollback is requested, wait for READY and verify the public domain. Preserve the CMS collection and submissions.

## Spaces by Wix updates (2026-10-09)

Published the owner's **Bring a friend to class for free** promotion for **October 12–18, 2026**, covering Mini Soccer, Intro to Speed & Agility and Youth Sports Performance, on the existing Spaces app Home screen. The banner opens Services. Publication was verified by reloading the app editor. A **Write a review** link to `https://www.theathletelab.net/write-review` was added directly below the promotion; Publish was clicked after the form became live. Final persistence verification for that link is pending because Wix's app editor is loading blank after refresh. Do not recreate or duplicate the link before inspecting the existing saved content. No push notification or email was sent. Unlike the website banner, the Spaces banner has no automatic expiry configured; remove it after October 18. The actual phone app has not been inspected in this workspace.

## Bring a friend promotion published (2026-10-09)

At the owner's request, the Riverside relocation banner was replaced on both the homepage and `/schedule` with "Bring a friend to class for free" for October 12-18, 2026. It applies to Mini Soccer, Intro to Speed & Agility, and Youth Sports Performance. `app/components/LocationNotice.tsx` remains the shared banner component; the existing filename is retained. It hides after midnight starting October 19 in America/New_York using the existing client-clock/one-minute refresh behavior.

Source commit `54136f5` was saved to GitHub master and verified. Preview `dpl_CG4KMeotAnFKTkVvoiV8ueTVKo23` passed a Vercel build, TypeScript, targeted ESLint, diff check, and all five existing tests. Desktop and phone previews were inspected on both pages. Promotion created READY production deployment `dpl_5di1aSdfr2Keh9jCDZ9BtC1PQG1S`, https://athlete-aoys2aknh-the-athlete-lab.vercel.app, serving the existing public domains. Previous production for rollback is `dpl_GNK1JhK1RZseTocFfKPwh4u3zxxS`, https://athlete-nk1a1mtsd-the-athlete-lab.vercel.app.

The live homepage and schedule show the new offer and no longer show the temporary relocation notice. The footer's normal Riverside location reference is intentionally retained. This change advertises the offer; no Wix coupon, booking configuration, pricing, schedule, DNS, or billing settings were changed. Verification records and screenshots are saved outside Git in outputs/Bring-Friend-Live-Verification-2026-10-09.json, outputs/Bring-Friend-Live-Desktop-2026-10-09.png, and outputs/Bring-Friend-Live-Mobile-2026-10-09.png.

## GitHub connection and future sync (2026-10-09)

The owner authorized the official GitHub CLI connection as `theathletelab`. GitHub's authenticated repository API confirms that this account has **push** access to https://github.com/WRISTER-AI/athlete-lab, whose default branch is `master`. It does not have repository admin access. The URL https://github.com/theathletelab/athlete-lab returns 404 for this signed-in account. Keep the verified existing remote; do not infer a completed GitHub ownership transfer or change the remote to an unverified address. The Vercel project remains athlete-lab in the-athlete-lab.

The workspace has GitHub CLI 2.102.0 under `../work/github-cli/2.102.0/bin/gh.exe`, downloaded from the official GitHub CLI release and checked against its SHA-256 digest. Authentication uses `GH_CONFIG_DIR` pointing to `../work/github-auth`, outside this repository. Windows Credential Manager remains inaccessible here, so GitHub CLI used its file-storage fallback. Never print, commit, upload, or copy that authentication directory into deployment artifacts.

For future approved website changes: edit the existing project files, run relevant checks, preview visual changes, and commit the intended files. Then run `./scripts/Sync-GitHub.ps1` from PowerShell. Use `-DryRun` to test access without updating GitHub. The script verifies the remote and write permission, refuses uncommitted or diverging work, never force-pushes, and confirms that remote `master` equals local HEAD. It reads authentication through GitHub CLI and supplies it only in the process environment; it does not embed credentials in the script, Git remote, or command arguments. Custom `-GitHubCli` and `-AuthDirectory` paths support another workspace.

Sync is a deliberate maintenance step, not a background watcher. Continue to publish through the existing Vercel project when the owner asks, then verify the public website. This setup does not create a replacement repository or Vercel project, change deployment settings, or authorize outgoing messages. Keep private customer records and email exports in the workspace outputs folder, outside this public repository.

An additional offline code/history backup was verified at `../outputs/Athlete-Lab-Source-2026-10-09.bundle`. It is a Git bundle rather than a replacement website source file. Historical entries below that describe GitHub as disconnected record the earlier state.

Sync verified: the initial successful push saved all eight previously unpushed website/documentation commits plus sync tooling as `015588b`; the next successful push saved the banner replacement as `54136f5`. The documented command was tested with both `-DryRun` and a real push, and GitHub master matched local HEAD after each real push. No website rebuild is needed for documentation-only commits.

## Reviews and testimonials published (2026-10-09)

Published after the owner's explicit "yes publish it" approval. Vercel promoted the approved preview `dpl_JCc7NpqWbxEvCyQLjKpcn7ky7zMJ` by creating production deployment `dpl_GNK1JhK1RZseTocFfKPwh4u3zxxS`, now READY at https://athlete-nk1a1mtsd-the-athlete-lab.vercel.app and serving https://www.theathletelab.net/#reviews. Both theathletelab.net and www.theathletelab.net are confirmed aliases on the existing athlete-lab project. The approved version includes the copy cleanup described below. Source is saved in local commit `43f0cb1`.

Rollback: previous production is `dpl_WvyADXWYa2dz6zpkQV5MfKi3fPXt`, https://athlete-9222p29z9-the-athlete-lab.vercel.app. Promote that deployment through the existing project if rollback is requested. Vercel may create a new production deployment when promoting; wait for READY and verify the public domain.

Public verification: homepage, root-domain redirect, schedule, and bookings homepage returned HTTP 200; Reviews navigation and the Write a review mailto destination were verified on the live site. The section shows only its heading and link until genuine quotes are approved. All eight homepage images loaded. Live screenshots are in outputs/Website-Reviews-Live-Desktop-2026-10-09.png and outputs/Website-Reviews-Live-Mobile-2026-10-09.png. No email, booking, or payment was submitted.

GitHub sync was retried before publishing. Fetch succeeded and remote master is `dcb8d84`, an ancestor of local master. Push failed because Windows could not run Git Credential Manager (NtCreateDirectoryObject access denied); no force push was attempted. Production publishing succeeded independently through the existing Vercel CLI connection. Preserve local commits until GitHub authentication is repaired.

The homepage now has a Reviews navigation link and a reviews section after the coach section. `app/components/Testimonials.tsx` and `Testimonials.module.css` provide the layout. `app/lib/testimonials.ts` contains the review email draft and the public approved-testimonial list, which is intentionally empty until genuine reviews are approved.

The owner requested a minimal public section: a Testimonials heading, approved quotes when available, and a Write a review link. Do not restore the invitation panel, explanatory paragraphs, or wording about vetting/approval. The link opens the visitor's email app with a draft addressed to theathletelab@yahoo.com, subject "The Athlete Lab — review". The visitor must send it; the website does not automatically submit or store reviews. The draft asks for publication permission without describing moderation. Delivery has not been tested by sending a message. The Yahoo approval workflow remains in place privately.

Approval process:
1. Francis reads submissions in Yahoo and checks the author's permission to publish.
2. Francis tells the assistant which exact quote, display name (prefer first name and last initial), and program to post. Confirm permission when missing; do not invent or silently rewrite reviews.
3. Add only those public fields, a stable ID, and `approvedForPublication: true` to `approvedTestimonials`. Pending submissions, email addresses, and approval records stay out of the repository because its code is public.
4. Show a preview and publish only when requested. Removing an approved entry and redeploying removes it from the website. No incoming email publishes automatically.

TypeScript, targeted ESLint, diff check, all five existing tests, and Vercel's production-mode preview build passed. Desktop (1440px), tablet (820px), and phone (390px) layouts were inspected. The mobile Reviews navigation and encoded email draft were verified; all eight homepage images loaded and booking links retained their existing Wix destinations. Local build remains blocked by the existing Windows SWC folder-access error. Screenshots are saved outside the repository in outputs/Website-Reviews-Desktop-2026-10-09.png, outputs/Website-Reviews-Mobile-2026-10-09.png, and outputs/Website-Reviews-Mobile-Email-2026-10-09.png.

No messages were sent and no Wix, pricing, schedule, booking, DNS, or billing settings changed. GitHub synchronization remains unresolved as documented below; preserve local commits.

The simplified revision passed TypeScript, targeted ESLint, diff check, and the Vercel preview build. Desktop and 390px phone layouts were checked again, including the email destination and removal of moderation wording. Updated screenshots: outputs/Website-Reviews-Simple-Desktop-2026-10-09.png and outputs/Website-Reviews-Simple-Mobile-2026-10-09.png. The preceding screenshot names document the original design, now superseded.

## Copy consistency cleanup (prepared 2026-10-05, published 2026-10-09)

These copy changes are now live as part of the approved October 9 release above. Original preview deployment `dpl_FXkGgitVcqwox6cn5isxef6qUPgt` remains at https://athlete-g3ab3roai-the-athlete-lab.vercel.app. The homepage and its metadata now show ages 3-18. Mini Soccer booking buttons no longer describe September start dates as upcoming; the full course date ranges remain in the schedules. Footer text uses the full Intro to Speed & Agility name and labels the Mini Soccer fall date range. The schedule metadata now includes both Monday and Wednesday Mini Soccer. Homepage metadata describes classes in Pembroke serving the South Shore rather than claiming a current Hanover class location.

Vercel's production-mode preview build, TypeScript, targeted ESLint, diff check, and all five existing tests passed. Desktop and 390px mobile previews were inspected; updated links retained their Wix destinations, all eight homepage images loaded, and homepage/schedule had no horizontal overflow. Local development remains blocked by the existing Windows SWC folder-access error. Screenshots are saved outside the repository in outputs/Website-Copy-Cleanup-Desktop-2026-10-05.png and outputs/Website-Copy-Cleanup-Mobile-2026-10-05.png.

Current live deployment and rollback details are in the October 9 section above. GitHub synchronization is still unresolved; preserve local commits. Prices, program schedules, booking destinations, Wix records, and the temporary location notice were not changed.

## Booking and email fixes published (2026-10-05)

Source commit `2ffe3a6` adds temporary 307 redirects in `next.config.ts` for `/book-now`, `/booking-calendar/:path*`, `/service-page/:path*`, `/booking-form/:path*`, and `/pricing-plans/:path*` to the same paths on https://bookings.theathletelab.net. Query parameters are retained. This repairs Wix-generated links using the main website domain.

Production deployment `dpl_WvyADXWYa2dz6zpkQV5MfKi3fPXt` built successfully and was promoted to the existing public website after staging verification. Immutable URL: https://athlete-9222p29z9-the-athlete-lab.vercel.app. Previous production for rollback: `dpl_3A1cZshwavd3xhwFkkgDkmqytBA7`, https://athlete-5une6ysty-the-athlete-lab.vercel.app. Roll back through the existing Vercel project or promote that previous deployment using the existing CLI authentication.

All five program destinations, book-now, and pricing plans returned 200 after redirects; booking-calendar and booking-form query preservation passed. Homepage and schedule returned 200. The real Intro booking button reached its Wix calendar. No bookings or payments were submitted. TypeScript, ESLint, and five existing tests passed. The local production build was blocked by Windows SWC folder-access errors; the Vercel production build passed.

Separately, the existing Wix footer email link was corrected from theathletelab@yahoo.co to theathletelab@yahoo.com and published. The Website Inquiry subject was preserved and the public mailto destination was verified. No domain, DNS, billing, price, or booking-history changes were made.

GitHub push remains unresolved due to local credential-manager failure. The current verified remote and public repository API still identify WRISTER-AI/athlete-lab; do not replace this checkout with the older remote branch. The code is committed locally and live via the existing Vercel CLI connection. Verification records are saved outside the repository in outputs/Booking-Link-Verification-2026-10-05.json and outputs/Wix-Email-Link-Fixed-2026-10-05.png.

## Temporary location notice published (2026-10-03)

Owner-requested top-of-website notice is LIVE. Source commit `3a73b92` adds a shared `LocationNotice` to the homepage immediately below its navigation and to `/schedule` below its top bar. It announces that Mini Soccer and Intro to Speed & Agility move to Riverside Sports Complex, 38 Riverside Drive, Pembroke, for October 5–11, 2026, due to the City Arena consignment sale. Days and times stay the same, including drop-ins. All Youth Sports Performance classes remain at City Arena in the gym.

The component stops displaying after `2026-10-12T00:00:00-04:00` using the visitor's clock; open pages refresh visibility every minute. Statically generated HTML includes the notice, and React hides it after hydration when expired. No prices, standard schedule entries, or booking links changed.

Vercel deployment `dpl_3A1cZshwavd3xhwFkkgDkmqytBA7` returned READY and was aliased to https://www.theathletelab.net. Immutable deployment URL: https://athlete-5une6ysty-the-athlete-lab.vercel.app. Previous production for rollback: `dpl_GBFmqzu7tEKwt7e77yr5ruHCgQSt`. Public homepage and schedule notice were verified through the browser after deployment. Desktop and mobile previews showed readable text and no horizontal overflow. Production build, TypeScript, ESLint, diff check, and all five existing tests passed. Initial font fetch failed before network access was granted; rerun succeeded.

Publishing used the existing Vercel project and existing CLI authentication. No DNS, billing, or Wix site content changed. The public homepage is this Next.js/Vercel site; Wix is used for the bookings subdomain. Separate Wix booking changes were already made earlier in the owner's finance/business task for the five affected drop-in occurrences. GitHub source sync remains pending as previously documented; the source commit is preserved locally. Do not overwrite this checkout with the older GitHub branch.

## Latest section-order deployment (2026-09-11)

Owner-approved commit `3c6fc28` is LIVE: homepage order is Hero, Programs, How We Train, Coach, Schedule. Published to the existing Vercel project as `dpl_GBFmqzu7tEKwt7e77yr5ruHCgQSt`, https://athlete-9cn1jgbqd-the-athlete-lab.vercel.app, aliased to https://www.theathletelab.net. Local production build, TypeScript, targeted ESLint, and all five existing tests passed. Vercel returned READY. Direct public HTTP checks returned 200 for homepage and schedule and verified Programs before training benefits before Coach, with both fall Mini Soccer booking links retained. A fresh visual browser check remains unverified because the browser has been timing out.

GitHub push was attempted again and failed; source sync remains unresolved. Previous production deployment for rollback is `dpl_Fpm4ycxE3KddM1thxaG87NQ1qHeW`. No Wix, domain, or billing settings were changed for this deployment.

## Latest published update (2026-09-11)

Owner-approved Mini Soccer update is LIVE. Local commit `30517ec` adds Monday September 21–November 9 and Wednesday September 23–November 11, 2026, 10:30–11:15 AM at City Arena, Pembroke ($140 per eight-week course). Links use Wix `/service-page/mini-soccer-monday-ages-3-5` and `/service-page/mini-soccer-wednesday-ages-3-5`; courses use service pages rather than the drop-in calendar route. The existing drop-in link is preserved.

Vercel CLI authenticated as `mulkernf-5877`, verified the existing project/team, and successfully deployed production `dpl_Fpm4ycxE3KddM1thxaG87NQ1qHeW`: https://athlete-miqvkxcfi-the-athlete-lab.vercel.app, aliased to https://www.theathletelab.net. Public homepage and schedule show the new dates and correct Wix links; all eight homepage images loaded. Build, TypeScript, lint, and five tests passed. Wix services were read, not modified.

GitHub sync remains pending: the push did not complete and remote `master` still resolved to `d674493b4bd1620195be7f8275f81b3455a6a3e4` after publishing. Preserve the local commit and do not replace it with remote files. Vercel Git integration remains disconnected. CLI publishing works independently, but the source repository must be synced when GitHub authentication is resolved. The earlier setup notes below are historical where superseded by this section.

For this workspace the installed CLI is `node ..\work\deploy-tools\node_modules\vercel\dist\index.js`; append `--global-config ..\work\vercel-auth --scope the-athlete-lab`. Its authentication directory stays outside the repository; never copy it into Git or deployment uploads. The CLI's update-check worker can report a local cache permission error; the production command nevertheless returned READY and was verified publicly.

Prior known good production for rollback: `6fTAStBTZeAxaAD64h1XBqxAGAW9`.

## Existing website and accounts

- Repository confirmed by the owner: https://github.com/WRISTER-AI/athlete-lab (origin fetch/push: same URL with `.git`). Default checkout: `master`.
- Local checkout: `C:\Users\francis\Documents\Codex\2026-09-11\you-are-helping-me-maintain-the\athlete-lab`.
- Existing Vercel project: https://vercel.com/the-athlete-lab/athlete-lab
- Vercel project ID: `prj_ZcMFCmpNOW5ZShmXixnQLuJiuos8`; team ID: `team_Wnfukra5nz4jVP1A84SBNx0a` (the athlete lab).
- `.vercel/project.json` contains these verified IDs and is ignored by Git. This local association is not proof of CLI authentication or deployment success.
- Homepage: https://www.theathletelab.net; schedule: https://www.theathletelab.net/schedule.
- Bookings: https://bookings.theathletelab.net; Wix site ID: `9cc93184-95fb-492d-9187-1d4ce30db037`.

## Current verification (2026-09-11)

Cloned `master` at `d674493` with no uncommitted work. Dependencies installed from `package-lock.json`; Next.js 16.2.3, Node.js 24.19.0. Production build and TypeScript passed, ESLint passed, and all five existing schedule/coach tests passed. No application code, content, or lockfile changes were made during setup.

Local desktop homepage and mobile homepage/schedule inspected (390px mobile viewport); all eight homepage images loaded and no horizontal mobile overflow was observed. Public and local homepage/schedule returned HTTP 200 with matching headings and booking-link sets. All five booking URLs returned HTTP 200 with the intended service titles; no bookings or payments were made. A live browser navigation had a connection reset, so a complete side-by-side visual comparison and interactive Wix availability check remain unverified. Wix dashboard access to the specified site was verified earlier in setup. Its unrelated Google Search Console reconnection notice was left unchanged.

GitHub browser access is signed in as `theathletelab`. The repository is currently listed under `WRISTER-AI`; GitHub denies this account access to repository options, and lists no organization memberships. Repository ownership/admin access and authenticated command-line push access remain unresolved. Do not represent the transfer or publishing access as verified.

Vercel dashboard access is verified. Framework: Next.js; root directory empty (repository root); command/output overrides off; Node.js 24.x. No project production environment variables or marketplace integrations were listed. Application source has no `process.env` or backend fetch requirements; Wix supplies public assets and booking destinations separately. Do not copy Wix credentials into this app.

Vercel Git is disconnected and requests installation of its GitHub application. `master` is the intended production branch, but current production branch tracking cannot be verified until Git is connected. Both apex and www domains showed Valid Configuration; apex redirects to www with 307. The bookings subdomain is not listed on this Vercel project; preserve its separate Wix configuration.

Existing production deployment: `6fTAStBTZeAxaAD64h1XBqxAGAW9`, shown Ready, created via Vercel CLI. No deployment was performed during this setup.

## Files and editing rules

Read `AGENTS.md` and the relevant installed documentation in `node_modules/next/dist/docs/` before writing code. `CLAUDE.md` refers to the same rules.

- `app/lib/data.ts`: programs, prices, schedules, booking links, coaches, promotions.
- `app/components/AthleteLab.tsx`: homepage layout, navigation, coach section, footer.
- `app/schedule/FullSchedulePage.tsx`: schedule display.
- `app/schedule/page.tsx`: schedule metadata.
- `public/coach/`: coach photographs.
- `app/layout.tsx`, `app/globals.css`: fonts, global metadata/styles.
- `test/program-schedule.test.mjs`: existing content regression checks.

Preserve unrelated work. Before editing, inspect `git status --short` and the diff; never reset someone else's changes. Homepage edits do not update Wix services, availability, plans, or registration. Do not alter DNS, domains, billing, or Wix during routine frontend work. Deleting Wix services requires explicit exact targets and a preserved export and booking history.

## Local preview and checks

From the checkout, use Node.js 24 and the existing npm lockfile:

```sh
npm ci
npm run lint
node --test test/program-schedule.test.mjs
npm run build
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000 and `/schedule`. For a preview of the production build, use `npm run start -- --hostname 127.0.0.1` after building instead of the development server. Inspect desktop/mobile, program tabs, coach images, and booking destinations without booking or paying.

On this Codex workspace, npm is available locally through `node ..\work\package\bin\npm-cli.js` (for example, append `ci --cache ..\work\npm-cache --no-audit --no-fund`). This setup did not install npm globally. Equivalent direct commands are `node node_modules\next\dist\bin\next dev`, `build`, or `start`, and `node node_modules\eslint\bin\eslint.js`.

The bundled Git requires `GIT_EXEC_PATH` set to `C:\Users\francis\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\mingw64\bin` for HTTPS helpers. This environment's Windows TLS backend failed; `git -c http.sslBackend=openssl ...` worked with certificate verification enabled. No global Git configuration was changed.

## Publishing (only when the owner asks)

1. Resolve authenticated GitHub push access and Vercel CLI authentication. Connect the confirmed repository to this existing Vercel project, with the necessary GitHub application permission; verify production branch `master`. Do not create a replacement project. Avoid any connection action that triggers production until publishing is authorized.
2. Inspect the complete diff, run the checks above, and show visual changes. Verify the remote and the project/team IDs above before publishing.
3. Commit only intended changes and push to the confirmed repository. Once Git is connected, pushing/merging to the production branch can deploy automatically: do not push `master` during setup or review.
4. For an authorized CLI production deployment, authenticate normally and use the existing linked project (`vercel --prod --scope the-athlete-lab`). Do not deploy twice if the Git push already triggered the intended deployment.
5. Verify the resulting deployment is Ready and assigned to www, then inspect the public homepage, schedule, assets, and booking destinations. Report the commit and deployment URL, and distinguish build success from production verification.

Never put passwords, tokens, cookies, or environment secret values in Git or chat.

## Rollback

When authorized, open this project's Vercel Overview and use Instant Rollback to the recorded last known good production deployment. Verify the public domains and pages afterward. If the desired deployment is no longer retained, revert the specific unwanted Git commit with a new revert commit, run checks, then publish that revert. Do not force-push or reset shared history. A frontend rollback does not roll back Wix.

## Wix program contact groups (September 11, 2026)

Five Wix custom automations are ACTIVE. Each uses `Wix Bookings: Session booked`, matches one exact Service ID, and only adds the specified contact label. No email action or subscription-status change is included.

| Program | Service ID | Contact label | Automation ID |
| --- | --- | --- | --- |
| Monday Mini Soccer | 08362d2a-ef41-4e84-99b2-c622a93c7553 | Mini Soccer - Mondays (8 Weeks) | c96c1da3-56f0-42f7-b824-63833f2ee5a0 |
| Wednesday Mini Soccer | e3ecb40e-047b-46d1-af37-ba3c1e7c39ef | Mini Soccer - Wednesdays (8 Weeks) | 03d3bd02-ddaa-4e07-a4ca-d7e8156aab13 |
| Mini Soccer drop-in | 6f802ca3-f62a-4933-9765-c6a267875ca8 | Mini Soccer - Drop In | 88945346-9b99-4bd7-930c-e6b223c6709a |
| Intro to Speed & Agility | e5ad4019-9b43-45ed-bfb8-34de8e9e3c73 | Intro To Speed & Agility | d99e77a9-b3ac-488d-9497-5ad6afdfb321 |
| Sports Performance | c3e50817-42b2-4b1b-8b66-100890558451 | Sports Performance Training | 7fbee32f-13c3-4a1d-8963-b75d5e6d7da9 |

View the audiences in Wix: Customers & Leads > Contacts > Filter > Labels. All five labels were verified in this selector. Contacts can have multiple labels. These are booked-program groups, not a live attendance or paid-only roster; cancellation does not remove a label. Existing Monday label was reused; four labels were created.

Activation and saved configuration were verified. No real booking or email was submitted for testing, so a successful live automation run has not yet been verified. The rules cover future bookings. On September 11, 2026, historical bookings for these five services were backfilled using existing linked contacts and exact parent-email matches for retained registration forms. The review covered 19 course registrations and 277 class bookings (22 Mini Soccer drop-in, 87 Speed & Agility, 168 Sports Performance), including historical/cancelled records. Labels therefore indicate booking history, not current fall enrollment.

Final verification across all 171 Wix contacts showed: Monday Mini Soccer 11 contacts; Wednesday Mini Soccer 7; Mini Soccer drop-in 13; Speed & Agility 32; Sports Performance 42. These counts include any existing labels and consolidate repeat bookings under contacts; one contact can belong to multiple groups. All identified form-only exceptions were matched to existing contacts. No messages were sent, contacts merged, bookings changed, or subscription preferences changed. Retired summer/weekend/free-trial services were kept separate. Older services and newly created replacement service IDs need their own rules. Preserve email subscription preferences when selecting campaign recipients.

To disable this grouping, deactivate the relevant automation in Wix Automations. Existing bookings and labels remain intact. Website deployments do not modify these Wix rules.
