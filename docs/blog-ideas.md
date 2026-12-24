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
- **Throwback Thursday, 2026-12-24: the Iriya Minami Park "found it
  twice" story, real visit, genuinely new angle on an already-covered
  park.** Material was scarce today: a fresh exhaustive AL_Vault sweep
  (country Japan, sorted oldest and newest, ~160 photos scanned by
  hand across both ends) turned up almost nothing unused that wasn't
  either too thin alone (a single untraceable restaurant photo, a
  single sticker-shop photo already flagged too thin back in the
  2026-10-24 sweep per `docs/blog-ideas-archive-15.md`) or already
  mined into an existing post (Tennoji Zoo, Kaiyukan, the Osaka
  optician, Nintendo Museum Uji, CityWalk Osaka, Kappabashi, Soemon-
  cho). One real find: two unused photos (uuids `64163622-...` and
  `61b4bfcb-...`, Oct 13, 2023, "Matsugaya 3-chome, Taito") of a
  playground slide. Checking the GPS against the already-published
  `iriya-minami-park-taito-free-playground-worth-it` post's own cover
  photo coordinates (35.71690833, 139.78620833 vs. this find's
  35.71695, 139.78617778) showed they're 5.4 meters apart, the same
  park, confirmed by direct calculation, not assumption. That post's
  own opening line claims this was "a Taito park neither of us had
  heard of before" as of May 12, 2024, but these Oct 2023 photos prove
  the family had already stood on the same slide seven months
  earlier, just without ever learning the park's name. Wrote the new
  post as the honest "we found this twice and didn't realize it"
  story rather than a second review of the same park (which would
  have been a real duplicate-topic problem), using the two fresh
  photos. Also made a small, honest fix to the original 2026-10-05
  post: softened "neither of us had heard of before" to "we didn't
  know by name" and added one cross-reference sentence (plain text,
  no markdown link, confirmed there's no site precedent for an inline
  post-to-post hyperlink in body copy, only plain-text mentions like
  the Kappabashi knife-shop post's). Format 5 (narrative-first, cost
  as payoff) rolled and fit directly, no reroll. Length tier 2 rolled,
  landed 660 words after two genuine expansion passes (why an
  unnamed neighborhood playground doesn't stick in memory, the GPS-
  verification habit this ties back to). No affiliate link, nothing
  to book at a free neighborhood park. Cover: real AL_Vault photo,
  `mark_photo_used` called for both photos used. Topic
  `en/free-attractions`, matching the original post. Slug:
  `iriya-minami-park-second-visit-didnt-know-it`.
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
Museum, and 2026-12-18 Tsukishima Monja Street post provenance, all
moved out to stay under cap.
