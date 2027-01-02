// src/data/klookCode.ts - Klook Kreator code ADAMANDLINDSKLOOK, single source of truth for its terms.
//
// Replaced wholesale 2027-01-02 from a real "New year, new ways to earn!"
// Kreator email (forwarded by the site owner, dated 2027-01-02, live as of
// 2027-01-01), which says the code "now focuses on welcoming new customers
// and first-time hotel bookings" and explicitly ends the old repeat-user
// discount tier. The previous four offers below were all past their own
// "redeem before December 31, 2026" date anyway, so this is a full
// replacement, not an addition. The email states no new expiry date, so
// `redeemBefore` is left undefined rather than inventing one; recheck
// against a fresh Kreator email or dashboard before adding one.
//
// Left out on purpose, not an offer: the email's third tier, "Already
// booked with Klook? Point them to your Kreator Shop" (the old repeat-user
// code discount "ends"). That's a routing instruction (link existing
// customers to a Kreator Shop page instead of the code), not a
// reader-facing discount, and we don't have a real Kreator Shop URL from
// the owner yet, so there's nothing to wire up or display here.
//
// Also left out: the previous "selected things to do and mobility" 1% tier
// and the eSIM 50% tier. Neither is mentioned in this email; the new
// structure's wording ("here's how it works for each part of your
// audience") reads as a complete replacement covering every audience
// segment, not an addition alongside the old tiers. Confirm with a fresh
// dashboard check before reviving either.
//
// Do not invent or round these numbers, and do not add an offer that isn't
// confirmed from the dashboard or a real Kreator email. If an offer
// expires or a new one appears, update this file first, every post that
// cites KLOOK_CODE_OFFERS stays correct automatically.

export const KLOOK_CODE = "ADAMANDLINDSKLOOK";

export interface KlookCodeOffer {
  label: string;
  discount: string;
  terms: string;
  /** Omit when the source states no expiry, don't invent one. */
  redeemBefore?: string;
}

export const KLOOK_CODE_OFFERS: KlookCodeOffer[] = [
  {
    label: "New to Klook",
    discount: "5% off",
    terms: "Capped at $3 off, one time use.",
  },
  {
    label: "Never booked a hotel on Klook",
    discount: "15% off first hotel booking",
    terms: "Capped at $10 off, one time use.",
  },
];
