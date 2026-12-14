import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowUpRight, Compass, Globe, Layers, MapPin, RotateCcw } from "lucide-react";
import { DistrictStat } from "@/src/data/hotels";
import { formatNumberUz } from "@/src/utils/hotelFilters";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";

interface RegionMapSectionProps {
  districts: DistrictStat[];
  onFilterByDistrict: (districtName: string) => void;
}

type MapLayerMode = "satellite" | "street";

const FERGANA_OVERVIEW_CENTER: [number, number] = [40.36, 71.35];
const FERGANA_OVERVIEW_ZOOM = 9;
const WORLDMAP_SOURCE_URL = "https://www.worldmap.cc/map/c-236/states-2538/";

export function RegionMapSection({
  districts,
  onFilterByDistrict,
}: RegionMapSectionProps) {
  const [activeId, setActiveId] = useState<string>(districts[0]?.id ?? "");
  const [mapMode, setMapMode] = useState<MapLayerMode>("satellite");
  const [hasInteracted, setHasInteracted] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const baseLayersGroupRef = useRef<L.LayerGroup | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  const activeDistrict =
    districts.find((d) => d.id === activeId) ?? districts[0];

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: FERGANA_OVERVIEW_CENTER,
      zoom: FERGANA_OVERVIEW_ZOOM,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const baseGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;
    baseLayersGroupRef.current = baseGroup;
    markersGroupRef.current = markersGroup;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      baseLayersGroupRef.current = null;
      markersGroupRef.current = null;
    };
  }, []);

  // Switch between Satellite (Esri ArcGIS World Imagery + Boundaries/Places) and Street (OpenStreetMap)
  useEffect(() => {
    const baseGroup = baseLayersGroupRef.current;
    if (!baseGroup) return;

    baseGroup.clearLayers();

    if (mapMode === "satellite") {
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Esri ArcGIS Online · worldmap.cc",
          maxZoom: 18,
        }
      ).addTo(baseGroup);

      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 18,
          opacity: 0.9,
        }
      ).addTo(baseGroup);
    } else {
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
        maxZoom: 18,
      }).addTo(baseGroup);
    }
  }, [mapMode]);

  // Render interactive markers for all 12 districts
  useEffect(() => {
    const markersGroup = markersGroupRef.current;
    if (!markersGroup) return;

    markersGroup.clearLayers();

    districts.forEach((dist) => {
      const isSelected = dist.id === activeDistrict?.id;
      const radius = isSelected
        ? 11
        : Math.max(6, Math.min(9, Math.round(dist.mapRadius * 0.36)));

      const marker = L.circleMarker([dist.lat, dist.lng], {
        radius,
        color: "#ffffff",
        weight: isSelected ? 3 : 2,
        fillColor: isSelected ? "#0ea5e9" : "#15803d",
        fillOpacity: isSelected ? 0.95 : 0.85,
      });

      marker.bindTooltip(
        `${dist.shortName} (${formatNumberUz(dist.totalObjects)} ta)`,
        {
          direction: "top",
          offset: [0, -6],
          permanent: dist.isMainCity || isSelected,
        }
      );

      marker.on("click", () => {
        setHasInteracted(true);
        setActiveId(dist.id);
      });

      marker.addTo(markersGroup);
    });
  }, [districts, activeDistrict?.id]);

  // Fly to selected district when user clicks a district button or marker
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !hasInteracted || !activeDistrict) return;

    map.flyTo([activeDistrict.lat, activeDistrict.lng], 11, {
      duration: 0.6,
    });
  }, [activeDistrict, hasInteracted]);

  const handleSelectDistrict = (districtId: string) => {
    setHasInteracted(true);
    setActiveId(districtId);
  };

  const handleResetOverview = () => {
    const map = mapInstanceRef.current;
    setHasInteracted(false);
    if (map) {
      map.flyTo(FERGANA_OVERVIEW_CENTER, FERGANA_OVERVIEW_ZOOM, {
        duration: 0.6,
      });
    }
  };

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
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm backdrop-blur-sm">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[var(--primary)]">
                05. Real sun'iy yo'ldosh va geografik xarita
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Farg'ona viloyati hududlari xaritasi
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--muted-foreground)] sm:text-base">
                Esri ArcGIS Online sun'iy yo'ldosh tasviri va OpenStreetMap asosidagi
                real xarita. 12 ta shahar va tuman nuqtasidan istalganini tanlab,
                GPS koordinatalari hamda mehmonxona sig'imini ko'ring.
              </p>
            </div>

            <a
              href={WORLDMAP_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[var(--border)] bg-[var(--secondary)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:text-[var(--primary)] sm:self-auto"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
              <span>worldmap.cc da ochish</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive Live Satellite & Street Leaflet Map */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm backdrop-blur-sm sm:p-6 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div
                role="group"
                aria-label="Xarita ko'rinishini tanlash"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--sand-surface)] p-1"
              >
                <button
                  type="button"
                  onClick={() => setMapMode("satellite")}
                  aria-pressed={mapMode === "satellite"}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    mapMode === "satellite"
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sun'iy yo'ldosh</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMapMode("street")}
                  aria-pressed={mapMode === "street"}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    mapMode === "street"
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Xarita (Ko'cha)</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
                {activeDistrict && (
                  <span className="font-mono text-[11px] tabular-nums">
                    Lat: {activeDistrict.lat.toFixed(4)} · Lng: {activeDistrict.lng.toFixed(4)}
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleResetOverview}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--sand-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Viloyat ko'rinishi</span>
                </button>
              </div>
            </div>

            <div className="relative isolate z-0 overflow-hidden rounded-xl border border-[var(--border)] bg-slate-900/20">
              <div
                ref={mapContainerRef}
                data-testid="fergana-leaflet-map"
                aria-label="Farg'ona viloyati interaktiv sun'iy yo'ldosh xaritasi"
                className="h-[360px] w-full sm:h-[410px]"
              />
            </div>

            {/* Accessible keyboard/touch buttons for all 12 districts */}
            <div className="mt-4 flex flex-wrap gap-2">
              {districts.map((dist) => {
                const isSelected = dist.id === activeDistrict?.id;
                return (
                  <button
                    key={dist.id}
                    type="button"
                    onClick={() => handleSelectDistrict(dist.id)}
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
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--primary)]">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>Tanlangan hudud</span>
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                      {activeDistrict.lat.toFixed(4)}°N, {activeDistrict.lng.toFixed(4)}°E
                    </span>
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
                      <p className="text-xs text-[var(--muted-foreground)]">Jami vosita</p>
                      <p className="mt-1 font-display text-2xl font-semibold text-[var(--primary)] tabular-nums">
                        {formatNumberUz(activeDistrict.totalObjects)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--muted-foreground)]">Mehm. / Hostel</p>
                      <p className="mt-1 font-display text-2xl font-semibold text-[var(--foreground)] tabular-nums">
                        {activeDistrict.hotelsCount} / {activeDistrict.hostelsCount}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--muted-foreground)]">O'rinlar soni</p>
                      <p className="mt-1 font-display text-2xl font-semibold text-[var(--primary)] tabular-nums">
                        {formatNumberUz(activeDistrict.bedsCount)}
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
                  Xarita asosini Esri ArcGIS Online (sun'iy yo'ldosh) va OpenStreetMap
                  qatlamlari tashkil etadi; tuman statistikasi taqdimot uchun keltirilgan.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
