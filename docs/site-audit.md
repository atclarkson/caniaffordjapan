# Saturday site audit

A second, separate weekly routine (its own trigger), added 2026-10-29 at
the site owner's request: "take a step back and look at the whole site...
just to make the site overall better." It runs alongside, not instead of,
that day's Day Trip Saturday post from the daily routine. Goal in the
owner's own words: rank for Google search and AI search (ChatGPT,
Perplexity, Claude, and similar answer engines that cite sources), and
genuinely answer the real questions people have about traveling to Japan.

## Scope

Everything that isn't an individual blog post, since posts are the daily
routine's job:

- `/legal/`, `/privacy/`, `/terms/`, `/about/`, `/contact/` (copy lives in
  `src/i18n/ui/en/pages.ts`'s `legal`/`privacy`/`terms`/`about`/`contact`
  keys, and `src/config/legalData.json.ts` for privacy/terms specifically)
- Home page (`src/pages/[...locale]/index.astro`)
- Topic index and individual topic pages (`src/pages/[...locale]/topics/`,
  descriptions in `src/data/topics/en/*.json`)
- Authors index and author pages (`src/pages/[...locale]/authors/`)
- Header/nav (`src/components/Sections/Global/Navbar.astro`) and footer
  (`src/components/Sections/Global/Footer.astro`)
- Technical SEO/AI-search surface: `src/pages/robots.txt.ts`,
  `src/pages/llms.txt.ts`, `src/layouts/BaseHead.astro` (meta/OG/canonical),
  `src/js/schema.ts` (structured data), `sitemap-index.xml` (generated)
- Cross-linking between posts, and from these pages into posts
- `docs/search-console/<date>/`, real Google Search Console exports the
  site owner uploads periodically: real queries, real page positions,
  real CTR. Check the most recent dated folder's `analysis.md` for
  findings, and ground any ranking/CTR claim in that real data rather
  than guessing. If a fresher export shows up as an uploaded file in
  the firing that triggers this routine, save it there and analyze it
  before relying on an older one.

## What "better" actually means here

Not cosmetic churn for its own sake. Look for real gaps and fix them:

- A page's copy that's gone stale or inaccurate (see the 2026-10-29 seed
  item below for a live example).
- A real, common question a Japan-bound traveler would ask that no page
  currently answers plainly, answer it in prose on the page it belongs on.
  An `FAQPage` JSON-LD block (see `src/js/schema.ts` for the existing
  pattern) is fair game where a page's content is genuinely a list of
  Q&A, that's also a real AI-search surface, those engines quote
  structured FAQ content directly.
- Weak or generic topic descriptions that don't actually tell a reader or
  a crawler what's in that topic (`src/data/topics/en/*.json`).
- Header/footer links that bury something useful or promote something
  thin, real navigation decisions based on what the site actually has
  now, not what it had when the nav was first built.
- Broken internal links, stale dates, a `description` that's drifted from
  what the page now says.

Same honesty rules as every other routine on this site: never invent a
statistic, a review, a fake testimonial, or a legal/business fact (an
address, a registration detail, a policy term) that hasn't actually been
confirmed. If a legal or policy page seems to need a real fact only the
site owner can supply, say so in the log below rather than inventing a
placeholder.

## Process

1. Read this file's "Log" section first, pick up from the most recent
   entry rather than re-auditing everything from scratch every week. The
   scope above is broad on purpose, a single Saturday doesn't need to
   touch all of it, rotate toward whatever's weakest or least recently
   reviewed.
2. Make the actual changes (copy, structured data, nav, whatever the
   finding calls for). This routine has the same full autonomy as the
   daily post routine, no review step.
3. `pnpm build` and `pnpm check` must both be clean, same as any other
   change to this repo. Run `node scripts/house.mjs` too if any `.md` or
   `.json` file changed.
4. Commit straight to `main` (one commit per logical change is fine,
   doesn't need to be a single giant commit) and push.
5. Append a log entry below: what was reviewed, what changed and why,
   and anything flagged for the site owner rather than fixed
   autonomously. Move older entries to a numbered archive file once this
   one nears the house-lint 400-line cap, same pattern as
   `docs/blog-ideas.md`.

## Log

The 2026-10-29/10-30 seed-item entries and the 2026-10-31 "First real
firing" that resolved them were moved to `docs/site-audit-archive-1.md`
(2026-11-28) to stay under the house-lint 400-line cap.

See `docs/site-audit-archive-1.md` for entries from 2026-10-29 through
2026-11-27 (the seed items, the affiliate-disclosure fix, the design/SEO
pass, the legal-page merge, the actually/genuinely cleanup, the core-update
check, the real/really title/description sweep, and the coupon-code SEO
work), moved out 2026-12-12 to stay under cap.
- **2026-11-28: the body-prose real/really backlog flagged above is no
  longer just manual-review debt, it's now a tracked, automated gate.**
  Trigger: a capitalized "Real" in a published title (Himeji Castle
  day-trip post) slipped past manual pre-publish review because the
  `grep` used wasn't case-insensitive; the site owner flagged it and
  asked for it in house-lint directly. Two findings while building the
  fix: (1) `scripts/house.mjs`'s `LINTABLE` extension list never
  included `.mdx` at all, so every blog post had been invisible to the
  linter since it was written, zero posts ever actually checked for
  the 400-line cap, em-dashes, or anything else it enforces; fixing
  that surfaced two live em-dash violations nobody had caught
  (`hotel-granvia-kyoto-station-stay-spotlight.mdx`,
  `nihon-minkaen-free-activities-vs-paid-extras-kawasaki.mdx`), both
  fixed. (2) A full case-insensitive corpus scan found `real`/`really`
  in 149 of 176 live posts (85%), confirming this was always a much
  bigger backlog than the "flag opportunistically while editing for
  something else" pace this doc had been running at. Added two new
  house.mjs rules scoped to `src/data/posts/**/*.mdx`: zero
  `real`/`really` (case-insensitive) and zero `'s own` (the specific
  disclaiming pattern, not the word "own" alone, which has legitimate
  uses: the verb "to own," "on its own," contrastive "your own X").
  The 149-file backlog is grandfathered in `scripts/
  real-debt-2026-11-28.json` so the build doesn't break today; every
  file removed from that list must be re-verified clean by the script
  itself. The one live `'s own` instance found
  (`street-kart-asakusa-costume-license-cost.mdx`) was fixed on the
  spot, no grandfathering needed for that rule. **Next priority: work
  down the 149-file real-debt list**, a few files at a time or via a
  dedicated background sweep (same pattern as the 2026-11-25 "own"
  sweep), removing each from the JSON list only once `node
  scripts/house.mjs` confirms it clean.
- **2026-11-28 (later): first paydown pass on the real/really backlog.**
  Fixed and individually re-verified 51 of the 149 grandfathered files
  (cut the word where it was pure filler, swapped in "current,"
  "actual," "genuine," or a restructure where the sentence needed it;
  never "actually"/"genuinely" as the substitute). Each file confirmed
  clean via `node scripts/house.mjs` before being removed from
  `scripts/real-debt-2026-11-28.json`. 98 files remain on that list.
  `pnpm build`, `pnpm check`, and `house.mjs` all clean going into this
  commit. Next priority stays the same: keep working the list down.
- **2026-11-28 (third pass): paid down another 53 files from the real/
  really backlog.** Same process as the first two passes: cut the word
  where it was pure filler, substituted "current," "actual," "genuine,"
  "proper," "clear," or a restructure where the sentence needed it
  (never "actually"/"genuinely" as the swap, checked the combined count
  of those two words per file before and after every edit), and reworded
  around idiom hits too ("real time" to "live"/"as it happens," "real
  estate" to "land"). Each file individually re-verified clean via `node
  scripts/house.mjs` before being removed from `scripts/
  real-debt-2026-11-28.json`. 45 files remain on that list. `pnpm build`
  (235 pages), `pnpm check` (0 errors), and `house.mjs` all clean going
  into this commit; spot-checked several fixes directly in the built
  `dist/blog/<slug>/index.html` output. Next priority stays the same:
  keep working the list down.
- **2026-11-28 (fourth and final pass): the real/really backlog is fully
  cleared.** Fixed and individually re-verified the last 45 grandfathered
  files, same editorial process as the first three passes (cut pure
  filler, substitute "current," "actual," "genuine," "documented," or
  restructure the clause; never "actually"/"genuinely" as the swap,
  checked the combined count of those two words per file before and
  after every edit; reworded idiom hits the same way, e.g. "in real
  time" to "live"). Three filenames keep their established `-real-cost`/
  `-real-visit` taxonomy on disk unchanged (breaking those slugs would
  break the URL), but each one's cover image asset and frontmatter
  `cover:` path were renamed to drop "real" (an internal asset filename,
  not the public slug, so nothing SEO-relevant moved), since house.mjs
  scans a post's whole raw file including frontmatter, not just the
  rendered body. With the list at zero, removed the now-pointless
  grandfather mechanism entirely: deleted `scripts/
  real-debt-2026-11-28.json` and the `realDebtList()`/`crutch-real`
  exemption code in `scripts/house.mjs` that read it, leaving the
  `crutch-own` exemption (the held-back power-bank draft) as the only
  remaining exemption in the file. `node scripts/house.mjs` now reports
  zero real/really across every post with no exemption needed for that
  rule at all, true zero tolerance. `pnpm build` (235 pages), `pnpm
  check` (0 errors), and `house.mjs` all clean going into this commit;
  spot-checked several fixes, including the three renamed cover images,
  directly in the built `dist/blog/<slug>/index.html` output. No
  priority item left behind for this backlog.
- **Weekly audit, 2026-11-28.** With the real/really backlog closed
  above, extended the same case-insensitive scan beyond posts to every
  other reader-facing surface: topic descriptions (clean, 0 hits),
  `/legal/`, `/about/`, i18n page strings (clean apart from one code
  comment, not reader-facing), and site chrome. Found and fixed 6
  genuine, high-visibility hits `scripts/house.mjs` doesn't scan
  (scoped to post `.mdx` only): the site's own `<title>`/meta
  description and OG image alt text (`src/config/siteData.json.ts`),
  the generated default OG share-card's headline text (`scripts/
  og.mjs`, regenerated via `pnpm og` and visually confirmed), the
  footer tagline shown on every page (`src/i18n/ui/en/chrome.ts`), the
  `KlookCodeBox` component's disclosure text shown on every Klook post
  (`src/components/Post/KlookCodeBox.astro`), the all-posts archive's
  meta description (`src/i18n/ui/en/reading.ts`), and `llms.txt`'s
  `/about/` line (`src/pages/llms.txt.ts`). Checked the same surfaces
  for the `'s own` disclaiming pattern too: all clean, no hits outside
  code comments. Also checked for broken internal links across the
  full built `dist/` output via a script comparing every `href` against
  actual generated pages: zero genuine broken links (the 230 flagged
  hits were all false positives from an incomplete first pass, either
  intentional client-side `/search/?q=...` routes already disallowed
  in `robots.txt`, or static assets like fonts/webmanifest my script
  didn't check for outside `.html` files; confirmed each category
  actually resolves). `pnpm build` (235 pages), `pnpm check` (0
  errors), and `node scripts/house.mjs` ("Aucune violation") all clean
  before this commit.
- **Weekly audit, 2026-12-05.** Saved the owner's 2026-12-02 Search
  Console upload into `docs/search-console/2026-12-02/` (CSVs + a
  written `analysis.md` in the established format) rather than leaving
  it analyzed only in chat: 21 clicks/2,360 impressions/0.89% CTR over
  the week, the `otter-cafe-harajuku-shibuya-tokyo-cost` post now at
  370 impressions (~16% of site-wide impressions from one page,
  position 11.4, up from 103 impressions three weeks prior at a similar
  position), and two pages flagged "worth watching" on 2026-11-16
  (tsutenkaku tower, the optician post) have moved up several ranking
  positions since without yet converting to clicks. Nothing acted on
  off this export, consistent with the standing "one week isn't enough
  signal" caution; carried forward for the next export to compare
  against. Checked `src/js/schema.ts`'s `faqPage()` builder (flagged in
  this routine's own brief as underused): only 5 of ~185 posts set
  frontmatter `faq`, and a scan for genuine question-phrased `##`
  headings elsewhere (a safe signal of real, already-on-page Q&A
  content, not a reason to invent new Q&A) found only 3 posts with
  exactly one such heading each, too thin to justify adding the schema
  anywhere this week; nothing changed here, revisit once a post
  actually accumulates multiple real questions. **Bigger finding, caught
  while checking that faq scan's results:** one of the 3 thin-heading
  posts (`tokyo-dome-giants-baseball-game-cost.mdx`, published
  2026-12-04) turned out to be a near-duplicate of three already-
  published, better, more specific posts about the exact same real
  2024-05-22 Tokyo Dome visit (same ticket-price table, same Klook
  link, same vendor-beer detail), caused by a `grep ... | head -3`
  during that day's research silently dropping the actual match it was
  checking for. Retired the duplicate (full detail and the Drive
  file_ids freed back up for reuse logged in `docs/blog-ideas.md`'s
  entry for that slug, not repeated here) rather than leave four
  competing posts on one topic. `pnpm build` (now one fewer page),
  `pnpm check`, and `node scripts/house.mjs` all clean before this
  commit.
- **Weekly audit, 2026-12-19.** Checked Drive for a newer Search Console
  export, none since 2026-12-02 (already saved and analyzed). Continued
  the meta-description paydown flagged as next priority on 2026-12-12:
  rescanned the corpus (one post, `art-aquarium-museum-ginza-goldfish-
  closing`, had slipped in over 200 characters since the last scan, a
  miss from its own publish day that didn't get caught then) and fixed
  34 posts this firing, 19 that were over 180 characters (clearing that
  tier completely, 0 remaining) plus 15 more from the 160-180 batch,
  trimmed to 153-177 characters each by cutting restated detail already
  in the post body, no fact, price, or date changed (verified via `git
  diff --stat`, exactly one line per file). 91 posts remain in the
  160-180 band, next priority, same incremental pace. Full duplicate-
  topic check (untruncated grep, the standing lesson from the Tokyo
  Dome incident) on this week's two new posts (Tsukishima monja street,
  Fushimi Inari day tour): both clean, the only cross-references found
  were a passing neighborhood mention and an existing Fushimi Inari
  comparison in `shinjuku-free-godzilla-torii-tunnel.mdx`, the latter
  turned into a real cross-link to the new post rather than left as
  plain text. Re-checked the `faqPage()` opportunity: still only 3 posts
  have even one genuine question-mark `##` heading, none with multiple,
  no change, same as the last two checks. Ran a full broken-internal-
  link check over the built `dist/blog/` output: one flagged hit (`/`)
  traced to a bug in this week's check script itself (a root-path
  normalization error producing `//` instead of `/`), not a site bug,
  confirmed `dist/index.html` and `href="/"` both exist and work
  correctly; zero genuine broken links, consistent with every prior
  audit. Spot-checked `llms.txt` and `robots.txt`: both current, no
  stale entries, the Kyoto topic description already fits the new
  Fushimi Inari post without needing a rewrite. `pnpm build` (260
  pages), `pnpm check` (0 errors, 2 pre-existing hints), and `node
  scripts/house.mjs` all clean before this commit (only the
  pre-existing, unrelated power-bank-post violations reported).
- **Weekly audit, 2026-12-12.** No new Search Console export since the
  2026-12-02 one saved last firing (checked Drive directly, nothing
  newer). Re-ran the duplicate-topic check against this week's 7 new
  posts (capsule hotel, coin lockers, Warner Bros. Studio Tour, the
  Little Mermaid statue, the gyudon chain comparison, Enoshima), full
  untruncated `grep` per the standing lesson from the Tokyo Dome
  incident: every cross-reference found was an already-reasoned-through
  passing mention or a deliberate cross-link, no accidental duplicate.
  Re-checked the `faqPage()` opportunity flagged as "revisit later" on
  2026-12-05: still thin, only 3 posts have even one genuine
  question-mark `##` heading, none with multiple; no change, same as
  last time. Ran a full broken-internal-link check over the entire
  built `dist/` output (every `href` on every blog post page against
  every actually-generated page): zero broken, including this week's
  new cross-links. Spot-checked `llms.txt`'s topic list and
  `robots.txt`: both current, no stale entries.
  **New finding:** a corpus-wide scan of every post's frontmatter
  `description` length (CLAUDE.md's own stated target is "roughly 150
  to 160 characters," the safe zone before Google truncates a search
  snippet) found this has drifted badly: 97 of 191 posts (51%) run
  past 160 characters, 26 past 180, 9 past 200, the worst at 265. This
  is a real, site-wide, long-standing issue, not something introduced
  this week, directly relevant to the 0.89% site-wide CTR the
  2026-12-05 Search Console export flagged. Fixed the 9 worst
  offenders (all past 200 characters) this firing: `mount-takao-cable-
  car-day-trip-tokyo-cost`, `getting-cash-japan-atm-seven-bank`,
  `monthly-apartment-rental-tokyo-vs-hotel-long-stay-cost`, `osaka-
  namba-bar-hopping-tour-klook-cost`, `tokyo-st-patricks-day-parade-
  green-ireland-festival-free`, `glico-sign-dotonbori-dark-seventh-
  generation`, `asakusa-sumo-club-chankonabe-klook-price`, `hello-
  kitty-shinkansen-family-review-retired-2026`, and `chiba-apartment-
  pizza-beer-mount-fuji-view-cost`, each trimmed to 145-166 characters
  by cutting restated detail already in the post body, no fact, price,
  or date changed. **Next priority, same pattern as the real/really
  backlog:** 17 posts remain between 180-200 characters and 90 more
  between 160-180 (107 total), too large for one sitting; work this
  list down a batch at a time in future firings, re-measuring after
  each pass rather than assuming the count. `pnpm build` (254 pages),
  `pnpm check` (0 errors), and `node scripts/house.mjs` all clean
  before this commit (only the pre-existing, unrelated power-bank-post
  real/really violations reported, a separate, already-flagged matter
  awaiting the owner's decision).
- **Weekly audit, 2026-12-26.** (Note: this file's two most recent
  prior entries, 2026-12-19 and 2026-12-12, are out of chronological
  order above, apparently inserted in the wrong spot in a past
  firing; left as-is, an internal doc ordering slip with no reader
  impact, not worth untangling retroactively.) Checked Drive for a
  newer Search Console export: none since 2026-12-02, already saved
  and analyzed. Full untruncated duplicate-topic check on all 8 posts
  published since the 2026-12-19 audit (Lord of the Rings pop-up,
  Reading Eggs, Henn na Hotel, Sapporo Snow Festival, escalator
  etiquette, JAPANKART, KFC Christmas, Ghibli Museum Mitaka): all
  clean, no accidental overlap with any existing post. Re-checked the
  `faqPage()` opportunity: still only 3 posts have even one genuine
  question-mark `##` heading, none with multiple, no change from the
  last several checks. Ran a full broken-internal-link check over the
  built `dist/blog/` output (every post's `href`s against every
  actually-generated page): zero broken links. Spot-checked `llms.txt`
  and `robots.txt`: both are generated from live topic/post data at
  build time rather than hand-maintained, confirmed the new Hokkaido
  topic (added 2026-12-21) already appears correctly in the built
  `dist/llms.txt` with no manual edit needed, nothing stale to fix on
  either surface. Continued the meta-description paydown flagged as
  next priority on 2026-12-19: fixed 16 of the 94 posts in the
  160-180 character band (several needed a second, sharper trim after
  an initial pass left them still over 160, re-measured after every
  edit rather than assuming one cut was enough), each confirmed under
  160 characters with no fact, price, or date changed (`git diff
  --stat` showed exactly one line per file, 16 files touched). 78
  posts remain in that band, next priority, same incremental pace.
  `pnpm build` (271 pages), `pnpm check` (0 errors, 2 pre-existing
  hints), and `node scripts/house.mjs` all clean before this commit
  (only the pre-existing, unrelated power-bank-post violations
  reported).
- **Search Console export, 2026-12-28 (owner upload, unscheduled).** A
  28-day export, much wider than every prior 7-day one, saved to
  `docs/search-console/2026-12-28/` with a full `analysis.md`, see that
  file for the complete findings. Headline points: CTR and position
  both improved over the 2026-12-02 7-day snapshot (0.89% to 1.08%,
  position 10.9 to 9.39 on the matching last-7-days slice); the
  2026-12-20 Lord of the Rings pop-up post, events-scout's first real
  firing, is already the top page on the site by clicks (15 clicks,
  position 3.67); `tokyo-disney-celebration-hotel-stay-spotlight` is
  the new #1 zero-click watch item (541 impressions, position 13.1,
  checked the post itself first and confirmed this is a position
  problem, not a missing-content one, the page already covers the
  flagged shuttle query in detail); the optician post finally
  converted after two exports flagged as "probably just noise," no
  rewrite needed; travel-insurance-japan-trip-cost's position improved
  from the 45-96 range (2026-10-30) to 9.75, and it already has `faq`
  frontmatter from earlier seed work, confirmed via `grep`, nothing
  new to wire up there. Folded this export's findings into the
  standing meta-description paydown: fixed 14 posts this firing
  (including the Celebration Hotel page this export pointed at), 65
  remain in the 160-180 band. `pnpm build` (272 pages), `pnpm check`
  (0 errors, 2 pre-existing hints), `node scripts/house.mjs` all clean.
