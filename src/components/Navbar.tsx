import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: "#umumiy", label: "Umumiy" },
  { href: "#statistika", label: "Statistika" },
  { href: "#katalog", label: "Katalog" },
  { href: "#eko-mehmonxonalar", label: "Eko-talablar" },
  { href: "#xarita", label: "Xarita" },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const overHero = !isScrolled && !mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full transition-colors duration-200 ${
        overHero
          ? "border-b border-white/15 bg-slate-950/25 text-white backdrop-blur-md"
          : "border-b border-[var(--border)] bg-[var(--background)]/95 text-[var(--foreground)] backdrop-blur-md shadow-xs"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#bosh-sahifa"
          className="font-display text-base font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-md"
        >
          FARG'ONA
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className={`hidden md:flex items-center gap-7 text-sm font-medium ${
            overHero ? "text-white/85" : "text-[var(--muted-foreground)]"
          }`}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-sm ${
                overHero ? "hover:text-white" : "hover:text-[var(--primary)]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle primary control (+ mobile menu trigger) */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onToggleTheme}
            aria-label={isDark ? "Yorug' rejimga o'tish" : "Qorong'i rejimga o'tish"}
            className={`h-9 px-3.5 text-xs font-medium ${
              overHero
                ? "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                : ""
            }`}
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>Yorug' rejim</span>
              </>
            ) : (
              <>
                <Moon
                  className={`h-4 w-4 ${overHero ? "text-sky-200" : "text-[var(--primary)]"}`}
                  aria-hidden="true"
                />
                <span>Tungi rejim</span>
              </>
            )}
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Menyuni yopish" : "Menyuni ochish"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] cursor-pointer ${
              overHero
                ? "border-white/30 bg-white/10 text-white"
                : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobil navigatsiya"
          className="border-t border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
