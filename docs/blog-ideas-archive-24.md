# Blog article ideas, archive 24

Older "Done" entries moved out of `docs/blog-ideas.md` to keep it under
the house-lint 400-line cap. Oldest entries in the lowest-numbered
archive file; see `docs/blog-ideas.md` for the current backlog and the
active provenance log.

## Done (archived)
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
