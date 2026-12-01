import { useState, useEffect } from "react";
import { ThemeToggle } from "../ui";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#areas", label: "Áreas" },
  { href: "#sobre-mi", label: "Sobre Mí" },
  { href: "#estudios", label: "Estudios" },
  { href: "#contacto", label: "Contacto" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-brand-navy/95 backdrop-blur-md shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-brand-navy font-serif font-bold text-lg transition-transform group-hover:scale-105">
            M
          </span>
          <span className="hidden sm:block text-lg font-serif font-semibold text-brand-navy dark:text-white tracking-wide">
            Manrique Abogado
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-navy/80 dark:text-white/70 hover:text-brand-gold dark:hover:text-brand-gold transition-colors tracking-wide uppercase"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
          aria-label="Menú"
        >
          <span className={`w-5 h-0.5 bg-brand-navy dark:bg-white transition-all ${mobileOpen ? "rotate-45 translate-y-[4px]" : ""}`} />
          <span className={`w-5 h-0.5 bg-brand-navy dark:bg-white transition-all ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-0.5 bg-brand-navy dark:bg-white transition-all ${mobileOpen ? "-rotate-45 -translate-y-[8px]" : ""}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-brand-navy border-t border-brand-navy/10 dark:border-white/10 px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-sm font-medium uppercase tracking-wide text-brand-navy/80 dark:text-white/70">
              {link.label}
            </a>
          ))}
          <div className="pt-2"><ThemeToggle /></div>
        </div>
      )}
    </nav>
  );
}
