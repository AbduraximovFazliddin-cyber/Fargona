import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, Building2 } from "lucide-react";
import { SITE_ASSETS } from "@/src/data/hotels";
import { AggregateStats, formatNumberUz } from "@/src/utils/hotelFilters";
import { Button } from "@/src/components/ui/button";

interface HeroSectionProps {
  stats: AggregateStats;
}

export function HeroSection({ stats }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="bosh-sahifa"
      className="border-b border-[var(--border)] bg-[var(--sand-surface)]/70 pt-10 pb-14 sm:pt-14 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--primary)]">
                Farg'ona viloyati · Akademik tahlil va katalog
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[var(--foreground)] sm:text-5xl">
                Farg'ona viloyati mehmonxonalari
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                Hududiy joylashtirish vositalari tarmog'i, tumanlar kesimidagi
                asosiy statistik ko'rsatkichlar va barqaror ekoturizm
                talablarini o'zida jamlagan ilmiy-axborot portali.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <a href="#katalog">
                    <span>Katalogni ko'rish</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#statistika">Hududiy statistika</a>
                </Button>
              </div>
            </div>

            <p className="mt-8 text-xs text-[var(--muted-foreground)]">
              Eslatma: Portal o'quv-tahliliy maqsadda tuzilgan bo'lib, tumanlar
              va obyektlar bo'yicha keltirilgan raqamlar namunaviy xarakterga ega.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sand-deep)] shadow-sm sm:h-80 lg:h-full lg:min-h-[360px]">
              {!imgError ? (
                <img
                  src={SITE_ASSETS.heroImage}
                  alt="Farg'ona vodiysidagi milliy me'moriy uslubdagi mehmonxona hovlisi"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#14532d]/15 via-[var(--sand-surface)] to-[var(--sand-deep)] p-6 text-center">
                  <Building2 className="h-10 w-10 text-[var(--primary)]" aria-hidden="true" />
                  <p className="font-serif text-lg font-medium text-[var(--foreground)]">
                    Farg'ona vodiysi mehmondo'stlik me'morchiligi
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5">
                <p className="text-xs font-medium text-white/95">
                  Farg'ona vodiysi · An'anaviy ayvon va zamonaviy mehmondo'stlik uyg'unligi
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3 statistical cards in a balanced full-width row below the hero split */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
            <p className="text-xs font-medium text-[var(--muted-foreground)]">
              Jami mehmonxonalar (namunaviy)
            </p>
            <p className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--primary)] tabular-nums sm:text-4xl">
              {formatNumberUz(stats.totalHotels)}
            </p>
            <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">
              12 ta shahar va tuman kesimidagi umumiy yig'indi
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
            <p className="text-xs font-medium text-[var(--muted-foreground)]">
              Jami o'rinlar (namunaviy)
            </p>
            <p className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] tabular-nums sm:text-4xl">
              {formatNumberUz(stats.totalBeds)}
            </p>
            <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">
              Barcha joylashtirish vositalaridagi umumiy sig'im
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
            <p className="text-xs font-medium text-[var(--muted-foreground)]">
              Eko-obyektlar (namunaviy)
            </p>
            <p className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--primary)] tabular-nums sm:text-4xl">
              {formatNumberUz(stats.totalEcoObjects)}
            </p>
            <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">
              Ekologik tamoyillarga mos mehmonxona va mehmon uylari
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
