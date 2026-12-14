import { useState } from "react";
import { Award, CheckCircle2, Gauge, Globe2, Leaf, Trees } from "lucide-react";
import {
  ECO_CERT_STATUS_SUMMARY,
  ECO_HALAL_CERT_ROADMAP,
  ECO_MEASUREMENT_KPIS,
  ECO_POTENTIAL_ZONES,
  ECO_REQUIREMENTS,
  GLOBAL_VS_LOCAL_ECO,
  SITE_ASSETS,
} from "@/src/data/hotels";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

export function EcoHotelsSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="eko-mehmonxonalar"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm backdrop-blur-[2px]">
              <p className="text-xs font-semibold tracking-wide text-[var(--primary)]">
                04. Eko-mehmonxona, Halol va Sertifikatlash
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Eko va Halol mehmonxonalar: holat, tartib va o'lchov mezonlari
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[var(--foreground)]/90">
                <strong>Farg'onadagi joriy holat:</strong> Hozirgi kunda Farg'ona
                viloyatida rasmiy xalqaro ekologik sertifikatga (<em>Green Key</em>,{" "}
                <em>EarthCheck</em>, <em>LEED</em>) ega mehmonxonalar{" "}
                <strong>{ECO_CERT_STATUS_SUMMARY.ferganaEcoCertifiedCount} ta</strong>{" "}
                (O'zbekistonda hozircha asosan Toshkentdagi yirik brendlarda mavjud) va
                rasmiy <strong>Halol sertifikatiga (O'z DSt 3286)</strong> ega to'liq
                sertifikatlangan mehmonxonalar{" "}
                <strong>{ECO_CERT_STATUS_SUMMARY.ferganaHalalCertifiedCount} ta</strong>dir.
                Biroq viloyatda taxminan{" "}
                <strong>{ECO_CERT_STATUS_SUMMARY.ferganaEcoPracticeCount} ta</strong>{" "}
                yashil tamoyillarga tayanuvchi eko-uy/dam olish maskani hamda{" "}
                <strong>{ECO_CERT_STATUS_SUMMARY.ferganaMuslimFriendlyCount} ta</strong>{" "}
                <em>Muslim-friendly</em> sharoitli mehmonxona faoliyat yuritmoqda.
              </p>

              <div className="mt-5 border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--foreground)]/90">
                <p className="flex items-center gap-2 font-semibold text-[var(--eco-accent)]">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Davlat tomonidan 50% kompensatsiya imtiyozi</span>
                </p>
                <p className="mt-1.5 text-[var(--muted-foreground)]">
                  {ECO_CERT_STATUS_SUMMARY.stateSubsidyRule}
                </p>
              </div>
            </div>

            {/* Fergana eco-tourism zones */}
            <div className="space-y-4">
              <div className="inline-block rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2 backdrop-blur-[2px]">
                <h3 className="font-display text-xl font-semibold text-[var(--foreground)]">
                  Farg'onadagi ekoturizm imkoniyatlari
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ECO_POTENTIAL_ZONES.map((zone) => (
                  <Card key={zone.id}>
                    <CardContent className="p-5">
                      <p className="font-mono text-lg font-semibold text-[var(--primary)] tabular-nums">
                        {zone.area}
                      </p>
                      <h4 className="mt-1.5 font-display text-base font-semibold text-[var(--foreground)]">
                        {zone.name}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
                        {zone.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure>
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm backdrop-blur-[2px]">
                {!imgError ? (
                  <img
                    src={SITE_ASSETS.ecoLodgeImage}
                    alt="Farg'ona tog'oldi hududidagi quyosh panelli va tabiiy toshli eko-mehmonxona"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[var(--sand-deep)] p-6 text-center">
                    <Trees className="h-9 w-9 text-[var(--primary)]" aria-hidden="true" />
                    <span className="text-sm text-[var(--muted-foreground)]">
                      Farg'ona tog'oldi eko-mehmonxona modeli
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 inline-block rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs italic text-[var(--muted-foreground)] backdrop-blur-[2px]">
                2-rasm. Qayta tiklanuvchi energiya va tabiiy mahalliy materiallarga asoslangan tog'oldi eko-mehmonxona konsepsiyasi.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Interactive Tabs: How to Get Certificates / Abroad vs Local / How Measured */}
        <Card className="mt-10">
          <CardHeader className="pb-3">
            <CardTitle className="text-xl sm:text-2xl">
              Sertifikat olish tartibi, xalqaro taqqoslama va o'lchov ko'rsatkichlari
            </CardTitle>
            <p className="text-xs text-[var(--muted-foreground)] sm:text-sm">
              Eko va Halol sertifikati bo'lmaganda nima qilish kerak, chet elda qanday va samaradorlik qanday o'lchanadi?
            </p>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="roadmap" className="w-full">
              <TabsList className="mb-5 flex w-full flex-wrap justify-start gap-1">
                <TabsTrigger value="roadmap">
                  <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Sertifikat olish (5 bosqich)
                </TabsTrigger>
                <TabsTrigger value="comparison">
                  <Globe2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Chet elda vs Bizda
                </TabsTrigger>
                <TabsTrigger value="kpis">
                  <Gauge className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Qanday o'lchanadi? (KPI)
                </TabsTrigger>
              </TabsList>

              {/* Tab 1: 5-step roadmap to obtain Eco & Halal certs */}
              <TabsContent value="roadmap">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
                  {ECO_HALAL_CERT_ROADMAP.map((item) => (
                    <div
                      key={item.step}
                      className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--sand-surface)] p-4"
                    >
                      <span className="font-mono text-xs font-bold text-[var(--primary)]">
                        {item.step}-BOSQICH
                      </span>
                      <h4 className="mt-1.5 font-display text-sm font-semibold text-[var(--foreground)]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Tab 2: Abroad vs Uzbekistan/Fergana */}
              <TabsContent value="comparison">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Yo'nalish</TableHead>
                      <TableHead>Chet el tajribasi (Yevropa, Turkiya, Osiyo)</TableHead>
                      <TableHead>O'zbekiston va Farg'ona holati</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {GLOBAL_VS_LOCAL_ECO.map((row) => (
                      <TableRow key={row.dimension}>
                        <TableCell className="font-semibold text-[var(--foreground)]">
                          {row.dimension}
                        </TableCell>
                        <TableCell className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                          {row.abroad}
                        </TableCell>
                        <TableCell className="text-xs leading-relaxed text-[var(--foreground)]/90">
                          {row.uzbekistanFergana}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              {/* Tab 3: How Eco-metrics are measured (KPIs) */}
              <TabsContent value="kpis">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Ko'rsatkich</TableHead>
                      <TableHead>O'lchov birligi</TableHead>
                      <TableHead>Xalqaro me'yor (Target)</TableHead>
                      <TableHead>Qanday hisoblanadi va o'lchanadi?</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ECO_MEASUREMENT_KPIS.map((kpi) => (
                      <TableRow key={kpi.metric}>
                        <TableCell className="font-semibold text-[var(--foreground)]">
                          {kpi.metric}
                        </TableCell>
                        <TableCell className="font-mono text-xs text-[var(--primary)]">
                          {kpi.unit}
                        </TableCell>
                        <TableCell className="font-mono text-xs font-semibold text-[var(--eco-accent)]">
                          {kpi.targetBenchmark}
                        </TableCell>
                        <TableCell className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                          {kpi.howMeasured}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* 8 Eco-Hotel Requirements Accordion */}
        <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm backdrop-blur-[2px] sm:p-8">
          <div className="flex flex-col gap-2 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[var(--foreground)]">
                Eko-mehmonxonalar uchun asosiy talablar ro'yxati
              </h3>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                Green Key, EarthCheck va O'z DSt standartlari bo'yicha 8 ta asosiy mezon
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--eco-accent)]">
              <Leaf className="h-4 w-4" aria-hidden="true" />
              <span>8 ta standart yo'nalishi</span>
            </span>
          </div>

          <Accordion type="multiple" defaultValue={["energy", "certifications"]} className="mt-2">
            {ECO_REQUIREMENTS.map((req) => (
              <AccordionItem key={req.id} value={req.id}>
                <AccordionTrigger>
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[var(--primary)] tabular-nums">
                      {req.number}.
                    </span>
                    <span className="font-display text-base font-semibold text-[var(--foreground)] sm:text-lg">
                      {req.title}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm leading-relaxed text-[var(--foreground)]/90">
                    {req.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {req.criteria.map((criterion, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[var(--muted-foreground)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                        <span>{criterion}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
