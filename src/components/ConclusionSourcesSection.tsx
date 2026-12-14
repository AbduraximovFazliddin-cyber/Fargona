import { BookOpen, ExternalLink, GraduationCap } from "lucide-react";
import { AUTHOR_INFO, REFERENCE_SOURCES } from "@/src/data/hotels";
import { Card, CardContent } from "@/src/components/ui/card";

export function ConclusionSourcesSection() {
  return (
    <section
      id="xulosa"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Academic Conclusion & Author */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm backdrop-blur-[2px]">
              <p className="text-xs font-medium text-[var(--primary)]">
                06. Yakuniy tahlil va mualliflik
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Xulosa va manbalar
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[var(--foreground)]/90">
                2025-yil 1-sentabr holatiga ko'ra Farg'ona viloyatida 396 ta
                joylashtirish vositasi (45 ta mehmonxona, 298 ta oilaviy mehmon uyi,
                40 ta hostel, 11 ta sanatoriy va 2 ta boshqa obyekt) mavjud bo'lib,
                shundan 5 tasi 3 yulduzli va 4 tasi 2 yulduzlidir; rasmiy 4*–5* hamda
                Green Key / Halol sertifikatli mehmonxonalar segmenti esa endi
                shakllanmoqda. Vazirlar Mahkamasining 312-son qarori asosida xalqaro
                yashil sertifikatlarning 50 foizini kompensatsiya qilish mexanizmidan
                foydalanib, Farg'ona, Qo'qon, Marg'ilon va Quvasoy mehmonxonalarida
                ekologik va Halol standartlarini joriy etish istiqbolli vazifadir.
              </p>
            </div>

            <Card className="mt-7">
              <CardContent className="p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--secondary)] text-[var(--primary)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[var(--muted-foreground)]">
                      {AUTHOR_INFO.projectType}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[var(--foreground)]">
                      {AUTHOR_INFO.fullAttribution}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                      {AUTHOR_INFO.institution} · {AUTHOR_INFO.direction} yo'nalishi
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sources list */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm backdrop-blur-[2px]">
              <div className="flex items-center gap-2 border-b border-[var(--border)] pb-4">
                <BookOpen className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[var(--foreground)]">
                  Foydalanilgan manbalar ro'yxati
                </h3>
              </div>

              <ul className="divide-y divide-[var(--border)]">
                {REFERENCE_SOURCES.map((source) => (
                  <li key={source.id} className="py-4 first:pt-4 last:pb-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)] hover:underline underline-offset-4"
                        >
                          <span>{source.title}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)]">
                          {source.note}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
