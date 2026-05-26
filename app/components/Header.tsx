"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import BrandLockup from "./BrandLockup";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,padding] duration-300 ${
        scrolled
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
            priority
            className={`transition-[filter] duration-300 ${
              scrolled ? "" : "brightness-0 invert"
            }`}
            style={{ width: "auto", height: "44px" }}
          />
          <BrandLockup size="sm" dark={!scrolled} />
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-[0.95rem] font-semibold transition-colors duration-300 ${
                scrolled ? "text-ink hover:text-brand" : "text-white/90 hover:text-white"
              } after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-[2px] after:w-0 after:bg-brand after:transition-[width] after:duration-500 after:[transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)] hover:after:w-full`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white shadow-[0_14px_26px_-12px_rgba(0,120,183,0.65)] hover:bg-brand-dark hover:-translate-y-0.5 transition-all duration-300"
          >
            Get a Quote
          </a>
          <button
            type="button"
            aria-label="Menu"
            className={`lg:hidden p-2 transition-colors ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
