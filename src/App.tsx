/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { DISTRICT_STATS, HOTELS } from "@/src/data/hotels";
import {
  computeAggregateStats,
  getUniqueHotelDistricts,
} from "@/src/utils/hotelFilters";
import { IntroSplash } from "@/src/components/IntroSplash";
import { Navbar } from "@/src/components/Navbar";
import { HeroSection } from "@/src/components/HeroSection";
import { OverviewSection } from "@/src/components/OverviewSection";
import { DistrictStatsSection } from "@/src/components/DistrictStatsSection";
import { HotelCatalogSection } from "@/src/components/HotelCatalogSection";
import { EcoHotelsSection } from "@/src/components/EcoHotelsSection";
import { RegionMapSection } from "@/src/components/RegionMapSection";
import { ConclusionSourcesSection } from "@/src/components/ConclusionSourcesSection";
import { Footer } from "@/src/components/Footer";

const MOUNTAIN_BG_IMAGE = "/assets/aistudio/IMG_9795_ea129ca8.jpeg";

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("fergana-theme") === "dark";
  });

  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [isRevealed, setIsRevealed] = useState<boolean>(false);

  const handleRevealStart = useCallback(() => {
    setIsRevealed(true);
  }, []);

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
      <IntroSplash onRevealStart={handleRevealStart} />
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <HeroSection stats={aggregateStats} isRevealed={isRevealed} />

        {/* Shared atmospheric mountain landscape background across all lower sections */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none sticky top-0 z-0 -mb-[100vh] h-screen w-full overflow-hidden"
          >
            <img
              src={MOUNTAIN_BG_IMAGE}
              alt=""
              referrerPolicy="no-referrer"
              style={{
                width: "100vh",
                height: "100vw",
              }}
              className="absolute left-1/2 top-1/2 max-h-none max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 object-cover brightness-[0.98] contrast-[1.06] saturate-[1.12]"
            />
            <div
              className={`absolute inset-0 transition-colors duration-200 ${
                isDark
                  ? "bg-gradient-to-b from-slate-950/36 via-slate-950/24 to-slate-950/46"
                  : "bg-gradient-to-b from-white/10 via-transparent to-slate-950/12"
              }`}
            />
          </div>

          <div className="relative z-10">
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
            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
}
