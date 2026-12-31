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

**2026-12-31, third Drive-catalog find.** Kansai Airport arrival day
(Feb 4-5, 2026), see that date's Done entry below for the full
provenance. Also worth noting here: Hibiya Park's May 2023 photos
turned out to be the same Tokyo Oktoberfest visit already published
under `tokyo-oktoberfest-beer-garden-not-october-cost.mdx`, checked
and ruled out before writing anything. Several other folders checked
this sweep (Nakano, Odawara/Hakone, Aeon Mall Sakai Teppocho, Shinjuku
Chuo Park) were either too thin on real photos or overlapped existing
posts closely enough to skip; still fair picks for a future, thinner
column (Quick Tip or Gear Up) if a stronger lead runs dry later.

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
- **Throwback Thursday, 2026-12-31: Landing in Osaka, real arrival day
  (Feb 4-5, 2026), new Drive-catalog find.** Per the standing 2026-12-17
  instruction to keep working the Japan Photos Drive catalog, swept all
  341 folders for an unused, zero-overlap real visit. Checked several
  candidates before settling: Hibiya Park turned out to already be
  covered (the May 2023 Oktoberfest visit in those photos is the same
  trip as `tokyo-oktoberfest-beer-garden-not-october-cost.mdx`, caught
  before writing anything); Nakano and Odawara/Hakone were too thin or
  overlapped the existing Hakone posts; no Travel Spend export could be
  found for this or any day (the mechanism `docs/weekly-calendar.md`
  describes may not actually exist yet as a confirmed Drive path).
  Landed on the Kansai Airport arrival day instead: GPS-verified at KIX
  (34.435, 135.244) before treating it as confirmed, learned from the
  2026-12-18 Yumenoshima mistake. Real finds: the Kansai Airports
  mascot Sorayan, and a genuine source disagreement on its own age (a
  2014 debut vs. a 2024 "30th anniversary" claim placing it at KIX's
  1994 opening), stated plainly rather than picked. Itemized a real
  Sushiro receipt in full (23 items, 4,700 yen, table of 5) rather than
  claiming a full day total this record doesn't support, said so
  explicitly in its own section. No `mark_photo_used` needed (Drive
  photos, not AL_Vault); file_ids used, so a later post doesn't reuse
  them: `1AlApW2PuoLyzHwuVbz2rak6xhgmi2L6N`, `1bnXJ1_lBJDxZFqJrAuL8aImHMKkxhUVr`,
  `1rd9HDLdOa6ZIuMdVsPKNPY5R1fYeG7SG`, `1lBoHUJmo50loOX7-XofCVovC1fj9B0nX`,
  `11-ADQbjKMzOllnTPiQx_ftJLzAq55LOG` (all "Osaka"/"Tajiri" folders,
  Feb 4-5, 2026). Format 8 (itemized) rolled and fit directly. Length
  tier 5 (1,300-1,600) rolled; landed at 1,236 after two genuine
  expansion passes (the Sorayan history, the honest "what this doesn't
  claim" section) rather than invented further, a single real day's
  photographed record has a naturally bounded set of confirmable facts.
  Zero crutch words. `pnpm build` (280 pages), `pnpm check` (0 errors,
  2 pre-existing hints), `node scripts/house.mjs` all clean. Topic
  `en/transit`, matching the existing Tokyo day-zero post. Slug:
  `landing-in-osaka-day-zero-sushiro-receipt`.
- **Klook Wednesday, 2026-12-30: HARUKAS 300 Observatory, Osaka,
  researched, no family visit.** Full search/sourcing detail lives in
  `docs/klook-priority-activities.md`'s own "Covered so far" list, not
  repeated here: found fresh via the Drive export CSV (downloaded in
  full this firing, 7.3MB, no size-limit failure), picked for a clean
  gap in the existing `towers-observation-decks` topic (Tsutenkaku
  already covered, HARUKAS 300 wasn't). Real find: the venue's own
  official site disagrees with itself on both adult and child pricing
  across two live pages, stated plainly rather than resolved to one
  number. Format 7 rolled first, didn't fit (no physical artifact for
  a no-visit post), rerolled once to format 15. Length tier 4 rolled,
  landed 975 words after one genuine expansion (transit access, the
  rest of the building). Cover: the export's first image was an
  unrelated character-collab promo graphic, skipped it, visually
  confirmed the second image instead (a real deck photo) before use.
  `pnpm build` (278 pages), `pnpm check` (0 errors, 2 pre-existing
  hints), `node scripts/house.mjs` all clean. Topic
  `en/towers-observation-decks`. Slug:
  `harukas-300-observatory-osaka-ticket-price`.
- **Stay Spotlight, 2026-12-28: JR Kyushu Hotel Blossom Fukuoka,
  researched, no family visit, new city for this column.** AL_Vault
  checked first (hotel/Fukuoka text search), no real family stay to
  draw on. Picked Fukuoka specifically since the existing weather-
  emergency post from that city never names a hotel, confirmed via
  grep before starting, no duplicate risk. Live pricing pulled directly
  through the Expedia MCP tool itself (not a scrape): $136/night,
  $899 total for 3 nights, 2 adults + 3 kids ages 9/7/5, Feb 10-13,
  2027, 8.8 guest rating from 595 reviews, cross-checked against a
  second listing's 9.1/498 for consistency. Compared against three
  nearby alternatives from the same live search (Smile Hotel $83/8.6,
  Richmond Hotel $258/8.8, Hakata Tokyu REI $356/8.8) to frame whether
  the pick is worth it, not just stating its own numbers in isolation.
  Found a genuine second family draw nearby (Fukuoka Anpanman
  Children's Museum in Mall, ~3 min from the station, inside Hakata
  Riverain Mall, not the station building itself, got that distinction
  right rather than conflating the two). Format 12 (family-logistics
  framing) rolled and fit directly, no reroll. Length tier 3 rolled,
  landed 820 words after two genuine expansion passes (the Anpanman
  museum detail, the discount/Amu Plaza dining note) rather than
  padding. Cover: a real hotel exterior photo from the Trip.com
  listing (ak-d.tripcdn.com), visually confirmed before use via the
  Read tool; Wikimedia Commons was tried first (both a direct search
  and the Wikipedia-article-lookup workaround for Hakata Station)
  but stayed rate-limited through two separate waits, fell back to
  the documented booking-site-photo convention instead, no credit
  line added per the established Stay Spotlight precedent for
  non-Commons covers (Hotel Granvia Kyoto). Zero crutch words. `pnpm
  build` (275 pages), `pnpm check` (0 errors, 2 pre-existing hints),
  `node scripts/house.mjs` all clean. Read against the CLAUDE.md
  "Reader test" before publishing. Topic `en/hotels-stays`. Slug:
  `jr-kyushu-hotel-blossom-fukuoka-three-kids-stay-spotlight`.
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
- **Quick Tip Tuesday, 2026-12-29: Japan's earthquake early warning,
  what reaches a visitor's phone.** No queued idea; picked a genuine
  connectivity/safety gap not yet covered (distinct from the existing
  eSIM comparison and the Fukuoka weather-emergency post, cross-linked
  honestly to both rather than repeating their content). Core finding:
  Apple's own support page is explicitly silent on whether a foreign
  eSIM counts as a "supported carrier," and a secondary source reports
  Docomo saying handsets it didn't sell aren't operationally verified,
  stated as genuinely unresolved rather than guessed either way.
  Android's situation is a separate, verified fact: Google's own
  Earthquake Alert System isn't available in Japan at all, confirmed
  via Google's own Japanese-language safety page. Recommended the
  official JTA-supervised "Safety tips" app as the data-based backup,
  Yurekuru Call as a narrower alternative, both with their own stated
  caveats repeated honestly rather than oversold. Format 8 (itemized
  breakdown) rolled and fit once reframed as a numbered setup
  checklist rather than a payment breakdown, no reroll needed. Length
  tier 6 rolled (1,600-2,000 words); landed at 1,364 after multiple
  genuine expansion passes (shinkansen UrEDAS braking, the shindo
  intensity scale, Japan's hotel-room evacuation-map convention) and
  documented short rather than invented further past that, a safety
  checklist has a naturally bounded set of verifiable facts once the
  mechanism, both phones' settings, the backup apps, and physical
  safety guidance are covered. **Self-caught, again, about to repeat
  the exact mistake flagged multiple times earlier this month**: wrote
  a specific Wikimedia filename and photographer credit from
  imagination before verifying it existed, this time for a "smartphone
  on a table" stock-style photo that was never checked against the
  API at all. Caught it immediately after writing the frontmatter
  block (before any build/check step), set `draft: true` as a safety
  net, found and verified a real substitute instead (a CC BY-SA 4.0
  Commons diagram of the actual P-wave/S-wave mechanism, found via the
  Wikipedia-article-lookup workaround, Commons search itself still
  rate-limited this session), visually confirmed before use, `draft`
  set back to `false`. No affiliate link: nothing on the page is
  bookable, a free-app/free-setting checklist, not a product page,
  same no-affiliate bucket as the trash-can and coin-locker posts.
  Zero crutch words. `pnpm build` (276 pages), `pnpm check` (0 errors,
  2 pre-existing hints), `node scripts/house.mjs` all clean. Read
  against the CLAUDE.md "Reader test" before publishing. Topic
  `en/travel-prep`. Slug:
  `japan-earthquake-early-warning-phone-alert-checklist`.
- **Events scout, 2026-12-28: Kobe Luminarie 2027, researched, no
  family visit, new Kobe-event post.** Full search/sourcing detail
  lives in `docs/events-scout.md`'s own log, not repeated here:
  verified directly against the organizer's site (kobe-luminarie.jp)
  and the City of Kobe's press release, cross-checked the free-vs-paid
  venue split against multiple independent guides before stating it,
  a specific Klook ticket listing 403'd on fetch so used a generic
  `<AffiliateBox>` instead of inventing pricing. Format 10 (budget-tier
  framing) fit directly, no reroll. Length tier 4 rolled, landed 877
  words after adding a real "getting there from Osaka" transit-fare
  section rather than padding further. Cover: real CC BY-SA 4.0
  Wikimedia Commons photo of the light arches, found via the
  Wikipedia-article workaround (Commons search API rate-limited yet
  again), visually confirmed, `photoCredits` added. Zero crutch words.
  `pnpm build` (273 pages), `pnpm check` (0 errors, 2 pre-existing
  hints), `node scripts/house.mjs` all clean. Read against the
  CLAUDE.md "Reader test" before publishing. Topic `en/kobe`. Slug:
  `kobe-luminarie-2027-free-vs-paid-area-cost`.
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
post provenance, `docs/blog-ideas-archive-23.md` for the 2026-12-09
Warner Bros. Studio Tour Tokyo, 2026-12-08 coin lockers, and 2026-12-10
Osaka Little Mermaid statue post provenance, `docs/blog-ideas-archive-24.md`
for the 2026-12-12 Enoshima Island, 2026-12-11 gyudon-chain, 2026-12-13
Backblaze, 2026-12-14 Toyoko Inn vs. Dormy Inn, 2026-12-15 trash-can,
2026-12-16 Art Aquarium Museum, 2026-12-18 Tsukishima Monja Street,
2026-12-19 Fushimi Inari day tour, 2026-12-20 Lord of the Rings pop-up
store, and 2026-12-20 Reading Eggs post provenance, and
`docs/blog-ideas-archive-25.md` for the 2026-12-21 Henn na Hotel
Asakusabashi, 2026-12-21 Sapporo Snow Festival, 2026-12-23 JAPANKART,
2026-12-22 escalator-etiquette, and 2026-12-24 Iriya Minami Park
retraction post provenance.
