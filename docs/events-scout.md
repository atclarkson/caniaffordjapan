# Events scout

A third, separate weekly routine (own trigger), added 2026-12-20 at the
site owner's request: regularly check Facebook and Reddit for upcoming
events in Japan's major cities, and when something interesting turns
up, write a dedicated post about it, sourced from the event's own
promoter/organizer. Runs alongside, not instead of, the daily post and
the Saturday site audit.

## The access reality, read this before assuming otherwise

Checked directly on 2026-12-20: there is no Facebook or Reddit login or
API access in this session. A direct fetch of reddit.com is blocked
outright (tool-side refusal, not a page). A direct fetch of
facebook.com returns an empty JavaScript-rendered shell with no usable
content, logged in or not. Neither is literally browsable here.

The practical substitute, confirmed working: `WebSearch` surfaces
genuine upcoming events (pop-ups, festivals, limited-time exhibitions,
markets) through Japan-focused English-language event sites and news
outlets (Tokyo Weekender, Time Out Tokyo, SoraNews24, Japan Today,
Metropolis, voyapon, GaijinPot, japancheapo, and similar), which
themselves often source from an event's official Facebook/Instagram
announcement or press release. Occasionally a search surfaces an
actual Reddit thread directly; most of the time it doesn't, that's
fine, treat it as one possible source among several, not the only one.
Don't claim to have "checked Facebook" or "checked Reddit" in a log
entry unless a search genuinely surfaced content from there, say
"checked via web search" otherwise, that's the honest description of
what actually happened.

## Sourcing and honesty rules

Same standard as every other routine on this site, never invent a
fact:

- The final facts that go in a post (dates, price, venue, what's
  included) must come from the event's own official announcement, a
  press release, or the organizer's own page, not just a third-party
  listing site's paraphrase. A listing site is fine for discovery
  ("here's something happening"), not as the sole source for the
  details that go in the post.
- Cross-check at least one additional source when possible. If sources
  disagree (a date, a price, which city a stop is in), say so plainly
  in the post rather than picking the more convenient version, same
  pattern as every other disputed-fact case on this site.
- Never write as if the family attended or plans to attend an event
  unless that's actually true, same honesty rule as every other
  no-visit post.
- Don't write about an event that's already fully concluded by the
  time of publication, only one that's still upcoming or has
  meaningful running time left for a reader to act on.

## Quality bar: don't force one

Most firings may find nothing worth a dedicated post, that's fine, say
so plainly and stop rather than forcing a thin post on a mediocre
event, same "don't force busywork" standard as the daily routine and
the Drive-indexing job. A genuinely good find is: real, verified dates
and venue; some actual substance (not just "a store exists"); ideally
something a family could plan around (free admission, a bookable
ticket, a specific kid-relevant draw). Favor events with enough runway
left (at least a couple of weeks from the firing date) that the post
is still useful by the time someone reads it.

## Scope and process

1. Check `src/data/posts/en/` and `docs/blog-ideas.md` first, same
   duplicate-avoidance standard as the daily routine, in case the
   event is already covered or queued.
2. Search broadly across Japan's major cities (Tokyo, Osaka, Kyoto,
   Yokohama, Fukuoka, Sapporo, Nagoya, Kobe, Hiroshima), not just
   Tokyo. Favor something with real family appeal (the site's audience)
   over something purely niche-adult-interest, but don't force that
   angle onto an event that's genuinely more interesting on its own
   terms (a major festival, a notable pop-up, a seasonal illumination
   with a new wrinkle this year).
3. Verify the pick against its own official source before drafting,
   per the sourcing rules above.
4. Write the post the same way the daily routine does (see CLAUDE.md
   "Post format," "Length," "Images," "Affiliate links"): roll format
   and length, pick the real topic (the city it's in, from
   `src/data/topics/en/`), check for a genuine bookable affiliate
   angle rather than forcing one, source a real cover image (the
   event's own promotional photo via its official page is the natural
   first choice here, credited honestly the same way a Klook listing
   photo is; Wikimedia Commons as a fallback for the city/venue
   itself if nothing else fits), `pnpm build` and `pnpm check` clean,
   `node scripts/house.mjs` clean.
5. This is additional content, not tied to a weekly-calendar day
   column, so no format/length reroll-for-column-fit concern beyond
   the normal "does this format fit the material" check every post
   gets.
6. Commit straight to `main` ("Add post: <title>") and push, same
   autonomy as every other routine here. Log the firing in this file's
   own "Log" section below: what was searched, what was found (or that
   nothing was found), what was published, and why a pick was good or
   skipped if something came close but didn't clear the bar.
7. If nothing clears the bar this week, say so plainly in the log and
   stop, don't force a post.

## Log

- **2026-12-20, first firing.** Confirmed the Facebook/Reddit access
  reality above (both effectively unbrowsable directly here) and
  documented the web-search-based substitute. Found a genuine pick on
  the first search: a Lord of the Rings 25th-anniversary pop-up store,
  running at Tennoji Mio in Osaka December 18, 2026 to January 4, 2027
  (plus earlier/later legs in Shibuya, Tokyo, and Fukuoka), organized
  by Shochiku under a Warner Bros. Consumer Products license. Verified
  via the organizer's own press release (republished by gamespark.jp
  and gurunavi/bestcalendar.jp), not just a listing site. Free
  admission, a random "Original Clear Bookmark" bonus on purchases of
  3,000+ yen, new anniversary merchandise and a photo-op exhibition
  area. One real source conflict found and flagged rather than
  silently resolved: an English-language aggregator mixed up which
  city's dates belonged to which venue (pairing Tennoji Mio's address
  with Shibuya's November 27-December 13 run), the Japanese-language
  original and a second English source agree the Osaka/Tennoji Mio run
  is December 18-January 4, used that. Visually confirmed the official
  key visual image (used as cover) and a pre-opening store-layout
  rendering (used as a body figure, captioned honestly as a rendering,
  not a real photo of the finished space) by downloading and viewing
  both directly, not just trusting the press release's own labels.
  Published as `lord-of-the-rings-25th-pop-up-store-osaka.mdx`, format
  2 (free-vs-paid split), topic `en/osaka`. Rolled length tier 4
  (1,000-1,300 words), landed at 761 after genuinely exhausting the
  verifiable material (no confirmed merchandise prices exist anywhere,
  the press materials show the product lineup only as images),
  documented short rather than padded with speculation. No affiliate
  link: free walk-in store, nothing bookable. `pnpm build` (261
  pages), `pnpm check` (0 errors, 2 pre-existing hints), `node
  scripts/house.mjs` clean. See `docs/blog-ideas.md` for this post's
  own provenance entry too.
- **2026-12-21, second firing.** Searched across all nine listed
  cities; the strongest finds were in Sapporo and Fukuoka. Picked the
  Sapporo Snow Festival (February 4-11, 2027, Odori/Susukino/Tsudome)
  over a handful of smaller Tokyo/Osaka pop-up stores (an IYN handmade
  craft pop-up, a Charles Fazzino 3D art exhibition, an illustrator's
  solo tour) since it's a major, well-documented, free, family-
  relevant event with real runway (6+ weeks out) rather than a thin
  single-city store. Verified directly against the organizer's own
  site (snowfes.com): dates, free admission at all three venues
  (confirmed via the FAQ page directly, not assumed), Tsudome hours
  (10:00-16:00) and access, the 1950 founding story (corrected my own
  first-pass summary, which said "high school students," the official
  text says junior AND senior high school students), and the
  International Snow Sculpture Contest's 1974 start. One real
  source disagreement found and flagged rather than resolved
  silently: Otaru's Snow Light Path festival (running alongside it)
  has two different end dates across sources, stated the safe overlap
  window instead of picking one. No topic file existed for Hokkaido
  at all, created `src/data/topics/en/hokkaido.json` (order 20, reef
  accent) rather than force it into an unrelated existing topic.
  Format 3 (question title, build to verdict) fit directly, no reroll
  needed. Rolled length tier 4 (1,000-1,300 words), landed at 761
  after two genuine expansion passes (the sculpture-contest/tropical-
  country-teams detail, the Otaru cross-event section), documented
  short rather than invented further; this is a one-week-a-year event
  with a fairly narrow set of verifiable facts once admission/dates/
  access are covered, not a venue with endless angles. Cover: a real
  CC BY-SA 3.0 Wikimedia Commons photo of Odori Park lit up at night
  from the Sapporo TV Tower, visually confirmed before use,
  `photoCredits` added. General `<AffiliateBox query="Sapporo Snow
  Festival Japan">` since no specific bookable festival product exists
  (admission is free), a general-city-search fallback rather than a
  forced unrelated link. See `docs/blog-ideas.md` for this post's own
  provenance entry too.
- **2026-12-28, third firing.** Checked `src/data/posts/en/` and
  `docs/blog-ideas.md` first, no duplicate. Searched all nine cities;
  strongest finds were a Final Fantasy 40th Anniversary Exhibition at
  the Tokyo National Museum (Jan 8-Apr 4, 2027, paid, skews more
  teen/adult) and the Sapporo International Art Festival "PLANET SNOW"
  (Jan 16-Feb 21), but picked the 32nd Kobe Luminarie (Jan 29-Feb 7,
  2027) instead: free for most of its length, major and well
  documented, real family appeal, no existing Kobe-event post, and
  five-plus weeks of runway from the firing date. Verified directly
  against the organizer's own site (kobe-luminarie.jp) and the City of
  Kobe's press release: dates, venues (Meriken Park, Higashi Yuenchi,
  Former Foreign Settlement), the 1995 Great Hanshin-Awaji earthquake
  origin and "prayer lights, not recovery lights" framing, lighting
  hours (dusk-21:30), the 2027 theme/producer, and Meriken Park's
  paid, timed-entry pricing (500/750 yen advance, 1,000/1,500
  same-day, 400/600 group). The free-vs-paid split itself (official
  materials flag only Meriken Park as paid) was cross-checked against
  multiple independent event guides before stating the other two
  venues are free, per the sourcing rule on corroborating what an
  official source implies but doesn't say outright. A specific Klook
  ticket listing for the paid area turned up in search but returned
  HTTP 403 on fetch, used a generic `<AffiliateBox query="Kobe
  Luminarie">` instead of inventing pricing or a tracking link for it.
  Format 10 (budget-tier framing) fit naturally, no reroll needed: the
  free corridor vs. paid Meriken Park area is a genuine budget-tier
  split, not a forced one. Rolled length tier 4 (1,000-1,300 words),
  landed at 877 after adding a "getting there from Osaka"
  transit/fare section (JR vs. Hanshin cost comparison, verified via
  search) rather than padding further; the event's verifiable facts
  run out before 1,000 words without inventing detail. Cover: a real
  CC BY-SA 4.0 Wikimedia Commons photo of the 30th Kobe Luminarie's
  light arches, found via the Wikipedia-article workaround (Commons
  search API was rate-limited again) and visually confirmed before
  use, `photoCredits` added. Published as
  `kobe-luminarie-2027-free-vs-paid-area-cost.mdx`, topic `en/kobe`.
  See `docs/blog-ideas.md` for this post's own provenance entry too.
