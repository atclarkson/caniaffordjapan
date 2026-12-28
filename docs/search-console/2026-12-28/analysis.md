# Search Console export, 2026-12-28

Owner upload. `Filters.csv`: Web, **last 28 days** (2026-11-29 to
2026-12-26), a wider window than every prior export (all "last 7 days").
That gives a much stronger signal than before, including a full day-by-day
chart covering several previously-isolated weekly snapshots.

28-day totals: 90 clicks, 11,247 impressions, 0.8% CTR, impression-weighted
average position 10.87. Last 7 days within this window (Dec 20-26): 32
clicks, 2,975 impressions, 1.08% CTR, position 9.39, a real improvement
over the 2026-12-02 export's 7-day numbers (21 clicks, 2,360 impressions,
0.89% CTR, position 10.9), both CTR and position moved the right direction.
One week isn't proof of a trend by itself, but 28 continuous days backing
it up is more than this site has had before. Dec 26 (the day after
Christmas) was the single best day in the whole window: 10 clicks, 476
impressions, 2.1% CTR, position 8.9. Mobile stays roughly two-thirds of
traffic (65/7,462 clicks/impressions vs. 25/3,681 desktop), consistent with
every prior export. Japan itself is the top country by both clicks (36) and
impressions (2,787), ahead of the United States (23/3,280), a healthy sign
this isn't purely an overseas-tourist audience.

## The Lord of the Rings pop-up post is a genuine early win for events-scout

`lord-of-the-rings-25th-pop-up-store-osaka` (published 2026-12-20, the
first real events-scout firing) already leads the whole site by clicks: 15
clicks, 206 impressions, 7.28% CTR, position 3.67, on queries like "lord of
the rings pop up osaka" (2 clicks, position 2.67) and "lord of the rings
osaka" (1 click, position 4.31). That's the new routine paying off within
its first week of being live, worth keeping in mind as a reason to keep
events-scout's bar high rather than loosen it for volume.

## otter-cafe-harajuku-shibuya-tokyo-cost stays the dominant page

1,329 impressions over 28 days (12% of the whole site's impressions from
one page), 12 clicks, 0.9% CTR, position 10.34, essentially the same
position as the 2026-12-02 snapshot (11.4) at even higher volume. Still a
ranking/authority question rather than a content one, per that export's
conclusion, not acted on again this firing for the same reason.

## tokyo-disney-celebration-hotel-stay-spotlight is the new #1 zero-click watch item

541 impressions, 0 clicks, position 13.1, the single highest-impression
zero-click page in this export (previously takkyubin-luggage-airport-
japan-cost held that spot at 112 impressions on 2026-12-02; it's down to
129 impressions / 0 clicks here, still flat). Two related queries confirm
the pattern: "tokyo disney celebration hotel" (140 impr, position 14.18,
0 clicks) and "celebration hotel shuttles to disney" (102 impr, position
18.26, 0 clicks). Checked the post itself before flagging it as a content
gap: it already covers the shuttle in detail (bus stop numbers, ride time,
the train alternative), so this isn't a missing-answer problem, the
title already matches query intent closely too. Reads as a pure position
problem (13-18 is weak, especially for the shuttle-specific query), not
something a copy edit fixes. Trimmed its meta description from 171 to 155
characters as part of the ongoing paydown below, but didn't touch
anything else; carrying this forward as the page to watch next export
rather than forcing a change now.

## Resolved from the watch list

- **japan-optician-eye-exam-glasses-cost**: finally converted, 1 click on
  147 impressions at position 5.33. Flagged across the last two exports as
  "top-5 position, zero clicks, probably just noise, not a broken title,"
  and that's confirmed now rather than needing a rewrite.
- **travel-insurance-japan-trip-cost**: position improved dramatically,
  from the 45-96 range flagged on 2026-10-30 to 9.75 now, with the exact
  query "how much does travel insurance for two weeks in japan cost?"
  sitting at position 9.58 (24 impressions, still 0 clicks, but a real
  position for a very specific long-tail question). This post already has
  `faq` frontmatter set from the earlier seed work (confirmed by `grep`,
  one of 5 posts site-wide that do), so the faqPage() opportunity here is
  already wired up, nothing new to add.
- **super-nintendo-world-power-up-band-three-kids**: now converting (3
  clicks, 168 impressions), and four separate `#section-heading` anchor
  URLs for this page each picked up a single impression at position 10,
  meaning Google is surfacing jump-links to specific subsections directly
  in results. A genuine positive signal, not a tracking artifact, left as
  is.
- **luggage-scale-overweight-baggage-fee-japan-flight**: also now
  converting (2 clicks, 181 impressions).

## Still zero clicks, same pattern as prior exports (not acted on)

`tsutenkaku-tower-shinsekai-osaka-cost` (195 impr, position 9.38),
`ueno-zoo-shinobazu-pond-boats-tokyo-cost` (134 impr, position 8.25),
`coco-ichibanya-curry-budget-vs-splurge-cost` (233 impr, position 7.41),
`pokemon-center-tokyo-dx-sanrio-ginza-cost` (175 impr, position 8.4),
`takkyubin-luggage-airport-japan-cost` (129 impr, position 9.22),
`booking-shinkansen-tickets-japan-cheapest-way` (369 impr, position
14.92). Decent-to-good positions, genuinely low absolute click counts at
this impression volume (Poisson noise territory per the standing caution),
carried forward again rather than rewritten on guesswork.

## Meta-description paydown, continued

Fixed `tokyo-disney-celebration-hotel-stay-spotlight`'s description (171 to
155 characters, no fact changed) as part of this firing, since this
export's own findings pointed straight at it. 93 posts remain in the
160-180 character band after this one (94 going into this firing per the
2026-12-26 audit, minus this one), same incremental pace next time.

## Not re-checked this firing

The Google core-update settling question (flagged 2026-11-16, declared
complete in that window) wasn't revisited; worth a fresh look if a future
export shows another position swing across many pages at once rather than
the page-specific moves seen here.
