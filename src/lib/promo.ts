/**
 * Current promotion flyer. The popup and the homepage section both read from
 * here and stop rendering at `endsAt`, with no redeploy.
 */
export const PROMO = {
  id: "new-year-reset-2027",
  image: "/images/promos/new-year-reset-2027.png",
  width: 1500,
  height: 2100,
  alt: "New Year Reset flyer, January 2027 medical weight loss. New clients: $50 off your first month, book by January 31, 2027. Program includes consultation and baseline labs, tirzepatide therapy, regular follow-up visits, and nutrition and habit guidance. Current and returning clients: a free B12 injection with any visit in January 2027, one per client. Call 615-417-7050.",
  /** Midnight Central at the end of January 31, the flyer's "book by" date. */
  endsAt: new Date("2027-02-01T00:00:00-06:00"),
};

export function promoActive(now: Date = new Date()): boolean {
  return now < PROMO.endsAt;
}
