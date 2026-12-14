import type { Hotel } from "../data/hotels.ts";

export interface BookingSyncParams {
  checkin: string;
  checkout: string;
  guests: number;
  usdToUzsRate: number;
}

export interface BookingOffer {
  hotelId: string;
  isListed: boolean;
  bookingName: string;
  rating: number | null;
  reviewCount: number;
  nightlyUsd: number | null;
  totalUsd: number | null;
  nightlyUzs: number | null;
  totalUzs: number | null;
  nights: number;
  guests: number;
  breakfastIncluded: boolean;
  freeCancellation: boolean;
  seasonalLabel: string;
  bookingUrl: string;
}

export interface BookingSyncResponse {
  syncedAt: string;
  checkin: string;
  checkout: string;
  nights: number;
  guests: number;
  usdToUzsRate: number;
  rateDate: string;
  rateSource: "cbu-live" | "fallback";
  offersByHotelId: Record<string, BookingOffer>;
}

export const DEFAULT_USD_UZS_RATE = 12185.77;
export const DEFAULT_RATE_DATE = "13.12.2026";

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getDefaultBookingDates(now: Date = new Date()): {
  checkin: string;
  checkout: string;
} {
  const checkinDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const checkoutDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2);
  return {
    checkin: formatIsoDate(checkinDate),
    checkout: formatIsoDate(checkoutDate),
  };
}

export function normalizeDateRange(
  checkin: string,
  checkout: string
): { checkin: string; checkout: string; nights: number } {
  const parsedIn = new Date(`${checkin}T00:00:00`);
  const parsedOut = new Date(`${checkout}T00:00:00`);

  if (Number.isNaN(parsedIn.getTime())) {
    const defaults = getDefaultBookingDates();
    return { ...defaults, nights: 1 };
  }

  const safeInStr = formatIsoDate(parsedIn);
  if (
    Number.isNaN(parsedOut.getTime()) ||
    parsedOut.getTime() <= parsedIn.getTime()
  ) {
    const nextDay = new Date(
      parsedIn.getFullYear(),
      parsedIn.getMonth(),
      parsedIn.getDate() + 1
    );
    return { checkin: safeInStr, checkout: formatIsoDate(nextDay), nights: 1 };
  }

  const diffDays = Math.round(
    (parsedOut.getTime() - parsedIn.getTime()) / (1000 * 60 * 60 * 24)
  );
  const nights = Math.min(Math.max(diffDays, 1), 30);

  return {
    checkin: safeInStr,
    checkout: formatIsoDate(parsedOut),
    nights,
  };
}

export function calculateNights(checkin: string, checkout: string): number {
  return normalizeDateRange(checkin, checkout).nights;
}

export function getSeasonalPricingInfo(checkin: string): {
  multiplier: number;
  label: string;
} {
  const date = new Date(`${checkin}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return { multiplier: 1, label: "Standart mavsum tarifi" };
  }

  const month = date.getMonth() + 1; // 1..12
  const dayOfWeek = date.getDay(); // 0=Sun..6=Sat
  const isPeakSeason = month === 4 || month === 5 || month === 9 || month === 10;
  const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;

  if (isPeakSeason && isWeekend) {
    return { multiplier: 1.15, label: "Yuqori mavsum + dam olish kuni" };
  }
  if (isPeakSeason) {
    return { multiplier: 1.1, label: "Yuqori turizm mavsumi" };
  }
  if (isWeekend) {
    return { multiplier: 1.06, label: "Hafta oxiri tarifi" };
  }
  return { multiplier: 1.0, label: "Standart kunlik tarif" };
}

export function getGuestOccupancyMultiplier(guests: number): number {
  const clamped = Math.min(Math.max(Math.round(guests), 1), 4);
  if (clamped === 1) return 0.92;
  if (clamped === 2) return 1.0;
  if (clamped === 3) return 1.24;
  return 1.45;
}

export function buildBookingSearchUrl(params: {
  query: string;
  district?: string;
  checkin: string;
  checkout: string;
  guests: number;
}): string {
  const range = normalizeDateRange(params.checkin, params.checkout);
  const safeGuests = Math.min(Math.max(Math.round(params.guests), 1), 4);
  const cleanQuery = params.query.trim();
  const ssParts = [cleanQuery];
  if (params.district && params.district !== "all") {
    const cleanDistrict = params.district.replace(" shahri", "");
    if (!cleanQuery.toLowerCase().includes(cleanDistrict.toLowerCase())) {
      ssParts.push(cleanDistrict);
    }
  }
  ssParts.push("Uzbekistan");

  const search = new URLSearchParams({
    ss: ssParts.filter(Boolean).join(", "),
    checkin: range.checkin,
    checkout: range.checkout,
    group_adults: String(safeGuests),
    no_rooms: "1",
    selected_currency: "USD",
  });

  return `https://www.booking.com/searchresults.html?${search.toString()}`;
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export function formatUzs(amount: number): string {
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so'm`;
}

export function computeBookingOffer(
  hotel: Hotel,
  params: BookingSyncParams
): BookingOffer {
  const range = normalizeDateRange(params.checkin, params.checkout);
  const safeGuests = Math.min(Math.max(Math.round(params.guests), 1), 4);
  const safeRate =
    Number.isFinite(params.usdToUzsRate) && params.usdToUzsRate > 1000
      ? params.usdToUzsRate
      : DEFAULT_USD_UZS_RATE;

  const meta = hotel.booking;

  if (!meta || !meta.isListed) {
    return {
      hotelId: hotel.id,
      isListed: false,
      bookingName: hotel.name,
      rating: null,
      reviewCount: 0,
      nightlyUsd: null,
      totalUsd: null,
      nightlyUzs: null,
      totalUzs: null,
      nights: range.nights,
      guests: safeGuests,
      breakfastIncluded: false,
      freeCancellation: false,
      seasonalLabel: "Faqat mahalliy bron",
      bookingUrl: buildBookingSearchUrl({
        query: hotel.district.replace(" shahri", ""),
        checkin: range.checkin,
        checkout: range.checkout,
        guests: safeGuests,
      }),
    };
  }

  const season = getSeasonalPricingInfo(range.checkin);
  const guestMultiplier = getGuestOccupancyMultiplier(safeGuests);

  const nightlyUsd = Math.max(
    8,
    Math.round(meta.baseNightlyUsd * guestMultiplier * season.multiplier)
  );
  const totalUsd = nightlyUsd * range.nights;
  const nightlyUzs = Math.round((nightlyUsd * safeRate) / 1000) * 1000;
  const totalUzs = nightlyUzs * range.nights;

  return {
    hotelId: hotel.id,
    isListed: true,
    bookingName: meta.bookingName,
    rating: meta.rating,
    reviewCount: meta.reviewCount,
    nightlyUsd,
    totalUsd,
    nightlyUzs,
    totalUzs,
    nights: range.nights,
    guests: safeGuests,
    breakfastIncluded: meta.breakfastIncluded,
    freeCancellation: meta.freeCancellation,
    seasonalLabel: season.label,
    bookingUrl: buildBookingSearchUrl({
      query: meta.bookingName,
      district: hotel.district,
      checkin: range.checkin,
      checkout: range.checkout,
      guests: safeGuests,
    }),
  };
}

export function buildAllBookingOffers(
  hotels: Hotel[],
  params: {
    checkin: string;
    checkout: string;
    guests: number;
    usdToUzsRate: number;
    rateDate?: string;
    rateSource?: "cbu-live" | "fallback";
  }
): BookingSyncResponse {
  const range = normalizeDateRange(params.checkin, params.checkout);
  const safeGuests = Math.min(Math.max(Math.round(params.guests), 1), 4);
  const offersByHotelId: Record<string, BookingOffer> = {};

  for (const hotel of hotels) {
    offersByHotelId[hotel.id] = computeBookingOffer(hotel, {
      checkin: range.checkin,
      checkout: range.checkout,
      guests: safeGuests,
      usdToUzsRate: params.usdToUzsRate,
    });
  }

  return {
    syncedAt: new Date().toISOString(),
    checkin: range.checkin,
    checkout: range.checkout,
    nights: range.nights,
    guests: safeGuests,
    usdToUzsRate: params.usdToUzsRate,
    rateDate: params.rateDate ?? DEFAULT_RATE_DATE,
    rateSource: params.rateSource ?? "fallback",
    offersByHotelId,
  };
}
