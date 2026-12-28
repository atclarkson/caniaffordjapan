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
