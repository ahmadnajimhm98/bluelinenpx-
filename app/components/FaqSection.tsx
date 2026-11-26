"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

export default function FaqSection() {
  const { t } = useLanguage();
  const [openSet, setOpenSet] = useState<Set<number>>(new Set());

  function toggle(i: number) {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });
  }

  return (
    <section
      id="faq"
      className="relative bg-cream py-[110px]"
    >
      {/* ─── header ─── */}
      <div className="mx-auto max-w-[760px] px-7 text-center mb-14">
        <Reveal>
          <p className="mb-3 text-[0.72rem] font-extrabold uppercase tracking-[0.28em] text-brand">
            {t.faq.eyebrow}
          </p>
          <h2 className="mb-4 text-[clamp(2rem,5vw,3rem)] text-ink leading-tight">
            {t.faq.heading}
          </h2>
          <p className="text-[1.05rem] text-ink-soft">{t.faq.sub}</p>
        </Reveal>
      </div>

      {/* ─── accordion ─── */}
      <div className="mx-auto max-w-[760px] px-7 flex flex-col gap-3">
        {t.faq.items.map((item, i) => {
          const isOpen = openSet.has(i);
          return (
            <Reveal key={i}>
              <div className="rounded-2xl border border-line bg-paper shadow-[0_2px_12px_-6px_rgba(36,31,26,0.08)] overflow-hidden">
                <button
                  id={`faq-btn-${i}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"
                >
                  <span className="text-[1rem] font-semibold text-ink leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`faq-chevron h-5 w-5 shrink-0 text-brand ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>

                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={`faq-content ${isOpen ? "open" : ""}`}
                >
                  <div className="faq-inner">
                    <div className="px-6 pb-5 text-[0.97rem] leading-relaxed text-ink-soft">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* wave divider → footer */}
      <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg
          viewBox="0 0 1440 52"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
        >
          <path
            d="M0,28 C360,0 1080,56 1440,28 L1440,52 L0,52 Z"
            fill="#04243f"
          />
        </svg>
      </div>
    </section>
  );
}
