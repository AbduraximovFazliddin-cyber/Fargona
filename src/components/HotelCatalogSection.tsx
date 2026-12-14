import { useMemo, useState } from "react";
import {
  Globe,
  Leaf,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Star,
} from "lucide-react";
import { Hotel } from "@/src/data/hotels";
import { filterHotels } from "@/src/utils/hotelFilters";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Switch } from "@/src/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";

interface HotelCatalogSectionProps {
  hotels: Hotel[];
  districts: string[];
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
}

export function HotelCatalogSection({
  hotels,
  districts,
  selectedDistrict,
  onSelectDistrict,
}: HotelCatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [starsFilter, setStarsFilter] = useState("all");
  const [ecoOnly, setEcoOnly] = useState(false);
  const [activeHotel, setActiveHotel] = useState<Hotel | null>(null);

  const filteredHotels = useMemo(
    () =>
      filterHotels(hotels, {
        searchQuery,
        district: selectedDistrict,
        stars: starsFilter,
        ecoOnly,
      }),
    [hotels, searchQuery, selectedDistrict, starsFilter, ecoOnly]
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedDistrict !== "all" ||
    starsFilter !== "all" ||
    ecoOnly;

  const handleResetFilters = () => {
    setSearchQuery("");
    onSelectDistrict("all");
    setStarsFilter("all");
    setEcoOnly(false);
  };

  return (
    <section id="katalog" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium text-[var(--primary)]">
            03. Joylashtirish obyektlari
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Mehmonxonalar katalogi
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted-foreground)] sm:text-base">
            Viloyat hududlari bo'yicha 12 ta namunaviy mehmonxona va mehmon uyi.
            Batafsil ma'lumot, xona turlari va aloqa raqamlarini ko'rish uchun
            istalgan kartani bosing.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="hotel-search-input"
                className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                Nomi yoki manzil bo'yicha qidiruv
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
                  aria-hidden="true"
                />
                <Input
                  id="hotel-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Masalan: Qo'qon, Eko, Rishton..."
                  className="pl-9"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="district-select"
                className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                Tuman / Shahar
              </label>
              <Select value={selectedDistrict} onValueChange={onSelectDistrict}>
                <SelectTrigger id="district-select" aria-label="Tuman yoki shaharni tanlang">
                  <SelectValue placeholder="Barcha hududlar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Barcha hududlar</SelectItem>
                  {districts.map((dist) => (
                    <SelectItem key={dist} value={dist}>
                      {dist}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="stars-select"
                className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                Yulduz toifasi
              </label>
              <Select value={starsFilter} onValueChange={setStarsFilter}>
                <SelectTrigger id="stars-select" aria-label="Yulduz toifasini tanlang">
                  <SelectValue placeholder="Barchasi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Barchasi</SelectItem>
                  <SelectItem value="5">5 yulduzli</SelectItem>
                  <SelectItem value="4">4 yulduzli</SelectItem>
                  <SelectItem value="3">3 yulduzli</SelectItem>
                  <SelectItem value="2">2 yulduzli</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
              <label
                htmlFor="eco-only-switch"
                className="flex min-h-[40px] cursor-pointer items-center gap-2.5 text-sm font-medium text-[var(--foreground)]"
              >
                <Switch
                  id="eco-only-switch"
                  checked={ecoOnly}
                  onCheckedChange={setEcoOnly}
                />
                <span>Faqat eko</span>
              </label>

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleResetFilters}
                  className="text-xs text-[var(--muted-foreground)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tozalash</span>
                </Button>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted-foreground)]">
            <p className="tabular-nums">
              Katalogdagi {hotels.length} ta namunaviy obyektning{" "}
              <span className="font-semibold text-[var(--foreground)]">
                {filteredHotels.length}
              </span>{" "}
              tasi ko'rsatilmoqda
            </p>
            <span>Narxlar bir kecha uchun so'mda (namunaviy)</span>
          </div>
        </div>

        {/* Cards Grid or Empty State */}
        {filteredHotels.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--card)] p-10 text-center shadow-sm">
            <p className="font-serif text-xl font-semibold text-[var(--foreground)]">
              Tanlangan mezonlar bo'yicha mehmonxona topilmadi
            </p>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Qidiruv so'rovini o'zgartiring yoki tuman va eko-filtr parametrlarini tiklang.
            </p>
            <Button
              type="button"
              onClick={handleResetFilters}
              className="mt-5"
            >
              Barcha filtrlarni tiklash
            </Button>
          </div>
        ) : (
          <div
            data-testid="hotel-catalog-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredHotels.map((hotel) => (
              <Card
                key={hotel.id}
                className="group flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setActiveHotel(hotel)}
                  aria-label={`${hotel.name} — batafsil ma'lumotni ochish`}
                  className="flex h-full w-full flex-col justify-between p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-xl cursor-pointer"
                >
                  <div>
                    {/* Clean unboxed metadata with typographic separator */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
                      <span>
                        {hotel.district} · {hotel.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--foreground)] tabular-nums">
                        <Star
                          className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                        {hotel.stars} yulduz
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                      {hotel.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-foreground)] line-clamp-3">
                      {hotel.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--border)] pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[var(--foreground)] tabular-nums">
                        {hotel.priceRange}
                      </span>
                      {hotel.isEco ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)]">
                          <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Eko-obyekt</span>
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--muted-foreground)]">
                          Namunaviy
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-xs font-medium text-[var(--primary)] group-hover:underline underline-offset-4">
                      Batafsil ma'lumot, xonalar va aloqa →
                    </p>
                  </div>
                </button>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Hotel Detail Modal */}
      <Dialog
        open={activeHotel !== null}
        onOpenChange={(open) => {
          if (!open) setActiveHotel(null);
        }}
      >
        <DialogContent>
          {activeHotel && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
                  <span>{activeHotel.district}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeHotel.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[var(--foreground)]">
                    <Star
                      className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                      aria-hidden="true"
                    />
                    {activeHotel.stars} yulduz
                  </span>
                  {activeHotel.isEco && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--primary)]">
                        <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                        Eko-mehmonxona
                      </span>
                    </>
                  )}
                </div>
                <DialogTitle className="mt-1">{activeHotel.name}</DialogTitle>
                <DialogDescription>
                  Narx oralig'i: {activeHotel.priceRange} (bir kecha uchun, namunaviy ko'rsatkich)
                </DialogDescription>
              </DialogHeader>

              <div className="mt-1 space-y-4">
                {/* Full description */}
                <div>
                  <h4 className="font-serif text-base font-semibold text-[var(--foreground)]">
                    To'liq tavsif
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {activeHotel.fullDescription}
                  </p>
                  {activeHotel.ecoCertification && (
                    <p className="mt-2 text-xs font-medium text-[var(--primary)]">
                      Ekologik maqom: {activeHotel.ecoCertification}
                    </p>
                  )}
                </div>

                {/* Room types */}
                <div>
                  <h4 className="font-serif text-base font-semibold text-[var(--foreground)]">
                    Xonalar turlari
                  </h4>
                  <div className="mt-2 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--sand-surface)]/50">
                    {activeHotel.roomTypes.map((room) => (
                      <div
                        key={room.name}
                        className="flex flex-col justify-between gap-1 px-4 py-2.5 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="text-sm font-medium text-[var(--foreground)]">
                            {room.name}
                          </p>
                          <p className="text-xs text-[var(--muted-foreground)] tabular-nums">
                            {room.capacity} · {room.areaSqm} m²
                          </p>
                        </div>
                        <p className="font-mono text-sm font-semibold text-[var(--primary)] tabular-nums">
                          {room.pricePerNight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional amenities & eco features */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="font-serif text-base font-semibold text-[var(--foreground)]">
                      Qo'shimcha xizmatlar
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-[var(--muted-foreground)]">
                      {activeHotel.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {activeHotel.ecoFeatures && activeHotel.ecoFeatures.length > 0 && (
                    <div>
                      <h4 className="font-serif text-base font-semibold text-[var(--foreground)]">
                        Ekologik amaliyotlar
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-sm text-[var(--muted-foreground)]">
                        {activeHotel.ecoFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Leaf
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Contact details */}
                <div className="rounded-xl border border-[var(--border)] bg-[var(--secondary)]/55 p-4">
                  <h4 className="font-serif text-base font-semibold text-[var(--foreground)]">
                    Aloqa ma'lumotlari
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-[var(--muted-foreground)] sm:grid-cols-2">
                    <div className="flex items-start gap-2 sm:col-span-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                      <span>{activeHotel.contact.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                      <span className="font-mono tabular-nums">{activeHotel.contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                      <span>{activeHotel.contact.email}</span>
                    </div>
                    {activeHotel.contact.website && (
                      <div className="flex items-center gap-2 sm:col-span-2">
                        <Globe className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                        <span>{activeHotel.contact.website}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
