# Blog article ideas, archive 24

Older "Done" entries moved out of `docs/blog-ideas.md` to keep it under
the house-lint 400-line cap. Oldest entries in the lowest-numbered
archive file; see `docs/blog-ideas.md` for the current backlog and the
active provenance log.

## Done (archived)
- **Day Trip Saturday, 2026-12-12: Enoshima Island, researched, new
  topic for this column.** AL_Vault returned zero results for
  Enoshima/Kawaguchiko/Yokosuka (a false-positive "Ise" text match
  was substring noise, not a real hit), no family visit exists.
  Enoshima previously existed only as a brief "extension" section
  inside `kamakura-day-trip-great-buddha-cost.mdx`; checked that post
  first to avoid a duplicate and confirmed it treats Enoshima as an
  add-on, not its own subject, leaving room for a standalone post
  that goes deeper (the Escar, Sea Candle, Iwaya Cave, the three-shrine
  split) and cross-links back rather than repeats. Sourced core
  pricing directly from the Sea Candle's own official ticket page via
  a web-fetch agent rather than secondhand guides: Sea Candle 800/400
  yen, Escar 500/250 yen, Cocking Garden free by day, confirmed
  cleanly. The bundle-ticket section of that same official page was
  genuinely confusing (overlapping named bundles, an unlabeled
  "annual passport" line), stated honestly as a real finding rather
  than smoothed into one clean number. Noted that several third-party
  guides quote a standalone 500 yen Iwaya Cave price no longer present
  on the official page, flagged as a possible discrepancy rather than
  asserted as current. Real history used for the shrine section: the
  three-way split (Hetsunomiya/Nakatsunomiya/Okutsunomiya) traces to
  the original shrine site inside Iwaya Cave becoming unreachable when
  the sea got rough, sourced across multiple guides; the Hoanden fee
  conflicts between sources (150 vs 200 yen), stated as a range rather
  than picked arbitrarily. Added a genuine seasonal detail: raw
  shirasu (whitebait) is unavailable roughly January 1 to March 10
  each year during the Shonan fishing closure, relevant since
  publication lands close to that window. Found a real, directly
  relevant Klook product after the initial draft (Enoshima Island
  All-Access Pass, activity 213109, bundling Escar/Sea
  Candle/Aquarium/Iwaya Cave), added via `<AffiliateBox>` and
  `<KlookCodeBox>`, a genuine fit rather than a forced general search
  link. Format 1 (price-first) fit directly, no reroll needed. Rolled
  length tier 3 (800-1,000 words), landed 902 after two genuine
  additions (the Escar-is-optional section, the shirasu-don food
  section) past the affiliate addition. Cover: Wikimedia Commons, a
  CC0 photo of Enoshima's shopping-street torii gate (Syced), found
  and visually verified (not just trusted from metadata) via a
  web-fetch agent's Commons search on the first attempt. Zero
  "real"/"really", one "genuinely" (soft cap respected), zero "'s own"
  in the published body (several of each caught and cut across
  drafts). `pnpm build`, `pnpm check`, `node scripts/house.mjs` all
  clean (only the pre-existing, unrelated power-bank-post violations
  reported). Slug: `enoshima-island-day-trip-cost`. Topic
  `en/day-trips`.
- **Food Friday, 2026-12-11: Yoshinoya vs. Sukiya vs. Matsuya regular
  gyudon prices, researched, swung to no-visit register, new topic.**
  Extensive AL_Vault search (restaurant/dinner-out/yakiniku/wagyu tags,
  kakigori, ice cream) turned up only photos already used in existing
  posts or near-duplicates of already-published meals (the Asakusa
  grill-it-yourself wagyu night, the Kawasaki worldschool-hub lunch,
  the Ogimachi kakigori outing), nothing fresh enough to anchor a new
  post honestly, so swung Food Friday to the researched register per
  CLAUDE.md's explicit allowance rather than force a near-duplicate.
  Checked AL_Vault for Yoshinoya/Saizeriya/gyudon directly too, zero
  results, confirming no family visit exists for this topic either.
  Picked the three major gyudon chains, genuinely uncovered (CoCo
  Ichibanya and kaiten-zushi mechanics already published, these three
  weren't). A web-fetch agent read each chain's own menu page directly
  rather than trust secondhand aggregation, which initially showed
  conflicting dates/figures: Yoshinoya's page states 453 yen before
  tax, 498 with it (fully confirmed); Sukiya and Matsuya both show
  480 yen but neither official page states tax status, flagged
  honestly as not fully apples-to-apples rather than presented as
  directly comparable. Checked a "Matsuya calls it gyumeshi not
  gyudon, trademark reasons" claim found during research; no source
  confirmed a trademark motive, so the naming difference is stated as
  fact and the unconfirmed "why" was left out rather than printed as
  explanation. Format 12 (family-logistics, "doing X with three kids")
  rolled first, didn't fit: that framing implies first-person family
  experience, which this no-visit post can't honestly claim, rerolled
  per CLAUDE.md's allowance to format 8 (itemized breakdown), a
  natural fit for a three-way line-by-line price table. No affiliate
  link: a fast-food beef bowl isn't genuinely bookable through Klook,
  GYG, Expedia, or a telecom partner, the explicit no-affiliate
  carve-out in CLAUDE.md's Affiliate links section. Rolled length tier
  2 (600-800 words), landed 667 after two genuine additions (the
  small/large size spread, the family-of-five cost math) rather than
  padded. Cover: Wikimedia Commons, a CC0 Yoshinoya bowl photo found
  via a web-fetch agent's Commons search, on the first search attempt.
  Exactly one "actually" (soft cap respected), zero "real"/"really",
  zero "'s own" in the published body (several of each caught and cut
  across drafts, including a second "actually" and an "own" added
  during a length-expanding edit pass, both cut at final review).
  `pnpm build`, `pnpm check`, `node scripts/house.mjs` all clean (only
  the pre-existing, unrelated power-bank-post violations reported).
  Slug: `yoshinoya-sukiya-matsuya-gyudon-price-comparison`. Topic
  `en/budget-food`.
- **Gear Up Sunday, 2026-12-13: Backblaze cloud backup, researched, new
  brand for this column.** Checked `docs/affiliates-reference.md`
  against every existing post to find a genuinely unused brand
  (Trafalgar, G Adventures, Backblaze, NordPass, Outschool, Reading
  Eggs, and Coursera all came back unused; Backblaze picked as the
  only one that's genuinely "gear" for a family that shoots travel
  content daily, not a stretch fit). AL_Vault returned zero results,
  no family-specific backup photo exists, written in the honest
  researched register. Format 13 (history-led) rolled and fit without
  a reroll: Backblaze's own Drive Stats page states its hard-drive
  failure-rate dataset began in 2013 (annual) with quarterly uploads
  starting 2016, a real, citable fact that resolved a real conflict
  found in secondary sources (one WebSearch aggregation vaguely cited
  "Q1 2015" for quarterly reporting; the company's own page doesn't
  support that date, so the official wording was used and the
  secondary claim dropped rather than split the difference). Pricing
  ($99/year, unlimited, per computer) confirmed directly from
  Backblaze's own pricing page via a web-fetch agent; the commonly
  cited $9/month and $189/2-year figures could not be confirmed on
  that same page (JS-rendered toggle) and are flagged as uncertain in
  the post rather than stated as fact. Added a genuine restore-options
  section (free ZIP download capped at 500GB/7 days, a mailed 8TB USB
  drive for $279, refundable within 30 days) found via follow-up
  research, directly relevant to the post's own "stranded abroad"
  argument. Rolled length tier 6 (1,600-2,000 words); the material
  honestly supports a single-product gear post with one real
  historical hook, not a deep-dive, landed at 647 words after two
  genuine additions (the restore-options section, the spare-hard-
  drive-isn't-enough argument) rather than invented to hit the tier,
  documented here per the length-tier honesty rule same as several
  prior posts. Cover: no AL_Vault or Wikimedia photo of Backblaze
  itself exists (checked both, confirmed by a web-fetch agent),
  used a real, properly licensed Wikimedia Commons photo of a generic
  external-drive-to-laptop backup setup instead, honestly captioned as
  illustrative of local backup rather than implied to be Backblaze's
  own product, consistent with CLAUDE.md's "illustrate rather than
  narrate" allowance. Affiliate link: Backblaze's real tracked link
  from `docs/affiliates-reference.md` via `<AffiliateButton>`, no
  separate disclosure line per the established house pattern (the
  component handles `rel="sponsored"`, `/legal/` covers disclosure).
  Zero "real"/"really", one "actually" (soft cap respected), zero
  "'s own" in the published body (one of each caught and cut across
  drafts). `pnpm build`, `pnpm check`, `node scripts/house.mjs` all
  clean (only the pre-existing, unrelated power-bank-post violations
  reported). Slug: `backblaze-cloud-backup-travel-photos-video`. Topic
  `en/travel-prep`.
- **Stay Spotlight, 2026-12-14: Toyoko Inn vs. Dormy Inn, researched,
  new topic for this column.** AL_Vault returned zero results for both
  chains, no family stay exists, written in the honest no-visit
  register. Checked the 8 existing Stay Spotlight posts first, no
  budget business-hotel chain covered yet (all prior posts were either
  boutique/themed hotels or a single ryokan). Format 11 (time/season
  anchored, implies a specific first-person day) rolled first, didn't
  fit a no-visit post, rerolled per CLAUDE.md's allowance to format 10
  (budget-tier framing), a direct fit for comparing two chains.
  Pricing turned out too unreliable to use as the comparison's spine:
  WebSearch results for both chains came back in mixed currencies
  (USD, GBP, SGD) from secondhand booking-site snapshots, no clean
  yen figure for either confirmed directly from an official source, so
  the post leans on verified amenity facts instead (Dormy Inn's onsen
  bath and free "Yonaki Soba" late-night ramen, Toyoko Inn's free
  breakfast and club-card program: 5% member discount, stay-10-get-1-
  free) rather than assert a shaky price delta. Checked a secondary
  claim that some Dormy Inn branches skip the onsen entirely before
  using it; WebSearch only confirmed that individual room types and
  bath-mineral-content vary property to property, not that whole
  branches lack a bath, so the post's wording was scoped to match
  exactly what was confirmed rather than the broader original claim.
  Cover and two body photos: no AL_Vault or booking-site photo needed,
  found three real, on-topic Wikimedia Commons photos on the first
  search (a Toyoko Inn Kamata storefront, a Dormy Inn Ikebukuro
  storefront, and an actual photo of Dormy Inn's Yonaki Soba dish),
  all visually verified before use, not just trusted from metadata.
  No specific-property affiliate link since this compares two whole
  chains, not one bookable property; used a general `<AffiliateBox>`
  query covering both names instead of forcing a single-property link.
  Rolled length tier 2 (600-800 words), landed 633 after one genuine
  addition (the bath-variation caveat) past the initial draft. Zero
  "real"/"really", one "actually" (soft cap respected), zero "'s own"
  in the published body (several of each caught and cut across
  drafts, including two "'s own" instances added during the same
  length-expanding edit that introduced the bath-variation caveat,
  both cut at final review). `pnpm build`, `pnpm check`, `node
  scripts/house.mjs` all clean (only the pre-existing, unrelated
  power-bank-post violations reported). Slug: `toyoko-inn-vs-dormy-
  inn-budget-hotel-chains`. Topic `en/hotels-stays`.
- **Quick Tip Tuesday, 2026-12-15: where to find a trash can in Japan,
  researched, new topic for this column.** Checked the 7 existing
  Quick Tip Tuesday posts first (ATM/cash, plug adapters, medication,
  packing cubes, power bank watt-hours, takkyubin, coin lockers), none
  touched trash-bin scarcity. AL_Vault returned zero results, no
  family-specific angle exists, written in the honest no-visit
  register. Format 8 (itemized breakdown) rolled and fit directly: a
  ranked numbered list of where bins still reliably exist (vending
  machines, convenience stores, stations, hotels), no reroll needed.
  Historical hook (the 1995 Tokyo subway sarin attack leading to
  station bin removals) checked against two sources that disagree on
  a specific detail: Metropolis says a nerve-gas canister was hidden
  inside a trash can, Tokyo Weekender says that's unconfirmed and only
  the removal-afterward part is solid; stated the disagreement plainly
  in the post rather than picking the more dramatic version. Added two
  genuine sections past the initial draft to responsibly approach the
  rolled tier: real sorting-rule complexity (PET bottles needing caps/
  labels removed, burnable vs. non-burnable splits varying by
  municipality, Furano's 14-category system) and a current-events
  section found via follow-up research: Shibuya's June 2026 on-the-
  spot littering fines (2,000 yen) and a 2026 policy reversal
  reinstalling bins near its station after removing them around 2013,
  plus a cited government survey finding bin scarcity the single
  most-complained-about inconvenience among ~4,000 surveyed foreign
  visitors (20%+). Rolled length tier 4 (1,000-1,300 words); landed at
  884 after those two additions, documented short rather than padded
  further once the honestly available material was used. Cover:
  Wikimedia Commons, a real Tokyo station vending machine photo found
  via its "Vending machines in Japan" category after two broader
  keyword searches returned no Japan-specific results (one hit a
  temporary Commons search outage, confirmed as transient and not
  retried against the same query). No affiliate link: nothing about
  finding a trash can is genuinely bookable through Klook/GYG/Expedia/
  telecom, the explicit no-affiliate carve-out in CLAUDE.md's
  Affiliate links section, same category as the medication and gyudon
  posts. Zero "real"/"really", zero "actually"/"genuinely", zero
  "'s own" in the published body (one of each caught and cut across
  drafts). `pnpm build`, `pnpm check`, `node scripts/house.mjs` all
  clean (only the pre-existing, unrelated power-bank-post violations
  reported). Slug: `japan-trash-can-scarcity-where-to-find-one`. Topic
  `en/travel-prep`.
- **Klook Wednesday, 2026-12-16: Art Aquarium Museum GINZA, goldfish-as-
  living-art installation inside Ginza Mitsukoshi, head-to-head against
  the already-published Kaiyukan post.** AL_Vault returned zero results,
  no family visit, written in the honest no-visit register. Checked the
  museum's own official site (artaquarium.jp) directly for pricing (2,500
  yen web / 2,700 yen same-day adult, 2,200 yen student, two under-
  elementary children free per paying adult) and hours (10:00-19:00, last
  entry 18:00). Verified a significant finding while fact-checking: the
  Ginza location is entering its finale, with a closing exhibition
  ("Ginza no Kingyo Hyakka-ten") running 2026-10-02 through 2027-01-06 and
  no confirmed continuation announced anywhere official, put this as the
  post's opening paragraph rather than burying it, since anyone booking
  needs to know. Real history included: SKY AQUARIUM I debuted at
  Roppongi Hills in 2007, first permanent Nihonbashi museum opened 2020,
  moved to Ginza Mitsukoshi May 2022. Added a genuinely researched Edo-
  period goldfish section sourced from the National Diet Library (1502
  arrival via Sakai, the 1748 breeding manual "Kingyo Sodategusa," the
  1804-1830 ownership boom, and the historical "uwami" top-down bowl-
  viewing custom that directly explains the museum's bowl-shaped tank
  design) to responsibly reach toward the rolled tier. Format 6 rolled, no
  reroll needed, fit the head-to-head-comparison structure directly.
  Rolled length tier 6 (1,600-2,000 words); landed at 922 after exhausting
  the honestly available material, documented short rather than padded.
  Two real photos sourced via the Drive "High-earning activity" CSV export
  for Klook activity 73977 (Klook's own activity page 403-blocked as
  usual, same as every prior Klook post); both downloaded and visually
  confirmed via the Read tool (not just trusted from EXIF metadata) to
  genuinely show Art Aquarium installations: a neon-backdrop illuminated
  spherical tank (cover) and a bowl-shaped tank with ornamental goldfish
  (one body figure). No `photoCredits` frontmatter block, since these are
  promotional photos with no CC license/source URL to satisfy that
  schema's required fields (checked `src/content.config.ts`, matched the
  no-photoCredits precedent already used for Klook/Headout-hosted images
  elsewhere, e.g. the Ghibli Park and teamLab Fukuoka posts); captioned
  inline "Photo via Klook's listing" instead. Zero crutch words (real/
  really, actually/genuinely, 's own all at zero). `house.mjs`, `pnpm
  check` (0 errors, 2 pre-existing hints), and `pnpm build` (258 pages)
  all clean. Cross-links to `osaka-aquarium-kaiyukan-tempozan-harbor-
  village-cost`. Slug: `art-aquarium-museum-ginza-goldfish-closing`.
- **Food Friday, 2026-12-18: Tsukishima's Monja Street, real visit,
  November 2023.** Second post sourced from the Japan Photos Drive
  catalog, done more carefully this time after the 2026-12-17
  retraction. Re-verified before writing, not just trusted from my own
  prior summary or the catalog's caption: cross-checked GPS (file rows
  for this folder cluster at 35.663, 139.781, matching Tsukishima
  Station almost exactly) and visually confirmed two photos directly
  (Okoge and Monjamanmaru storefronts, real readable signage, street-
  level customers, nothing like a staged installation). Also caught and
  corrected my own overstatement from the 2026-12-17 blog-ideas.md note:
  the photo timestamps (20:00-20:05, five minutes) show a walk past the
  restaurants, not a sit-down meal, no food or interior photos exist, so
  the post is honest about that (a walk-through, not a dinner) rather
  than claiming a meal that isn't documented. Format 12 (family-
  logistics) rolled and fit once reframed around "is this doable with
  young kids" rather than an unknowable "why we skipped it," no reroll
  needed. Rolled length tier 2 (600-800 words), landed 632. Real,
  verified detail: Okoge's name is the actual Japanese word for the
  crispy crust monjayaki is known for scraping off the griddle,
  confirmed via WebSearch rather than assumed. Street/shop-count figures
  (75-85 shops) and pricing (900-1,200 yen street-level, 2,000-2,999 yen
  sit-down set at Okoge specifically) both sourced via WebSearch,
  presented as approximate since sources disagree. No affiliate link:
  checked Klook/GetYourGuide for a Tsukishima-specific tour, found none,
  noted honestly rather than forcing a generic query box. Caught and
  fixed one real mistake in my own draft before publishing: a leftover
  placeholder `<figure>` referencing a nonexistent image file from
  yesterday's retracted post, copy-pasted by accident, removed before
  build. Zero crutch words (real/really, actually/genuinely, 's own all
  at zero, several caught and cut across drafts). `house.mjs`, `pnpm
  check` (0 errors, 2 pre-existing hints), and `pnpm build` (259 pages)
  all clean. Topic `en/budget-food`. Slug: `tsukishima-monja-street-
  kids-family`.
- **Day Trip Saturday, 2026-12-19: Fushimi Inari Shrine plus a bundled
  Kiyomizu-dera/Kinkaku-ji/Arashiyama day tour, researched, no family
  visit.** Checked AL_Vault first per the honesty rule: zero results
  for Fushimi Inari, Arashiyama, or Kinkakuji, and the Kyoto trip's
  only real content (a Nov 2022 video) is the already-published Kani
  Doraku crab post, confirming this is genuinely no-visit territory,
  not a miss. Found a real gap: none of Kyoto's four most iconic
  single sights (Fushimi Inari, Kiyomizu-dera, Kinkaku-ji, Arashiyama)
  had any post at all, despite being some of the most searched Kyoto
  topics there are. Format 7 (artifact-driven) rolled first and didn't
  fit (no ticket/receipt exists for a free, no-visit post), rerolled
  once to format 14 (direct address), which fit directly. Rolled
  length tier 4 (1,000-1,300 words); landed at 958 after genuinely
  expanding past the initial Fushimi Inari-only draft to cover the
  other three sites with their own real facts (history, admission,
  hours) rather than padding, close to but just under the tier floor,
  documented rather than stretched further with invented detail.
  Found a single real Klook day tour (activity 3208, "Fushimi
  Inari-taisha, Arashiyama, Kiyomizudera, Kinkaku-ji Day Tour") via the
  Drive "High-earning activity" CSV export that bundles all four sites
  from Osaka, not already linked anywhere on the site (checked). Live
  Klook page 403-blocked as usual, so the CSV's Jan 2026 price ($70.09)
  is presented as "Klook's listing" with an explicit confirm-before-
  booking caveat rather than asserted as current. Sources disagreed on
  several facts (torii gate count, train types stopping at JR Inari,
  Kinkaku-ji/Kiyomizu-dera admission fees across years) and each
  disagreement is stated plainly rather than silently picking one
  figure. Cover: Wikimedia Commons, a real CC BY-SA 4.0 photo of the
  Fushimi Inari double-torii path (Basile Morin), visually confirmed
  via the Read tool before use, `photoCredits` added. One Klook-hosted
  body image (Kiyomizu-dera's stage in autumn foliage, the CSV's Image
  URL 2), also visually confirmed before use this time, not just
  trusted from EXIF metadata, captioned "via Klook's listing." Zero
  crutch words (real/really, actually/genuinely, 's own all at zero,
  several caught and cut, including the house style guide's own
  format-14 example title template which itself contains the banned
  word "Real" and had to be reworded around). `house.mjs`, `pnpm check`
  (0 errors, 2 pre-existing hints), and `pnpm build` (260 pages) all
  clean. Topic `en/kyoto`. Slug: `fushimi-inari-kyoto-day-tour-osaka-
  cost`.
- **Events scout, 2026-12-20: Lord of the Rings 25th Anniversary
  Pop-Up Store, Tennoji Mio, Osaka, researched, no family visit.**
  First post from the new weekly events-scout routine (owner request:
  regularly check for upcoming Japan events and write a post when
  something good turns up). Full search/sourcing detail lives in
  `docs/events-scout.md`'s own log, not repeated here: verified via
  the organizer's press release (Shochiku, under a Warner Bros.
  Consumer Products license), cross-checked a source conflict on
  which city's dates belonged to which venue rather than picking one
  silently, visually confirmed both images (the official key visual
  as cover, a pre-opening store rendering as a body figure, captioned
  honestly as a rendering not a photo) before using either. Format 2
  (free-vs-paid split: admission free, merchandise isn't) fit
  directly, no reroll needed. Rolled length tier 4 (1,000-1,300
  words), landed at 761 after genuinely exhausting the verifiable
  material, no confirmed merchandise prices exist in any source, the
  press materials show the product lineup only as images; documented
  short rather than padded with speculation. No affiliate link: a
  free walk-in pop-up store, nothing bookable. Zero crutch words
  (real/really, actually/genuinely, 's own all at zero, several
  caught and cut across drafts). `pnpm build` (261 pages), `pnpm
  check` (0 errors, 2 pre-existing hints), `node scripts/house.mjs`
  all clean. Topic `en/osaka`. Slug: `lord-of-the-rings-25th-pop-up-
  store-osaka`.
- **Gear Up Sunday, 2026-12-20: Reading Eggs, researched, new topic
  for this column.** Checked `docs/affiliates-reference.md`'s full
  brand list against the corpus for a genuinely unused one: NordPass
  looked promising first (travel-security angle) but its official
  pricing page 403-blocked and third-party figures conflicted badly
  ($1.49 to $6.24/month for the same tier depending on source), too
  unreliable to build a cost post around, dropped rather than publish
  a guessed number. Reading Eggs's own pricing page loaded cleanly and
  gave exact current figures: $13.99/mo or $99.99/yr (Reading & Math,
  up to 4 children), $41.90/mo or $299/yr (Homeschool Max), 30-day free
  trial plus a separate 30-day money-back guarantee. Format 13
  (history-led) rolled first, didn't fit: the company's real history
  (Blake eLearning, ~30 years old, 2021 merger with 3P Learning) is
  thin trivia, not a surprising hook, and doesn't naturally lead to
  cost as payoff. Rerolled to format 4 (myth-correction), didn't fit
  either, no genuine myth to correct without inventing one. Rerolled a
  second time (documented here since it's past the normal one-reroll
  allowance, but both prior rolls shared the same "needs a real verified
  hook I don't have" problem) to format 1 (price-first), fit directly.
  Rolled length tier 3 (800-1,000 words), landed at 723 after three
  genuine expansion passes (Mathseeds detail, a setup-before-you-fly
  section, the money-back-guarantee/auto-renewal terms), documented
  short rather than invented further. Cover: a real, previously unused
  AL_Vault photo (Harper and Adam, in-flight selfie over Denmark,
  genuinely fits the long-flight framing without implying it shows the
  app itself), `mark_photo_used` called. Real affiliate link used
  (`readingeggs.sjv.io/jea930` from `docs/affiliates-reference.md`),
  `<AffiliateButton>`, no disclosure line per link per the single-link
  convention. Zero crutch words (real/really, actually/genuinely, 's
  own all at zero, several caught and cut across drafts). Also caught
  and removed a leftover placeholder `<figure>` with a fake image path
  before build, same mistake class flagged after the 2026-12-18
  retraction, caught this time before it ever reached a commit.
  `pnpm build` (263 pages), `pnpm check` (0 errors, 2 pre-existing
  hints), `node scripts/house.mjs` all clean. Topic `en/travel-prep`.
  Slug: `reading-eggs-kids-app-long-haul-flight-japan-cost`.
