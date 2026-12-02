# caniaffordjapan.com

A family travel blog on the Reef Astro theme (English only), answering "what does this cost in Japan?" with priced-out posts. Most come from the Clarksons' trips; the rest (hotels, activities, day trips, gear) are honestly researched rather than invented, see "Weekly calendar" below. Hosted on Cloudflare Workers, auto deploys on push to `main`, fully autonomous, no review step.

Stack: Astro 7, Tailwind 4, MDX, pnpm (pinned via `packageManager` in package.json, use pnpm, not npm). Node >= 22.18.

`public/og/*.png` (share cards for iMessage/Slack links) come from `pnpm og`, checked in, do NOT regenerate on `pnpm build`. Edit `scripts/og.mjs`'s `PAGES` array/domain text if those change, run `pnpm og`, commit, and open one PNG to confirm ("N images generated" prints stale text too).

## Daily article routine

One new post per day (changed 2026-10-26 from the earlier 4x/day cadence,
the owner's call: fewer, better-researched posts, each day a different
column so the site doesn't repeat the same template). The daily trigger
fires once; that firing writes one complete post start to finish.

1. **Figure out which day of the week it is** (the trigger's own
   `<system-reminder>` states the current date, or run `date -u`). That
   decides which column runs today, see "Weekly calendar" below. The
   columns rotate Monday through Sunday and don't shift for holidays or
   skipped days, if a day gets missed just resume on the correct column for
   whatever day it actually is, don't double up to make up a missed day.
   Then check `git log` or `src/data/posts/en/` for a post with today's date already published
   (`pubDate` matching today, or a same-day commit on `main`), the trigger
   can fire more than once on a day a post already went out manually or
   via an earlier run; if today's post already exists, stop, done.
2. Check `src/data/posts/en/` for existing slugs and topics so today's
   post is genuinely new, not a repeat (including anything published
   earlier today). For Throwback Thursday or Food Friday, also check
   `docs/klook-priority-activities.md` and `docs/blog-ideas.md` as
   before, moving the idea used to blog-ideas.md's "Done" section once
   published. Skip anything BLOCKED there unless today's column is
   exactly what unblocks it, several teamLab ideas and the Ginza sumo
   lead are now fair game for Klook Wednesday specifically, see that
   doc's 2026-10-26 note.
3. Pull material appropriate to today's column (see "Weekly calendar"):
   AL_Vault for anything from the family's trips, genuine web research
   plus the real Klook/Expedia/Hotels.com/telecom accounts for anything
   researched. Never invent a detail, price, or personal anecdote.
4. Pick or create a topic (see "Topics" below) and confirm the author stays
   `en/the-clarksons` unless the site owner has added someone else.
5. Write the post (see "Post format" and "Length" below).
6. Check whether a real affiliate link applies (see "Affiliate links"
   below) rather than skipping by default: Klook/GYG/Expedia/Hotels.com/
   telecom, `<KlookCodeBox>` on every Klook link, no exceptions, this is
   how the site makes money. The cross-promo link-back and author bio
   are automatic (`src/data/authors/en/the-clarksons.json` via
   `PostFooter.astro`), nothing to add per post.
7. Download the cover photo locally (see "Images" below, required): an
   AL_Vault photo if one exists, otherwise a licensed Wikimedia Commons
   image or, when Commons has nothing, a credited booking-site photo.
8. Run `pnpm install` if needed, then `pnpm build` and `pnpm check`,
   both clean before you commit.
9. Call `mark_photo_used` on every vault photo uuid used (cover and any
   body photos), `post_slug` set to the new post's slug. Skip for a
   researched post with no AL_Vault photo.
10. Commit straight to `main` (message: `Add post: <title>`) and push. No
    PR, no review step. Cloudflare auto deploys on push.

If you hit something you can't resolve (the build broken by something else, or an honest look turning up nothing worth writing after checking both AL_Vault and web research for today's column), stop and leave a clear note rather than push something broken or duplicate a covered topic. Last resort, not the default outcome of a normal firing.

## Weekly calendar

Each day runs a different column, full detail (the exact source to pull
from, the real affiliate links per column, the framework-not-script note)
lives in `docs/weekly-calendar.md`, read it before writing today's post. Quick reference:

| Day | Column | Visit required? |
|---|---|---|
| Mon | Stay Spotlight | No |
| Tue | Quick Tip Tuesday | No |
| Wed | Klook Wednesday | No |
| Thu | Throwback Thursday | Yes, always, the original model |
| Fri | Food Friday | Real when AL_Vault has it, researched otherwise |
| Sat | Day Trip Saturday | No |
| Sun | Gear Up Sunday | No |

**The honesty rule for every "No" row above: you do not need to have
personally stayed, booked, or visited the thing to write about it, and you
do not need to disclaim that you haven't, but you may never write as if you
have.** No "we stayed here," "we did this," or an invented personal
anecdote, that's a lie, not a style choice. Write in the honest
researched-recommendation register instead, same "never invent a fact"
standard the site has always held, just without the first-person visit. A
real family visit always beats a researched one, check `src/data/posts/en/`
and AL_Vault first and use it when genuinely there. Full rule and examples
in `docs/weekly-calendar.md`.

## Saturday site audit

A second, separate weekly routine (own trigger), alongside that day's
Day Trip Saturday post, not instead of it. Goal: rank for Google/AI
search by answering traveler questions about Japan honestly; scope and
process live in `docs/site-audit.md`, read it first. Same autonomy and
build/check/lint discipline as a daily post, extended to legal/business
facts only the site owner can confirm.

## Length

Every post defaulting to the same 700-1,100 word band reads as one long
post repeated 40 times, even when the topics differ. Roll for length
before drafting instead of assuming the usual target:

```
python3 -c "import random; print(random.randint(1,6))"
```

| # | Tier | Word count | Read time |
|---|---|---|---|
| 1 | Quick hit | 450-600 | ~2 min |
| 2 | Short | 600-800 | ~2-3 min |
| 3 | Standard | 800-1,000 | ~3-4 min |
| 4 | Long | 1,000-1,300 | ~4-5 min |
| 5 | Deep dive | 1,300-1,600 | ~5-6 min |
| 6 | Extended feature | 1,600-2,000 | ~6-8 min |

Note the tier you rolled in the `docs/blog-ideas.md` entry for that post
(e.g. "length tier 2") so future firings can see the actual spread rather
than guessing at it. A tier this material can't honestly support is a
signal to pick different material, not to pad: a single-attraction post
with one real photo and no second cost angle belongs at tier 1 or 2, not
stretched to tier 5. If the roll lands somewhere the real material can't
reach without inventing detail, restating the same fact, or adding filler
transitions, say so in the blog-ideas.md entry and land short instead.
Good ways to earn a longer tier when the material supports it, not just
stretch it: a "getting there" section with transit times/fares if there
isn't one yet, a second cost angle (what the whole day cost, not just
one ticket), more of the story if AL_Vault has journal entries or extra
photos that didn't make the draft, or a closing "was it worth it"
section if there isn't one. A shorter, fully honest post beats a longer one that pads.

## Post format

Roll for a format before drafting the title or the outline, the same way
you now roll for length:

```
python3 -c "import random; print(random.randint(1,15))"
```

| # | Format |
|---|---|
| 1 | Price-first, no verb in the title: state the number directly ("Tokyo Tower: 1,500 Yen Up, Free From the Street"). Open the body with the one-line answer, no scene-setting first. |
| 2 | Free-vs-paid split: title frames the divide up front ("What's Free at X, and What Isn't"). Body structured as two clear halves. |
| 3 | Question title: "Is X Worth It?" / "Should You Book X?" Build to a verdict, don't give away the answer in paragraph one. |
| 4 | Myth-correction: lead with an outdated assumption you're correcting ("The [Old Thing] Isn't There Anymore"). Only use this one when there's a real, verified correction to make, never invent a myth to knock down. |
| 5 | Narrative-first, cost as payoff: title is a scene or moment, not a cost statement. Open with the story; the price info arrives a few paragraphs in, not the first line. |
| 6 | Head-to-head comparison: title pits two real options against each other ("X or Y: Which One's Worth Your Yen"). Parallel sections, one per option, then a verdict. |
| 7 | Artifact-driven: built around one real physical thing, a receipt, a ticket, a menu. Title names the artifact, not the venue ("What Our Bic Camera Receipt Shows"). |
| 8 | Itemized breakdown: title promises a list ("Everything We Paid For at X, Line by Line"). Body is a literal walkthrough, not prose-first. |
| 9 | Heads-up / warning framing: title flags a trap before it happens ("The One Thing That Catches People Out at X"). |
| 10 | Budget-tier framing: cheap version vs splurge version of the same thing, side by side. |
| 11 | Time or season anchored: title anchors to when it happened ("A Rainy Tuesday at X", "Cherry Blossom Season at X"). Open with the specific day, weather, or season, not a generic intro. |
| 12 | Family-logistics framing: centers the practical parenting angle ("Doing X With Three Kids Under 10"). |
| 13 | History-led: open with a real, surprising historical fact about the place, cost is the payoff in the second half. |
| 14 | Direct address: title speaks straight to the reader's situation ("Planning a Trip to X? Here's the Real Number"). |
| 15 | Plain declarative: flat, factual title, no hook at all ("X: Ticket Prices, Hours, and Getting There"). Let the content carry it. |

Note which number you rolled in the `docs/blog-ideas.md` entry for that
post. If the roll doesn't fit the material at all (format 4 with nothing
to correct, format 6 with only one real option to compare), it's fine to
reroll once and say so in that entry, but don't quietly default back to
whichever format was used last time just because it's comfortable. Across
a run of posts these should visibly differ from each other, not read as
the same "what does X actually cost" template with the city name swapped.

- "Actually" and "genuinely" are worn out on this site, not banned outright
  but treat them as crutch words: cut them by default, and if a draft
  reaches for either more than once, that's a signal to restructure the
  sentence rather than let it stand. State the number plainly, or frame it
  as a correction against what other guides say, instead of reaching for
  "actually" to signal surprise. Before drafting a title, skim the last 2
  or 3 published posts, if either word shows up in one of them, don't use
  it in this one's title.
- **"Real"/"really" do not belong in post copy, full stop** (owner's
  repeated 2026-11-16 correction after "a real stay," "real pricing"
  showed up repeatedly). Every post is real by default, the word adds
  nothing and reads as trying to convince the reader. Say the fact
  without it ("current pricing," not "real pricing"). No soft version
  like "actually"/"genuinely" above, any use gets rewritten pre-publish.
  Same problem, 2026-11-24, wider than sourcing: cut "own" by default
  everywhere; keep it only when it marks a real switch in whose thing it
  is ("your trip... our own trips" earns it; a plain mention doesn't).
  **2026-11-28: a capitalized "Real" in a title slipped past manual
  review** (case-sensitive `grep`), so `house.mjs` now hard-fails on
  `real`/`really`/`'s own` in post `.mdx`, case-insensitive (`.mdx`
  wasn't even scanned before this fix). Backlog grandfathered in
  `scripts/real-debt-2026-11-28.json`; new posts aren't.
- File: `src/data/posts/en/<kebab-case-slug>.mdx` if the post uses
  `<AffiliateBox>`, otherwise plain `.md` is fine.
- Frontmatter (see `src/content.config.ts` for the exact schema):
  - `title`, `description` (roughly 150 to 160 characters, this is the meta
    description)
  - `pubDate` (YYYY-MM-DD)
  - `author`: `en/the-clarksons` (a reference to `src/data/authors/en/`)
  - `topic`: one topic reference, e.g. `en/tokyo` (a reference to
    `src/data/topics/en/`, exactly one per post)
  - `tags`: an array of free text tags, as many as make sense
  - `cover`: a relative path to the downloaded cover image, e.g.
    `../../../assets/covers/<slug>.jpg`
  - `coverAlt`: real alt text describing the cover photo
  - `featured`: leave `false`; the homepage pick rotates monthly through
    `src/data/featuredRotation.ts` instead (since 2026-11-10).
  - `draft`: false to publish
- Default to leading with the practical answer (is it free, what does it
  cost) before the story, unless the rolled format above calls for a
  different opening (narrative-first, history-led, and myth-correction all
  deliberately delay it). Use one H1 only (the layout renders `title`,
  don't repeat it as a heading in the body); use `##` for sections.
- Tables: plain markdown is styled automatically; to compare options in
  `.mdx`, wrap it in `<Table variant="cards|matrix|rows">`, see `docs/tables.md`.
- For a single photo, a plain `<figure><img src="..." alt="..." /><figcaption>...</figcaption></figure>`
  works. For two or more side by side, wrap them in
  `<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">` with plain
  `<figure>` children (mobile first: one column by default, two from the
  `sm` breakpoint up). In body photos can stay on the AL_Vault CDN
  (`large_url`), they don't need to be downloaded like the cover does.
- Real family photos come first, always. When a post would genuinely
  benefit from a reference image AL_Vault has nothing for (a product shot
  of a physical card, a specific object, something to illustrate rather
  than narrate), Wikimedia Commons is fair game as supplementary material.
  Query the MediaWiki API directly rather than trusting a search summary:
  `https://commons.wikimedia.org/w/api.php?action=query&titles=File:X.jpg&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=800&format=json`
  returns a `thumburl` on `thumb.wikimedia.org` (reliable) plus the
  `Artist`, `LicenseShortName`, and `UsageTerms` fields for attribution
  (full-res `upload.wikimedia.org` URLs guessed by hand tend to 429 or
  400). Download it into `public/reference/` and reference it as an
  absolute path (`/reference/<file>.jpg`), not the AL_Vault CDN. Credit it
  in frontmatter `photoCredits` (author, license like `CC BY-SA 4.0`,
  source = the Commons file page; optional `note`), never in a caption or
  a "Cover photo:" line: it renders as one small line at the post's end.

## Topics

One topic per post, chosen from `src/data/topics/en/`: `tokyo`, `osaka`,
`kyoto`, `day-trips`, `theme-parks`, `teamlab`, `towers-observation-decks`,
`animals-wildlife`, `museums`, `shopping`, `free-attractions`,
`unexpected-costs`, `transit`, `deals`, `budget-food`, `fukuoka`,
`hiroshima`, `kobe`, `hotels-stays`, `travel-prep`, `daily-costs` (Thursday's
day-cost format, see "Weekly calendar" below).

Don't default to whichever broad geography topic (`tokyo`, `osaka`) is
closest just because it's familiar; pick whatever topic describes the
post best, the way `teamlab` and `towers-observation-decks` exist
instead of folding every teamLab or tower post under `tokyo`. A specific
attraction type, or a place outside Tokyo/Osaka likely to get more
posts, gets a new topic JSON file (`kyoto` exists for
`nintendo-museum-uji` rather than folding into `day-trips`). Reuse
`tokyo`/`osaka` only for posts that are genuinely just "a thing in that
city." Fields: `name`, `description`, `accent` (`coral`/`reef`/`ink`),
`order` (fits its rough position, not always appended last).

## Affiliate links

This is how the site makes money, the site owner has said so directly.
Default to including a real affiliate link and, if it links to Klook at
all, `<KlookCodeBox>`. Treat "does an affiliate link genuinely fit this
post" as a question you actively check for every post, not something you
skip by default. The only posts that should ship with no affiliate link
at all are ones where nothing on the page is genuinely bookable through
Klook, GetYourGuide, Expedia, or a telecom partner (a free shrine with no
paid add-on, a transit-card explainer, a restaurant bill), and even those
are worth a second look before assuming there's nothing: a free
attraction post can often still carry a relevant `<AffiliateBox>` for a
nearby paid activity or a general city search if one genuinely fits the
post's own topic, don't force an unrelated one in just to have a link.

Real affiliate accounts are wired up for Klook, GetYourGuide, Expedia, and
(added 2026-10-26 for Stay Spotlight Mondays) Hotels.com.
`src/data/affiliates.ts` holds the real link builders, do not edit the
partner IDs there without the site owner's say so.

- In an `.mdx` post, use `<AffiliateBox heading="..." query="..." />`
  (import from `@components/Post/AffiliateBox.astro`) rather than hand
  rolled links. It builds real Klook and GetYourGuide search links from
  `query` automatically and always shows the affiliate disclosure line.
- Expedia and Hotels.com (confirmed 2026-10-26 with real working examples)
  both have a genuine landing-page formula, same role `klookRedirect`
  plays for Klook: wrap any real expedia.com or hotels.com page you found
  via search (a specific hotel, a specific "things to do" activity, never
  a guessed URL) with `expediaRedirect(url)` / `hotelsRedirect(url)`
  (`src/data/affiliates.ts`) and pass it via `overrides`, e.g.
  `<AffiliateBox heading="..." query="..." providers={["hotels", "expedia"]} overrides={{ hotels: hotelsRedirect("..."), expedia: expediaRedirect("...") }} />`.
  Only the page's own property/activity id and slug matter, the rest of
  its query string (dates, session ids) doesn't need reproducing. This
  converts far better than the flat storefront fallback
  (`EXPEDIA_SHOP_URL`/`HOTELS_COM_URL`, used automatically with no
  override), save that for when a post has nothing specific to link to.
  `hotels` isn't in `AffiliateBox`'s default `providers` array, pass it
  explicitly.
- For a Tokyo focused post, `<BookingWidgets />` (same import path pattern,
  `@components/Post/BookingWidgets.astro`) embeds the real Klook and
  GetYourGuide widgets instead of plain buttons. It's currently hardcoded to
  Tokyo (GYG location id 193), there's no generic version. Don't reuse it
  for a post about another city without a real widget snippet for that
  city from the site owner first, a copy paste with the wrong location id
  would be wrong, not just suboptimal.
- Never fabricate a partner ID, tracking param, or deep link. If a post
  needs an Expedia link more specific than the storefront and no override
  was given, use the storefront fallback and say so in your summary rather
  than inventing a URL.
- When a post is about one specific Klook activity you have an activity
  page URL for (like a row in a Klook affiliate export, see
  `docs/klook-priority-activities.md`), don't use `AffiliateBox`'s generic
  search link. Import `klookRedirect` from `@data/affiliates` and wrap the
  activity page URL directly, `klookRedirect("https://www.klook.com/en-US/activity/...")`,
  it converts far better than a search results page.
- `<KlookCodeBox href={...} />` (`@components/Post/KlookCodeBox.astro`)
  shows the ADAMANDLINDSKLOOK offers from `src/data/klookCode.ts`, that
  file is the single source of truth so every post that cites it stays
  correct if terms change. `href` should be a Klook link for that post's
  activity (`klookRedirect(...)` or `affiliates.klook.searchUrl(...)`),
  the code is typed at checkout, but the click-through still needs to
  carry our tracking. Never add an offer to `klookCode.ts` that isn't
  confirmed from the dashboard, drop one once its "redeem before" date
  has passed.
- ALWAYS include `<KlookCodeBox>` on every post that links to Klook at
  all, not just posts about an activity on the 1% "selected things to
  do" tier. The site owner's own words: people search for
  "ADAMANDLINDSKLOOK" by name, so the code needs to show up everywhere
  Klook does. The two general tiers (10% off a new user, 3% off an
  existing one) have no activity restriction, only a $50 cart minimum,
  so they apply on top of a plain `AffiliateBox`/`BookingWidgets` Klook
  link too, not only posts using `klookRedirect` for a specific
  activity. Say plainly when an activity isn't on the 1% list, but
  still note the general tiers apply once the cart clears $50 (the gap
  a 2026-09-12 post first got wrong before being corrected).
  This does not extend to posts with no Klook link at all (an eSIM
  comparison, a restaurant bill, an arcade write-up), don't force one
  in where there's nothing to book through Klook in the first place.
- Google Drive "Brand Assets" folder (added 2026-10-28, growing): its
  Klook activities export has ready links with current pricing, use a
  row's link as-is, not `klookRedirect`. See `docs/klook-priority-activities.md`.
- Telecom affiliates (Airalo, Airhub, Holafly, Japan Wireless, Nomad,
  Simlocal, amigo eSIM, Sim Options, Ubigi) live in
  `src/data/telecomAffiliates.ts`: no editing codes/links without the
  owner's say so; quote `.terms`, never invent one (`docs/affiliates-
  reference.md` has the rest).
- Any single outbound link (telecom `.url`, Amazon, Awin, Expedia...):
  `<AffiliateButton href="..." label="Verb + thing" />` on its own line,
  no disclosure line per link; never a hand-rolled `<Button>` in a `<p>`.

## Images

- **Second photo source, now cataloged (2026-11-14, indexed 2026-12-02):**
  Drive's "Japan Photos" folder (id `1mZj9xudkm5ixBq668t7QlZf_YK3VX3DR`),
  alongside AL_Vault, 341 real visits/moments, most not in AL_Vault at
  all (check both before saying a topic has no photo). A daily scheduled
  task keeps `Japan Photos Index.csv` (in that same folder) current with
  one row per file: real EXIF-derived title/description, GPS, datetime,
  `caption_status`. Search that CSV by folder/title instead of
  re-deriving EXIF by hand. To use one: `download_file_content` the
  file, `convert <src> -quality 90 <dest>.jpg` (PIL is broken here, use
  ImageMagick), cover goes in `src/assets/covers/`, body goes in
  `public/reference/<name>.jpg` referenced as `/reference/<name>.jpg`
  (Drive view links aren't public-hotlinkable). No `photoCredits` needed,
  it's a family photo same as AL_Vault; no `mark_photo_used` either,
  just note the filename/file_id used in blog-ideas.md so a later post
  doesn't reuse it. Also a real source of untapped story ideas: scan the
  index's folder names against existing post topics for genuine gaps.
- Cover (required, must be a local file for Astro's image optimizer):
  ```
  curl -sS -o src/assets/covers/<slug>.jpg "<vault large_url>"
  ```
  then reference it in frontmatter as `../../../assets/covers/<slug>.jpg`.
- Author avatars, if a new author is ever added, go in `src/assets/authors/<slug>.jpg` the same way.
- In body, gallery photos can stay remote (vault CDN, or a booking
  site's own CDN, e.g. Klook's `res.klook.com`), no download needed.
- For a researched no-visit-required post with no AL_Vault photo (see
  "Weekly calendar"), prefer Wikimedia Commons first, same process as
  `ds-lite-mod-workshop-pixel-lab-akihabara.mdx` (Special:FilePath works
  when `action=query` rate-limits; if both 429, retry on a real delay
  loop for several minutes rather than giving up after one or two
  tries). A hotel's, operator's, or booking site's own marketing photo
  (a Klook listing's `Image URL` column, see "Affiliate links") is a
  fine fallback when Commons has nothing; download it the same way as
  any other cover. Commons photos go in `photoCredits` (see above); a
  booking-site photo gets a short honest caption.
- **2026-12-02, owner feedback:** too many posts run cover-plus-one (44
  of 181 had zero body figures, 55 exactly one). Pull every relevant
  real photo available before calling a post done: more than one
  AL_Vault shot per visit, both a Klook row's `Image URL 1` and `2`.
  Two-plus body images is the new floor when material supports it.

## Style

- Second person, direct, numbers first (yen and a rough USD conversion).
- No AI sounding filler ("in today's fast paced world", "let's dive in", forced "in conclusion" wrap ups), and no over-explaining in site copy: label a thing by its name ("Hiroshima", not "Posts filed under Hiroshima"), no needless caveats.
- Real people only: Adam, Lindsay, and their kids Lily, Cora, Harper.
- No em dashes or en dashes anywhere, in code or in post copy. Plain hyphens, commas, or periods instead, `pnpm lint:house` enforces this repo wide.

## Local commands

```
pnpm install
pnpm dev        # local preview
pnpm build      # production build to dist/, must pass before pushing
pnpm check      # astro check, must be 0 errors before pushing
pnpm test       # fast selfchecks, quick to run, worth it after touching src/js
pnpm lint:house # the theme's own house style rules
```
