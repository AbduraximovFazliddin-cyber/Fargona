import { useState } from "react";
import { Leaf, Trees } from "lucide-react";
import {
  ECO_POTENTIAL_ZONES,
  ECO_REQUIREMENTS,
  SITE_ASSETS,
} from "@/src/data/hotels";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import { Card, CardContent } from "@/src/components/ui/card";

export function EcoHotelsSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="eko-mehmonxonalar"
      className="border-y border-[var(--border)] bg-[var(--sand-surface)]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[var(--primary)]">
              04. Barqaror mehmondo'stlik
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Eko-mehmonxonalar va ekologik talablar
            </h2>

            <div className="mt-6 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[var(--foreground)]">
                Eko-mehmonxona nima?
              </h3>
              <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
                Eko-mehmonxona — bu loyihalash, qurilish va kundalik xizmat
                ko'rsatish jarayonlarida atrof-muhitga salbiy ta'sirni
                minimallashtiradigan, energiya va suv resurslaridan tejamkor
                foydalanadigan hamda mahalliy hamjamiyat va tabiatni muhofaza
                qilishga hissa qo'shadigan joylashtirish vositasidir. Bunday
                obyektlar nafaqat tabiatni asraydi, balki sayyohlarga ekologik
                jihatdan sog'lom yashash muhitini ham taqdim etadi.
              </p>
            </div>

            {/* Fergana eco-tourism zones */}
            <div className="mt-8 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[var(--foreground)]">
                Farg'onadagi ekoturizm imkoniyatlari
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ECO_POTENTIAL_ZONES.map((zone) => (
                  <Card key={zone.id}>
                    <CardContent className="p-5">
                      <p className="font-mono text-lg font-semibold text-[var(--primary)] tabular-nums">
                        {zone.area}
                      </p>
                      <h4 className="mt-1.5 font-serif text-base font-semibold text-[var(--foreground)]">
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
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm">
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
              <figcaption className="mt-2.5 text-xs italic text-[var(--muted-foreground)]">
                2-rasm. Qayta tiklanuvchi energiya va tabiiy mahalliy materiallarga asoslangan tog'oldi eko-mehmonxona konsepsiyasi.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 8 Eco-Hotel Requirements Accordion */}
        <div className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-2 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--foreground)]">
                Eko-mehmonxonalar uchun asosiy talablar ro'yxati
              </h3>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                Barqaror mehmondo'stlik amaliyotini baholovchi 8 ta asosiy mezon
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)]">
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
                    <span className="font-serif text-base font-semibold text-[var(--foreground)] sm:text-lg">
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
