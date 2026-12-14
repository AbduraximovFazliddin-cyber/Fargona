import { useMemo, useState } from "react";
import { FileSpreadsheet, Star } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ACCOMMODATION_BREAKDOWN_2025,
  BOOKING_STAR_AUDIT_2026,
  DistrictStat,
  FERGANA_OFFICIAL_2025,
  HOTEL_ROOM_CAPACITY_2025,
  HOTEL_STAR_BREAKDOWN_2025,
  SOURCE_DOCUMENTS,
  YEARLY_COMPARISON,
} from "@/src/data/hotels";
import { formatNumberUz } from "@/src/utils/hotelFilters";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";

interface DistrictStatsSectionProps {
  districts: DistrictStat[];
  isDark: boolean;
}

type MetricKey = "totalObjects" | "hotelsCount" | "hostelsCount" | "bedsCount";

const METRIC_LABELS: Record<MetricKey, { title: string; unit: string }> = {
  totalObjects: {
    title: "12 ta shahar va tuman kesimida jami joylashtirish vositalari (396 ta)",
    unit: "ta",
  },
  hotelsCount: {
    title: "Hududlar kesimida mehmonxonalar soni (45 ta)",
    unit: "ta",
  },
  hostelsCount: {
    title: "Hududlar kesimida hostellar soni (40 ta)",
    unit: "ta",
  },
  bedsCount: {
    title: "Hududlar kesimida jami o'rinlar sig'imi (7 581 o'rin)",
    unit: "o'rin",
  },
};

export function DistrictStatsSection({ districts, isDark }: DistrictStatsSectionProps) {
  const [metric, setMetric] = useState<MetricKey>("totalObjects");
  const [showSourceDocs, setShowSourceDocs] = useState(false);

  const sortedDistricts = useMemo(
    () => [...districts].sort((a, b) => b[metric] - a[metric]),
    [districts, metric]
  );

  const categoryDonutData = useMemo(
    () =>
      ACCOMMODATION_BREAKDOWN_2025.map((item) => ({
        name: item.shortName,
        fullName: item.name,
        value: item.objects,
        beds: item.beds,
        share: item.sharePercent,
        color: isDark ? item.colorDark : item.colorLight,
      })),
    [isDark]
  );

  const starComparisonData = useMemo(
    () =>
      HOTEL_STAR_BREAKDOWN_2025.map((item) => ({
        shortLabel:
          item.id === "unrated" ? "Toifasiz" : item.label.split(" (")[0],
        fullLabel: item.label,
        officialCount: item.count,
        bookingCount: item.bookingCount,
        republicCount: item.republicCount,
        note: item.note,
        bookingNote: item.bookingNote,
      })),
    []
  );

  const axisTextColor = isDark ? "#cbd5e1" : "#334155";
  const gridStroke = isDark ? "rgba(148,163,184,0.16)" : "rgba(100,116,139,0.2)";

  const gradientColors =
    metric === "hostelsCount"
      ? isDark
        ? { start: "#6366f1", end: "#a5b4fc" }
        : { start: "#3730a3", end: "#0284c7" }
      : metric === "bedsCount"
      ? isDark
        ? { start: "#10b981", end: "#4ade80" }
        : { start: "#14532d", end: "#22c55e" }
      : isDark
      ? { start: "#0284c7", end: "#38bdf8" }
      : { start: "#0f4c81", end: "#0284c7" };

  return (
    <section
      id="statistika"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm backdrop-blur-[2px] sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--primary)]">
              02. Rasmiy statistika va yillar tahlili
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Farg'ona viloyati statistika portfeli (2023–2026)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--foreground)]/85 sm:text-base">
              Respublika bo'yicha 14 hudud ichidan ajratib olingan Farg'ona viloyatining
              2025-yil 1-sentabr rasmiy ko'rsatkichlari, yulduz toifalari hamda
              2023–2026-yillar taqqoslamasi.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => setShowSourceDocs(true)}
            className="shrink-0 bg-[var(--secondary)]"
          >
            <FileSpreadsheet className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
            <span>Birlamchi 2025 hujjatini ko'rish (3 jadval)</span>
          </Button>
        </div>

        {/* 1. Star classification & Hotel type summary cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                Mehmonxonalar toifasi (yulduzlari) va biznes segmenti (45 ta obyekt)
              </CardTitle>
              <p className="text-xs text-[var(--muted-foreground)]">
                2025-yil 1-sentabr rasmiy jadvali: 45 ta mehmonxonada 1 370 xona va 2 697 o'rin
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {HOTEL_STAR_BREAKDOWN_2025.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-3 ${
                      item.id === "4-star" && item.bookingCount > 0
                        ? "border-[#003580]/35 bg-[#003580]/5 dark:border-sky-400/35 dark:bg-sky-950/30"
                        : "border-[var(--border)] bg-[var(--sand-surface)]"
                    }`}
                  >
                    <p className="flex items-center gap-1 text-xs font-medium text-[var(--muted-foreground)]">
                      {item.id !== "unrated" && (
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" aria-hidden="true" />
                      )}
                      <span className="truncate">{item.label.split(" (")[0]}</span>
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[var(--foreground)] tabular-nums">
                      {item.count}{" "}
                      <span className="text-[11px] font-normal text-[var(--muted-foreground)]">
                        rasmiy
                      </span>
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#003580] dark:text-sky-300 tabular-nums">
                      Booking: {item.bookingCount} ta
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--muted-foreground)] tabular-nums">
                      Resp: {formatNumberUz(item.republicCount)} ta
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--secondary)]/70 p-3.5 text-xs leading-relaxed text-[var(--foreground)]/90">
                <p>
                  <span className="font-semibold text-[var(--primary)]">Rasmiy reestr (2025-yil 1-sen):</span>{" "}
                  Farg'onadagi <strong>396 ta</strong> joylashtirish vositasidan{" "}
                  <strong>45 tasi</strong> mehmonxona (<strong>5 ta 3*</strong>,{" "}
                  <strong>4 ta 2*</strong>, <strong>0 ta 4*–5*</strong>,{" "}
                  <strong>36 ta</strong> toifalanmagan — shundan ~<strong>{FERGANA_OFFICIAL_2025.businessOrientedHotelsEstimate} tasi</strong>{" "}
                  biznes va konferens-otellar), <strong>40 tasi hostel</strong> (1 613 o'rin),{" "}
                  <strong>298 tasi oilaviy mehmon uyi</strong> (2 187 o'rin) va{" "}
                  <strong>11 tasi sanatoriy</strong>dir.
                </p>
                <p>
                  <span className="font-semibold text-[#003580] dark:text-sky-300">Booking.com tekshiruvi:</span>{" "}
                  {BOOKING_STAR_AUDIT_2026.note}
                </p>
              </div>

              {/* Room capacity brackets */}
              <div>
                <p className="mb-2 text-xs font-medium text-[var(--muted-foreground)]">
                  45 ta mehmonxonaning xonalar soni bo'yicha sig'im tarkibi (rasmiy):
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {HOTEL_ROOM_CAPACITY_2025.map((bracket) => (
                    <div
                      key={bracket.bracket}
                      className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-2 text-center"
                    >
                      <p className="text-[11px] text-[var(--muted-foreground)]">{bracket.bracket}</p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-[var(--primary)] tabular-nums">
                        {bracket.count} ta
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Donut Chart: 396 Facilities Composition */}
          <Card className="flex flex-col justify-between lg:col-span-5">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">
                Joylashtirish vositalari tarkibi (2025-yil 1-sen)
              </CardTitle>
              <p className="text-xs text-[var(--muted-foreground)]">
                396 ta obyektning turlari bo'yicha rasmiy ulushi
              </p>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between">
              <div className="relative h-[225px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryDonutData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={88}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {categoryDonutData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (!active || !payload || !payload.length) return null;
                        const item = payload[0].payload as (typeof categoryDonutData)[number];
                        return (
                          <div className="rounded-xl border border-[var(--border)] bg-[var(--popover)] p-2.5 text-xs text-[var(--popover-foreground)] shadow-lg">
                            <p className="font-display font-semibold">{item.fullName}</p>
                            <p className="mt-1 font-mono tabular-nums">
                              {formatNumberUz(item.value)} obyekt ({item.share}%) · {formatNumberUz(item.beds)} o'rin
                            </p>
                          </div>
                        );
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[11px] font-medium text-[var(--muted-foreground)]">
                    Jami obyekt
                  </span>
                  <span className="font-display text-2xl font-bold text-[var(--foreground)] tabular-nums">
                    {formatNumberUz(FERGANA_OFFICIAL_2025.totalObjects)}
                  </span>
                  <span className="text-[11px] text-[var(--muted-foreground)]">
                    7 581 o'rin
                  </span>
                </div>
              </div>

              <div className="mt-2 space-y-2 border-t border-[var(--border)] pt-3">
                {categoryDonutData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-medium text-[var(--foreground)]">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-mono tabular-nums text-[var(--muted-foreground)]">
                      {formatNumberUz(item.value)} ta ({item.share}%)
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 1B. Booking.com vs Official 2025 Star Comparison Chart & Table */}
        <Card className="mt-6" data-testid="booking-star-comparison">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">
              4*–5* va barcha yulduz toifalari: Rasmiy reestr (2025) vs Booking.com (2026)
            </CardTitle>
            <p className="text-xs text-[var(--muted-foreground)]">
              Booking.com platformasi bo'yicha Farg'onada 5* mehmonxona 0 ta, 4* toifada esa 1 ta obyekt (Asia Hotel Fergana · 8.8/10) mavjud
            </p>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="h-[260px] w-full lg:col-span-5">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={starComparisonData}
                  margin={{ top: 28, right: 12, left: -12, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                  <XAxis
                    dataKey="shortLabel"
                    tick={{ fill: axisTextColor, fontSize: 11, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 42]}
                    tick={{ fill: axisTextColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{
                      fill: isDark ? "rgba(56,189,248,0.08)" : "rgba(15,76,129,0.06)",
                    }}
                    content={({ active, payload }) => {
                      if (!active || !payload || !payload.length) return null;
                      const row = payload[0].payload as (typeof starComparisonData)[number];
                      return (
                        <div className="max-w-xs rounded-xl border border-[var(--border)] bg-[var(--popover)] p-3 text-xs text-[var(--popover-foreground)] shadow-lg">
                          <p className="font-display font-semibold">{row.fullLabel}</p>
                          <p className="mt-1 font-mono tabular-nums">
                            Rasmiy (2025): <strong>{row.officialCount} ta</strong>
                          </p>
                          <p className="font-mono tabular-nums text-[#003580] dark:text-sky-300">
                            Booking.com (2026): <strong>{row.bookingCount} ta</strong>
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">
                            {row.bookingNote}
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar
                    dataKey="officialCount"
                    name="Rasmiy reestr (2025)"
                    fill={isDark ? "#34d399" : "#15803d"}
                    radius={[6, 6, 0, 0]}
                    barSize={20}
                  >
                    <LabelList
                      dataKey="officialCount"
                      position="top"
                      style={{ fill: axisTextColor, fontSize: 10, fontWeight: 600 }}
                    />
                  </Bar>
                  <Bar
                    dataKey="bookingCount"
                    name="Booking.com (2026)"
                    fill={isDark ? "#38bdf8" : "#003580"}
                    radius={[6, 6, 0, 0]}
                    barSize={20}
                  >
                    <LabelList
                      dataKey="bookingCount"
                      position="top"
                      style={{ fill: axisTextColor, fontSize: 10, fontWeight: 600 }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="lg:col-span-7">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-2.5">Toifa</TableHead>
                    <TableHead className="px-2.5 text-right whitespace-nowrap">Rasmiy</TableHead>
                    <TableHead className="px-2.5 text-right whitespace-nowrap">Booking</TableHead>
                    <TableHead className="px-2.5">Tekshiruv natijasi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {HOTEL_STAR_BREAKDOWN_2025.map((row) => (
                    <TableRow
                      key={row.id}
                      className={
                        row.id === "4-star" || row.id === "5-star"
                          ? "bg-[#003580]/5 dark:bg-sky-950/25"
                          : ""
                      }
                    >
                      <TableCell className="px-2.5 whitespace-nowrap font-medium">
                        {row.id === "unrated" ? "Toifasiz" : row.label.split(" (")[0]}
                      </TableCell>
                      <TableCell className="px-2.5 text-right font-mono whitespace-nowrap tabular-nums">
                        {row.count} ta
                      </TableCell>
                      <TableCell className="px-2.5 text-right font-mono font-semibold text-[#003580] dark:text-sky-300 whitespace-nowrap tabular-nums">
                        {row.bookingCount} ta
                      </TableCell>
                      <TableCell className="px-2.5 text-xs leading-snug text-[var(--muted-foreground)]">
                        {row.bookingNote}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* 2. Multi-year Comparison (2023 - 2024 - 2025 - 2026) */}
        <Card className="mt-6">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">
              Yillar kesimidagi dinamika va taqqoslash (2023–2026)
            </CardTitle>
            <p className="text-xs text-[var(--muted-foreground)]">
              2023–2024 (Stat.uz / hududiy baho), 2025-yil 1-sentabr (rasmiy hisobot) va 2026-yil (prognoz + Booking.com)
            </p>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="h-[260px] w-full lg:col-span-5">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={YEARLY_COMPARISON}
                  margin={{ top: 32, right: 16, left: -10, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="yearlyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={isDark ? "#38bdf8" : "#0f4c81"} />
                      <stop offset="100%" stopColor={isDark ? "#0284c7" : "#0284c7"} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: axisTextColor, fontSize: 11, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 520]}
                    tick={{ fill: axisTextColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{
                      fill: isDark ? "rgba(56,189,248,0.08)" : "rgba(15,76,129,0.06)",
                    }}
                    content={({ active, payload }) => {
                      if (!active || !payload || !payload.length) return null;
                      const y = payload[0].payload as (typeof YEARLY_COMPARISON)[number];
                      return (
                        <div className="max-w-xs rounded-xl border border-[var(--border)] bg-[var(--popover)] p-3 text-xs text-[var(--popover-foreground)] shadow-lg">
                          <p className="font-display text-sm font-semibold">{y.year}</p>
                          <p className="mt-1 font-mono tabular-nums">
                            Jami obyektlar: <strong>{y.totalObjects} ta</strong> ({formatNumberUz(y.bedsCount)} o'rin)
                          </p>
                          <p className="font-mono tabular-nums text-[var(--muted-foreground)]">
                            Mehmonxona: {y.hotelsCount} · Hostel: {y.hostelsCount} · Oilaviy: {y.guesthousesCount}
                          </p>
                          <p className="mt-1.5 text-[11px] text-[var(--muted-foreground)]">{y.note}</p>
                        </div>
                      );
                    }}
                  />
                  <Bar
                    dataKey="totalObjects"
                    name="Jami joylashtirish vositalari"
                    fill="url(#yearlyGrad)"
                    radius={[8, 8, 0, 0]}
                    barSize={40}
                  >
                    <LabelList
                      dataKey="totalObjects"
                      position="top"
                      formatter={(val: unknown) => `${val} ta`}
                      style={{
                        fill: axisTextColor,
                        fontSize: 11,
                        fontWeight: 600,
                        fontFamily: "var(--font-mono)",
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="lg:col-span-7">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-2.5">Yil</TableHead>
                    <TableHead className="px-2.5 text-right">Jami</TableHead>
                    <TableHead className="px-2.5 text-right">Mehm.</TableHead>
                    <TableHead className="px-2.5 text-right">Hostel</TableHead>
                    <TableHead className="px-2.5 text-right">O'rin</TableHead>
                    <TableHead className="hidden px-2.5 sm:table-cell">4*–5* holati</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {YEARLY_COMPARISON.map((row) => (
                    <TableRow
                      key={row.year}
                      className={row.year.includes("2025") ? "bg-[var(--accent)]/40 font-semibold" : ""}
                    >
                      <TableCell className="px-2.5 whitespace-nowrap">
                        <span className="text-[var(--foreground)]">{row.year}</span>
                        <span className="block text-[10px] font-normal text-[var(--muted-foreground)]">
                          {row.statusLabel}
                        </span>
                      </TableCell>
                      <TableCell className="px-2.5 text-right font-mono tabular-nums">
                        {formatNumberUz(row.totalObjects)}
                      </TableCell>
                      <TableCell className="px-2.5 text-right font-mono tabular-nums">
                        {formatNumberUz(row.hotelsCount)}
                      </TableCell>
                      <TableCell className="px-2.5 text-right font-mono tabular-nums">
                        {formatNumberUz(row.hostelsCount)}
                      </TableCell>
                      <TableCell className="px-2.5 text-right font-mono whitespace-nowrap tabular-nums">
                        {formatNumberUz(row.bedsCount)}
                      </TableCell>
                      <TableCell className="hidden px-2.5 text-xs leading-snug text-[var(--muted-foreground)] sm:table-cell">
                        {row.fourFiveStarLabel}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* 3. District-by-District Horizontal Chart & Table */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm backdrop-blur-[2px] sm:flex-row sm:items-end">
          <div>
            <h3 className="font-display text-2xl font-bold text-[var(--foreground)]">
              12 ta shahar va tuman kesimidagi taqsimot
            </h3>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              Viloyat yig'indisi (396 obyekt, 45 mehmonxona, 40 hostel, 298 oilaviy uy, 7 581 o'rin) 2025-yil 1-sentabr rasmiy jadvaliga teng.
            </p>
          </div>
          <Tabs
            value={metric}
            onValueChange={(value) => setMetric(value as MetricKey)}
            className="shrink-0"
          >
            <TabsList aria-label="Hudud diagrammasi ko'rsatkichi">
              <TabsTrigger value="totalObjects">Jami (396)</TabsTrigger>
              <TabsTrigger value="hotelsCount">Mehmonxona (45)</TabsTrigger>
              <TabsTrigger value="hostelsCount">Hostel (40)</TabsTrigger>
              <TabsTrigger value="bedsCount">O'rinlar (7 581)</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Card className="mt-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{METRIC_LABELS[metric].title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[410px] w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={sortedDistricts}
                  layout="vertical"
                  margin={{ top: 6, right: 54, left: 10, bottom: 6 }}
                >
                  <defs>
                    <linearGradient id="ferganaBarGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={gradientColors.start} />
                      <stop offset="100%" stopColor={gradientColors.end} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: axisTextColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={110}
                    tick={{ fill: axisTextColor, fontSize: 12, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                  />
                  <Tooltip
                    cursor={{
                      fill: isDark ? "rgba(56,189,248,0.08)" : "rgba(15,76,129,0.06)",
                    }}
                    content={({ active, payload }) => {
                      if (!active || !payload || !payload.length) return null;
                      const item = payload[0].payload as DistrictStat;
                      return (
                        <div className="rounded-xl border border-[var(--border)] bg-[var(--popover)] p-3 text-xs text-[var(--popover-foreground)] shadow-lg backdrop-blur-md">
                          <p className="font-display text-sm font-semibold">{item.name}</p>
                          <div className="mt-1.5 space-y-1 tabular-nums">
                            <p>
                              Jami vositalar:{" "}
                              <span className="font-semibold text-[var(--primary)]">
                                {formatNumberUz(item.totalObjects)} ta
                              </span>
                            </p>
                            <p>
                              Mehmonxona / Hostel:{" "}
                              <span className="font-semibold">
                                {item.hotelsCount} / {item.hostelsCount}
                              </span>
                            </p>
                            <p>
                              Oilaviy uylar:{" "}
                              <span className="font-semibold">{item.guesthousesCount} ta</span>
                            </p>
                            <p>
                              O'rinlar soni:{" "}
                              <span className="font-semibold">{formatNumberUz(item.bedsCount)} ta</span>
                            </p>
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Bar
                    dataKey={metric}
                    fill="url(#ferganaBarGrad)"
                    radius={[0, 8, 8, 0]}
                    barSize={18}
                  >
                    <LabelList
                      dataKey={metric}
                      position="right"
                      formatter={(val: unknown) =>
                        typeof val === "number" ? formatNumberUz(val) : String(val ?? "")
                      }
                      style={{
                        fill: axisTextColor,
                        fontSize: 11,
                        fontWeight: 600,
                        fontFamily: "var(--font-mono)",
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="mt-6 overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">
              Hududlar bo'yicha yig'ma jadval (tuman kesimi namunaviy, yig'indi rasmiy)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Hudud nomi</TableHead>
                  <TableHead className="text-right">Jami obyekt</TableHead>
                  <TableHead className="text-right">Mehmonxona</TableHead>
                  <TableHead className="text-right">Hostel</TableHead>
                  <TableHead className="text-right">Oilaviy uy</TableHead>
                  <TableHead className="text-right">O'rinlar</TableHead>
                  <TableHead>Asosiy turizm yo'nalishi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {districts.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium text-[var(--foreground)] whitespace-nowrap">
                      {item.name}
                    </TableCell>
                    <TableCell className="text-right font-mono font-semibold tabular-nums text-[var(--primary)]">
                      {formatNumberUz(item.totalObjects)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums text-[var(--foreground)]">
                      {formatNumberUz(item.hotelsCount)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums text-[var(--foreground)]">
                      {formatNumberUz(item.hostelsCount)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums text-[var(--foreground)]">
                      {formatNumberUz(item.guesthousesCount)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums text-[var(--foreground)]">
                      {formatNumberUz(item.bedsCount)}
                    </TableCell>
                    <TableCell className="text-[var(--muted-foreground)]">
                      {item.tourismFocus}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Required verification & source note */}
        <p className="mt-4 inline-block rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs leading-relaxed text-[var(--muted-foreground)] backdrop-blur-[2px]">
          Izoh: Viloyat jami ko'rsatkichlari (396 obyekt, 45 mehmonxona, 40 hostel, 298 oilaviy uy, 7 581 o'rin) 2025-yil 1-sentabr rasmiy jadvalidan olingan; tumanlar kesimidagi bo'linish va 2026-yil prognozi o'quv tahlili uchun namunaviy.{" "}
          <span className="font-semibold text-[var(--foreground)]">
            Ma'lumotlar tekshirilishi kerak, manba: Farg'ona viloyati Turizm boshqarmasi
          </span>
          .
        </p>
      </div>

      {/* Original 2025 Source Documents Gallery Dialog */}
      <Dialog open={showSourceDocs} onOpenChange={setShowSourceDocs}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>2025-yil 1-sentabr birlamchi statistik jadvallar</DialogTitle>
            <DialogDescription>
              Respublika 14 hududi kesimidan Farg'ona viloyati (11-qator) ma'lumotlari ajratib olingan asl statistik jadvallar.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-6">
            {SOURCE_DOCUMENTS.map((doc) => (
              <figure
                key={doc.id}
                className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sand-surface)] p-3"
              >
                <p className="font-display text-sm font-semibold text-[var(--foreground)]">
                  {doc.title}
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                  {doc.caption}
                </p>
                <img
                  src={doc.imagePath}
                  alt={doc.title}
                  referrerPolicy="no-referrer"
                  className="mt-3 w-full rounded-lg border border-[var(--border)] object-contain"
                />
              </figure>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
