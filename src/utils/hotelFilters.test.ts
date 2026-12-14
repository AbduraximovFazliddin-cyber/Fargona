import test from "node:test";
import assert from "node:assert/strict";
import { DISTRICT_STATS, HOTELS } from "../data/hotels";
import {
  computeAggregateStats,
  filterHotels,
  formatNumberUz,
  getUniqueHotelDistricts,
} from "./hotelFilters";

test("dataset contains all 12 districts and 12 sample hotels", () => {
  assert.equal(DISTRICT_STATS.length, 12);
  assert.equal(HOTELS.length, 12);
});

test("computeAggregateStats sums district figures accurately", () => {
  const stats = computeAggregateStats(DISTRICT_STATS, HOTELS);
  assert.equal(stats.totalHotels, 186);
  assert.equal(stats.totalBeds, 8735);
  assert.equal(stats.totalEcoObjects, 49);
  assert.equal(stats.catalogCount, 12);
  assert.ok(stats.catalogEcoCount >= 6);
});

test("filterHotels filters by district, stars, ecoOnly, and search query", () => {
  const all = filterHotels(HOTELS, {
    searchQuery: "",
    district: "all",
    stars: "all",
    ecoOnly: false,
  });
  assert.equal(all.length, 12);

  const ecoOnly = filterHotels(HOTELS, {
    searchQuery: "",
    district: "all",
    stars: "all",
    ecoOnly: true,
  });
  assert.ok(ecoOnly.every((h) => h.isEco));
  assert.equal(ecoOnly.length, 7);

  const fargona4Star = filterHotels(HOTELS, {
    searchQuery: "",
    district: "Farg'ona shahri",
    stars: "4",
    ecoOnly: false,
  });
  assert.equal(fargona4Star.length, 2);

  const searchRishton = filterHotels(HOTELS, {
    searchQuery: "Sopol",
    district: "all",
    stars: "all",
    ecoOnly: false,
  });
  assert.equal(searchRishton.length, 1);
  assert.equal(searchRishton[0].district, "Rishton");

  const emptyResult = filterHotels(HOTELS, {
    searchQuery: "mavjud-emas-mehmonxona-xyz",
    district: "all",
    stars: "all",
    ecoOnly: false,
  });
  assert.equal(emptyResult.length, 0);
});

test("getUniqueHotelDistricts preserves all 12 districts without duplicates", () => {
  const districts = getUniqueHotelDistricts(DISTRICT_STATS, HOTELS);
  assert.equal(districts.length, 12);
  assert.equal(districts[0], "Farg'ona shahri");
  assert.equal(districts[11], "So'x");
});

test("formatNumberUz uses clean space thousand separators", () => {
  assert.equal(formatNumberUz(8735), "8 735");
  assert.equal(formatNumberUz(188), "188");
  assert.equal(formatNumberUz(1250000), "1 250 000");
});
