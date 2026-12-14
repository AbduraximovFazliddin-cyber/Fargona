/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from "react";
import { DISTRICT_STATS, HOTELS } from "@/src/data/hotels";
import {
  computeAggregateStats,
  getUniqueHotelDistricts,
} from "@/src/utils/hotelFilters";
import { Navbar } from "@/src/components/Navbar";
import { HeroSection } from "@/src/components/HeroSection";
import { OverviewSection } from "@/src/components/OverviewSection";
import { DistrictStatsSection } from "@/src/components/DistrictStatsSection";
import { HotelCatalogSection } from "@/src/components/HotelCatalogSection";
import { EcoHotelsSection } from "@/src/components/EcoHotelsSection";
import { RegionMapSection } from "@/src/components/RegionMapSection";
import { ConclusionSourcesSection } from "@/src/components/ConclusionSourcesSection";
import { Footer } from "@/src/components/Footer";

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("fergana-theme") === "dark";
  });

  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("fergana-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("fergana-theme", "light");
    }
  }, [isDark]);

  const aggregateStats = useMemo(
    () => computeAggregateStats(DISTRICT_STATS, HOTELS),
    []
  );

  const uniqueDistricts = useMemo(
    () => getUniqueHotelDistricts(DISTRICT_STATS, HOTELS),
    []
  );

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <HeroSection stats={aggregateStats} />
        <OverviewSection />
        <DistrictStatsSection districts={DISTRICT_STATS} isDark={isDark} />
        <HotelCatalogSection
          hotels={HOTELS}
          districts={uniqueDistricts}
          selectedDistrict={selectedDistrict}
          onSelectDistrict={setSelectedDistrict}
        />
        <EcoHotelsSection />
        <RegionMapSection
          districts={DISTRICT_STATS}
          onFilterByDistrict={setSelectedDistrict}
        />
        <ConclusionSourcesSection />
      </main>
      <Footer />
    </div>
  );
}
