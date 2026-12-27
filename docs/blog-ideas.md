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

**2026-12-17, Japan Photos Drive-catalog sweep (owner: stop flagging the
OAuth issue, start actually using the catalog for posts, not just
AL_Vault).** Cross-referenced all 341 folders in the Drive "Japan Photos"
index against every existing post topic; two genuine, real-visit, zero-
overlap finds surfaced:
- ~~Tsukishima monjayaki~~ **DONE, see 2026-12-18 entry below.**
- ~~Yumenoshima Tropical Greenhouse~~ **RETRACTED, see 2026-12-18 note
  below, do not reuse these photos or this topic as a real-visit post.**

Both leads from this sweep are now resolved (one published correctly,
one retracted). Confirmed via the index CSV's own EXIF-derived titles,
not guessed; cover/body images come straight from this same Drive
folder per the "Images" section in `CLAUDE.md` (download, convert to
.jpg, `public/reference/` or `src/assets/covers/`, no `photoCredits`
needed). Pick another Drive-catalog find next, freshly cross-checked
per the 2026-12-18 note below, same priority as AL_Vault, before
falling back to a no-visit researched post. See
`docs/blog-ideas-archive-15.md` for the 2026-10-24 AL_Vault sweep
provenance (resolved) if it's needed again.

**2026-12-18, retraction and Drive-catalog caption warning (owner's
direct correction).** The 2026-12-17 "Yumenoshima Tropical Greenhouse"
post was wrong on two counts: the family has never been to Yumenoshima,
and the photos used (file_ids `1SC7TY7SiC_x0oMyCRCcJbsPcEjORrOOl` and
`12uGFLncdVTHMAFPBliUSD9JvsyXg_rbW`, "Koto, December 5, 2022" folder) are
actually from teamLab Planets Tokyo's Floating Flower Garden room (real
hanging orchids over a mirrored pool, a signature teamLab installation,
not a literal greenhouse), confirmed by the owner directly. teamLab
Planets Tokyo is already covered
(`teamlab-planets-tokyo-ticket-price.mdx`, which doesn't currently
mention the Floating Flower Garden room by name, a possible future
enhancement to that existing post using these two now-correctly-
identified photos, not attempted here pending the owner's go-ahead given
today's mistake). Reverted the bad post immediately (`git revert`, commit
37882ec), pushed before this note was written.

Root cause: the Drive index CSV's own `title`/`description` fields for
that folder describe the photo's visual content accurately enough
("orchid greenhouse," reflecting pool) but the folder name ("Koto,
December 5, 2022") and caption don't name the actual venue, and a real
greenhouse (Yumenoshima, also in Koto ward) and teamLab's digital-art
flower installation look similar enough in a still photo to be
genuinely mistaken for each other, which is what happened here. Lesson
for every future Drive-catalog pick: a caption describing *what's
visible* in a photo is not the same as confirming *where* it is. Before
treating any Drive-catalog folder as a real visit to a specific named
place, cross-check the GPS coordinates against that place's actual
address/coordinates (not just trust the folder name or caption text),
and watch for giveaway signs of a teamLab/digital-art installation
(projected or deliberately staged lighting, mirrored floors, an
otherwise-generic "garden" or "forest" description) before calling
something a literal real-world greenhouse, garden, or park. Also
discovered while attempting to correct the catalog itself: the
Google_Drive `update_file` tool only updates file metadata (title,
description, parent folder, etc.), it cannot write new file content, so
the daily Drive-indexing job's own instruction to "update rows... via
update_file" can't actually persist new CSV rows or caption fixes the
way it's written. Flagged to the owner in chat; the CSV content itself
is unchanged (still says "orchid greenhouse" for this folder) until a
real fix is worked out.

## Done
- **Gear Up Sunday, 2026-12-27: Outschool, researched, no family visit,
  picked from the affiliates-reference.md Education bucket.** AL_Vault
  checked first for real Outschool usage, nothing exists, written in
  the honest no-visit register (caught and fixed a draft sentence that
  implied a first-hand usage claim before publishing, reworded to the
  honest "a worldschooling family keeping the kids' education going"
  framing instead). Core finding, confirmed directly from Outschool's
  support documentation: membership is no longer required at all to
  book a class, a genuine change from how the platform used to work
  (pay-per-class was added later, per family feedback, per that same
  page), worth correcting since older reviews still describe
  membership as mandatory. Exact current membership tier prices could
  not be confirmed: the official pricing page renders through
  JavaScript this session's fetch tool can't execute, and third-party
  estimates for the same tiers disagreed badly enough ($15-$40/mo vs.
  $40-$240/mo for similarly-described entry tiers) that repeating
  either would have been a guessed number dressed up as fact, same
  honest-uncertainty pattern as the NordPass drop. Stated the
  uncertainty plainly and pointed to the live page instead of picking
  one. Format 7 (artifact-driven) rolled first, didn't fit, no
  physical artifact for a digital subscription service; rerolled to
  format 2 (free-vs-paid split), which on closer research also didn't
  genuinely fit (no free tier independent of paying, the "library" is
  a membership perk, not a standalone free offering), rerolled a
  second time per the Reading Eggs precedent for exceeding the normal
  allowance when the first reroll fails for the same root reason;
  landed on format 10 (budget-tier: pay-per-class vs. membership),
  which fit well. Length tier 4 rolled, landed 1,025 words after two
  genuine expansion passes (pausing/canceling mid-membership, the
  Concierge-support perk). Cover: a previously unused AL_Vault photo
  (a child using an iPad on a dark flight, uuid `812a9a4f-...`),
  captioned honestly for exactly what's visible with no location
  claimed, since the photo's own GPS was skipped at capture and the
  site's strict Japan-only framing means an unverified location
  shouldn't be implied either way; `mark_photo_used` called. Wikimedia
  Commons was checked first but stayed rate-limited ("too busy") on
  every attempt, including via two different Wikipedia-article-lookup
  workarounds that worked earlier this week, this time neither turned
  up a clean on-topic match anyway. Affiliate terms used as given in
  `docs/affiliates-reference.md` (code `ADAMANDLINDS30`, $30 to a new
  family's first class), no invented URL since none was recorded
  beyond the code itself. Crutch words caught and fixed across drafts:
  two "'s own" instances and a second "actually" that would have
  exceeded the actually/genuinely combined soft cap. `pnpm build` (272
  pages), `pnpm check` (0 errors, 2 pre-existing hints), `node
  scripts/house.mjs` all clean. Read against the CLAUDE.md "Reader
  test" before publishing. Topic `en/travel-prep`. Slug:
  `outschool-worldschool-online-classes-japan-trip-cost`.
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
See `docs/blog-ideas-archive-17.md` for the 2026-11-27 Goose Island IPA
post and the 2026-12-02 Tokyo Dome Giants post (retired 2026-12-05,
duplicate-content retraction) provenance, `docs/blog-ideas-archive-18.md`
for the 2026-11-26 Osaka Castle moat post provenance,
`docs/blog-ideas-archive-19.md` for the 2026-12-01 medication-rules post
provenance (plus a note on six stale bookkeeping bullets dropped from
here), `docs/blog-ideas-archive-20.md` for the 2026-12-02 Ghibli Park post
provenance, `docs/blog-ideas-archive-21.md` for the 2026-12-02 Glico
sign post provenance, `docs/blog-ideas-archive-22.md` for the
2026-12-03 Grand Front Osaka illumination, 2026-12-04 Hep Five,
2026-12-05 Kawagoe, 2026-12-06 Boya mic, and 2026-12-07 capsule hotel
post provenance, and `docs/blog-ideas-archive-23.md` for the 2026-12-09
Warner Bros. Studio Tour Tokyo, 2026-12-08 coin lockers, and 2026-12-10
Osaka Little Mermaid statue post provenance, and
`docs/blog-ideas-archive-24.md` for the 2026-12-12 Enoshima Island,
2026-12-11 gyudon-chain, 2026-12-13 Backblaze, 2026-12-14 Toyoko
Inn vs. Dormy Inn, 2026-12-15 trash-can, 2026-12-16 Art Aquarium
Museum, 2026-12-18 Tsukishima Monja Street, 2026-12-19 Fushimi Inari
day tour, 2026-12-20 Lord of the Rings pop-up store, and 2026-12-20
Reading Eggs post provenance, all moved out to stay under cap. That
archive file is now near the cap itself, start
`docs/blog-ideas-archive-25.md` next time something needs to move out.
