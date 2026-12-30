# Klook priority activities

**Update 2026-10-28:** superseded by a live source. The site owner added a
Google Drive "Brand Assets" folder, growing over time with per-brand
reference material, check it regularly (see `CLAUDE.md` "Affiliate
links"). Its `Klook` subfolder holds a `Klook Info` doc (code/terms,
cross-checked against `klookCode.ts`, fully consistent, no changes
needed) and a "High-earning activity" spreadsheet, 4,221 real worldwide
activities (813 Japan) with ready `aid=42202&aff_adid=1184628` affiliate
links, current price/rating/review count, and images, dated 2026-01-03.
Use a listed row's exact `Affiliate link` cell as-is rather than
rebuilding one with `klookRedirect`/`klookJrRedirect`, this export's
aid/aff_adid pairing is real but different from either hardcoded
constant in `affiliates.ts`, don't assume they're interchangeable.
Figures below are a starting point either way, not current pricing,
always confirm against the live Klook page before publishing.

## Covered so far

- teamLab Botanical Garden Osaka, activity id 73632. Published 2026-10-28
  as `teamlab-botanical-garden-osaka-ticket-price.mdx`, Klook Wednesday,
  honestly researched (the family hasn't been). Topic `en/teamlab`,
  matching the two Tokyo posts rather than `en/osaka`. Used the Drive
  export's exact affiliate link, not `klookRedirect`. Real angle found
  while researching: unlike the two fixed Tokyo museums, this one is a
  genuine working botanical garden that only becomes the art installation
  after sunset, and what's on display shifts with what's actually
  blooming (a cherry-blossom "Resonating Trees" run, an August run with
  ~20,000 lit sunflowers), a real structural difference worth leading
  with rather than another generic "ticket price" post. Cover updated
  2026-10-29: the Drive export's own `Image URL 1`/`Image URL 2` for
  this row are real teamLab installation photos (checked both, genuine,
  not stock), the site owner confirmed a booking site's own marketing
  photo is now an acceptable fallback cover (see `CLAUDE.md` "Images"),
  so the Commons daytime garden photo was swapped for the real night
  installation shot, with a second Klook-hosted photo added in the
  body (remote, not downloaded, same as an AL_Vault body image) and an
  honest "via Klook's listing" caption on both, no false CC claim.
  Also added an explicit closing link-back to both Tokyo teamLab posts
  in addition to the inline intro links. Length tier 2, format 14.
- teamLab Forest Fukuoka, activity id 51227. Published 2026-11-04 as
  `teamlab-forest-fukuoka-ticket-price.mdx`, Klook Wednesday, honestly
  researched (checked AL_Vault first, Fukuoka's pool is unchanged at 1
  photo/2 videos, all already used in the PayPay Dome baseball post,
  no teamLab-specific material exists). Topic `en/teamlab`, same
  series-consistency call as the Osaka post. Used the Drive export's
  exact affiliate link. Real angle: structurally the most different of
  the four teamLab spaces, an explicitly athletic/body-based space
  (uneven terrain, spinning balls, balance stepping stones) rather
  than Planets' water, Borderless' light orbs, or Osaka's living
  garden, worth leading with over a generic price post. Real location
  tie-in: 5th floor of BOSS E.ZO FUKUOKA, opened July 2020 right next
  to PayPay Dome, the same stadium already covered by a real family
  visit (`paypay-dome-fukuoka-vs-tokyo-dome-baseball-cost.mdx`), cross-
  linked both directions. Real pricing cross-check: official door
  price 2,400 yen adult regular/2,700 yen peak (BOSS E.ZO's own
  site via a secondary source) vs. Klook's $15-16 current listing,
  4.7 stars, roughly 1.7-1.9K reviews, a genuine official-vs-Klook
  cost gap worth stating plainly (fits the site's cost-first angle).
  Cover: no AL_Vault or Wikimedia Commons photo exists for this
  specific attraction (checked both), used a real Headout listing
  photo instead (a different booking platform than the one linked,
  still a genuine "credited booking-site listing photo" fallback per
  CLAUDE.md's Oct 29 policy), honest "via Headout's listing" caption,
  no false CC claim. Klook's own `res.klook.com` images and activity
  page were unreachable (403, same pattern as other Klook fetch
  attempts), the large Google Drive CSV export also couldn't be
  downloaded in full this firing (connection size limit), so Headout
  was the real, verifiable fallback rather than inventing a Klook
  image URL. Not in the 1% "selected things to do" code tier, noted
  honestly, general 10%/3% tiers still apply. Length tier 2, format 1.
- teamLab Planets TOKYO (Toyosu), activity id 25300, was $24.29, 4.7 stars,
  18,326 reviews. Post: `teamlab-planets-tokyo-ticket-price.mdx`.
- teamLab Borderless Tokyo (Azabudai Hills). Not in the export as its own
  row (only mentioned as eligible for the ADAMANDLINDSKLOOK code's
  "selected things to do" tier), so that post uses a search link rather
  than a specific activity page link. Post:
  `teamlab-borderless-tokyo-with-kids.mdx`, real family photos.
- The ADAMANDLINDSKLOOK discount code itself. Post:
  `klook-discount-code-adamandlindsklook.mdx`, terms live in
  `src/data/klookCode.ts`.
- teamLab Future Park Okinawa, activity id 98927. Published 2026-11-11
  as `teamlab-future-park-okinawa-direct-vs-klook.mdx`, Klook
  Wednesday, honestly researched (checked AL_Vault fresh this firing,
  still zero Okinawa content of any kind, same as the 2026-09-16
  check, the family has never been). Topic `en/teamlab`, same series-
  consistency call as the other three. Format 6 (head-to-head), a
  genuine real comparison rather than a forced one: official adult
  price 2,000 yen vs. Klook's current $12.65-12.75 listing (4.8
  stars, 20K+ booked) are close enough that price isn't the real
  decider, the real tradeoff is that an official-site ticket's date
  can be changed (sources differ on exactly how many times, teamLab's
  own English page says up to three, its FAQ page says once) while a
  Klook ticket is fixed and non-refundable. Used the Drive export's
  exact affiliate link via `<KlookCodeBox>`, not on the code's 1%
  named list, noted honestly, general 10%/3% tiers still apply once
  cart clears $50. Real added detail beyond the ticket: the Yui Rail
  monorail's own official fare from Naha Airport to Omoromachi (320
  yen adult/160 yen child, 19 minutes) and what a family of five's
  total admission plus round-trip transit actually comes to. One
  overclaim caught before publishing: a first draft said "three of
  Japan's four permanent teamLab spaces," but a real-count check
  turned up sources disagreeing on Japan's total teamLab location
  count (8 to 10 depending on what's counted as permanent, including
  the new 2025 Biovortex Kyoto), so the claim was narrowed to "the
  three we've covered so far" instead, about this site's own
  coverage rather than an unverifiable total. Also checked a search
  result claiming a real family visit already existed on
  adamandlinds.com (a page titled "teamLab Future Park Okinawa:
  Family Guide & Tickets (April 2026)"), the URL 404s, treated as a
  dead search snippet rather than evidence, not as a real visit.
  Cover: no AL_Vault or Wikimedia Commons photo exists for this
  specific venue (checked both), used a real DFS (the venue's own
  operator, confirmed via DFS's official "what's happening" page)
  listing photo of the Sketch Aquarium installation instead, a
  genuine operator-marketing-photo fallback per CLAUDE.md's Oct 29
  policy, honest "via DFS's own listing" caption, no false CC claim.
  Rolled length tier 4 (long, 1,000-1,300 words); landed at 1,070
  after one genuine added section (the real transit-fare math).
  Zero uses of "actually" or "genuinely" in the published body (3
  "actually" caught and cut across drafts, one arithmetic error in
  the transit-cost math also caught and corrected before publishing).
  `pnpm build`, `pnpm check`, `pnpm lint:house` all clean.

- Asakusa Sumo Club Sumo Show Admission with Chankonabe, activity id
  109994. Published 2026-11-18 as `asakusa-sumo-club-chankonabe-klook-
  price.mdx`, Klook Wednesday, honestly researched (checked AL_Vault
  fresh, zero sumo-related photos exist, the family hasn't been).
  Resolves the "Ginza sumo idea" from `docs/blog-ideas.md`: found a
  real matching page for "Tokyo Ginza Sumo Experience" (Klook activity
  165080, via `site:klook.com` search), but its own numbers didn't
  reconcile across sources (12,000 to 16,875 JPY depending on mirror,
  rating 4.7/50 reviews on one Klook snapshot vs. 4.9/1,330 on a
  LiveJapan mirror of what may be a different sub-listing), and
  Klook's own page 403'd both direct `curl` and the r.jina.ai
  proxy that worked for adamandlinds.com earlier in this project, so
  the numbers couldn't be confirmed directly. Pivoted to this doc's
  own pre-listed Asakusa fallback instead, cleanly cross-verified
  (4.8 stars consistent everywhere checked, price $100-102 agreeing
  between the 2026-01-03 export and a cross-check against
  adamandlinds.com's own post on the same activity, which also
  supplied real venue/format detail: Asakusa basement venue near
  Senso-ji, retired-wrestler live matches between chankonabe courses,
  geisha dance opener, optional audience "Sumo Challenge"). Noted
  honestly: adamandlinds.com's page contradicted itself on the
  visiting family's kids' ages between the body and its own FAQ, a
  sign its granular claims (exact minutes, drink-package pricing)
  aren't fully reliable, so those specific details were either
  independently cross-checked or hedged rather than taken at face
  value, while the stable structural facts (venue, format, walking
  distance to Senso-ji) were kept. Added a real comparison section
  against official Ticket Oosumo tournament pricing (chair seats
  ¥4,000-9,500/person, 4-person boxes ¥56,000-60,000, ringside
  ~¥20,000/person, Japanese-site-only) to make the "this is the
  fallback when the real tournament doesn't work out" angle concrete
  rather than asserted. Also found and added a real upsell mention,
  the newer Asakusa Sumo Club Annex (opened Feb 2025, A5 wagyu
  sukiyaki instead of chankonabe, ~$109-126 on Klook), cross-linked to
  this site's own `a5-wagyu-yakiniku-asakusa-grading-cost.mdx` for the
  grading explainer. Cover: Wikimedia Commons' upload servers were
  globally rate-limited again (same issue as the 2026-11-17 Quick Tip
  post), so used a real Klook-hosted promotional photo instead
  (extracted from adamandlinds.com's embedded `res.klook.com` image,
  confirmed via ImageMagick conversion to actually show the venue's
  dohyo and wrestlers, not a placeholder), credited as a booking-site
  listing photo per CLAUDE.md's fallback policy. Applied the newer
  "don't open with the no-visit disclaimer, don't be explicit about it
  at all if it can be avoided" standard (2026-11-16 correction): the
  post never claims a first-person visit anywhere, so no disclaimer
  sentence was needed at all, a cleaner resolution than the explicit
  "we haven't been" lines used in earlier researched posts (Okinawa,
  Fukuoka teamLab) before that standard existed. Rolled length tier 5
  (1,300-1,600 words) and format 14 (direct address); landed at 1,343
  words after three genuine added sections (tournament pricing
  comparison, sumo-basics orientation, the Annex upsell) rather than
  padding. Zero "real"/"really" and zero "actually"/"genuinely" in the
  published body (multiple of each caught and cut across drafts).
  `pnpm build`, `pnpm check`, `pnpm lint:house` all clean. Not on the
  code's 1% named-activity list, general 10%/3% tiers apply, noted
  honestly. Affiliate link built by hand from the export's
  `aid=42202&aff_adid=1184628` pattern (not `klookRedirect`, per this
  doc's warning above that the two aid/aff_adid pairings aren't
  interchangeable).
- Tokyo Sumo Morning Practice with Expert Reporter (Ryogoku), activity
  id 93976. Published 2026-11-25 as `sumo-morning-practice-tour-
  ryogoku-klook-cost.mdx`, Klook Wednesday, honestly researched (the
  family hasn't done this). This doc's price was stale (listed
  $91.79/5 stars/462 reviews from the 2026-01-03 export); Klook's
  current listing (cross-checked via WebSearch, the direct page 403'd
  as usual) shows $121.15, 5.0 stars, 537 reviews, 5K+ booked, a real
  price jump worth flagging rather than quoting the stale figure.
  Confirmed the guide is specifically a journalist covering sumo for a
  major Japanese newspaper, the actual differentiator over a generic
  sumo tour. Rolled format 4 (myth-correction) first, didn't fit: a
  WebSearch on "can tourists visit a stable without a tour" turned up
  a genuinely mixed picture (Arashio Stable allows free walk-ins, but
  policies vary by stable and a CNN source reports some stables stage
  a second practice for visitors after the real one), not a clean myth
  to knock down, so rerolled per CLAUDE.md's allowance to format 15
  (plain declarative). Used that mixed finding as the post's real
  angle instead: a free option exists but comes with schedule and
  authenticity tradeoffs a paid, journalist-guided slot doesn't. Added
  a 4-row comparison table against this site's own Asakusa Sumo Club
  dinner show and real Ticket Oosumo tournament pricing (both already
  published), cross-linked. Cover: Wikimedia Commons was rate-limited
  on both the search and imageinfo endpoints (same ongoing issue since
  2026-11-17), dropped a first-drafted guess rather than publish an
  unverified credit; used a real Headout listing photo instead (a
  legitimate tour-booking platform, not the blocked Klook page),
  downloaded and visually confirmed (sumo stable interior, wrestlers
  prepping the dohyo), credited as a booking-site listing photo per
  CLAUDE.md's fallback policy, no AL_Vault photo applies. Rolled length
  tier 3 (800-1,000 words); landed at 799 after two genuine added
  sections (the comparison table, Arashio's 2023 reopening history)
  rather than padded further. Zero "real"/"really", zero "actually"/
  "genuinely", and zero source-citation "own" in the published body.
  `pnpm build`, `pnpm check`, `node scripts/house.mjs` all clean. Not
  on the code's 1% named-activity list, general 10%/3% tiers apply.
- HARUKAS 300 Observatory Ticket, Osaka, activity id 2424. Published
  2026-12-30 as `harukas-300-observatory-osaka-ticket-price.mdx`,
  Klook Wednesday, honestly researched (checked AL_Vault fresh, zero
  photos). Found fresh by downloading the full Drive export CSV
  (succeeded this firing, 7.3MB, no size-limit failure this time) and
  sorting Japan rows by review count; picked the top result with no
  existing post (Tsutenkaku is covered, HARUKAS 300 wasn't), a clean
  series-consistency fit for the existing `towers-observation-decks`
  topic. Real find worth flagging: the venue's own official site
  disagrees with itself across two live pages on both the adult price
  (2,200 yen vs. 2,000 yen) and the child-pricing structure, stated
  plainly rather than picking one as correct. Klook's current listing
  (4.8 stars, ~9,900 reviews, 400K+ bookings) has grown noticeably
  past this doc's 2026-01-03 snapshot (4.7/9,113), confirmed via
  WebSearch since the direct Klook page still 403s as usual. Added a
  real cross-link both to the existing Tsutenkaku post (height/price
  contrast) and the teamLab Botanical Garden Osaka post (a genuine
  official combo-ticket option exists, no current combo price
  confirmed so left unquantified rather than guessed). Cover: the
  export's `Image URL 1` was a Sumikkogurashi collab promo graphic,
  not representative of the venue, skipped it and visually confirmed
  `Image URL 2` instead (a real photo of the glass-walled deck with
  the city below), used that. Format 7 (artifact-driven) rolled first
  and didn't fit, no physical receipt or ticket exists for a no-visit
  researched post, rerolled once to format 15 (plain declarative) per
  the standing allowance. Length tier 4 rolled (1,000-1,300 words);
  landed at 975 after one genuine added section (transit access, what
  else is in the building) rather than padded further. Zero
  "real"/"really" and zero "'s own" in the published body (several of
  each caught and cut across drafts). `pnpm build` (278 pages), `pnpm
  check` (0 errors, 2 pre-existing hints), `node scripts/house.mjs`
  all clean. Affiliate link built from the export's own
  `aid=42202&aff_adid=1184628` cell (not `klookRedirect`, per this
  doc's standing warning that the two pairings aren't interchangeable).
  Not on the code's 1% named-activity list, general 10%/3% tiers apply.

Also published, outside this list: `nintendo-museum-uji-ticket-price-lottery.mdx`,
real photos from an April 2026 family trip. Not a Klook or GYG bookable item
(official lottery ticket system only, confirmed via web search), so it uses
`AffiliateBox` for general Kyoto day tours rather than a direct activity link.

## Not yet covered, in priority order

**Update 2026-10-26:** the site owner's new weekly calendar (see
`CLAUDE.md` "Weekly calendar") added a Klook Wednesday column that
explicitly does not require a real family visit, only honest research
and no false claim of having done the thing. That unblocks both
entries below for a Wednesday post, they were only stuck on "the family
hasn't been", not on missing pricing or activity data. Still worth a
real-photo check first (a trip since the dates below would upgrade one
of these to a real-visit post instead, always the stronger version),
but absence of photos is no longer a reason to skip them on a
Wednesday.

Re-check each activity's current price, rating, and review count against
the live Klook page before publishing either way, the figures above are
from a 2026-01-03 export and will have moved.

Nothing remaining in this list as of 2026-11-25, see the Sumo Morning
Practice entry above for the last one used.

**2026-12-02, Klook Wednesday, same pattern as the Sumo/Namba entries
(found fresh, not from this doc's priority list):** Ghibli Park Ticket
in Aichi, activity id 132673, found via web research first (the
official park site, which confirmed the Standard/Premium tier system
and area details), then confirmed to exist in the Drive export after
all with `grep -i ghibli` on the full CSV (12 Ghibli-related rows,
this one matching exactly: $26.35 USD, 4.5 stars, 1,190 reviews,
real `Image URL 1`/`Image URL 2` used for cover + body). Wikimedia,
the live Klook activity page, the official ghibli-park.jp photo
assets, and the Aichi tourism board page all failed or were
rate-limited/blocked on separate fetch attempts before the Drive
export's own image columns solved it. Slug: `ghibli-park-ticket-klook-price`.

- Warner Bros. Studio Tour Tokyo: The Making of Harry Potter, activity
  id 84374. Published 2026-12-09 as `warner-bros-studio-tour-tokyo-
  ticket-price.mdx`, Klook Wednesday, honestly researched (the family
  hasn't been). Found fresh from the Drive export rather than this
  doc's priority list (which was empty since the Ghibli Park entry
  resolved it on 2026-12-02): filtered the CSV's 813 Japan rows by
  review count, skipped the top two candidates as already covered
  (Shibuya Sky has its own post, the Nankai Rapi:t ticket's topic is
  already fully covered by the Haruka vs. Rapi:t post). This
  attraction only had a passing mention elsewhere (as a premium
  add-on example in `klook-pass-greater-tokyo-worth-it.mdx`), no
  dedicated post. The export's $39.50/14,060-review figures (dated
  2026-01-03) were stale; current research found a real July 1, 2026
  official price change (standard adult now ¥6,600-7,300, not flat)
  and Klook's own listing now at 4.9 stars/~16,600 reviews. Cover:
  Wikimedia Commons CC0 entrance photo (Asanagi, 2023-08-17), found
  via a web-fetch agent's direct Commons search rather than risking
  another rate-limit on a direct API call. Rolled length tier 1
  (450-600 words), format 1 (price-first); landed 458. Affiliate link
  built with `klookRedirect` from the activity's own URL, not the
  export's hand-rolled aid/aff_adid cell. Not on the code's 1%
  named-activity list, general 10%/3% tiers apply.

## Done, outside this list's original scope

- Klook Pass Greater Tokyo, activity id 74574. Published 2026-09-17 as
  `klook-pass-greater-tokyo-worth-it`, real family photos of Skytree
  and Tokyo Tower (exterior/street level, not the paid decks
  specifically, noted honestly in the post). Ran real current-price
  math against the pass's tiers (sourced from adamandlinds.com,
  flagged as possibly stale) and found the 3-attraction tier doesn't
  actually beat booking Skytree + Tokyo Tower + teamLab Planets
  separately at current 2026 prices, only becomes a real deal once an
  expensive premium add-on (Disney, Warner Bros. Studio Tour, etc.) is
  in the mix. Honest, not a sales pitch for the pass.
- Klook Pass Kansai, activity id 91434. Published 2026-09-18 as
  `klook-pass-kansai-worth-it`. No real photos for the standard-tier
  attractions themselves (teamLab Botanical Garden Osaka, HARUKAS 300,
  Umeda Sky Building), said so plainly in the post, but real current
  prices for all three show the pass's entry tier actually does edge
  out booking them separately, unlike the Tokyo pass. Used real,
  plentiful USJ photos (14 unused) to illustrate the premium side,
  where an expensive attraction is what makes the bigger savings show
  up, same pattern as Tokyo.

## Before checking used_in and picking a slug or angle

`AL_Vault`'s `used_in` field (via `search_photos` view "blog" or "full")
tracks usage across every property the family runs, not just this site.
When planning a post on a subject that photos have already been used for
elsewhere (check the `used_in` array on candidate photos before writing),
look at what slug/title that other post used and pick a genuinely different
angle or a clearly different slug here, not a near-duplicate. This site's
angle is cost and whether something is worth the money, lean into that
rather than repeating a generic "vs" comparison that might already exist on
one of the family's other sites.
