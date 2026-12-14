import { AUTHOR_INFO } from "@/src/data/hotels";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)] py-10 backdrop-blur-[2px]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-semibold text-[var(--foreground)]">
              Farg'ona viloyati mehmonxonalari
            </p>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              {AUTHOR_INFO.fullAttribution} · {AUTHOR_INFO.projectType}
            </p>
          </div>

          <nav
            aria-label="Quyi sahifa havolalari"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--muted-foreground)]"
          >
            <a href="#umumiy" className="hover:text-[var(--primary)] transition-colors">
              Umumiy ma'lumot
            </a>
            <a href="#statistika" className="hover:text-[var(--primary)] transition-colors">
              Statistika
            </a>
            <a href="#katalog" className="hover:text-[var(--primary)] transition-colors">
              Katalog
            </a>
            <a href="#eko-mehmonxonalar" className="hover:text-[var(--primary)] transition-colors">
              Eko-mehmonxonalar
            </a>
            <a href="#xarita" className="hover:text-[var(--primary)] transition-colors">
              Xarita
            </a>
          </nav>
        </div>

        <div className="mt-6 border-t border-[var(--border)] pt-6 flex flex-col justify-between gap-2 text-xs text-[var(--muted-foreground)] sm:flex-row">
          <p>
            © 2026 Farg'ona Turizm axborot portali. Barcha raqamlar va obyekt
            yozuvlari o'quv loyihasi uchun namunaviy sifatida keltirilgan.
          </p>
          <p>O'zbekiston · Farg'ona viloyati</p>
        </div>
      </div>
    </footer>
  );
}
