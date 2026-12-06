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
- **Throwback Thursday, 2026-11-26: Osaka Castle moat at dusk, a real
  visit, June 2023.** The Drive photo batch job hit the account's
  spend limit mid-run this morning (resets 2026-11-28), so instead of
  waiting idle, checked AL_Vault directly for today's real-visit post.
  Bounded search (Osaka/Kobe/Nara/Kyoto city filters, an "Osaka Castle"
  text search) found 4 unused real photos (dusk moat views, a heron)
  from a June 2023 Osaka stay, distinct from the 2 already used in the
  existing `osaka-castle-vs-tsutenkaku-tower-osaka.mdx` (which turned
  out to be from a different, more recent March 2026 visit, not the
  same trip as first assumed). Picked a narrower angle than that
  existing post to avoid duplicating its ticket-price comparison: the
  free moat walk itself, explicitly cross-linked to the existing post
  for the paid-tower numbers rather than repeating them. Real detail
  used from the photos' own AI captions: a specific "17-minute walk
  from where we were staying, and we kept coming back to it" line,
  and the heron sighting. Rolled format 4 (myth-correction); fit
  because the real material supports an actual correction (the
  tower felt like the implied point, the free moat turned out to be
  what the family kept returning for across visits years apart).
  Reused the existing post's already-verified castle history rather
  than re-researching it, credited with a cross-link. Added one
  researched "getting there" section (3 real station options and
  walk times, cross-checked across multiple sources) per CLAUDE.md's
  own suggestion for genuinely earning length. Rolled length tier 5
  (1,300-1,600 words); the real material, narrower than that tier
  needs, honestly supported 949 words after two genuine additions
  (getting-there, the cross-trip note), landed well short rather than
  padded or invented further. Zero "real"/"really", "actually"/
  "genuinely", or source-citation "own" in the published body. Cover
  and 3 in-body photos from AL_Vault, `mark_photo_used` called.
  `pnpm build`, `pnpm check`, `node scripts/house.mjs` all clean.
  Slug: `osaka-castle-moat-sunset-free-view-worth-it`. Topic `en/osaka`.
- **Food Friday, 2026-11-27: a Goose Island IPA at an unnamed Asakusa
  pizza spot, real photo + research.** Bounded AL_Vault search (text
  "restaurant," then "pizza") found several already-covered clusters
  before landing on one real, unused photo: a close-up of a green-
  labeled IPA bottle, October 24, 2023, no restaurant name attached.
  Identified the beer from the photo itself rather than guessing: the
  label's "55 IBU" figure and hop-and-star mark matched Goose Island
  IPA exactly on a WebSearch cross-check, an American Chicago-born
  brand, not a Japanese one. Researched its real Japan history (entered
  the market 2016, has run its own restaurant tie-ins since, including
  a burger-chain promotion) rather than treat the find as unexplained.
  Added real supporting context: mainstream lager being the Japanese
  restaurant default, craft beer skewing to dedicated bars at ¥1,000-
  1,300/pint in Tokyo, and Yoho Brewing's Aooni as the more common
  convenience-store-shelf counterexample. No affiliate link, nothing
  on the page is genuinely bookable or a matching product. Rolled
  format 7 (artifact-driven, the bottle itself as the subject, title
  names the artifact not the venue) and length tier 1 (450-600 words);
  landed at 457 after one genuine addition (the US-vs-Japan branding
  name difference, "Goose Island IPA" vs. "Goose IPA"). Zero "real"/
  "really", "actually"/"genuinely", or source-citation "own" in the
  published body (multiple of each caught and cut across drafts).
  Cover and one in-body photo from AL_Vault, `mark_photo_used` called.
  `pnpm build`, `pnpm check`, `node scripts/house.mjs` all clean.
  Slug: `goose-island-ipa-asakusa-pizza-spot-japan`. Topic
  `en/budget-food`.
- **Off-cycle, 2026-12-02, prompted directly by the site owner: Tokyo
  Dome Giants baseball game, real visit, first post sourced from the
  Drive "Japan Photos" catalog rather than AL_Vault.** AL_Vault returned
  zero results for "Tokyo Dome baseball," confirming this is new
  material the Drive catalog unlocks. Two real visits found in the
  index: 2024-05-22 (Giants vs. Chunichi Dragons, confirmed via the
  photographed scoreboard) and 2025-09-11. Used both: the 2024 visit for
  the cover (family selfie), a stadium-beer figure, and a scoreboard
  figure; the 2025 visit folded into a short "we went back" section
  (mascots, Dippin' Dots, the train ride home) rather than a second
  post, since neither visit alone fully filled the rolled length tier.
  Three Drive files downloaded (`download_file_content`, converted
  PNG-to-JPG with ImageMagick since PIL is broken in this environment):
  `137kdJmtYVl0DD3n6o_LgrVU4I1p42q1N` (cover), `1tkhbNBvJSLtQh1UP_X7CpSy1G1zJectW`
  and `1GF8WSqcREKN1sC_ckxeZz9_zU9Fjy58T` (body figures), noted here so a
  later post doesn't reuse them, no `mark_photo_used` equivalent exists
  for this source. Current 2026 Tokyo Dome Giants ticket pricing (three
  date categories, I/II/S) pulled via a direct fetch of the official
  ticket page, not just search snippets; stadium beer/hot dog prices
  cited from an aggregated 2025 report and dated as such rather than
  presented as current. Real Klook product found and added
  (`22618-yomiuri-giants-baseball-match-ticket-tokyo`, ~4.9 stars/131
  reviews), `<KlookCodeBox>` included. Rolled length tier 4 (1,000-1,300
  words), landed 820 after exhausting genuine material from both visits;
  documented short rather than padded. Format 5 (narrative-first, cost
  as payoff), used with first-person "we" since this is a real visit,
  not the no-visit-required register the format's usual pairing implies.
  Zero "real"/"really", one "actually" (title only, under the soft cap),
  zero "'s own". `pnpm build`, `pnpm check`, `node scripts/house.mjs`
  all clean. Slug: `tokyo-dome-giants-baseball-game-cost`. Topic
  `en/tokyo`.
  **Retired, 2026-12-05 weekly audit:** an untruncated `grep` (the
  original check piped through `head -3`, which silently dropped the
  match) turned up three pre-existing posts already covering this exact
  2024-05-22 visit in real depth: `yomiuri-giants-tokyo-dome-baseball-
  game-cost.mdx` (the identical seat-price table and Klook link),
  `tokyo-dome-chunichi-dragons-giants-family-evening-game.mdx` (the same
  Dragons game, same 4-2 score, far more specific: NPB/Dragons history, a
  fan's actual jersey name verified against the Dragons roster, oendan
  cheering culture, the Lucky 7 towel tradition, stadium construction
  history), and `tokyo-dome-stadium-beer-price-worth-it.mdx` (the same
  vendor-beer detail). All three already cross-link each other as "our
  other Tokyo Dome posts," a clean trio; this post was an uninvited
  fourth that re-covered the same ground with less depth, and the one
  piece that was new (a short 2025-09-11 return visit) wasn't enough on
  its own to justify a separate post. Deleted the post and its 3 local
  images (not used elsewhere, confirmed via `grep` first); nothing
  else on the site linked to it. The 3 Drive file_ids
  (`137kdJmtYVl0DD3n6o_LgrVU4I1p42q1N`,
  `1tkhbNBvJSLtQh1UP_X7CpSy1G1zJectW`,
  `1GF8WSqcREKN1sC_ckxeZz9_zU9Fjy58T`) are unused again, the "noted here
  against reuse" line above no longer applies. Lesson for future
  research: `grep -l ... | head -N` is a correctness bug when used as a
  duplicate-topic check, not just an output-length convenience, it can
  silently hide the exact match being searched for; a topic check needs
  the full, unclipped list.
