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

**2026-12-18, JAPANKART (owner request).** JAPANKART emailed about their
Osaka branch closing (Nov 30, 2026), flagging a broken link on a
different site (adamandlinds.com, not this one). This site has no
JAPANKART mention at all, only two unrelated Street Kart (formerly
MariCar) posts. No family visit to JAPANKART in AL_Vault, researched/
no-visit register. Owner wants an article added in the future, no rush.
Natural angle: JAPANKART vs. Street Kart, Tokyo tours only now that
Osaka's closed, current pricing/routes/license requirement from
japankart.com. Likely Klook Wednesday if they have a Klook listing
(check first), otherwise Quick Tip Tuesday or a standalone pick.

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
2026-12-11 gyudon-chain, and 2026-12-13 Backblaze post provenance, all
moved out to stay under
cap.
