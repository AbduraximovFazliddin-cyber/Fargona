import test from "node:test";
import assert from "node:assert/strict";
import { HOTELS } from "../data/hotels.ts";
import {
  buildAllBookingOffers,
  buildBookingSearchUrl,
  calculateNights,
  computeBookingOffer,
  DEFAULT_USD_UZS_RATE,
  formatUsd,
  formatUzs,
  normalizeDateRange,
} from "./bookingSync.ts";

test("normalizeDateRange and calculateNights handle valid and reversed dates safely", () => {
  assert.equal(calculateNights("2026-12-15", "2026-12-18"), 3);
  const reversed = normalizeDateRange("2026-12-20", "2026-12-18");
  assert.equal(reversed.nights, 1);
  assert.equal(reversed.checkin, "2026-12-20");
  assert.equal(reversed.checkout, "2026-12-21");
});

test("computeBookingOffer calculates dynamic Booking.com USD & UZS rates for listed hotels", () => {
  const asia = HOTELS.find((h) => h.id === "asia-fergana");
  assert.ok(asia, "Asia Fergana Hotel should exist");

  const twoGuestsTwoNights = computeBookingOffer(asia, {
    checkin: "2026-12-15", // Tue (standard season)
    checkout: "2026-12-17",
    guests: 2,
    usdToUzsRate: 12200,
  });

  assert.equal(twoGuestsTwoNights.isListed, true);
  assert.equal(twoGuestsTwoNights.nights, 2);
  assert.equal(twoGuestsTwoNights.nightlyUsd, 55);
  assert.equal(twoGuestsTwoNights.totalUsd, 110);
  assert.equal(twoGuestsTwoNights.nightlyUzs, 671000);
  assert.equal(twoGuestsTwoNights.totalUzs, 1342000);
  assert.ok(twoGuestsTwoNights.bookingUrl.includes("booking.com/searchresults.html"));
  assert.ok(twoGuestsTwoNights.bookingUrl.includes("checkin=2026-12-15"));
  assert.ok(twoGuestsTwoNights.bookingUrl.includes("checkout=2026-12-17"));

  const threeGuestsPeak = computeBookingOffer(asia, {
    checkin: "2026-05-15", // May Friday (peak + weekend)
    checkout: "2026-05-18",
    guests: 3,
    usdToUzsRate: 12200,
  });
  assert.ok((threeGuestsPeak.nightlyUsd ?? 0) > (twoGuestsTwoNights.nightlyUsd ?? 0));
});

test("computeBookingOffer marks unlisted district samples cleanly without fake prices", () => {
  const rishton = HOTELS.find((h) => h.id === "rishton-ceramics-lodge");
  assert.ok(rishton, "Rishton sample should exist");

  const offer = computeBookingOffer(rishton, {
    checkin: "2026-12-15",
    checkout: "2026-12-16",
    guests: 2,
    usdToUzsRate: DEFAULT_USD_UZS_RATE,
  });

  assert.equal(offer.isListed, false);
  assert.equal(offer.nightlyUsd, null);
  assert.equal(offer.nightlyUzs, null);
  assert.ok(offer.bookingUrl.includes("Rishton"));
});

test("buildAllBookingOffers builds offers map for all 28 catalog properties", () => {
  const result = buildAllBookingOffers(HOTELS, {
    checkin: "2026-12-15",
    checkout: "2026-12-17",
    guests: 2,
    usdToUzsRate: DEFAULT_USD_UZS_RATE,
    rateSource: "cbu-live",
  });

  assert.equal(Object.keys(result.offersByHotelId).length, HOTELS.length);
  const listedCount = Object.values(result.offersByHotelId).filter((o) => o.isListed).length;
  assert.ok(listedCount >= 16);
});

test("buildBookingSearchUrl encodes custom queries cleanly", () => {
  const url = buildBookingSearchUrl({
    query: "Reikartz Marifat",
    district: "Farg'ona shahri",
    checkin: "2026-12-15",
    checkout: "2026-12-16",
    guests: 2,
  });
  assert.ok(url.startsWith("https://www.booking.com/searchresults.html?"));
  assert.ok(url.includes("Reikartz"));
  assert.ok(url.includes("group_adults=2"));
  assert.equal(formatUsd(110), "$110");
  assert.equal(formatUzs(671000), "671 000 so'm");
});
