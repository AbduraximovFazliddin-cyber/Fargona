import test from "node:test";
import assert from "node:assert/strict";
import {
  ACCOMMODATION_BREAKDOWN_2025,
  DISTRICT_STATS,
  FERGANA_OFFICIAL_2025,
  HOTELS,
  HOTEL_ROOM_CAPACITY_2025,
  HOTEL_STAR_BREAKDOWN_2025,
} from "../data/hotels";
import {
  computeAggregateStats,
  filterHotels,
  formatNumberUz,
  getUniqueHotelDistricts,
} from "./hotelFilters";

test("dataset reconciles with 2025-yil 1-sentabr official Fergana statistics", () => {
  assert.equal(DISTRICT_STATS.length, 12);
  assert.equal(HOTELS.length, 28);

  const breakdownSumObjects = ACCOMMODATION_BREAKDOWN_2025.reduce((s, c) => s + c.objects, 0);
  const breakdownSumRooms = ACCOMMODATION_BREAKDOWN_2025.reduce((s, c) => s + c.rooms, 0);
  const breakdownSumBeds = ACCOMMODATION_BREAKDOWN_2025.reduce((s, c) => s + c.beds, 0);
  assert.equal(breakdownSumObjects, FERGANA_OFFICIAL_2025.totalObjects);
  assert.equal(breakdownSumRooms, FERGANA_OFFICIAL_2025.totalRooms);
  assert.equal(breakdownSumBeds, FERGANA_OFFICIAL_2025.totalBeds);

  const starsSum = HOTEL_STAR_BREAKDOWN_2025.reduce((s, b) => s + b.count, 0);
  assert.equal(starsSum, FERGANA_OFFICIAL_2025.hotelsTotal);

  const bookingStarsSum = HOTEL_STAR_BREAKDOWN_2025.reduce((s, b) => s + b.bookingCount, 0);
  assert.equal(bookingStarsSum, FERGANA_OFFICIAL_2025.hotelsTotal);
  assert.equal(HOTEL_STAR_BREAKDOWN_2025.find((s) => s.id === "4-star")?.bookingCount, 1);
  assert.equal(HOTEL_STAR_BREAKDOWN_2025.find((s) => s.id === "5-star")?.bookingCount, 0);

  const roomBracketSum = HOTEL_ROOM_CAPACITY_2025.reduce((s, r) => s + r.count, 0);
  assert.equal(roomBracketSum, FERGANA_OFFICIAL_2025.hotelsTotal);
});

test("each of the 4 main Fergana cities has 5 hotels/accommodations in the catalog", () => {
  const cities = ["Farg'ona shahri", "Qo'qon", "Marg'ilon", "Quvasoy"];
  for (const city of cities) {
    const cityHotels = HOTELS.filter((h) => h.district === city);
    assert.equal(cityHotels.length, 5, `Expected 5 entries for ${city}`);
  }
});

test("computeAggregateStats sums district figures accurately to official totals", () => {
  const stats = computeAggregateStats(DISTRICT_STATS, HOTELS);
  assert.equal(stats.totalObjects, 396);
  assert.equal(stats.totalHotels, 45);
  assert.equal(stats.totalHostels, 40);
  assert.equal(stats.totalGuesthouses, 298);
  assert.equal(stats.totalBeds, 7581);
  assert.equal(stats.catalogCount, 28);
  assert.ok(stats.catalogEcoCount >= 8);
});

test("filterHotels filters by district, stars, facilityType, ecoOnly, and search query", () => {
  const fargonaBiz = filterHotels(HOTELS, {
    searchQuery: "",
    district: "Farg'ona shahri",
    stars: "3",
    facilityType: "Biznes-mehmonxona",
    ecoOnly: false,
  });
  assert.equal(fargonaBiz.length, 3); // Asia Fergana, Grand Fergana (Booking 3*), & Reikartz Marifat

  const bookingFourStar = filterHotels(HOTELS, {
    searchQuery: "",
    district: "all",
    stars: "4",
    ecoOnly: false,
  });
  assert.deepEqual(
    bookingFourStar.map((h) => h.id),
    ["asia-fergana"]
  );

  const fiveStar = filterHotels(HOTELS, {
    searchQuery: "",
    district: "all",
    stars: "5",
    ecoOnly: false,
  });
  assert.equal(fiveStar.length, 0);

  const hostels = filterHotels(HOTELS, {
    searchQuery: "",
    district: "all",
    stars: "0",
    facilityType: "Hostel",
    ecoOnly: false,
  });
  assert.equal(hostels.length, 3); // Rohat, Farovon, Beshariq

  const quvasoyEco = filterHotels(HOTELS, {
    searchQuery: "",
    district: "Quvasoy",
    stars: "all",
    ecoOnly: true,
  });
  assert.equal(quvasoyEco.length, 4);

  const searchRes = filterHotels(HOTELS, {
    searchQuery: "Reikartz",
    district: "all",
    stars: "all",
    ecoOnly: false,
  });
  assert.equal(searchRes.length, 2);
});

test("getUniqueHotelDistricts preserves all 12 districts without duplicates", () => {
  const districts = getUniqueHotelDistricts(DISTRICT_STATS, HOTELS);
  assert.equal(districts.length, 12);
  assert.equal(new Set(districts).size, 12);
});

test("formatNumberUz uses clean space thousand separators", () => {
  assert.equal(formatNumberUz(7581), "7 581");
  assert.equal(formatNumberUz(396), "396");
});
