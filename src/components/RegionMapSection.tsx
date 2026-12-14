import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { DistrictStat } from "@/src/data/hotels";
import { formatNumberUz } from "@/src/utils/hotelFilters";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";

interface RegionMapSectionProps {
  districts: DistrictStat[];
  onFilterByDistrict: (districtName: string) => void;
}

export function RegionMapSection({
  districts,
  onFilterByDistrict,
}: RegionMapSectionProps) {
  const [activeId, setActiveId] = useState<string>(districts[0]?.id ?? "");

  const activeDistrict =
    districts.find((d) => d.id === activeId) ?? districts[0];

  const handleGoToCatalog = () => {
    if (!activeDistrict) return;
    onFilterByDistrict(activeDistrict.name);
    const el = document.getElementById("katalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="xarita" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium text-[var(--primary)]">
            05. Hududiy joylashuv (interaktiv maket)
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Farg'ona viloyati hududlari xaritasi
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted-foreground)] sm:text-base">
            Viloyatning 12 ta shahar va tumani bo'yicha shartli interaktiv
            sxema (placeholder). Istalgan hudud nuqtasini tanlab, uning
            mehmonxona sig'imi va asosiy turistik ixtisoslashuvini ko'ring.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive SVG Placeholder Map */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm sm:p-6 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
              <span>Shartli geografik joylashuv sxemasi (placeholder)</span>
              <span>Hududni tanlash uchun nuqta ustiga bosing</span>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sand-surface)]">
              <svg
                viewBox="0 0 800 420"
                role="img"
                aria-label="Farg'ona viloyati hududlarining shartli interaktiv xaritasi"
                className="h-auto w-full select-none"
              >
                {/* Background subtle grid */}
                <defs>
                  <pattern
                    id="mapGrid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="420" fill="url(#mapGrid)" />

                {/* Stylized Fergana Region Silhouette */}
                <path
                  d="M 65 215 C 95 140, 155 75, 250 70 C 350 65, 450 95, 560 110 C 660 120, 725 145, 735 205 C 745 265, 680 315, 575 300 C 485 288, 445 275, 395 285 C 375 335, 365 385, 330 385 C 295 385, 290 320, 275 275 C 210 265, 130 280, 75 255 Z"
                  fill="var(--sand-deep)"
                  fillOpacity="0.55"
                  stroke="var(--primary)"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                />

                {/* Connecting transport corridor line (Qo'qon - Rishton - Farg'ona - Marg'ilon - Quva) */}
                <path
                  d="M 100 230 L 195 165 L 300 165 L 425 185 L 500 155 L 525 220 L 645 165"
                  fill="none"
                  stroke="var(--primary)"
                  strokeOpacity="0.28"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />

                {/* District nodes */}
                {districts.map((dist) => {
                  const isSelected = dist.id === activeDistrict?.id;
                  return (
                    <g
                      key={dist.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${dist.name} hududini tanlash`}
                      className="cursor-pointer focus:outline-none"
                      onClick={() => setActiveId(dist.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(dist.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle
                          cx={dist.mapX}
                          cy={dist.mapY}
                          r={dist.mapRadius + 6}
                          fill="var(--primary)"
                          fillOpacity="0.16"
                        />
                      )}
                      <circle
                        cx={dist.mapX}
                        cy={dist.mapY}
                        r={isSelected ? Math.max(10, dist.mapRadius * 0.55) : Math.max(7, dist.mapRadius * 0.42)}
                        fill={isSelected ? "var(--primary)" : "var(--card)"}
                        stroke="var(--primary)"
                        strokeWidth={isSelected ? 3 : 2}
                      />
                      <text
                        x={dist.mapX}
                        y={dist.mapY - (isSelected ? 17 : 13)}
                        textAnchor="middle"
                        className="fill-[var(--foreground)] text-[11px] font-medium"
                        style={{
                          fontWeight: isSelected ? 700 : 500,
                        }}
                      >
                        {dist.shortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Accessible keyboard/touch buttons for all 12 districts */}
            <div className="mt-4 flex flex-wrap gap-2">
              {districts.map((dist) => {
                const isSelected = dist.id === activeDistrict?.id;
                return (
                  <button
                    key={dist.id}
                    type="button"
                    onClick={() => setActiveId(dist.id)}
                    aria-pressed={isSelected}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] ${
                      isSelected
                        ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "border-[var(--border)] bg-[var(--sand-surface)]/70 text-[var(--foreground)] hover:bg-[var(--secondary)]"
                    }`}
                  >
                    {dist.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected District Detail Panel */}
          <Card className="flex flex-col justify-between lg:col-span-5">
            <CardContent className="flex h-full flex-col justify-between p-6">
              {activeDistrict && (
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--primary)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Tanlangan hudud · Namunaviy ma'lumot</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--foreground)]">
                    {activeDistrict.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--muted-foreground)]">
                    {activeDistrict.tourismFocus}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {activeDistrict.description}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[var(--border)] py-4">
                    <div>
                      <p className="text-xs text-[var(--muted-foreground)]">Mehmonxonalar</p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[var(--primary)] tabular-nums">
                        {formatNumberUz(activeDistrict.hotelsCount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--muted-foreground)]">O'rinlar soni</p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[var(--foreground)] tabular-nums">
                        {formatNumberUz(activeDistrict.bedsCount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--muted-foreground)]">Eko-obyektlar</p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[var(--primary)] tabular-nums">
                        {formatNumberUz(activeDistrict.ecoCount)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-3">
                <Button type="button" onClick={handleGoToCatalog} className="w-full">
                  <span>Katalogda {activeDistrict?.name} obyektlarini ko'rish</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <p className="text-xs text-[var(--muted-foreground)]">
                  Eslatma: Xarita koordinatalari va ko'rsatkichlar taqdimot va
                  o'quv tahlili uchun namunaviy tarzda tuzilgan.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
