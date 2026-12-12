# Blog article ideas, archive (part 21)

Older "Done" entries moved out of `docs/blog-ideas.md` (via
`docs/blog-ideas-archive-20.md`) to keep files under the house-lint 400-line
cap. This continues straight on from `docs/blog-ideas-archive-20.md`,
oldest entries first.

## Done (archived)
- **Off-cycle, 2026-12-02, prompted directly by the site owner: the
  Dotonbori Glico sign going dark.** Real, timely news the owner
  flagged from memory (lights off, a 7th version coming); confirmed
  independently via web research rather than taken on their word
  alone: the sixth-generation sign's lights did go dark at midnight
  2026-11-30, a planned renovation (not a malfunction), 7th-generation
  sign expected spring 2027, running pose confirmed staying. Owner
  also specifically recalled Takuma Sato's Indy 500 win being
  celebrated on the sign; verified rather than assumed correct,
  via a Japanese-language search turning up two confirmed, dated
  tributes (a 60-second video June 1-7, 2017 after his first win; his
  actual finish-line pose aired on the sign every 15 minutes from
  sunset to 10pm, September 4-17, 2020, after his second), both
  sourced to Japanese automotive media (car.watch.impress.co.jp).
  Owner also asked for Wikimedia Commons images of older sign
  generations: found real, specific, dated candidate files via the
  Commons search API (pre-2014 photos showing the 5th-generation
  sign, e.g. "Glico Man sign, Dotonbori.JPG", 2013), but every actual
  download attempt (search API follow-up calls, the direct upload
  server, even the Special:FilePath redirect workaround) hit
  persistent 429 rate-limiting throughout, unresolved as of
  publishing; flagged to the owner rather than silently dropped or
  guessed at, with the real candidate filenames preserved here for a
  retry. Used 2 real, previously-unused family AL_Vault photos from
  the family's 2023-06-08 Dotonbori evening instead
  (`e6450562-ddf2-4923-a9e9-d95657296876` cover,
  `22b87d2c-5ab2-489f-a8e9-f4936587d36d` body), `mark_photo_used`
  called. Length tier 3 (807 words), format 15 (plain declarative).
  No forced affiliate link, a news/history post with nothing to book.
  Zero "real"/"really", zero "actually"/"genuinely", zero "'s own"
  (caught several of each across drafts). Topic `en/osaka`. Slug:
  `glico-sign-dotonbori-dark-seventh-generation`.
  **2026-12-02 follow-up, owner pushed back on dropping the Wikimedia
  images ("we've done this before, figure it out"):** root cause
  wasn't a dead endpoint, it was hitting `upload.wikimedia.org`
  (full-res and its `Special:FilePath` redirect) directly, which 429s
  hard and repeatedly; `thumb.wikimedia.org`, the actual `thumburl`
  the imageinfo API returns, worked on the first or second try every
  time once used instead (confirmed, documented in CLAUDE.md's Images
  section already, missed on the first pass this time). A long
  background retry loop against the wrong host did eventually get the
  imageinfo metadata through after 14 tries, which is what surfaced
  the real author/license/date and pointed at the fix. Both candidate
  files downloaded clean via the thumb host: "Glico Man sign,
  Dotonbori.JPG" (Schellack, CC BY-SA 3.0, night, March 2013) and
  "Neon sign of Dotonbori daytime.JPG" (Sakaori, CC BY-SA 3.0, August
  2012); Commons category tags on both independently confirm the
  5th-generation sign went up in 1998, a fact folded into the body
  text. Both placed in a side-by-side grid in the "What came before"
  section, `public/reference/`, `photoCredits` added (2 entries).
  Rebuilt, re-checked, house-lint clean.
