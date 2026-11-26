"use client";

import Link from "next/link";
import { useLanguage } from "./context/LanguageContext";

export default function NotFound() {
  const { locale } = useLanguage();
  const ar = locale === "ar";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-7 text-center">
      <p className="mb-4 text-[0.72rem] font-extrabold uppercase tracking-[0.28em] text-brand">
        404
      </p>
      <h1 className="mb-4 text-[clamp(2.2rem,6vw,4rem)] text-ink">
        {ar ? "الصفحة غير موجودة" : "Page Not Found"}
      </h1>
      <p className="mb-9 max-w-[420px] text-[1.05rem] text-ink-soft">
        {ar
          ? "عذراً، لم نتمكن من إيجاد هذه الصفحة."
          : "Sorry, we couldn't find the page you're looking for."}
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-[0.95rem] font-bold text-white shadow-brand transition-all duration-300 hover:bg-brand-dark hover:-translate-y-0.5"
      >
        {ar ? "العودة إلى الرئيسية" : "Back to Home"}
      </Link>
    </div>
  );
}
