# GetYourGuide priority activities

**Added 2027-01-02.** The site owner wants GetYourGuide treated as an
equal, first-class affiliate alongside Klook from here on, no default
preference between the two: use whichever has a real matching listing
for the post's topic (owner's own words, "I don't care who we sell with
I just want to make money"). `<KlookCodeBox>` still only applies when
the post's chosen link is actually Klook, see `CLAUDE.md` "Affiliate
links".

**This is a one-time snapshot, not a live-refreshing source** (unlike
the Klook "Brand Assets" Drive folder, see `docs/klook-priority-activities.md`).
The owner uploaded two GYG partner-dashboard exports on 2027-01-02:

- `new_activities.csv`, 754 Japan rows: tours newly listed on GYG, most
  with 1-15 reviews (freshly listed, not yet proven demand, but near-zero
  chance of already being covered here since nobody's written about them
  yet).
- `deals_&_promotions.csv`, 500 Japan rows: established, well-reviewed
  tours currently running a real, dated discount (`Save up to`, `From`/`To`
  columns). Better content pool overall: real proven demand (reviews are
  often in the hundreds to thousands) paired with a genuine time-limited
  angle.

Every row's `Activity URL` already carries `?partner_id=AJE5L0O`, the
real GYG partner id, use it as-is, no wrapper needed (GYG has no
`klookRedirect`-equivalent function in `src/data/affiliates.ts`, a bare
URL with that query param already tracks correctly). Figures below are
from the 2027-01-02 export, always re-check the live GYG page before
publishing, exactly the same standard already applied to the Klook
export.

## Not yet covered, in priority order

Checked each of these against `src/data/posts/en/` before listing; still
worth a second check at write time in case something published since.

1. **Mt. Fuji day tours from Tokyo (Lake Kawaguchi/Oishi Park/Oshino
   Hakkai circuit).** By far the strongest demand signal in either
   export: activity 792363 (8,279 reviews, 4.8 stars, 40% off through
   Jan 31, €38.39) and activity 989591 (7,576 reviews, 4.8 stars, 50%
   off through Jan 31, €28.80) are both bus-tour day trips covering the
   same general loop via different operators/stops. No dedicated Mt.
   Fuji day-tour post exists yet (`mt-fuji-hakone-guided-day-tour-bullet-train-cost`
   is an Expedia/Hakone-ropeway combo, a different product). A clean
   gap given the review volume.
2. **Gion Geisha District walking tour, Kyoto.** Activity 803480 (4,875
   reviews, 4.7 stars, 10% off, €20.94). No existing geisha/Gion post at
   all, genuinely new topic for the site.
3. **Hungry Osaka Street Food Tour, Shinsekai (15 tastings).** Activity
   513983 (2,355 reviews, 4.9 stars, 17% off through Jan 31, €62.77).
   Existing Shinsekai-area posts (Tsutenkaku, Kao Hame, Osaka Castle vs.
   Tsutenkaku) are about the neighborhood itself, not a guided food
   tour, a distinct angle.
4. **Tokyo Drift / Daikoku PA car-meet experiences.** Three separate
   listings (activity 1149175, 1,731 reviews, 25% off; activity 839540,
   "Fast and Furious Tokyo Drift Experience," 1,173 reviews, 28% off;
   activity 1161562, 432 reviews, 27% off), all variations on visiting
   the real Daikoku Parking Area JDM car-meet culture. Zero existing
   content on this, a genuinely novel topic for the site (may suit Quick
   Tip Tuesday or Day Trip Saturday better than a straight price post).
5. **Toyosu Tuna Auction & Tsukiji Market Gourmet Adventure.** Activity
   1010286 (542 reviews, 4.9 stars, 9% off, €105.88). Distinct from the
   existing `tsukiji-outer-market-tokyo-food-stall-prices` post, which
   covers the outer market's food stalls, not the tuna auction viewing
   plus guided tasting tour.
6. **Amanohashidate & Ine Funaya Bay day tour, Kyoto Prefecture.**
   Activity 1169216 (1,062 reviews, 4.8 stars, 40% off, €47.12). One of
   Japan's traditional "three scenic views," zero existing coverage of
   this region, a genuinely new destination for the site.
7. **Takachiho Gorge tours from Fukuoka.** Two listings (activity
   989860, 959 reviews, 30% off; activity 909714, "with Amaterasu
   Railway," 856 reviews, 14% off). Pairs naturally with existing
   Fukuoka content (`paypay-dome-fukuoka-vs-tokyo-dome-baseball-cost`,
   `jr-kyushu-hotel-blossom-fukuoka-three-kids-stay-spotlight`), zero
   existing Takachiho coverage.
8. **Snow Monkey Park (Jigokudani), Nagano.** Several listings in
   `new_activities.csv` (low review counts, genuinely new GYG listings,
   not yet proven demand, e.g. activity 1608997, activity 1600577).
   Zero existing Nagano or snow-monkey content on the site at all, an
   entirely new destination worth a researched post regardless of the
   low review counts on these specific new listings.
9. **Shirakawa-go & Takayama day tour from Nagoya.** Activity 1607428
   (new listing, 4 reviews, 5.0 stars, €45.38). UNESCO-listed
   gassho-zukuri village, zero existing coverage, another clean
   destination gap.

Lower priority, flagged for a second look before writing (likely
overlap with existing posts, check first):

- **Family Sumo Workshop & Live Wrestling Show** (activity 1063859, 464
  reviews, 10% off) overlaps in topic with the two existing sumo posts
  (`asakusa-sumo-club-chankonabe-klook-price`,
  `sumo-morning-practice-tour-ryogoku-klook-cost`); only worth writing if
  the workshop-plus-show format is clearly distinct from both.
- **Kansai Airport private transfer deal** (activity 837221, 884
  reviews, 30% off) relates to `haruka-vs-rapit-kansai-airport-train-cost`;
  could work as "a private transfer option" addition to that post rather
  than a new one.
- **Fushimi Inari / Arashiyama / Nara combo bus tour** (activity 851858,
  4,502 reviews, 35% off) overlaps three existing single-site posts
  (`fushimi-inari-kyoto-day-tour-osaka-cost`, `nara-deer-park-todaiji-great-buddha-cost`);
  a genuine "is the bundled bus tour worth it vs. visiting each free site
  yourself" angle could work, but check those three posts first to avoid
  a near-duplicate.
- **Osaka Namba pub crawl** (activity 640286, 650 reviews, 10% off)
  overlaps `osaka-namba-bar-hopping-tour-klook-cost`, likely already
  covers this exact activity or a close Klook equivalent, check before
  writing.

## Before writing

Same standing rules as the Klook doc: re-check current price, rating,
and review count against the live GYG page before publishing (these
figures are a 2027-01-02 snapshot, not current pricing); check AL_Vault
first in case a real family visit already exists for the destination
(a real visit always beats a researched one); check `used_in` on any
AL_Vault photo before reusing it elsewhere.
