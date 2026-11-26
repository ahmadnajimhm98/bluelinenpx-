"use client";

import Image from "next/image";
import {
  Droplets,
  Flame,
  Sun,
  Wind,
  Check,
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  Share2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </svg>
  );
}
function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 21l1.6-4A8 8 0 1 1 8 19z" />
    </svg>
  );
}

import Header from "./components/Header";
import Reveal from "./components/Reveal";
import BrandLockup from "./components/BrandLockup";
import HeroSection from "./components/HeroSection";
import CountUpBadge from "./components/CountUpBadge";
import StaggerGroup from "./components/StaggerGroup";
import ContactForm from "./components/ContactForm";
import WhatsAppButton from "./components/WhatsAppButton";
import FaqSection from "./components/FaqSection";
import { useLanguage } from "./context/LanguageContext";

// Icon/image data — static, not translated
const serviceIcons: LucideIcon[] = [Droplets, Flame, Sun, Wind];
const serviceImages = [
  "/filtration.jpg",
  "/heating.jpg",
  "/solar.jpg",
  "/cooling_2.jpg",
];
const serviceImageAlts = [
  "Water filtration tanks installation",
  "Home water heating cylinder and piping system",
  "Solar panels installed on house rooftops",
  "Outdoor air conditioning condenser unit",
];
const contactIcons: LucideIcon[] = [MapPin, Mail, Phone];
const contactDetails = [
  { text: "Amman, Jordan",       href: null                        },
  { text: "asbbartech@gmail.com", href: "mailto:asbbartech@gmail.com" },
  { text: "+962 78 840 0504",    href: "tel:+962788400504"         },
] as const;

// Fill in the Instagram/Facebook URLs once the accounts go live —
// channels without a URL are not rendered
const socialChannels = [
  {
    label: "WhatsApp",
    href: "https://wa.me/962788400504",
    icon: WhatsAppIcon,
    hoverClass: "hover:border-[#25D366]/50 hover:text-[#25D366]",
  },
  {
    label: "Instagram",
    href: "",
    icon: InstagramIcon,
    hoverClass: "hover:border-[#E1306C]/50 hover:text-[#E1306C]",
  },
  {
    label: "Facebook",
    href: "",
    icon: FacebookIcon,
    hoverClass: "hover:border-[#1877F2]/50 hover:text-[#1877F2]",
  },
].filter((channel) => channel.href);

const eyebrowBase =
  "inline-block mb-4 text-[0.72rem] font-extrabold uppercase tracking-[0.24em]";
const wrap = "mx-auto max-w-[1180px] px-7";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[9999] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-brand"
      >
        {t.nav.skipToContent}
      </a>

      <Header />

      <main id="main-content">
        {/* ─────────── HERO ─────────── */}
        <HeroSection />

        {/* ─────────── SERVICES ─────────── */}
        <section
          id="services"
          className="relative bg-paper px-0 pt-[160px] pb-[130px] max-lg:pt-32 max-sm:py-[90px]"
        >
          <div className={wrap}>
            <Reveal className="mx-auto mb-16 max-w-[820px] text-center">
              <span className={`${eyebrowBase} text-brand`}>{t.services.eyebrow}</span>
              <h2 className="sm:whitespace-nowrap text-[clamp(1.6rem,3.8vw,3rem)]">
                {t.services.headingPre}{" "}
                <span className="text-brand">{t.services.headingH1}</span>
                {t.services.headingMid}
                <span className="text-brand">{t.services.headingH2}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-[640px] text-[1.08rem] text-ink-soft">{t.services.sub}</p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 gap-[22px] sm:grid-cols-2">
              {t.services.items.map(({ title, desc, branches }, i) => {
                const Icon = serviceIcons[i];
                return (
                  <a
                    key={i}
                    href="#contact"
                    className="reveal group svc-card card-interactive block overflow-hidden rounded-[22px] border border-line bg-paper shadow-[0_4px_24px_-8px_rgba(36,31,26,0.18)] transition-all duration-500 hover:-translate-y-2 hover:border-brand/25 hover:shadow-[0_12px_44px_-10px_rgba(0,120,183,0.32)]"
                  >
                    {/* photo area */}
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <div
                        aria-hidden
                        className="absolute inset-0 z-0"
                        style={{ background: "linear-gradient(160deg,#0a527f,#063b66)" }}
                      />
                      <Image
                        src={serviceImages[i]}
                        alt={serviceImageAlts[i]}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 50vw"
                        style={{ objectFit: "cover" }}
                        className="absolute inset-0 z-[1] svc-img"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 z-[2]"
                        style={{
                          background:
                            "linear-gradient(to bottom, transparent 45%, rgba(4,28,49,0.38) 100%)",
                        }}
                      />
                    </div>

                    {/* accent bar — slides in on hover */}
                    <div
                      aria-hidden
                      className="svc-accent h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#063b66] via-brand to-brand-soft group-hover:scale-x-100"
                    />

                    {/* content area */}
                    <div className="p-6">
                      <div
                        className="mb-3.5 grid h-[48px] w-[48px] place-items-center rounded-[14px] border border-brand/20 shadow-[0_2px_10px_rgba(0,120,183,0.14)]"
                        style={{ background: "linear-gradient(135deg,rgba(0,120,183,0.12) 0%,rgba(0,120,183,0.05) 100%)" }}
                      >
                        <Icon className="h-[20px] w-[20px] text-brand" strokeWidth={1.8} />
                      </div>
                      <h3 className="mb-1.5 text-[1.3rem] text-ink">{title}</h3>
                      <p className="mb-4 text-[0.9rem] leading-relaxed text-ink-soft">{desc}</p>
                      <div className="mb-5 flex flex-wrap gap-2">
                        {branches.map((branch) => (
                          <span
                            key={branch}
                            className="rounded-full border border-brand/35 px-3 py-1 text-[0.76rem] font-semibold text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"
                          >
                            {branch}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-[0.82rem] font-bold text-brand">
                        <span>{t.nav.quote}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={2.5} />
                      </div>
                    </div>
                  </a>
                );
              })}
            </StaggerGroup>
          </div>

          {/* wave divider: services → about */}
          <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg viewBox="0 0 1440 52" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
              <path d="M0,38 C480,0 960,52 1440,14 L1440,52 L0,52 Z" fill="#f8f2e9" />
            </svg>
          </div>
        </section>

        {/* ─────────── ABOUT ─────────── */}
        <section
          id="about"
          className="relative py-[130px] max-sm:py-[90px]"
        >
          <div
            className={`${wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20`}
          >
            {/* image cluster */}
            <Reveal className="relative h-[440px] lg:h-[540px]">
              <div
                className="absolute start-0 top-0 h-full w-[64%] overflow-hidden rounded-[200px] shadow-card"
                style={{ background: "linear-gradient(160deg,#0a527f,#063b66)" }}
              >
                <Image src="/about-1.jpg" alt="BlueLine technician inspecting a home water system" fill loading="lazy" sizes="(max-width: 1024px) 65vw, 30vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="absolute end-0 bottom-9 h-[54%] w-1/2 overflow-hidden rounded-full border-8 border-cream shadow-card bg-gradient-to-br from-brand-soft to-brand">
                <Image src="/about-2.jpg" alt="Happy homeowner in a freshly serviced home" fill loading="lazy" sizes="(max-width: 1024px) 50vw, 25vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="absolute start-[42%] top-7 z-10 rounded-[18px] bg-brand px-5 py-4 text-center text-white shadow-card">
                <CountUpBadge to={25} suffix="+" />
                <span className="text-[0.74rem] uppercase tracking-[0.12em] opacity-90">
                  {t.about.badge}
                </span>
              </div>
            </Reveal>

            {/* text */}
            <Reveal>
              <span className={`${eyebrowBase} text-brand`}>{t.about.eyebrow}</span>
              <h2 className="mb-6 text-[clamp(2rem,3.6vw,2.9rem)]">
                {t.about.headingPre}{" "}
                <span className="text-brand">{t.about.headingHighlight}</span>{" "}
                {t.about.headingPost}
              </h2>
              <p className="mb-5 text-[1.05rem] text-ink-soft">{t.about.p1}</p>
              <div className="my-7 border-s-[3px] border-brand ps-5 font-heading text-[1.15rem] italic text-ink">
                {t.about.quote}
              </div>
              <p className="mb-6 text-[1.05rem] text-ink-soft">{t.about.p2}</p>
              <a
                href="#process"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-[0.95rem] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3a322a]"
              >
                {t.about.cta}
                <ArrowRight className="h-[18px] w-[18px] rtl:rotate-180" strokeWidth={2} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ─────────── WHY CHOOSE US ─────────── */}
        <section className="relative bg-cream-2 py-[130px] max-sm:py-[90px]">
          <div
            className={`${wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[70px]`}
          >
            <div>
              <Reveal>
                <span className={`${eyebrowBase} text-brand`}>{t.why.eyebrow}</span>
                <h2 className="mb-8 text-[clamp(2rem,3.6vw,2.9rem)]">
                  {t.why.headingPre}{" "}
                  <span className="text-brand">{t.why.headingHighlight}</span>
                </h2>
              </Reveal>
              <StaggerGroup as="ul" className="space-y-5">
                {t.why.items.map(({ title, desc }, i) => (
                  <li key={i} className="reveal flex items-start gap-4">
                    <span className="mt-0.5 grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-brand">
                      <Check className="h-4 w-4 text-white" strokeWidth={2.4} />
                    </span>
                    <div>
                      <b className="block text-[1.06rem] font-bold text-ink">{title}</b>
                      <p className="text-[0.95rem] text-ink-soft">{desc}</p>
                    </div>
                  </li>
                ))}
              </StaggerGroup>
            </div>

            {/* visual */}
            <Reveal className="relative h-[480px] overflow-hidden rounded-[24px] shadow-card">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "linear-gradient(160deg,#0a527f,#063b66)" }}
              />
              <Image src="/ourwork_pool_1.jpg" alt="Completed BlueLine pool project at a private villa" fill loading="lazy" sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              <div className="absolute inset-x-6 bottom-6 rounded-[18px] bg-paper/90 p-6 shadow-card backdrop-blur-md">
                <b className="block font-heading text-[1.2rem] text-ink">{t.why.cardTitle}</b>
                <p className="mt-1 text-[0.9rem] text-ink-soft">{t.why.cardDesc}</p>
              </div>
            </Reveal>
          </div>

          {/* wave divider: why → process */}
          <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg viewBox="0 0 1440 52" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
              <path d="M0,14 C480,52 960,0 1440,38 L1440,52 L0,52 Z" fill="#f8f2e9" />
            </svg>
          </div>
        </section>

        {/* ─────────── PROCESS ─────────── */}
        <section
          id="process"
          className="relative pb-[180px] pt-[130px] max-sm:py-[90px]"
        >
          <div className={wrap}>
            <Reveal className="mx-auto mb-16 max-w-[640px] text-center">
              <span className={`${eyebrowBase} text-brand`}>{t.process.eyebrow}</span>
              <h2 className="text-[clamp(2rem,4vw,3rem)]">
                {t.process.headingPre}{" "}
                <span className="text-brand">{t.process.headingH1}</span>
                {t.process.headingMid}
                <span className="text-brand">{t.process.headingH2}</span>
              </h2>
              <p className="mt-4 text-[1.08rem] text-ink-soft">{t.process.sub}</p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 gap-[26px] lg:grid-cols-3">
              {t.process.steps.map(({ title, desc }, i) => (
                <div
                  key={i}
                  className="reveal-left card-interactive group relative rounded-[22px] border border-line bg-paper p-10 transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-card"
                >
                  <div
                    className="mb-2 font-heading text-[3.4rem] font-semibold leading-none text-cream-2"
                    style={{ WebkitTextStroke: "1px #0078b7" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-2.5 text-[1.35rem]">{title}</h3>
                  <p className="text-[0.96rem] text-ink-soft">{desc}</p>
                </div>
              ))}
            </StaggerGroup>
          </div>

          {/* wave divider: process → contact */}
          <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg viewBox="0 0 1440 56" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
              <path d="M0,28 C360,0 1080,56 1440,28 L1440,56 L0,56 Z" fill="#04243f" />
            </svg>
          </div>
        </section>

        {/* ─────────── CONTACT ─────────── */}
        <section
          id="contact"
          className="relative bg-[#04243f] py-[130px] max-sm:py-[90px]"
        >
          <div className={wrap}>
            <Reveal className="mx-auto mb-16 max-w-[640px] text-center">
              <span className={`${eyebrowBase} text-brand-soft`}>{t.contact.eyebrow}</span>
              <h2 className="text-[clamp(2rem,4vw,3rem)] text-white">
                {t.contact.headingPre}{" "}
                <span className="text-brand-soft">{t.contact.headingHighlight}</span>{" "}
                {t.contact.headingPost}
              </h2>
              <p className="mt-4 text-[1.08rem] text-white/70">{t.contact.sub}</p>
            </Reveal>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              {/* contact info cards */}
              <Reveal className="space-y-[18px]">
                {t.contact.cardTitles.map((title, i) => {
                  const Icon = contactIcons[i];
                  const detail = contactDetails[i];
                  return (
                    <div
                      key={i}
                      className="flex items-start gap-4 rounded-[18px] border border-white/15 bg-white/8 p-5"
                    >
                      <span className="grid h-[50px] w-[50px] flex-none place-items-center rounded-[14px] bg-brand/25">
                        <Icon className="h-6 w-6 text-brand-soft" strokeWidth={1.8} />
                      </span>
                      <div>
                        <b className="block font-heading text-[1.1rem] text-white">{title}</b>
                        {detail.href ? (
                          <a href={detail.href} className="text-[0.95rem] text-white/65 transition-colors hover:text-brand-soft">
                            <span dir="ltr" style={{ unicodeBidi: "isolate" }}>{detail.text}</span>
                          </a>
                        ) : (
                          <span className="text-[0.95rem] text-white/65">
                            <span dir="ltr" style={{ unicodeBidi: "isolate" }}>{detail.text}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Social media card */}
                <div className="flex items-start gap-4 rounded-[18px] border border-white/15 bg-white/8 p-5">
                  <span className="grid h-[50px] w-[50px] flex-none place-items-center rounded-[14px] bg-brand/25">
                    <Share2 className="h-6 w-6 text-brand-soft" strokeWidth={1.8} />
                  </span>
                  <div>
                    <b className="block font-heading text-[1.1rem] text-white">{t.contact.socialTitle}</b>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {socialChannels.map(({ label, href, icon: Icon, hoverClass }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-[0.82rem] font-semibold text-white/65 transition-colors ${hoverClass}`}
                        >
                          <Icon className="h-3.5 w-3.5" stroke="currentColor" />
                          {label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* form */}
              <Reveal>
                <ContactForm t={t.contact} />
              </Reveal>
            </div>

          </div>

          {/* wave divider: contact → faq */}
          <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg
              viewBox="0 0 1440 52"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full block"
            >
              <path d="M0,14 C480,56 960,0 1440,38 L1440,52 L0,52 Z" fill="#f8f2e9" />
            </svg>
          </div>
        </section>

        {/* ─────────── FAQ ─────────── */}
        <FaqSection />

      </main>

      <WhatsAppButton />

      {/* ─────────── FOOTER ─────────── */}
      <footer className="bg-[#04243f] pt-20 pb-7 text-white/70">
        <div className={wrap}>
          <div className="mb-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr_1fr]">
            {/* about column */}
            <div>
              <a href="#" className="inline-flex items-center gap-3">
                <Image
                  src="/blueline_logo_transparent.png"
                  alt="BlueLine"
                  width={180}
                  height={54}
                  loading="lazy"
                  className="brightness-0 invert"
                  style={{ width: "auto", height: "44px" }}
                />
                <BrandLockup size="sm" dark />
              </a>
              <p className="mt-5 max-w-[340px] text-[0.95rem] leading-[1.8]">
                {t.footer.about}
              </p>
              <div className="mt-5 flex gap-3">
                {socialChannels.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors duration-300 hover:border-brand hover:bg-brand"
                  >
                    <Icon className="h-[18px] w-[18px] stroke-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* services column */}
            <div>
              <h4 className="mb-5 text-[1.05rem] text-white">{t.footer.servicesLabel}</h4>
              <ul className="space-y-3">
                {t.services.items.map(({ title }) => (
                  <li key={title}>
                    <a
                      href="#services"
                      className="block text-[0.94rem] text-white/65 transition-all duration-200 hover:ps-1.5 hover:text-brand-soft"
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* company column */}
            <div>
              <h4 className="mb-5 text-[1.05rem] text-white">{t.footer.companyLabel}</h4>
              <ul className="space-y-3">
                {t.footer.companyLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="block text-[0.94rem] text-white/65 transition-all duration-200 hover:ps-1.5 hover:text-brand-soft"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-[0.86rem]">
            <span>
              © {new Date().getFullYear()} BlueLine ·{" "}
              <span lang="ar" dir="rtl" className="text-brand-soft">
                مَيّ و هَوَا
              </span>
              . {t.footer.copyright}
            </span>
            <span>{t.footer.tagline}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
