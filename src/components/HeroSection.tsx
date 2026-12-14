import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { AggregateStats, formatNumberUz } from "@/src/utils/hotelFilters";

interface HeroSectionProps {
  stats: AggregateStats;
  isRevealed?: boolean;
}

const FERGANA_MONUMENT_IMAGE = "/assets/aistudio/IMG_9786_c0b3be76.jpeg";

export function HeroSection({ stats, isRevealed = true }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="bosh-sahifa"
      className="relative flex min-h-[820px] flex-col justify-between overflow-hidden bg-slate-950 text-white pt-24 pb-10 sm:min-h-[880px] sm:pt-28 sm:pb-12"
    >
      {/* Full-bleed atmospheric Fergana Monument backdrop */}
      {!imgError ? (
        <motion.img
          src={FERGANA_MONUMENT_IMAGE}
          alt="Farg'ona shahridagi Ahmad al-Farg'oniy haykali va me'moriy ustunlar"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          initial={{ scale: 1.06, opacity: 0.5 }}
          animate={
            isRevealed
              ? { scale: 1, opacity: 1 }
              : { scale: 1.06, opacity: 0.5 }
          }
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_72%] scale-[1.68] origin-bottom md:scale-100 brightness-95"
        />
      ) : (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-950" />
      )}

      {/* Atmospheric twilight & contrast scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/50 via-sky-950/15 to-slate-950/85"
      />

      {/* Giant Background Display Wordmark (inspired by modern travel hero) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.62, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full flex-col items-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-sky-200/95">
            O'zbekiston · Turizm va mehmondo'stlik tahlili
          </p>

          <div
            aria-hidden="true"
            className="mt-2 select-none font-display text-[clamp(3.25rem,11vw,8.5rem)] font-extrabold leading-[0.9] tracking-[0.06em] uppercase text-white/95 drop-shadow-[0_10px_30px_rgba(2,6,23,0.45)]"
          >
            FARG'ONA
          </div>

          <h1 className="mt-4 max-w-3xl font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            Farg'ona viloyati mehmonxonalari
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-100/90 sm:text-base">
            Hududiy joylashtirish vositalari tarmog'i, tumanlar kesimidagi
            statistik ko'rsatkichlar va barqaror ekoturizm talablari portali.
          </p>

          {/* Centered outline pill CTA inspired by reference */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#katalog"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/80 bg-slate-950/35 px-7 text-xs font-semibold tracking-[0.12em] uppercase text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              <span>Katalogni ko'rish</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#statistika"
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-xs font-medium tracking-[0.08em] uppercase text-white/95 backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              Hududiy statistika
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hero Row: Left vertical scroll cue + 3 translucent KPI cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          {/* Vertical scroll cue like reference bottom-left */}
          <a
            href="#umumiy"
            aria-label="Pastga, umumiy ma'lumotga o'tish"
            className="hidden lg:inline-flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-white/80 transition-colors hover:text-white shrink-0"
          >
            <span style={{ writingMode: "vertical-rl" }} className="rotate-180">
              Batafsil
            </span>
            <span className="h-10 w-px bg-white/50" />
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* 3 Statistical KPI Cards */}
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/20 bg-slate-950/60 p-5 backdrop-blur-md">
              <p className="text-xs font-medium text-sky-200/90">
                Jami joylashtirish vositalari (2025)
              </p>
              <p className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white tabular-nums">
                {formatNumberUz(stats.totalObjects)}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                45 mehmonxona · 40 hostel · 298 oilaviy uy
              </p>
            </div>

            <div className="rounded-xl border border-white/20 bg-slate-950/60 p-5 backdrop-blur-md">
              <p className="text-xs font-medium text-sky-200/90">
                Umumiy sig'im (2025-yil 1-sen)
              </p>
              <p className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white tabular-nums">
                {formatNumberUz(stats.totalBeds)}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                3 351 ta xona · 11 sanatoriy va 2 boshqa
              </p>
            </div>

            <div className="rounded-xl border border-white/20 bg-slate-950/60 p-5 backdrop-blur-md">
              <p className="text-xs font-medium text-emerald-300">
                Yulduzli toifa va Booking.com
              </p>
              <p className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white tabular-nums">
                5 ta 3* · 4 ta 2*
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Rasmiy 4*–5*: 0 ta · Booking.com: 1 ta 4* (Asia), 0 ta 5*
              </p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-[11px] text-slate-200/80 lg:text-right">
          Manba: 2025-yil 1-sentabr rasmiy statistik jadvali (14 hudud tahlili); tumanlar kesimi va 2026-yil prognozi o'quv tahlili uchun namunaviy.
        </p>
      </motion.div>
    </section>
  );
}
