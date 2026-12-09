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
- **Day Trip Saturday, 2026-12-05: Kawagoe, Saitama, researched, new
  topic for this column.** AL_Vault and the Drive "Japan Photos" catalog
  both returned zero results, no family visit exists, written in the
  honest no-visit-required register. Picked after confirming via `ls`
  that Kawagoe was the one still-uncovered destination from an older
  "obvious day-trip picks" list (Kawagoe/Takao/Himeji/Enoshima, the
  other three now all published). Hook: the merchant quarter's Edo-era
  look is accidental, not preserved on purpose, rebuilt in fire-resistant
  kurazukuri style after an 1893 fire and never torn down since. Format
  13 (history-led) fits that directly, no reroll needed. Transport/
  admission figures (Tobu Tojo Line ~490 yen, Tobu Kawagoe Discount Pass
  ~710 yen round trip, Kitain Temple 400 yen, City Museum combo tiers
  200-600 yen) sourced via a web-fetch agent from Japan Guide's Kawagoe
  pages, dated April 2025 per that site's own "last updated" line,
  flagged in the post as not brand-new rather than presented as current.
  Klook's own Seibu Kawagoe Pass listing 403'd on a direct fetch attempt
  (secondhand pricing from a dated source wasn't confident enough to
  print), used a general `<AffiliateBox query="Kawagoe day trip Tokyo">`
  instead of asserting an unverified number. Added a real Kawagoe
  Matsuri paragraph (360+ year history, 29 dashi floats, UNESCO
  Intangible Cultural Heritage listing) to genuinely reach length rather
  than pad. Cover: Wikimedia Commons, found only after an initial
  generic "Kawagoe" search surfaced a same-named but wrong town (Mie
  prefecture, not Saitama) and had to be re-run with `intitle:Kurazukuri`
  to land on the right one; `action=query` rate-limited several times
  (background retry loop, same pattern as prior Wikimedia blockers),
  `thumburl` download worked immediately once the search itself cleared.
  `photoCredits` added (Dandy1022, CC BY-SA 4.0). Rolled length tier 1
  (450-600 words), landed 515. Zero "real"/"really", zero "actually"/
  "genuinely", zero "'s own" (several of each caught and cut across
  drafts). `pnpm build`, `pnpm check`, `node scripts/house.mjs` all
  clean. Slug: `kawagoe-little-edo-day-trip-tokyo-cost`. Topic
  `en/day-trips`.
- **Food Friday, 2026-12-04: Hep Five, Osaka, real visit, third post
  sourced from the Drive "Japan Photos" catalog, closing out the
  2026-12-02 brainstorm list.** Read all 13 photos individually before
  drafting, per the note left on this entry. No restaurant name
  confirmed for the mapo tofu menu (web search for the exact dish/price
  combo found nothing matching), described honestly as "an izakaya-style
  spot" rather than guessed; also honest that the menu photo doesn't
  prove what was ordered, just what was priced. Real find while
  resolving the open "did they ride the Ferris wheel" question: Klook's
  own listing for the ride shows it closed for maintenance 2025-10-14
  through late April 2026, which fully covers the 2026-04-13 visit date,
  so the absence of a Ferris wheel photo is explained rather than
  assumed. Real cost angle from the same listing: ~1,000 yen on-site vs.
  ~800 yen via Klook. Building history (HEP = "Hankyu Entertainment
  Park," site traces to a 1971 mall, rebuilt/rebranded November 1998)
  verified via web search, used to round out length honestly rather than
  pad. Format 6 (head-to-head) rolled but rerolled, the two real menus
  found aren't substitutable choices for the same meal, no genuine
  comparison to make; landed on 15 (plain declarative). Rolled length
  tier 3 (800-1,000 words), landed 604 after exhausting verified
  material, documented short rather than padded. Real Klook affiliate
  link (activity 15996, confirmed via its own listing). Cover + 2 body
  figures, all three Drive files downloaded and converted PNG-to-JPG
  with ImageMagick: `1X6xEajIrvKLBMpQEjf7XwLJr9wateHVH` (cover),
  `1U6ndbZ_1vEwhtscbw31TNYnln1bsCtUR` and
  `1d-JgM1Ys8Dk6Mijv_7pkjtQdQDfOE93a` (body), noted here against reuse.
  Zero "real"/"really", zero "actually"/"genuinely", zero "'s own"
  (caught several across drafts). `pnpm build`, `pnpm check`,
  `node scripts/house.mjs` all clean. Slug:
  `hep-five-osaka-mascots-ferris-wheel-cost`. Topic `en/osaka`.
- **Throwback Thursday, 2026-12-03: Grand Front Osaka's Harry Potter
  Christmas illumination, real visit, second post sourced from the
  Drive "Japan Photos" catalog.** One of the two gaps found in the
  2026-12-02 brainstorm pass. AL_Vault returned zero results for "Grand
  Front Osaka Harry Potter illumination," confirming new material. Real
  visit: 2022-11-15, the "Grand Wish Christmas 2022" Harry Potter
  collaboration (confirmed via signage visible in the photo itself:
  house banners, a 13m tree built from Hogwarts windows/staircase, a
  "GRAND WISH CHRISTMAS 2022" sign at its base), then into Umekita
  Plaza for an illuminated bicycle sculpture and lit gingko trees.
  Researched the current season independently rather than assuming it
  repeats: 2026's "Grand Wish Christmas" runs November 4-December 25,
  an "Evergreen Forest Tree" theme (not a Harry Potter repeat), ~510,000
  bulbs, free, confirmed via multiple sources including the event's own
  press material. Cover + 2 body figures, all three Drive files
  downloaded and converted PNG-to-JPG with ImageMagick:
  `12Az5lSKgHpMYDDhrZdDGu1vhbDEMc_8-` (cover),
  `1p6dLQ65zlE8M9xJkOXn2-qKKwybsuiCB` and
  `1x-MrBPrAv1XgR4JbAsx0bcbqUyhWsVZf` (body), noted here against reuse,
  no `mark_photo_used` equivalent for this source. Format 4
  (myth-correction) rolled but rerolled once per CLAUDE.md's allowance,
  no genuine myth to correct here, landed on 13 (history-led: opens with
  the real fact that the theme changes nearly every year). Rolled length
  tier 1 (450-600 words), landed 457. Real Klook product found for a
  nearby paid add-on (Umeda Sky Building observatory, activity 35861,
  genuinely walking distance) rather than forcing one onto the free
  illumination itself. Zero "real"/"really", zero "actually"/
  "genuinely", zero "'s own". `pnpm build`, `pnpm check`,
  `node scripts/house.mjs` all clean. Slug:
  `grand-front-osaka-harry-potter-christmas-illumination`. Topic
  `en/osaka`.
- **Off-cycle, 2026-12-02, prompted directly by the site owner: the
  Dotonbori Glico sign going dark.** Real, timely news the owner
  flagged from memory (lights off, a 7th version coming); confirmed
  independently via web research rather than taken on their word
  alone: the sixth-generation sign's lights did go dark at midnight
  2026-11-30, a planned renovation (not a malfunction), 7th-generation
  sign expected spring 2027, running pose confirmed staying. Owner
  also specifically recalled Takuma Sato's Indy 500 win being
  celebrated on the sign; verified rather than assumed correct,
  via a Japanese-language search turning up two confirmed, dated
  tributes (a 60-second video June 1-7, 2017 after his first win; his
  actual finish-line pose aired on the sign every 15 minutes from
  sunset to 10pm, September 4-17, 2020, after his second), both
  sourced to Japanese automotive media (car.watch.impress.co.jp).
  Owner also asked for Wikimedia Commons images of older sign
  generations: found real, specific, dated candidate files via the
  Commons search API (pre-2014 photos showing the 5th-generation
  sign, e.g. "Glico Man sign, Dotonbori.JPG", 2013), but every actual
  download attempt (search API follow-up calls, the direct upload
  server, even the Special:FilePath redirect workaround) hit
  persistent 429 rate-limiting throughout, unresolved as of
  publishing; flagged to the owner rather than silently dropped or
  guessed at, with the real candidate filenames preserved here for a
  retry. Used 2 real, previously-unused family AL_Vault photos from
  the family's 2023-06-08 Dotonbori evening instead
  (`e6450562-ddf2-4923-a9e9-d95657296876` cover,
  `22b87d2c-5ab2-489f-a8e9-f4936587d36d` body), `mark_photo_used`
  called. Length tier 3 (807 words), format 15 (plain declarative).
  No forced affiliate link, a news/history post with nothing to book.
  Zero "real"/"really", zero "actually"/"genuinely", zero "'s own"
  (caught several of each across drafts). Topic `en/osaka`. Slug:
  `glico-sign-dotonbori-dark-seventh-generation`.
  **2026-12-02 follow-up, owner pushed back on dropping the Wikimedia
  images ("we've done this before, figure it out"):** root cause
  wasn't a dead endpoint, it was hitting `upload.wikimedia.org`
  (full-res and its `Special:FilePath` redirect) directly, which 429s
  hard and repeatedly; `thumb.wikimedia.org`, the actual `thumburl`
  the imageinfo API returns, worked on the first or second try every
  time once used instead (confirmed, documented in CLAUDE.md's Images
  section already, missed on the first pass this time). A long
  background retry loop against the wrong host did eventually get the
  imageinfo metadata through after 14 tries, which is what surfaced
  the real author/license/date and pointed at the fix. Both candidate
  files downloaded clean via the thumb host: "Glico Man sign,
  Dotonbori.JPG" (Schellack, CC BY-SA 3.0, night, March 2013) and
  "Neon sign of Dotonbori daytime.JPG" (Sakaori, CC BY-SA 3.0, August
  2012); Commons category tags on both independently confirm the
  5th-generation sign went up in 1998, a fact folded into the body
  text. Both placed in a side-by-side grid in the "What came before"
  section, `public/reference/`, `photoCredits` added (2 entries).
  Rebuilt, re-checked, house-lint clean.
- **Klook Wednesday, 2026-12-02: Ghibli Park ticket, Aichi, researched,
  new theme-park topic.** Priority list in
  `docs/klook-priority-activities.md` was exhausted (confirmed
  2026-11-25), so found this one fresh via web research, then
  confirmed it was in the Drive export after all (`grep -i ghibli` on
  the full CSV, 12 rows, matched activity id 132673 exactly: $26.35
  USD, 4.5 stars, 1,190 reviews). Format 13 (history-led) fit
  naturally: opened with the real, verified fact that Dondoko Forest's
  Satsuki and Mei's House was built for the 2005 Aichi Expo, 17 years
  before Ghibli Park itself opened on the same grounds. Image sourcing
  was unusually hard this run: Wikimedia Commons rate-limited on every
  attempt (multiple retries, same recurring issue), the live Klook
  activity page 403'd, the official ghibli-park.jp page had no usable
  photo, and the Aichi tourism board page 503'd, all before the Drive
  export's own `Image URL 1`/`Image URL 2` columns (real Klook-hosted
  photos, confirmed genuine via EXIF) solved cover + one body image.
  Real affiliate link via the Drive export's exact aid=42202/
  aff_adid=1184628 pattern (same account used for the teamLab/sumo
  Klook Wednesday posts), `KlookCodeBox` included. Length tier 3
  (800-1,000) rolled; landed at 711 words after exhausting genuine
  material (two-tier ticket system, timed entry, each area's real
  contents, the Ghibli Museum Mitaka distinction, getting there from
  Nagoya), documented here per the length-tier honesty rule rather
  than padded. Zero "real"/"really", zero "actually"/"genuinely",
  zero "'s own" (caught 1, 2, and 1 respectively across drafts).
  Topic `en/theme-parks`. Slug: `ghibli-park-ticket-klook-price`.
- **Quick Tip Tuesday, 2026-12-01: medication rules for bringing
  prescriptions to Japan, researched, new safety topic.** Format 3
  (question title) fit naturally. Length tier 6 (1,600-2,000) rolled;
  landed at 955 words and stopped deliberately rather than padding a
  legal/safety topic with unverified specifics (e.g. the psychotropics
  quantity table lives in a separate PDF never read, so exact mg
  thresholds per drug were correctly left unstated rather than
  guessed), documented here per the length-tier honesty rule. Primary
  source fetched and quoted directly via a web-fetch agent:
  `ncd.mhlw.go.jp/en/application2.html` (Japan's Ministry of Health,
  Labour and Welfare Narcotics Control Department FAQ), not secondhand
  summaries, specifically because initial WebSearch results showed
  real, unresolved disagreement across third-party sources on
  Vyvanse's status; the primary source resolved it cleanly
  (importable with an advance permit, not banned) and that's what got
  published, with Adderall's flat ban kept to the ministry's own exact
  wording. Deliberately did not claim a direct-source quote for
  customs-enforcement consequences (arrest/confiscation), since that
  came from secondary sources only, not the fetched primary page,
  kept vague rather than overclaiming. Cross-linked to the existing
  travel-insurance post (genuine, relevant, not forced). No affiliate
  link: nothing in the Quick Tip Tuesday lineup (telecom, Amazon)
  genuinely fits a legal/safety topic with no product to sell, per
  CLAUDE.md's explicit "don't force one in" allowance. Cover: AL_Vault
  photo `b7ec073a-77e8-420d-bb5b-65fabcc3917d` ("Lily's Carry-On Crew
  Leaving Tokyo", Haneda, a flight departure not an arrival/customs
  moment, honestly captioned as general pre-flight packing context
  rather than implying it depicts entry into Japan). `mark_photo_used`
  called. Zero "real"/"really", zero "actually"/"genuinely", zero
  "'s own" (caught 1, 1, and 3 respectively across drafts). Topic
  `en/travel-prep`. Slug:
  `medication-rules-bringing-prescriptions-japan`.
- Moved the 2026-11-30 Disney Celebration Hotel "Done" entry out to
  `docs/blog-ideas-archive-16.md` to stay under the house-lint
  400-line cap.
- Moved the 2026-11-29 AirTag "Done" entry out to
  `docs/blog-ideas-archive-16.md` to stay under the house-lint
  400-line cap.
- Moved the 2026-11-28 Himeji Castle "Done" entry out to
  `docs/blog-ideas-archive-16.md` to stay under the house-lint
  400-line cap (that archive file is now at 87 lines).
- Moved the 2026-11-14 through 2026-11-18 "Done"/meta-entries out to
  `docs/blog-ideas-archive-15.md` (now 336 lines) to stay under the
  house-lint cap; also cut a leftover "own" in the moved text.
- Moved the 2026-11-19 Round1 karaoke "Done" entry out to
  `docs/blog-ideas-archive-15.md` to stay under the house-lint
  400-line cap (that archive file is now at 372 lines).
- Moved the 2026-11-20 Osaka Namba bar-hopping tour "Done" entry out to
  a new `docs/blog-ideas-archive-16.md` (archive-15.md was already at
  its own 372-line cap) to stay under the house-lint 400-line cap.
See `docs/blog-ideas-archive-17.md` for the 2026-11-27 Goose Island IPA
post and the 2026-12-02 Tokyo Dome Giants post (retired 2026-12-05,
duplicate-content retraction) provenance, and `docs/blog-ideas-archive-18.md`
for the 2026-11-26 Osaka Castle moat post provenance, both moved out to
stay under cap.
