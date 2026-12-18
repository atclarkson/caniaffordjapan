# Blog article ideas, archive 23

Older "Done" entries moved out of `docs/blog-ideas.md` to keep it under
the house-lint 400-line cap. Oldest entries in the lowest-numbered
archive file; see `docs/blog-ideas.md` for the current backlog and the
active provenance log.

## Done (archived)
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
  power-bank-post violations reported, see the 2026-12-07 entry in
  `docs/blog-ideas-archive-22.md` and the owner flag already raised
  separately). Slug:
  `coin-lockers-japan-train-station-quick-tip`. Topic `en/transit`.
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
