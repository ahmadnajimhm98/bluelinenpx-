"use client";

import { useState, useId } from "react";
import { CheckCircle, ChevronDown } from "lucide-react";
import type { Translations } from "../i18n/translations";
import { useLanguage } from "../context/LanguageContext";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 1.77.46 3.43 1.27 4.88L2 22l5.27-1.25C8.63 21.55 10.28 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.13 14.24c-.22.62-1.3 1.18-1.79 1.25-.46.07-1.04.1-1.67-.11-.38-.13-.88-.29-1.51-.57-2.65-1.14-4.38-3.82-4.51-3.99-.13-.18-1.08-1.44-1.08-2.74 0-1.3.68-1.94 1.01-2.21.24-.2.5-.25.67-.25h.48c.15 0 .36-.06.56.43.21.5.71 1.74.77 1.87.06.13.1.27.02.44-.08.17-.13.27-.25.42-.13.14-.27.32-.38.43-.13.13-.26.26-.11.51.14.25.65 1.07 1.39 1.73.96.85 1.77 1.12 2.02 1.24.25.13.4.11.54-.06.14-.17.62-.73.79-.97.17-.25.33-.21.56-.12.23.08 1.44.68 1.69.8.25.12.41.19.47.29.06.1.06.59-.16 1.21z" />
    </svg>
  );
}

type T = Translations["contact"];
type Fields = { name: string; email: string; phone: string; service: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(fields: Fields, t: T): Errors {
  const e: Errors = {};
  if (!fields.name.trim()) e.name = t.validationRequired;
  if (!fields.phone.trim()) {
    e.phone = t.validationRequired;
  } else if (!/^\+?[\d\s\-(). ]{7,20}$/.test(fields.phone)) {
    e.phone = t.validationPhone;
  }
  if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    e.email = t.validationEmail;
  }
  if (!fields.email.trim() && !fields.message.trim()) {
    e.message = t.validationEmailOrMessage;
  }
  return e;
}

function buildWhatsAppUrl(fields: Fields, t: T, locale: string): string {
  const serviceLabel = fields.service
    ? (t.serviceOptions.find((o) => o.value === fields.service)?.label ?? fields.service)
    : "";

  const lines: string[] = [];

  if (locale === "ar") {
    lines.push("*طلب عرض سعر جديد | بلو لاين*", "");
    lines.push(`*الاسم:* ${fields.name.trim()}`);
    lines.push(`*الهاتف:* ${fields.phone.trim()}`);
    if (fields.email.trim()) lines.push(`*البريد الإلكتروني:* ${fields.email.trim()}`);
    if (serviceLabel) lines.push(`*الخدمة:* ${serviceLabel}`);
    if (fields.message.trim()) lines.push(`*التفاصيل:* ${fields.message.trim()}`);
  } else {
    lines.push("*New Quote Request | BlueLine*", "");
    lines.push(`*Name:* ${fields.name.trim()}`);
    lines.push(`*Phone:* ${fields.phone.trim()}`);
    if (fields.email.trim()) lines.push(`*Email:* ${fields.email.trim()}`);
    if (serviceLabel) lines.push(`*Service:* ${serviceLabel}`);
    if (fields.message.trim()) lines.push(`*Details:* ${fields.message.trim()}`);
  }

  return `https://wa.me/962788400504?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function ContactForm({ t }: { t: T }) {
  const { locale } = useLanguage();
  const uid = useId();
  const [fields, setFields] = useState<Fields>({
    name: "", email: "", phone: "", service: "", message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set =
    (k: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setFields((prev) => ({ ...prev, [k]: e.target.value }));
      if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
    };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(fields, t);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    window.open(buildWhatsAppUrl(fields, t, locale), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const inputClass = (err?: string) =>
    [
      "w-full rounded-xl border-[1.5px] bg-paper px-4 py-3.5 text-[0.95rem] text-ink",
      "placeholder:text-ink-soft/75 focus:outline-none focus:ring-[3px] focus:ring-brand/15",
      "transition-colors duration-200",
      err ? "border-red-400 focus:border-red-400" : "border-line focus:border-brand",
    ].join(" ");

  return (
    <div className="rounded-[24px] border border-line bg-cream p-9 shadow-soft">
      <h3 className="mb-6 text-[1.6rem]">{t.formTitle}</h3>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">

        {/* Name + Phone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-name`} className="mb-1.5 block text-[0.85rem] font-semibold text-ink">
              {t.nameLabel} <span aria-hidden className="text-red-500">*</span>
            </label>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder={t.namePlaceholder}
              value={fields.name}
              onChange={set("name")}
              aria-describedby={errors.name ? `${uid}-name-err` : undefined}
              aria-invalid={errors.name ? true : undefined}
              className={inputClass(errors.name)}
            />
            {errors.name && (
              <p id={`${uid}-name-err`} role="alert" className="mt-1 text-[0.8rem] text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-[0.85rem] font-semibold text-ink">
              {t.phoneLabel} <span aria-hidden className="text-red-500">*</span>
            </label>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              dir="ltr"
              placeholder={t.phonePlaceholder}
              value={fields.phone}
              onChange={set("phone")}
              aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
              aria-invalid={errors.phone ? true : undefined}
              className={inputClass(errors.phone)}
            />
            {errors.phone && (
              <p id={`${uid}-phone-err`} role="alert" className="mt-1 text-[0.8rem] text-red-600">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Email + Service */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-email`} className="mb-1.5 block text-[0.85rem] font-semibold text-ink">
              {t.emailLabel}
            </label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder={t.emailPlaceholder}
              value={fields.email}
              onChange={set("email")}
              aria-describedby={errors.email ? `${uid}-email-err` : undefined}
              aria-invalid={errors.email ? true : undefined}
              className={inputClass(errors.email)}
            />
            {errors.email && (
              <p id={`${uid}-email-err`} role="alert" className="mt-1 text-[0.8rem] text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${uid}-service`} className="mb-1.5 block text-[0.85rem] font-semibold text-ink">
              {t.serviceLabel}
            </label>
            <div className="relative">
              <select
                id={`${uid}-service`}
                name="service"
                value={fields.service}
                onChange={set("service")}
                className={inputClass() + " appearance-none pe-10 cursor-pointer"}
              >
                <option value="">{t.servicePlaceholder}</option>
                {t.serviceOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                strokeWidth={2}
              />
            </div>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor={`${uid}-message`} className="mb-1.5 block text-[0.85rem] font-semibold text-ink">
            {t.messageLabel}
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={4}
            placeholder={t.messagePlaceholder}
            value={fields.message}
            onChange={set("message")}
            aria-describedby={errors.message ? `${uid}-message-err` : undefined}
            aria-invalid={errors.message ? true : undefined}
            className={inputClass(errors.message) + " resize-y"}
          />
          {errors.message && (
            <p id={`${uid}-message-err`} role="alert" className="mt-1 text-[0.8rem] text-red-600">
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-[0.95rem] font-bold text-white shadow-[0_14px_26px_-12px_rgba(37,211,102,0.55)] transition-all duration-300 hover:bg-[#1da851] hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {t.submit}
        </button>

        {sent && (
          <div
            role="status"
            className="flex items-center gap-3 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 px-4 py-3 text-[0.9rem] font-medium text-green-800"
          >
            <CheckCircle className="h-4 w-4 flex-none text-[#25D366]" strokeWidth={2} />
            {t.whatsappConfirm}
          </div>
        )}
      </form>
    </div>
  );
}
