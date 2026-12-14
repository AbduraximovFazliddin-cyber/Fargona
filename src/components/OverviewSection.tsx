import { useState } from "react";
import { Building2 } from "lucide-react";
import { OVERVIEW_CONTENT, SITE_ASSETS } from "@/src/data/hotels";

export function OverviewSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="umumiy" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[var(--primary)]">
              01. Umumiy ma'lumot
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              {OVERVIEW_CONTENT.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-[var(--muted-foreground)]">
              {OVERVIEW_CONTENT.subtitle}
            </p>

            <div className="mt-6 space-y-5 max-w-prose">
              {OVERVIEW_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "text-base leading-relaxed text-[var(--foreground)]/90 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[var(--primary)]"
                      : "text-base leading-relaxed text-[var(--muted-foreground)]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sand-surface)] shadow-sm">
                {!imgError ? (
                  <img
                    src={SITE_ASSETS.heritageImage}
                    alt="Qo'qon va Marg'ilon uslubidagi milliy me'moriy mehmonxona hovlisi"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[var(--sand-surface)] p-6 text-center">
                    <Building2 className="h-8 w-8 text-[var(--primary)]" aria-hidden="true" />
                    <span className="text-sm text-[var(--muted-foreground)]">
                      Farg'ona viloyati me'moriy mehmonxonasi
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs italic text-[var(--muted-foreground)]">
                1-rasm. Farg'ona viloyati tarixiy shaharlaridagi zamonaviy va milliy me'moriy uslub uyg'unligi.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
