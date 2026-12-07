# Blog article ideas, archive (part 17)

Older "Done" entries moved out of `docs/blog-ideas.md` (via
`docs/blog-ideas-archive-16.md`) to keep files under the house-lint 400-line
cap. This continues straight on from `docs/blog-ideas-archive-16.md`,
oldest entries first.

## Done (archived)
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
