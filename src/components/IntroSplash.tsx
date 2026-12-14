import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface IntroSplashProps {
  onRevealStart: () => void;
}

const INTRO_LETTERS = ["F", "E", "R", "G", "A", "N", "A"];
const INTRO_HOLD_MS = 1550;

export function IntroSplash({ onRevealStart }: IntroSplashProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const dismiss = useCallback(() => {
    setVisible((prev) => {
      if (!prev) return false;
      onRevealStart();
      return false;
    });
  }, [onRevealStart]);

  useEffect(() => {
    if (!visible) {
      onRevealStart();
      return;
    }

    const timer = window.setTimeout(() => {
      dismiss();
    }, INTRO_HOLD_MS);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, dismiss, onRevealStart]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="fergana-intro-curtain"
          data-testid="fergana-intro-splash"
          aria-label="Farg'ona portali kirish animatsiyasi"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            pointerEvents: "none",
            transition: {
              duration: 0.72,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#060d18] px-6 text-white select-none"
        >
          {/* Atmospheric twilight sky glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(56,189,248,0.16),rgba(11,63,110,0.08)_42%,rgba(6,13,24,0.98)_74%)]"
          />

          {/* Subtle horizon grid accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-sky-950/25 to-transparent"
          />

          <div className="relative z-10 flex max-w-5xl flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium tracking-[0.26em] uppercase text-sky-200/90 sm:text-sm"
            >
              O'zbekiston · Turizm va mehmondo'stlik
            </motion.p>

            {/* Letter-by-letter sculptural FERGANA wordmark */}
            <div
              aria-label="FERGANA"
              className="mt-4 flex items-center justify-center overflow-hidden py-2 font-display text-[clamp(3.15rem,13vw,9.25rem)] font-extrabold leading-[0.9] tracking-[0.08em] text-white"
            >
              {INTRO_LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ opacity: 0, y: 48, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.56,
                    delay: 0.14 + idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block drop-shadow-[0_12px_36px_rgba(56,189,248,0.24)]"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Expanding hairline divider */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 h-px w-48 origin-center bg-gradient-to-r from-transparent via-sky-300/75 to-transparent sm:w-72"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.64, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-sm font-medium tracking-[0.06em] text-slate-200/95 sm:text-base"
            >
              Farg'ona viloyati mehmonxonalari · 2025
            </motion.p>
          </div>

          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.3, delay: 0.35 }}
            aria-label="Kirish animatsiyasini o'tkazib yuborish"
            className="absolute bottom-7 right-6 z-10 inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white/85 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0 sm:bottom-8 sm:right-8"
          >
            O'tkazib yuborish
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
