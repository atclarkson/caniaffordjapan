# Blog article ideas

A running backlog, not a schedule. Add to this whenever an idea comes up.
**As of 2026-10-26 the routine posts once a day, not 4x/day, each day a
different column, see `CLAUDE.md` "Weekly calendar" and
`docs/weekly-calendar.md`.** Entries before that date reflect the old
4x/day cadence, provenance only, not a format to repeat. The routine
checks `src/data/posts/en/` for what's already covered and
`docs/klook-priority-activities.md` for Klook priority activities first
(Throwback Thursday/Food Friday especially); this file is the third place
to check for what's next, picked whenever nothing higher priority fits
that day's column.

Move an idea to "Done" with a link to the post once it's published, don't
delete it. Older "Done" entries get moved out to numbered archive files
(`docs/blog-ideas-archive-1.md`, `-2.md`, and so on, oldest entries in the
lowest-numbered file) when this file nears the house-lint 400-line cap.
The archive files themselves get the same treatment once they fill up,
start a new `-N.md` rather than letting any single one grow past the cap.
`docs/blog-ideas-archive.md` (no number) is a stub pointing here, its
content lives in the numbered files now. Check the archive files if you
need provenance on a post published before 2026-10-07 (02:00 UTC).

## Ideas

Nothing standing right now. Both finds from the 2026-12-02 Drive-catalog
brainstorm pass (Grand Front Osaka, Hep Five) are done, see below. See
`docs/blog-ideas-archive-15.md` for the 2026-10-24 AL_Vault sweep
provenance (resolved) if it's needed again.

## Done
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
- **Throwback Thursday, 2026-12-10: Osaka's Little Mermaid statue,
  Tempozan, a real visit, April 2026.** AL_Vault sweep of the April
  2026 Osaka trip (newest-first, country filter) found most of that
  visit already published (Tennoji Zoo, Kaiyukan, USJ, Round1,
  Capt Line ferry, Sōemon/Dotonbori nightlife, the Bubba Gump and
  Popcorn Papa stops), but one photo, a never-used bronze Little
  Mermaid statue find on the Tempozan waterfront, had zero prior
  use anywhere. Before writing, tried to verify a donation story that
  shows up repeatedly across travel blogs (Carlsberg donated it to
  Osaka in June 1995 as a port-to-port cultural exchange with
  Copenhagen): a web-fetch agent read the English Wikipedia statue
  page (no Osaka entry in its replica list), the Japanese Wikipedia
  equivalent (confirms a copy exists at Osaka Port, but cites only a
  2015 JTB guidebook, no donor or date), and Osaka Bay's own site
  (404). Couldn't confirm the Carlsberg/1995 claim from any source
  that would count as credible, so the post states plainly what's
  confirmed (the statue exists, that's it) rather than repeating the
  unsourced version, a direct application of the site's own honesty
  standard to a travel-blog myth rather than to the family's own
  claims. Real, verified supporting history used instead: the
  Copenhagen original's actual 1909 commission/1913 unveiling, its
  multiple real acts of vandalism, and two other Japanese replicas
  (Oita 1970, Sapporo 1991) that do have a documented reason for
  existing, unlike Osaka's. Format 13 (history-led) fit once reframed
  around the confirmed Copenhagen history rather than the unconfirmed
  Osaka one, no reroll needed. Rolled length tier 2 (600-800 words),
  landed 622 after two genuine additions (the vandalism/other-replicas
  section, the Ferris Wheel sightline detail) rather than padded.
  Cross-linked to the existing `osaka-aquarium-kaiyukan-tempozan-
  harbor-village-cost.mdx` for both the free/paid framing and its
  Klook affiliate link, genuinely relevant given the statue sits two
  minutes from that same aquarium entrance, not forced in. Zero
  "real"/"really", zero "actually"/"genuinely", zero "'s own" in the
  published body (caught and cut across drafts). Cover photo from
  AL_Vault, `mark_photo_used` called. `pnpm build`, `pnpm check`,
  `node scripts/house.mjs` all clean (only the pre-existing, unrelated
  power-bank-post violations reported). Slug: `osaka-little-mermaid-
  statue-tempozan-free`. Topic `en/free-attractions`.
- **Klook Wednesday, 2026-12-09: Warner Bros. Studio Tour Tokyo, activity
  id 84374, researched, new topic for this column.** This doc's
  "not yet covered" priority list was empty (last entry, Ghibli Park,
  resolved 2026-12-02), so picked fresh from the Google Drive "Brand
  Assets" High-earning activity CSV export instead: filtered 813 Japan
  rows by review count, cross-checked activity IDs against every post
  already linking a Klook activity (grep across `src/data/posts/en/`)
  to rule out duplicates. Shibuya Sky, the first high-review candidate,
  turned out already covered (`shibuya-sky-tokyo-observation-deck-
  cost.mdx`) and the Nankai Rapi:t ticket's topic is already fully
  covered by `haruka-vs-rapit-kansai-airport-train-cost.mdx`, both
  skipped. Warner Bros. Studio Tour Tokyo had only a passing mention
  (as a premium add-on example) in `klook-pass-greater-tokyo-worth-it
  .mdx`, no dedicated post. AL_Vault returned zero results, the family
  hasn't been. The CSV's stale $39.50/14,060-review figures (dated
  2026-01-03) were replaced with current research via a web-fetch
  agent reading the official wbstudiotour.jp pricing notice directly:
  prices changed July 1, 2026, standard adult now ¥6,600-7,300 (not a
  flat number, confirmed in the page's own wording), with Package and
  Afternoon Tea tiers above that; a WebSearch cross-check found Klook's
  own listing now at 4.9 stars/~16,600 reviews, up from the stale
  export figure, no confirmable current USD price found so none was
  asserted, pointed to the live `<AffiliateBox>` link instead of
  guessing. Format 1 (price-first) fit the material directly given the
  real angle (the July price change), no reroll needed. Rolled length
  tier 1 (450-600 words), landed 458, a single-ticket-price post with
  one real photo and no second cost angle, right where CLAUDE.md says
  tier 1-2 material belongs rather than stretched. Cover: a web-fetch
  agent searched Wikimedia Commons directly (own `action=query` call
  risked another rate-limit, delegated instead) and found a real CC0
  entrance photo (Asanagi, 2023-08-17), downloaded via its `thumburl`.
  Topic `en/tokyo` (a standalone city attraction, no existing niche
  category fits, matching how `pokemon-cafe-tokyo-reservation-worth-
  it.mdx` was filed rather than forcing it into `museums` or
  `theme-parks`). Zero "real"/"really" and zero "'s own" in the
  published body (one of each caught and cut across drafts, "'s own"
  getting the same hard-fail treatment as "real"/"really" now, no
  exceptions). `pnpm build`, `pnpm check`, `node scripts/house.mjs`
  all clean (only the pre-existing, unrelated power-bank-post
  violations reported). Not on the ADAMANDLINDSKLOOK code's 1%
  named-activity list, general 10%/3% tiers apply, noted honestly.
  Affiliate link built with `klookRedirect` from the activity's own
  Klook URL (not the Drive export's hand-rolled aid/aff_adid pattern,
  since this pick came from fresh research, not that export's listed
  Affiliate link cell). Slug: `warner-bros-studio-tour-tokyo-ticket-
  price`.
- **Quick Tip Tuesday, 2026-12-08: coin lockers at Japanese train
  stations, real visit, new topic for this column.** AL_Vault text
  search for "coin locker" surfaced a real, previously unused photo
  (family + grandparents + stroller at Hakone-Yumoto station coin
  lockers, 2023-11-20, already used once as a cover on the unrelated
  `hakone-free-pass-worth-it-cost-breakdown` post, reuse is fine per
  AL_Vault's own rule). Checked `get_trip` for that date/location before
  drafting rather than inventing a storyline: a `notes_for_ai` field on
  a same-day photo ("Standing Room Only on the Hakone Night Bus")
  documented an actual mishap, having to ride a packed bus back to
  retrieve the stored bags, used as the post's real "heads-up" angle
  rather than a generic locker explainer. Format 9 (heads-up/warning)
  fit directly, no reroll needed. General locker pricing/size figures
  sourced via WebSearch (JR East, Kintetsu, Japan Experience, aggregated
  since no single operator publishes one 2026 table); the Hakone-Yumoto
  staffed baggage-counter alternative (oversized bags, same-day hotel
  delivery, ~10am cutoff) confirmed via the official hakonenavi.jp
  station guide, not just a blog aggregator. No AffiliateBox: nothing
  Klook/GYG/Expedia-bookable about a station locker itself (the
  transit-explainer carve-out in CLAUDE.md's Affiliate links section),
  cross-linked to the existing Hakone Free Pass post instead of forcing
  one in for the same trip. Rolled length tier 3 (800-1,000 words),
  landed 864 after one genuine addition (electronic-vs-key-locker
  tradeoff, the lost-key angle). Cover and one body photo from
  AL_Vault, `mark_photo_used` called for both. Zero "real"/"really",
  zero "actually"/"genuinely" (several caught and cut, including from
  two section headers), zero "'s own". `pnpm build`, `pnpm check`,
  `node scripts/house.mjs` all clean (only the pre-existing, unrelated
  power-bank-post violations reported, see 2026-12-07's entry below and
  the owner flag already raised separately). Slug:
  `coin-lockers-japan-train-station-quick-tip`. Topic `en/transit`.
- **Stay Spotlight, 2026-12-07: Nine Hours capsule hotel, researched, new
  topic for this column.** Surveyed the 7 existing Stay Spotlight posts
  via an untruncated `grep` (no capsule hotel coverage anywhere on the
  site). AL_Vault and the Drive "Japan Photos" catalog both returned
  zero results, no family visit exists, written in the honest
  no-visit-required register. Researched via direct fetches of Nine
  Hours' own site (concept, stay-services, FAQ, for-women pages) for
  the stated 6+ minimum age and one-capsule-per-person policy, plus
  WebSearch for Hotels.com (`ho1318832384`) and Expedia (`h41182262`)
  property IDs and review ratings (8.4/8.6) for Nine Hours
  Hamamatsucho. First Cabin added as a genuine taller-cabin comparison
  point (Tokyo Cheapo's own "not for couples, not families" line
  quoted directly rather than paraphrased as a stronger claim). Format
  3 (question-title-verdict) fit directly, no reroll needed. Rolled
  length tier 5 (1,300-1,600 words), landed 955 after adding real
  brand-partner amenity detail (Makura no Kitamura pillow, Nikke Shoji
  bedding, TOTO "Warm Pillar" shower) and the gendered-floor logistics
  paragraph; documented short rather than padded, no more genuine
  material to add honestly. Cover: Wikimedia Commons File:Capsule_
  hotel_Tokyo.jpg, found on the first search attempt via `thumburl`,
  no rate-limiting this run. `photoCredits` added (kallerna, CC
  BY-SA 3.0). Zero "real"/"really", zero "actually"/"genuinely", zero
  "'s own". `pnpm build`, `pnpm check`, `node scripts/house.mjs` both
  clean (the only violations `house.mjs` reports anywhere in the
  corpus are 4 pre-existing ones in `power-bank-japan-flight-watt-
  hour-rules.mdx`, unrelated to this post and left untouched per the
  standing instruction not to stage/commit that file; flagged
  separately to the owner since it turns out that file has actually
  been live since 2026-11-10, not an uncommitted draft as the
  `scripts/house.mjs` exemption comment claims). Slug: `nine-hours-
  capsule-hotel-family-tokyo-stay-spotlight`. Topic `en/hotels-stays`.
- **Gear Up Sunday, 2026-12-06: BOYA Mini 2 wireless microphone,
  researched.** Checked `docs/affiliates-reference.md`'s full brand
  list against every existing post to find a genuinely unused one:
  Boya (Tech section, 10% off, `boya.pxf.io/raNyEG`) had never been
  used, confirmed via an untruncated `grep` this time (direct lesson
  from yesterday's Tokyo Dome duplicate). AL_Vault returned zero
  results for camera/mic gear, no personal-use photo exists, written
  in the honest researched register. Boya's own site (by-boya.com)
  isn't reachable from this environment (DNS/network-policy block, not
  a dead site), so pulled real specs and an honest, balanced verdict
  (including real weaknesses: signal dropout past ~20 feet without
  line of sight, an ineffective stock windshield, thin-sounding voice
  on the strongest noise-cancellation setting) from a published
  Digital Camera World review instead, cited as such. Format 13
  (history-led) rolled but rerolled, no genuine historical hook for a
  microphone; landed on 10 (budget-tier: phone mic free, $30 Boya
  Mini 2, $250-350 pro systems), a natural fit for the material. Rolled
  length tier 2 (600-800 words), landed 626. Cover: Wikimedia Commons,
  found on the first search this time (`intitle:wireless
  intitle:microphone`, no rate-limiting this run), a genuine Boya
  product photo. `photoCredits` added (ROCKY, CC BY-SA 4.0). Zero
  "real"/"really", zero "actually"/"genuinely", zero "'s own" (several
  of each caught and cut across drafts). `pnpm build`, `pnpm check`,
  `node scripts/house.mjs` all clean. Slug:
  `boya-mini-2-wireless-microphone-travel-vlogging-cost`. Topic
  `en/travel-prep`.
See `docs/blog-ideas-archive-17.md` for the 2026-11-27 Goose Island IPA
post and the 2026-12-02 Tokyo Dome Giants post (retired 2026-12-05,
duplicate-content retraction) provenance, `docs/blog-ideas-archive-18.md`
for the 2026-11-26 Osaka Castle moat post provenance,
`docs/blog-ideas-archive-19.md` for the 2026-12-01 medication-rules post
provenance (plus a note on six stale bookkeeping bullets dropped from
here), `docs/blog-ideas-archive-20.md` for the 2026-12-02 Ghibli Park post
provenance, `docs/blog-ideas-archive-21.md` for the 2026-12-02 Glico
sign post provenance, and `docs/blog-ideas-archive-22.md` for the
2026-12-03 Grand Front Osaka illumination, 2026-12-04 Hep Five, and
2026-12-05 Kawagoe post provenance, all moved out to stay under cap.
