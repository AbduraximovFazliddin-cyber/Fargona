import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DistrictStat } from "@/src/data/hotels";
import { formatNumberUz } from "@/src/utils/hotelFilters";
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

interface DistrictStatsSectionProps {
  districts: DistrictStat[];
  isDark: boolean;
}

type MetricKey = "hotelsCount" | "bedsCount";

export function DistrictStatsSection({ districts, isDark }: DistrictStatsSectionProps) {
  const [metric, setMetric] = useState<MetricKey>("hotelsCount");

  const barColor = metric === "hotelsCount"
    ? isDark ? "#4aa86e" : "#14532d"
    : isDark ? "#c8a97e" : "#8c6d46";

  const axisTextColor = isDark ? "#b4b0a5" : "#5c574d";
  const gridStroke = isDark ? "#26392e" : "#e5dccb";

  return (
    <section
      id="statistika"
      className="border-y border-[var(--border)] bg-[var(--sand-surface)]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[var(--primary)]">
              02. Hududiy tahlil
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Hududlar bo'yicha statistika
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--muted-foreground)] sm:text-base">
              Farg'ona viloyatining 12 ta shahar va tumani kesimida joylashtirish
              vositalari hamda o'rinlar sonining namunaviy taqsimoti.
            </p>
          </div>

          <Tabs
            value={metric}
            onValueChange={(value) => setMetric(value as MetricKey)}
            className="shrink-0"
          >
            <TabsList aria-label="Grafik ko'rsatkichi">
              <TabsTrigger value="hotelsCount">Mehmonxonalar soni</TabsTrigger>
              <TabsTrigger value="bedsCount">O'rinlar soni</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Bar Chart Card */}
        <Card className="mt-8">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">
              {metric === "hotelsCount"
                ? "Shahar va tumanlar kesimida mehmonxonalar soni (namunaviy)"
                : "Shahar va tumanlar kesimida jami o'rinlar soni (namunaviy)"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[340px] w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={districts}
                  margin={{ top: 12, right: 16, left: 0, bottom: 38 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                  <XAxis
                    dataKey="shortName"
                    tick={{ fill: axisTextColor, fontSize: 12 }}
                    axisLine={{ stroke: gridStroke }}
                    tickLine={false}
                    angle={-25}
                    textAnchor="end"
                    interval={0}
                  />
                  <YAxis
                    tick={{ fill: axisTextColor, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: isDark ? "rgba(255,255,255,0.05)" : "rgba(20,83,45,0.06)" }}
                    content={({ active, payload }) => {
                      if (!active || !payload || !payload.length) return null;
                      const item = payload[0].payload as DistrictStat;
                      return (
                        <div className="rounded-xl border border-[var(--border)] bg-[var(--popover)] p-3 text-xs text-[var(--popover-foreground)] shadow-lg">
                          <p className="font-serif text-sm font-semibold">{item.name}</p>
                          <div className="mt-1.5 space-y-1 tabular-nums">
                            <p>
                              Mehmonxonalar:{" "}
                              <span className="font-semibold text-[var(--primary)]">
                                {formatNumberUz(item.hotelsCount)} ta
                              </span>{" "}
                              (namunaviy)
                            </p>
                            <p>
                              O'rinlar soni:{" "}
                              <span className="font-semibold">
                                {formatNumberUz(item.bedsCount)} ta
                              </span>{" "}
                              (namunaviy)
                            </p>
                            <p>
                              Eko-obyektlar:{" "}
                              <span className="font-semibold">
                                {formatNumberUz(item.ecoCount)} ta
                              </span>
                            </p>
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Bar
                    dataKey={metric}
                    fill={barColor}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={44}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="mt-6 overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">
              Hududiy ko'rsatkichlar jadvali (namunaviy)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Hudud nomi</TableHead>
                  <TableHead className="text-right">Mehmonxonalar soni</TableHead>
                  <TableHead className="text-right">O'rinlar soni</TableHead>
                  <TableHead className="text-right">Eko-obyektlar</TableHead>
                  <TableHead>Asosiy turizm yo'nalishi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {districts.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium text-[var(--foreground)] whitespace-nowrap">
                      {item.name}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums text-[var(--foreground)]">
                      {formatNumberUz(item.hotelsCount)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums text-[var(--foreground)]">
                      {formatNumberUz(item.bedsCount)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums text-[var(--primary)]">
                      {formatNumberUz(item.ecoCount)}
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
        <p className="mt-4 text-xs leading-relaxed text-[var(--muted-foreground)]">
          Izoh: Jadval va grafikdagi barcha raqamlar hozircha namunaviy hisoblanadi.{" "}
          <span className="font-medium text-[var(--foreground)]">
            Ma'lumotlar tekshirilishi kerak, manba: Farg'ona viloyati Turizm boshqarmasi
          </span>
          .
        </p>
      </div>
    </section>
  );
}
