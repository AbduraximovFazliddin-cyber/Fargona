import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Globe,
  Leaf,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  RotateCcw,
  Search,
  Star,
  Users,
} from "lucide-react";
import { Hotel } from "@/src/data/hotels";
import { filterHotels } from "@/src/utils/hotelFilters";
import {
  BookingOffer,
  BookingSyncResponse,
  buildAllBookingOffers,
  buildBookingSearchUrl,
  DEFAULT_RATE_DATE,
  DEFAULT_USD_UZS_RATE,
  formatUsd,
  formatUzs,
  getDefaultBookingDates,
  normalizeDateRange,
} from "@/src/utils/bookingSync";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Switch } from "@/src/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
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

type CurrencyDisplayMode = "both" | "usd" | "uzs";
type SortOption = "default" | "price-asc" | "price-desc" | "rating-desc";

const CITY_QUICK_TABS = [
  { value: "all", label: "Barcha hududlar (28)" },
  { value: "Farg'ona shahri", label: "Farg'ona shahri (5)" },
  { value: "Qo'qon", label: "Qo'qon (5)" },
  { value: "Marg'ilon", label: "Marg'ilon (5)" },
  { value: "Quvasoy", label: "Quvasoy (5)" },
] as const;

const FACILITY_TYPES = [
  "Biznes-mehmonxona",
  "Mehmonxona",
  "Hostel",
  "Oilaviy mehmon uyi",
  "Eko-dam olish maskani",
] as const;

export function HotelCatalogSection({
  hotels,
  districts,
  selectedDistrict,
  onSelectDistrict,
}: HotelCatalogSectionProps) {
  const defaultDates = useMemo(() => getDefaultBookingDates(), []);

  const [searchQuery, setSearchQuery] = useState("");
  const [starsFilter, setStarsFilter] = useState("all");
  const [facilityFilter, setFacilityFilter] = useState("all");
  const [ecoOnly, setEcoOnly] = useState(false);
  const [activeHotel, setActiveHotel] = useState<Hotel | null>(null);

  // Booking.com synchronization states
  const [checkin, setCheckin] = useState(defaultDates.checkin);
  const [checkout, setCheckout] = useState(defaultDates.checkout);
  const [guests, setGuests] = useState("2");
  const [currencyMode, setCurrencyMode] = useState<CurrencyDisplayMode>("both");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [isSyncing, setIsSyncing] = useState(false);

  const [syncData, setSyncData] = useState<BookingSyncResponse>(() =>
    buildAllBookingOffers(hotels, {
      checkin: defaultDates.checkin,
      checkout: defaultDates.checkout,
      guests: 2,
      usdToUzsRate: DEFAULT_USD_UZS_RATE,
      rateDate: DEFAULT_RATE_DATE,
      rateSource: "fallback",
    })
  );

  const runBookingSync = useCallback(
    async (nextIn: string, nextOut: string, nextGuests: number) => {
      const range = normalizeDateRange(nextIn, nextOut);
      setIsSyncing(true);

      try {
        const query = new URLSearchParams({
          checkin: range.checkin,
          checkout: range.checkout,
          guests: String(nextGuests),
        });
        const response = await fetch(`/api/booking-sync?${query.toString()}`, {
          headers: { Accept: "application/json" },
        });
        if (response.ok) {
          const contentType = response.headers.get("content-type") ?? "";
          if (contentType.includes("application/json")) {
            const payload = (await response.json()) as BookingSyncResponse;
            if (payload && payload.offersByHotelId) {
              setSyncData(payload);
              return;
            }
          }
        }
      } catch {
        // Static hosting (e.g., Netlify) falls back cleanly to local calculation
      } finally {
        setIsSyncing(false);
      }

      setSyncData((prev) =>
        buildAllBookingOffers(hotels, {
          checkin: range.checkin,
          checkout: range.checkout,
          guests: nextGuests,
          usdToUzsRate: prev.usdToUzsRate || DEFAULT_USD_UZS_RATE,
          rateDate: prev.rateDate || DEFAULT_RATE_DATE,
          rateSource: prev.rateSource || "fallback",
        })
      );
    },
    [hotels]
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void runBookingSync(checkin, checkout, Number(guests));
    }, 120);
    return () => window.clearTimeout(timer);
  }, [checkin, checkout, guests, runBookingSync]);

  const handleCheckinChange = (value: string) => {
    setCheckin(value);
    const normalized = normalizeDateRange(value, checkout);
    if (normalized.checkout !== checkout) {
      setCheckout(normalized.checkout);
    }
  };

  const handleCheckoutChange = (value: string) => {
    const normalized = normalizeDateRange(checkin, value);
    setCheckout(normalized.checkout);
  };

  const filteredHotels = useMemo(() => {
    const base = filterHotels(hotels, {
      searchQuery,
      district: selectedDistrict,
      stars: starsFilter,
      facilityType: facilityFilter,
      ecoOnly,
    });

    if (sortBy === "default") return base;

    return [...base].sort((a, b) => {
      const offerA = syncData.offersByHotelId[a.id];
      const offerB = syncData.offersByHotelId[b.id];

      if (sortBy === "rating-desc") {
        const ratingA = offerA?.rating ?? -1;
        const ratingB = offerB?.rating ?? -1;
        return ratingB - ratingA;
      }

      const priceA =
        offerA?.nightlyUzs ?? a.minPriceUzs;
      const priceB =
        offerB?.nightlyUzs ?? b.minPriceUzs;

      return sortBy === "price-asc" ? priceA - priceB : priceB - priceA;
    });
  }, [
    hotels,
    searchQuery,
    selectedDistrict,
    starsFilter,
    facilityFilter,
    ecoOnly,
    sortBy,
    syncData,
  ]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedDistrict !== "all" ||
    starsFilter !== "all" ||
    facilityFilter !== "all" ||
    ecoOnly ||
    sortBy !== "default";

  const handleResetFilters = () => {
    setSearchQuery("");
    onSelectDistrict("all");
    setStarsFilter("all");
    setFacilityFilter("all");
    setEcoOnly(false);
    setSortBy("default");
  };

  const activeQuickTab = CITY_QUICK_TABS.some((t) => t.value === selectedDistrict)
    ? selectedDistrict
    : "custom";

  const formatCardBookingPrice = (offer: BookingOffer) => {
    if (!offer.isListed || offer.nightlyUsd === null || offer.nightlyUzs === null) {
      return null;
    }
    if (currencyMode === "usd") {
      return {
        primary: `${formatUsd(offer.nightlyUsd)} / kecha`,
        secondary:
          offer.nights > 1 && offer.totalUsd !== null
            ? `${offer.nights} kecha jami: ${formatUsd(offer.totalUsd)}`
            : offer.seasonalLabel,
      };
    }
    if (currencyMode === "uzs") {
      return {
        primary: `${formatUzs(offer.nightlyUzs)} / kecha`,
        secondary:
          offer.nights > 1 && offer.totalUzs !== null
            ? `${offer.nights} kecha jami: ${formatUzs(offer.totalUzs)}`
            : offer.seasonalLabel,
      };
    }
    return {
      primary: `${formatUsd(offer.nightlyUsd)} · ${formatUzs(offer.nightlyUzs)}`,
      secondary:
        offer.nights > 1 && offer.totalUsd !== null && offer.totalUzs !== null
          ? `${offer.nights} kecha jami: ${formatUsd(offer.totalUsd)} (${formatUzs(offer.totalUzs)})`
          : `1 kecha (${offer.guests} kishi) · ${offer.seasonalLabel}`,
    };
  };

  const activeOffer = activeHotel
    ? syncData.offersByHotelId[activeHotel.id]
    : null;

  const customBookingSearchUrl = buildBookingSearchUrl({
    query: searchQuery.trim() || "Fergana",
    district: selectedDistrict,
    checkin: syncData.checkin,
    checkout: syncData.checkout,
    guests: syncData.guests,
  });

  return (
    <section id="katalog" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm backdrop-blur-[2px]">
          <p className="text-xs font-semibold tracking-wide text-[var(--primary)]">
            03. Shaharlar, tumanlar va Booking.com narxlari
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Mehmonxonalar katalogi va Booking.com sinxronizatsiyasi
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[var(--foreground)]/85 sm:text-base">
            Farg'ona viloyatining 4 ta shahridan 5 tadan (20 ta) va 8 ta tumandan
            vakil obyektlar (jami {hotels.length} ta). Qidiruv va sanalar
            tanlanganda Booking.com narxlari hamda Markaziy bank kursi asosidagi
            so'm qiymati birga chiqariladi.
          </p>
        </div>

        {/* Quick 4-City 5-Hotel Tabs */}
        <div className="mt-6 overflow-x-auto pb-1">
          <Tabs
            value={activeQuickTab}
            onValueChange={(val) => {
              if (val !== "custom") onSelectDistrict(val);
            }}
          >
            <TabsList aria-label="Asosiy shaharlar bo'yicha tezkor tanlov">
              {CITY_QUICK_TABS.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Booking.com Live Sync Bar */}
        <div
          data-testid="booking-sync-panel"
          className="mt-4 rounded-xl border border-[#003580]/25 bg-[var(--card)] p-4 shadow-sm backdrop-blur-[2px] dark:border-sky-400/25 sm:p-5"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-3.5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-md bg-[#003580] px-2.5 py-1 text-xs font-bold tracking-tight text-white">
                Booking.com
              </span>
              <span className="text-sm font-semibold text-[var(--foreground)]">
                Jonli narx va valyuta sinxronizatsiyasi
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  1 USD = {Math.round(syncData.usdToUzsRate).toLocaleString("en-US").replace(/,/g, " ")} so'm
                  {syncData.rateSource === "cbu-live"
                    ? ` (Markaziy bank, ${syncData.rateDate})`
                    : ` (CBU kursi, ${syncData.rateDate})`}
                </span>
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSyncing}
              onClick={() => void runBookingSync(checkin, checkout, Number(guests))}
              className="shrink-0"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>{isSyncing ? "Sinxronlanmoqda..." : "Booking.com ni sinxronlash"}</span>
            </Button>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <label
                htmlFor="booking-checkin"
                className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]"
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kirish sanasi</span>
              </label>
              <Input
                id="booking-checkin"
                type="date"
                value={checkin}
                onChange={(e) => handleCheckinChange(e.target.value)}
              />
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="booking-checkout"
                className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]"
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chiqish sanasi ({syncData.nights} kecha)</span>
              </label>
              <Input
                id="booking-checkout"
                type="date"
                value={checkout}
                min={checkin}
                onChange={(e) => handleCheckoutChange(e.target.value)}
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="booking-guests"
                className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]"
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mehmonlar</span>
              </label>
              <Select value={guests} onValueChange={setGuests}>
                <SelectTrigger id="booking-guests" aria-label="Mehmonlar soni">
                  <SelectValue placeholder="2 kishi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 kishi</SelectItem>
                  <SelectItem value="2">2 kishi</SelectItem>
                  <SelectItem value="3">3 kishi</SelectItem>
                  <SelectItem value="4">4 kishi</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="booking-currency"
                className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                Narx valyutasi
              </label>
              <Select
                value={currencyMode}
                onValueChange={(val) => setCurrencyMode(val as CurrencyDisplayMode)}
              >
                <SelectTrigger id="booking-currency" aria-label="Valyuta ko'rinishi">
                  <SelectValue placeholder="USD + so'm" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="both">USD + so'm</SelectItem>
                  <SelectItem value="usd">Faqat USD ($)</SelectItem>
                  <SelectItem value="uzs">Faqat so'm</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="booking-sort"
                className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                Saralash
              </label>
              <Select
                value={sortBy}
                onValueChange={(val) => setSortBy(val as SortOption)}
              >
                <SelectTrigger id="booking-sort" aria-label="Natijalarni saralash">
                  <SelectValue placeholder="Standart" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Standart tartib</SelectItem>
                  <SelectItem value="price-asc">Booking narxi: arzondan</SelectItem>
                  <SelectItem value="price-desc">Booking narxi: qimmatdan</SelectItem>
                  <SelectItem value="rating-desc">Booking reytingi</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Search & Catalog Filter Controls */}
        <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm backdrop-blur-[2px] sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="hotel-search-input"
                className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                Mehmonxona qidiruvi (Booking.com narxi bilan)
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
                  placeholder="Masalan: Asia, Grand Fergana, Reikartz..."
                  className="pl-9"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="district-select"
                className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                Shahar / Tuman (12 ta hudud)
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

            <div className="md:col-span-3">
              <label
                htmlFor="facility-type-select"
                className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                Obyekt turi
              </label>
              <Select value={facilityFilter} onValueChange={setFacilityFilter}>
                <SelectTrigger id="facility-type-select" aria-label="Obyekt turini tanlang">
                  <SelectValue placeholder="Barcha turlar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Barcha turlar</SelectItem>
                  {FACILITY_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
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
                  <SelectItem value="5">5 yulduzli (0 ta)</SelectItem>
                  <SelectItem value="4">4 yulduzli (Booking: 1 ta)</SelectItem>
                  <SelectItem value="3">3 yulduzli</SelectItem>
                  <SelectItem value="2">2 yulduzli</SelectItem>
                  <SelectItem value="0">Toifasiz / Hostel</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted-foreground)]">
            <div className="flex flex-wrap items-center gap-4">
              <label
                htmlFor="eco-only-switch"
                className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--foreground)]"
              >
                <Switch
                  id="eco-only-switch"
                  checked={ecoOnly}
                  onCheckedChange={setEcoOnly}
                />
                <span>Faqat eko-amaliyotli obyektlar</span>
              </label>

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleResetFilters}
                  className="h-7 px-2.5 text-xs text-[var(--primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Filtrlarni tozalash</span>
                </Button>
              )}
            </div>

            <p className="tabular-nums">
              Katalogdagi {hotels.length} ta obyektning{" "}
              <span className="font-semibold text-[var(--foreground)]">
                {filteredHotels.length}
              </span>{" "}
              tasi ko'rsatilmoqda
            </p>
          </div>
        </div>

        {/* Cards Grid or Empty State */}
        {filteredHotels.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--card)] p-10 text-center shadow-sm backdrop-blur-[2px]">
            <p className="font-display text-xl font-semibold text-[var(--foreground)]">
              Tanlangan mezonlar bo'yicha katalogda obyekt topilmadi
            </p>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Eslatma: 2025-yil 1-sentabr rasmiy jadvali bo'yicha Farg'onada
              rasmiy 4*–5* mehmonxonalar 0 ta; Booking.com da esa 5* — 0 ta, 4* —
              1 ta (Asia Hotel Fergana). Qidiruv natijasini to'g'ridan-to'g'ri
              Booking.com da ham tekshirishingiz mumkin.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Button type="button" onClick={handleResetFilters}>
                Barcha filtrlarni tiklash
              </Button>
              {searchQuery.trim().length > 0 && (
                <a
                  href={customBookingSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#003580] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  <span>«{searchQuery.trim()}» ni Booking.com da qidirish</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ) : (
          <div
            data-testid="hotel-catalog-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredHotels.map((hotel) => {
              const offer = syncData.offersByHotelId[hotel.id];
              const priceDisplay = offer ? formatCardBookingPrice(offer) : null;

              return (
                <Card
                  key={hotel.id}
                  className="group flex flex-col justify-between overflow-hidden transition-shadow duration-200 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setActiveHotel(hotel)}
                    aria-label={`${hotel.name} — batafsil ma'lumotni ochish`}
                    className="flex flex-1 cursor-pointer flex-col justify-between p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
                        <span>
                          {hotel.district} · {hotel.facilityType}
                        </span>
                        {hotel.stars > 0 ? (
                          <span className="inline-flex items-center gap-1 font-medium text-[var(--foreground)] tabular-nums">
                            <Star
                              className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                              aria-hidden="true"
                            />
                            {hotel.stars} yulduz
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[var(--muted-foreground)]">
                            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Toifasiz
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                        {hotel.name}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {hotel.shortDescription}
                      </p>
                    </div>

                    {/* Synchronized Booking.com Price Box */}
                    <div className="mt-4 w-full rounded-lg border border-[var(--border)] bg-[var(--secondary)]/55 p-3">
                      {offer && offer.isListed && priceDisplay ? (
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold tracking-wide text-[#003580] dark:text-sky-300">
                              Booking.com
                              {hotel.booking?.bookingStars
                                ? ` · ${hotel.booking.bookingStars}★`
                                : " narxi"}
                            </span>
                            {offer.rating !== null && (
                              <span className="inline-flex items-center gap-1 rounded bg-[#003580] px-1.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
                                {offer.rating.toFixed(1)}
                              </span>
                            )}
                          </div>

                          <p className="mt-1.5 font-mono text-sm font-bold text-[var(--foreground)] tabular-nums">
                            {priceDisplay.primary}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)] tabular-nums">
                            {priceDisplay.secondary}
                          </p>
                          <p className="mt-1.5 text-[11px] font-medium text-[var(--foreground)]/80">
                            {offer.breakfastIncluded ? "Nonushta kiritilgan" : "Xona narxi"}
                            {offer.freeCancellation ? " · Bepul bekor qilish" : ""}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-[var(--muted-foreground)]">
                              Booking.com da mavjud emas
                            </span>
                            {hotel.isEco && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--eco-accent)]">
                                <Leaf className="h-3 w-3" aria-hidden="true" />
                                Eko
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-mono text-xs font-semibold text-[var(--foreground)] tabular-nums">
                            Mahalliy tarif: {hotel.priceRange}
                          </p>
                        </div>
                      )}
                    </div>
                  </button>

                  {/* Card Footer Actions (Sibling interactive elements) */}
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--card)]/70 px-5 py-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveHotel(hotel)}
                      className="cursor-pointer font-medium text-[var(--primary)] hover:underline underline-offset-4"
                    >
                      Xonalar va aloqa →
                    </button>

                    {offer && (
                      <a
                        href={offer.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#003580] hover:underline underline-offset-4 dark:text-sky-300"
                        aria-label={`${hotel.name} — Booking.com da jonli narxni tekshirish`}
                      >
                        <span>{offer.isListed ? "Booking.com" : `${hotel.district} Booking`}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </Card>
              );
            })}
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
                  {activeHotel.stars > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--foreground)]">
                        <Star
                          className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                        {activeHotel.stars} yulduz
                      </span>
                    </>
                  )}
                  {activeHotel.isEco && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--eco-accent)]">
                        <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                        Eko-amaliyot
                      </span>
                    </>
                  )}
                </div>
                <DialogTitle className="mt-1">{activeHotel.name}</DialogTitle>
                <DialogDescription>
                  Mahalliy tarif oralig'i: {activeHotel.priceRange} (bir kecha uchun)
                </DialogDescription>
              </DialogHeader>

              <div className="mt-1 space-y-4">
                {/* Booking.com Synced Quote Box in Modal */}
                {activeOffer && (
                  <div className="rounded-xl border border-[#003580]/25 bg-[#003580]/5 p-4 dark:border-sky-400/25 dark:bg-sky-950/30">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#003580] px-2 py-0.5 text-xs font-bold text-white">
                          Booking.com
                          {activeHotel.booking?.bookingStars
                            ? ` (${activeHotel.booking.bookingStars}★)`
                            : ""}
                        </span>
                        <span className="text-xs font-medium text-[var(--muted-foreground)] tabular-nums">
                          {syncData.checkin} → {syncData.checkout} ({activeOffer.nights} kecha · {activeOffer.guests} kishi)
                        </span>
                      </div>
                      {activeOffer.rating !== null && (
                        <span className="text-xs font-semibold text-[var(--foreground)] tabular-nums">
                          Reyting: {activeOffer.rating.toFixed(1)} / 10 ({activeOffer.reviewCount} sharh)
                        </span>
                      )}
                    </div>

                    {activeOffer.isListed &&
                    activeOffer.nightlyUsd !== null &&
                    activeOffer.nightlyUzs !== null &&
                    activeOffer.totalUsd !== null &&
                    activeOffer.totalUzs !== null ? (
                      <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                          <p className="font-mono text-lg font-bold text-[var(--foreground)] tabular-nums">
                            {formatUsd(activeOffer.nightlyUsd)} · {formatUzs(activeOffer.nightlyUzs)}{" "}
                            <span className="text-xs font-normal text-[var(--muted-foreground)]">
                              / kecha
                            </span>
                          </p>
                          <p className="mt-0.5 text-xs text-[var(--muted-foreground)] tabular-nums">
                            Jami {activeOffer.nights} kecha: {formatUsd(activeOffer.totalUsd)} (
                            {formatUzs(activeOffer.totalUzs)}) ·{" "}
                            {activeOffer.breakfastIncluded ? "Nonushta kiritilgan" : "Nonushtasiz"}
                          </p>
                        </div>

                        <a
                          href={activeOffer.bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#003580] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                        >
                          <span>Booking.com da ochish</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : (
                      <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <p className="text-xs text-[var(--muted-foreground)]">
                          Ushbu obyekt Booking.com xalqaro tizimiga ulanmagan (to'g'ridan-to'g'ri
                          mahalliy bron). Hudud bo'yicha muqobil takliflarni Booking.com da ko'rish mumkin.
                        </p>
                        <a
                          href={activeOffer.bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#003580] px-3 py-1.5 text-xs font-semibold text-[#003580] dark:border-sky-400 dark:text-sky-300"
                        >
                          <span>{activeHotel.district} bo'yicha Booking.com</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <h4 className="font-display text-base font-semibold text-[var(--foreground)]">
                    To'liq tavsif
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {activeHotel.fullDescription}
                  </p>
                  {activeHotel.ecoCertification && (
                    <p className="mt-2 text-xs font-medium text-[var(--eco-accent)]">
                      Ekologik maqom: {activeHotel.ecoCertification}
                    </p>
                  )}
                  {activeHotel.halalStatus && (
                    <p className="mt-1 text-xs font-medium text-[var(--primary)]">
                      Halol / Muslim-friendly holati: {activeHotel.halalStatus}
                    </p>
                  )}
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-[var(--foreground)]">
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

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-base font-semibold text-[var(--foreground)]">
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
                      <h4 className="font-display text-base font-semibold text-[var(--foreground)]">
                        Ekologik amaliyotlar
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-sm text-[var(--muted-foreground)]">
                        {activeHotel.ecoFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Leaf
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eco-accent)]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--secondary)]/55 p-4">
                  <h4 className="font-display text-base font-semibold text-[var(--foreground)]">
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
