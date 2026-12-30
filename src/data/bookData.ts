// src/data/bookData.ts - the real figures from "A One-Week Worldschool Guide
// to Affordable Family Travel: Tokyo" (Adam and Lindsay Clarkson, 2025).
//
// Added 2026-12-30 at the owner's request, for the /book/ page. Every yen
// and dollar figure here is copied directly from the book's own "Full
// Balance Sheet" (Budget and Total Cost chapter), from the PDF the owner
// uploaded, never invented or estimated. The exchange rate the book used
// (0.0064 USD to 1 JPY, as of Jan 29, 2025) is the book's own note, not ours.

/** The whole 7-day trip, as one receipt, grouped exactly as the book's own balance sheet does. */
export const BOOK_TRIP_RECEIPT = {
  heading: "Our 7-Day Tokyo Trip",
  subheading: "Family of five, from the book's own balance sheet",
  total: { yen: "¥394,490", usd: "$2,524.74" },
  totalLabel: "$315.59/day, $63.12/person/day",
  groups: [
    {
      label: "Accommodation",
      items: [{ name: "Airbnb, 7 nights", yen: "¥192,325", usd: "$1,230.88" }],
    },
    {
      label: "Transportation",
      items: [
        { name: "Keisei Skyliner", yen: "¥8,950", usd: "$57.28" },
        { name: "River cruise", yen: "¥6,000", usd: "$38.40" },
        { name: "Public transit", yen: "¥18,996", usd: "$121.57" },
      ],
    },
    {
      label: "Food and drink",
      items: [
        { name: "Breakfast", yen: "¥2,731", usd: "$17.48" },
        { name: "Lunch", yen: "¥28,164", usd: "$180.25" },
        { name: "Dinner", yen: "¥48,318", usd: "$309.24" },
        { name: "Snacks and water", yen: "¥25,519", usd: "$163.32" },
      ],
    },
    {
      label: "Activities",
      items: [
        { name: "Round 1 arcade/karaoke", yen: "¥6,180", usd: "$39.55" },
        { name: "Omikuji fortune", yen: "¥500", usd: "$3.20" },
        { name: "Swan boats, Ueno", yen: "¥1,600", usd: "$10.24" },
        { name: "Ueno Zoo", yen: "¥1,200", usd: "$7.68" },
        { name: "teamLab", yen: "¥12,500", usd: "$80.00" },
        { name: "Fire Museum", yen: "¥0", usd: "$0.00" },
        { name: "Water Science Museum", yen: "¥0", usd: "$0.00" },
        { name: "Tokyo Metropolitan Government Bldg.", yen: "¥0", usd: "$0.00" },
      ],
    },
    {
      label: "Shopping and souvenirs",
      items: [
        { name: "Sample food souvenirs", yen: "¥9,042", usd: "$57.87" },
        { name: "Mooshy store", yen: "¥5,962", usd: "$38.16" },
        { name: "Souvenirs", yen: "¥8,370", usd: "$53.57" },
      ],
    },
    {
      label: "Misc.",
      items: [
        { name: "Yamato Transport (takkyubin)", yen: "¥6,926", usd: "$44.33" },
        { name: "Pocket WiFi", yen: "¥8,008", usd: "$51.25" },
        { name: "SimLocal", yen: "¥1,939", usd: "$12.41" },
        { name: "Misc.", yen: "¥1,260", usd: "$8.06" },
      ],
    },
  ],
} as const;

/** Real Amazon product link for the book, with the standing Associates tag. */
export const BOOK_AMAZON_URL = "https://www.amazon.com/dp/B0F2SLYHVS?tag=adamandlinds00-20";
