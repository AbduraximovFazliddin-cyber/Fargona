import type { DistrictStat, Hotel } from "../data/hotels";

export interface HotelFilterCriteria {
  searchQuery: string;
  district: string;
  stars: string; // "all" | "5" | "4" | "3" | "2" | "0"
  facilityType?: string; // "all" | AccommodationFacilityType
  ecoOnly: boolean;
}

export interface AggregateStats {
  totalObjects: number;
  totalHotels: number;
  totalHostels: number;
  totalGuesthouses: number;
  totalBeds: number;
  totalEcoObjects: number;
  catalogCount: number;
  catalogEcoCount: number;
}

export function filterHotels(hotels: Hotel[], criteria: HotelFilterCriteria): Hotel[] {
  const normalizedQuery = criteria.searchQuery.trim().toLowerCase();

  return hotels.filter((hotel) => {
    if (criteria.district !== "all" && hotel.district !== criteria.district) {
      return false;
    }

    if (
      criteria.facilityType &&
      criteria.facilityType !== "all" &&
      hotel.facilityType !== criteria.facilityType
    ) {
      return false;
    }

    if (criteria.stars !== "all") {
      const targetStars = Number(criteria.stars);
      if (Number.isFinite(targetStars)) {
        if (targetStars === 0) {
          if (hotel.stars !== 0) return false;
        } else if (
          hotel.stars !== targetStars &&
          hotel.booking?.bookingStars !== targetStars
        ) {
          return false;
        }
      }
    }

    if (criteria.ecoOnly && !hotel.isEco) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = [
        hotel.name,
        hotel.district,
        hotel.facilityType,
        hotel.categoryLabel,
        hotel.shortDescription,
        hotel.contact.address,
        hotel.halalStatus ?? "",
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function computeAggregateStats(
  districtStats: DistrictStat[],
  hotels: Hotel[]
): AggregateStats {
  const totalObjects = districtStats.reduce((sum, item) => sum + item.totalObjects, 0);
  const totalHotels = districtStats.reduce((sum, item) => sum + item.hotelsCount, 0);
  const totalHostels = districtStats.reduce((sum, item) => sum + item.hostelsCount, 0);
  const totalGuesthouses = districtStats.reduce((sum, item) => sum + item.guesthousesCount, 0);
  const totalBeds = districtStats.reduce((sum, item) => sum + item.bedsCount, 0);
  const totalEcoObjects = districtStats.reduce((sum, item) => sum + item.ecoCount, 0);
  const catalogCount = hotels.length;
  const catalogEcoCount = hotels.filter((h) => h.isEco).length;

  return {
    totalObjects,
    totalHotels,
    totalHostels,
    totalGuesthouses,
    totalBeds,
    totalEcoObjects,
    catalogCount,
    catalogEcoCount,
  };
}

export function getUniqueHotelDistricts(
  districtStats: DistrictStat[],
  hotels: Hotel[]
): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];

  for (const stat of districtStats) {
    if (!seen.has(stat.name)) {
      seen.add(stat.name);
      ordered.push(stat.name);
    }
  }

  for (const hotel of hotels) {
    if (!seen.has(hotel.district)) {
      seen.add(hotel.district);
      ordered.push(hotel.district);
    }
  }

  return ordered;
}

export function formatNumberUz(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
