# Blog article ideas, archive 25

Older "Done" entries moved out of `docs/blog-ideas.md` to keep it under
the house-lint 400-line cap. Oldest entries in the lowest-numbered
archive file; see `docs/blog-ideas.md` for the current backlog and the
active provenance log.

## Done (archived)
- **Stay Spotlight, 2026-12-21: Henn na Hotel Tokyo Asakusabashi,
  researched, no family visit, new brand for this column.** AL_Vault
  checked first (hotel room/ryokan text search), only Japan-relevant
  hits were already-used photos tied to the existing Minn-Kappabashi
  post, no fresh real stay to draw on. Picked Henn na Hotel for a
  genuine myth-vs-reality angle: the chain's "world-first robot-
  staffed hotel" branding is still current in its own marketing, but
  2019-era reporting (NBC, NPR) documented the original robot
  workforce being cut by more than half after real operational
  problems (accent-recognition failures, false overnight voice-
  assistant activations), stated plainly rather than repeating only
  the marketing version. **Caught a real mistake mid-draft and fixed
  it before it reached a commit**, same mistake class as the
  2026-12-18 retraction: wrote a specific Wikimedia filename and
  photographer credit from memory/inference without verifying it
  existed first. Checked via the Commons API before using it, that
  exact filename didn't exist; found and visually confirmed a real
  substitute (`File:Henn na Hotel - Reception robots.jpg`, PanierAvide,
  CC BY 4.0, genuinely shows reception robots at a Henn na Hotel in
  Halloween costumes) before publishing instead. Also found a genuine,
  verified naming detail along the way: "Henn na" (変な) commonly means
  "strange," but the kanji 変 also means "change," and the company's
  founder has stated the name is meant as the second reading, a real
  double meaning rather than a single fact either way. Format 15
  (plain declarative) rolled and fit without a reroll. Rolled length
  tier 5 (1,300-1,600 words); landed at 708 after two genuine
  expansion passes (the name-meaning section, more robot-history
  detail), documented short rather than invented further: a single
  hotel property has a naturally bounded set of verifiable facts past
  history/amenities/booking logistics. Live pricing unconfirmable
  (Expedia 429'd, Hotels.com 503'd at check time), stated honestly
  rather than guessed, pointed to the live listing instead. Affiliate
  links: specific Expedia and Hotels.com property pages found via
  search, wrapped with `expediaRedirect`/`hotelsRedirect` per the
  established pattern, not the generic query fallback. Zero crutch
  words (real/really, actually/genuinely, 's own all at zero, several
  caught and cut across drafts). `pnpm build` (267 pages), `pnpm
  check` (0 errors, 2 pre-existing hints), `node scripts/house.mjs`
  all clean. Topic `en/hotels-stays`. Slug: `henn-na-hotel-
  asakusabashi-robot-staff-stay-spotlight`.
- **Events scout, 2026-12-21: Sapporo Snow Festival 2027, researched,
  no family visit, new location for the site.** Full search/sourcing
  detail lives in `docs/events-scout.md`'s own log, not repeated here:
  verified directly against the organizer's site (snowfes.com),
  caught and corrected my own first-pass summary of the 1950 founding
  (junior AND senior high school students, not just high schoolers),
  flagged a real source disagreement on Otaru's overlapping festival
  dates rather than picking one silently. No Hokkaido topic file
  existed at all, created `src/data/topics/en/hokkaido.json` (order
  20, reef accent) rather than force this into an unrelated topic.
  Format 3 (question title) fit directly, no reroll needed. Rolled
  length tier 4 (1,000-1,300 words), landed at 761 after two genuine
  expansion passes, documented short rather than padded: a once-a-year
  free festival has a fairly narrow set of verifiable facts once
  admission/dates/access are covered. Cover: real CC BY-SA 3.0
  Wikimedia Commons photo of Odori Park at night, visually confirmed,
  `photoCredits` added. General `<AffiliateBox>` (Sapporo search),
  no specific bookable product exists since admission is free. Zero
  crutch words (real/really, actually/genuinely, 's own all at zero,
  many caught and cut across drafts, this one needed more fixes than
  usual). `pnpm build` (265 pages), `pnpm check` (0 errors, 2
  pre-existing hints), `node scripts/house.mjs` all clean. Topic
  `en/hokkaido`. Slug: `sapporo-snow-festival-2027-worth-it`.
- **Klook Wednesday, 2026-12-23: JAPANKART Tokyo Bay/Ginza/Akihabara
  go-kart tour, researched, no family visit.** The queued 2026-12-18
  owner-request idea, confirmed Wednesday-appropriate on 2026-12-22
  (has a Klook listing, activity 13560). Both JAPANKART's official
  site (japankart.com, bot-check interstitial) and the Klook listing
  page itself (403) blocked direct fetch; worked around it with
  WebSearch plus a LiveJapan mirror of the same Klook listing, which
  loaded cleanly. **Could not verify the Osaka-branch-closing detail
  from the owner's original email**: general web search turned up
  nothing, and Klook/Headout/Rakuten all still list an active
  JAPANKART Osaka Castle location (activity 119916) as of this check,
  which contradicts rather than confirms a closure. Left the Osaka
  closure claim out of the post entirely rather than publish something
  unverifiable and apparently contradicted; the post covers only the
  Tokyo route, which is independently confirmed and bookable. Pricing
  genuinely varies by platform/date (7,000 yen per LiveJapan, ~$55.60
  per Klook's own snippet, roughly $45-65 overall), stated as a range
  rather than one invented number, same honest-uncertainty pattern as
  the Reading Eggs/NordPass call. License requirement (valid Japanese
  license, 1949 Geneva IDP, or SOFA license, no refund without one)
  confirmed from two independent listings. Added a short section
  explicitly distinguishing this from the site's two existing Street
  Kart posts (different operator, different route, not a duplicate
  topic). Cover and one body image: real JAPANKART promotional photos
  found via a LiveJapan page mirroring the Klook listing (hosted on
  Klook's own res.klook.com CDN), both visually confirmed via the Read
  tool before use, not trusted from filename/context alone, same
  discipline as the Commons-verification lesson. No photoCredits block
  (non-CC booking-site photo, per Images section). Format 2 (free-vs-
  paid split) rolled first and didn't fit, nothing here is free,
  rerolled to format 8 (itemized breakdown), fit well. Length tier 1
  rolled, landed 525 words, genuinely short material (one activity, one
  operator) rather than padded. Real Klook affiliate link via
  `klookRedirect` to the specific activity page, `<KlookCodeBox>`
  included. Topic `en/tokyo`, matching the existing Street Kart posts.
- **Quick Tip Tuesday, 2026-12-22: escalator etiquette, which side to
  stand, researched, no family visit required.** JAPANKART idea (queued
  2026-12-18) checked first and set aside for Klook Wednesday instead:
  it does have a Klook listing (activity 13560, "Official Japan Go-Kart
  in Tokyo Bay & Ginza/Akihabara by JAPANKART"), which per that entry's
  own note means it fits Wednesday's column better than today's. Picked
  escalator stand-side instead, a genuine gap (no post touches it).
  Regional split confirmed from multiple sources: Tokyo stands left
  (no official origin, informal habit, loosely linked to left-side
  vehicle traffic, a samurai-sword theory is unsourced forum folklore
  only, not repeated as fact), Osaka stands right (traced to a 1967
  Hankyu Umeda Station announcement, stopped in 1998 but the habit
  stuck), Kyoto splits by train line (JR/subway lean left, Hankyu/
  Keihan/Kintetsu lean right). Added international context (London
  Underground right since 1911, Hong Kong left) to support the length
  roll honestly rather than padding. Safety-ordinance material (Saitama
  2021, Nagoya 2023, both no-penalty "stand still" rules, 1,550 Japan-
  wide escalator injuries 2018-2019 per government count) sourced from
  Japan Times, SoraNews24, elevatorworld.com, and others, cross-checked
  across several outlets rather than one. Wikimedia Commons API was
  rate-limited ("too busy") for over 15 minutes across several retries,
  genuinely exhausted the retry-on-delay allowance in CLAUDE.md's
  Images section rather than giving up after one try; used a real
  AL_Vault Tokyo escalator-panel photo (uuid `6db5707d-...`, already
  used once in the `suica-pasmo-icoca-ic-card-japan` post, reuse across
  posts is fine per the tool) as the cover instead, captioned honestly
  for what it actually shows (a safety-sign closeup with riders visible
  in the mirror reflection), not oversold as a stand-side illustration.
  Format 2 (free-vs-paid split) rolled first and didn't fit, no money
  changes hands on an escalator, rerolled to format 14 (direct
  address), documented here per the one-reroll allowance. Length tier 4
  rolled, landed 1,016 words. No affiliate link, nothing on the page is
  bookable, same bucket as the trash-can and coin-locker posts.
  **Owner correction, 2026-12-23:** the closing verdict wrongly implied
  the family blocks the whole escalator with three kids in tow. Owner
  was understandably upset, they line up single file and follow local
  custom. Fixed that line and the kids-advice section to say so
  plainly, rebuilt/checked clean, pushed same day.
- **Throwback Thursday, 2026-12-24: the Iriya Minami Park "found it
  twice" post, PUBLISHED THEN RETRACTED same day on the owner's sharp
  correction (2026-12-25).** Wrote and shipped a post whose entire
  subject was this site's own photo-cataloging process: cross-checking
  one photo's GPS coordinates against an already-published post's
  photo, narrating a mistake in how a past post was framed. No travel
  value to a reader at all, pure behind-the-scenes content that had no
  business being a public post rather than a provenance-log entry.
  Owner's exact words: "WTF is this article? Why on earth would a
  reader want to read about YOUR mistake in writing articles... dont
  give the reader these photo meta details and bullshit." Reverted via
  `git revert` (commit `85eebf2`, revert `252ddea`), pushed same day,
  restoring the original `iriya-minami-park-taito-free-playground-
  worth-it` post to its unmodified wording too (the small cross-link
  edit made to it was part of the same mistake). **Root cause and
  fix:** added a new `## Reader test` section to `CLAUDE.md` (right
  before "Daily article routine," applies to every routine, not just
  daily posts): before publishing, read the post as a stranger who
  wants to know what something costs or is worth doing, not as whoever
  researched it, and if a human reader has no reason to care, it isn't
  ready. Photo-sourcing notes, corrections, and any other behind-the-
  scenes process belong only in this file's provenance log, never in
  a published post. The underlying GPS-match finding itself (the two
  visits really are the same park, 5.4 meters apart) is still true and
  still interesting as an internal note, just never should have been
  the subject of a reader-facing article. No new post published today
  to replace it; today's Throwback Thursday slot goes unfilled rather
  than force a second rushed pick after this one.
- **Food Friday, 2026-12-25: KFC's Japan Christmas menu, researched, no
  family visit, first post written under the new Reader-test rule.**
  No queued idea for today; picked a timely, well-documented topic
  (publishing on Christmas Day itself) rather than a generic food
  comparison. AL_Vault checked first for a real family KFC-in-Japan
  visit, none exists. Current 2026 pricing confirmed via a Japanese
  gourmet-news article (gourmet.watch.impress.co.jp), not a tourist
  blog's possibly-stale figures: Barbecue Chicken Combo 2,890 yen,
  Pair pack 3,090 yen, Christmas Packs S/A/B/C 3,550-5,790 yen, Party
  Barrel Original/Variety 5,990 yen (early-bird 5,490 yen by Dec 13,
  already past by publish date, stated as such rather than presented
  as current). History (1970 Nagoya store opening, Takeshi Okawara's
  1974 "Kentucky for Christmas" campaign) cross-checked across several
  outlets; flagged the specific foreign-customer origin anecdote as
  company retelling, not independently verified, rather than repeated
  as settled fact. Format 10 (budget-tier framing) rolled and fit
  directly, no reroll. Length tier 3 rolled, landed 923 words after
  one genuine expansion pass (why chicken instead of turkey, the
  Christmas Eve vs. Christmas Day distinction). Cover: Wikimedia
  Commons, a real CC0 overhead photo of actual KFC Japan Christmas
  food boxes (Syced, "Christmas in Japan: KFC"), visually confirmed
  before use; Commons API itself stayed rate-limited ("too busy") on
  the search endpoint for a third straight day this week, worked
  around it by getting a specific candidate filename from the English
  Wikipedia "KFC in Japan" article first, then verifying that exact
  file via the non-search `action=query&titles=` endpoint, which
  wasn't affected by the same limit. `photoCredits` added. No
  affiliate link: nothing about picking up a fast-food order is
  bookable through Klook/GYG/Expedia/telecom, same no-affiliate bucket
  as the trash-can and coin-locker posts. Read the finished draft
  against the new CLAUDE.md "Reader test" before publishing: does a
  traveler planning a Japan trip over Christmas get something useful
  out of this, yes, kept it. Topic `en/budget-food`. Slug:
  `kfc-christmas-japan-price-tiers-barrel-cost`.
- **Day Trip Saturday, 2026-12-26: Ghibli Museum Mitaka, researched, no
  family visit, genuine gap found.** AL_Vault checked first, zero
  results for Kawaguchiko/Ghibli Museum/Mitaka, no family visit exists.
  The existing Ghibli Park post already name-drops the Mitaka museum as
  a separate attraction but the museum itself had never been covered,
  confirmed via grep. Core hook: tickets sell in one monthly window
  (10am JST, 10th of the preceding month) with no door sales at all,
  confirmed directly from the museum's own official ticket-information
  page. Pricing by age tier (1,000/700/400/100 yen, free under 4) also
  pulled from the official page, not a secondary source. Format 7
  (artifact-driven) rolled first and didn't fit, no family visit means
  no receipt/ticket artifact to build around, rerolled once to format
  14 (direct address), fit well. Length tier 4 rolled, landed 1,127
  words after two genuine expansion passes (what the ticket actually
  includes inside, pairing the visit with the adjacent Inokashira Park
  and zoo). **Caught myself about to repeat the exact mistake flagged
  earlier this month**: wrote a specific Commons filename and
  photographer credit from inference before verifying it, same mistake
  class as the Henn na Hotel near-miss. Self-caught this time before
  even finishing the draft (not at the pre-publish check), set the
  post to `draft: true` as a safety net while sorting out the image.
  Commons' API then stayed rate-limited ("too busy") through multiple
  long waits (cumulative 10+ minutes across the session, on top of
  every other day this week), worse than usual, eventually gave up on
  Commons entirely rather than keep burning time. Fell back to the
  documented booking-site-photo convention instead: found a genuine,
  currently-tracked Klook activity (id 619, a Ghibli Museum + Edo-Tokyo
  Open Air Architectural Museum guided bus tour, $175.25, 4.7/390
  reviews) via the Drive "Brand Assets" high-earning-activity CSV
  export, used its Image URL column as the cover (visually confirmed
  via the Read tool: the actual museum exterior, sign and all), and
  used that exact CSV row's redirect URL as-is for the affiliate link
  per CLAUDE.md's own instruction for that export, not a guessed
  `klookRedirect` URL. Described the tour accurately in the post as a
  bundled full-day package (lunch, a second museum, round-trip
  transport, a teacup souvenir) rather than implying it's a plain
  ticket, since that's genuinely what the row is. No `photoCredits`
  block, matching the established no-credit convention for Klook-
  hosted promotional images (same as Art Aquarium Museum, Ghibli Park).
  Zero crutch words in the published body. `house.mjs`, `pnpm check`
  (0 errors, 2 pre-existing hints), `pnpm build` (271 pages) all clean.
  Read against the CLAUDE.md "Reader test" before publishing. Topic
  `en/day-trips`. Slug: `ghibli-museum-mitaka-ticket-release-day-trip`.
