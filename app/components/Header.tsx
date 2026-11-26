"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import BrandLockup from "./BrandLockup";
import { useLanguage } from "../context/LanguageContext";
import type { Locale } from "../i18n/translations";

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > 40;
const getScrolledServer = () => false;

export default function Header() {
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolled,
    getScrolledServer,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, toggle, t } = useLanguage();

  // The bar needs a solid background whenever the mobile menu is open,
  // even at the top of the page where it is normally transparent
  const solid = scrolled || menuOpen;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const navLinks = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.about,    href: "#about"    },
    { label: t.nav.process,  href: "#process"  },
    { label: t.nav.contact,  href: "#contact"  },
    { label: t.nav.faq,      href: "#faq"      },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,padding] duration-300 ${
        solid
          ? "bg-paper/90 backdrop-blur-md shadow-[0_6px_24px_-16px_rgba(36,31,26,0.4)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-[1180px] px-7 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/blueline_logo_transparent.png"
            alt="BlueLine"
            width={180}
            height={54}
            preload
            className={`transition-[filter] duration-300 ${
              solid ? "" : "brightness-0 invert"
            }`}
            style={{ width: "auto", height: "44px" }}
          />
          <span className="hidden sm:inline-flex">
            <BrandLockup size="sm" dark={!solid} />
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-[0.95rem] font-semibold transition-colors duration-300 ${
                solid ? "text-ink hover:text-brand" : "text-white/90 hover:text-white"
              } after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-[2px] after:w-0 after:bg-brand after:transition-[width] after:duration-500 after:[transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)] hover:after:w-full`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <LangToggle locale={locale} onToggle={toggle} solid={solid} />

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white shadow-[0_14px_26px_-12px_rgba(0,120,183,0.65)] hover:bg-brand-dark hover:-translate-y-0.5 transition-all duration-300"
          >
            {t.nav.quote}
          </a>
          <button
            type="button"
            aria-label={t.nav.menuLabel}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className={`lg:hidden p-2 transition-colors ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="lg:hidden mx-auto max-w-[1180px] px-7 pt-4 pb-6"
        >
          <ul className="flex flex-col border-t border-line pt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-[1.05rem] font-semibold text-ink transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white shadow-[0_14px_26px_-12px_rgba(0,120,183,0.65)] transition-all duration-300 hover:bg-brand-dark"
          >
            {t.nav.quote}
          </a>
        </nav>
      )}
    </header>
  );
}

function LangToggle({
  locale,
  onToggle,
  solid,
}: {
  locale: Locale;
  onToggle: () => void;
  solid: boolean;
}) {
  return (
    <button
      onClick={onToggle}
      aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
      className={`flex items-center rounded-full border text-[0.75rem] font-extrabold tracking-wider overflow-hidden transition-colors duration-300 ${
        solid ? "border-line" : "border-white/35"
      }`}
    >
      {(["en", "ar"] as Locale[]).map((lang) => (
        <span
          key={lang}
          className={`px-2.5 py-1.5 transition-colors duration-200 select-none ${
            locale === lang
              ? "bg-brand text-white"
              : solid
              ? "text-ink/60 hover:text-ink"
              : "text-white/55 hover:text-white/90"
          }`}
        >
          {lang.toUpperCase()}
        </span>
      ))}
    </button>
  );
}
