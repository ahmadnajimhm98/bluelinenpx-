import Image from "next/image";
import {
  Flame,
  Fan,
  Waves,
  Droplets,
  Check,
  ArrowRight,
  Send,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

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

const eyebrowBase =
  "inline-block mb-4 text-[0.72rem] font-extrabold uppercase tracking-[0.24em]";
const wrap = "mx-auto max-w-[1180px] px-7";

const services = [
  {
    icon: Flame,
    title: "Water Heating",
    desc: "Heat pumps & solar hot water systems for efficient, year-round hot water.",
    img: "/heating.jpg",
  },
  {
    icon: Fan,
    title: "Air Conditioning",
    desc: "Supply, installation, and servicing of AC units and components.",
    img: "/cooling.jpg",
  },
  {
    icon: Waves,
    title: "Pool Heating",
    desc: "Keep your pool warm and swimmable in any season.",
    img: "/pool.jpg",
  },
  {
    icon: Droplets,
    title: "Water Filtration",
    desc: "Clean, safe drinking water and crystal-clear pool water.",
    img: "/filter.jpg",
  },
];

const checks = [
  {
    title: "Certified Expert Team",
    desc: "Licensed professionals who know every system inside out.",
  },
  {
    title: "Energy-Saving Solutions",
    desc: "Efficient systems designed to reduce your running costs.",
  },
  {
    title: "Reliable After-Sales Support",
    desc: "We're here long after the installation is done.",
  },
  {
    title: "Quality Equipment",
    desc: "Only trusted brands and durable components.",
  },
  {
    title: "Tailored to Your Property",
    desc: "Custom solutions for homes and businesses alike.",
  },
];

const steps = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "We assess your needs and recommend the right water and air solution for your space.",
  },
  {
    num: "02",
    title: "Professional Installation",
    desc: "Our certified team installs your system cleanly, safely, and on schedule.",
  },
  {
    num: "03",
    title: "Ongoing Support",
    desc: "Enjoy reliable maintenance and after-sales care that keeps everything running.",
  },
];

const contactCards = [
  {
    icon: MapPin,
    title: "Office Address",
    value: "Your street address, city",
  },
  { icon: Mail,  title: "Email Us",  value: "info@blueline.com" },
  { icon: Phone, title: "Call Us",   value: "+000 000 0000" },
];

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* ─────────── HERO ─────────── */}
        <HeroSection />

        {/* ─────────── SERVICES ─────────── */}
        <section
          id="services"
          className="relative bg-paper px-0 pt-[160px] pb-[130px] max-lg:pt-32 max-sm:py-[90px]"
        >
          <div className={wrap}>
            <Reveal className="mx-auto mb-16 max-w-[640px] text-center">
              <span className={`${eyebrowBase} text-brand`}>What We Do</span>
              <h2 className="text-[clamp(2rem,4vw,3rem)]">
                Comfort for Every <span className="text-brand">Drop</span>{" "}
                &amp; <span className="text-brand">Breath</span>
              </h2>
              <p className="mt-4 text-[1.08rem] text-ink-soft">
                From the water that warms your home to the air that cools it,
                BlueLine covers it all — with one trusted team.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ icon: Icon, title, desc, img }, i) => (
                <Reveal
                  key={title}
                  delay={i * 100}
                  className="group card-interactive relative flex min-h-[380px] items-end overflow-hidden rounded-[22px] shadow-soft transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-card"
                >
                  {/* gradient base */}
                  <div
                    aria-hidden
                    className="absolute inset-0 z-0"
                    style={{ background: "linear-gradient(160deg,#0a527f,#063b66)" }}
                  />
                  {/* photo — zooms on hover via .svc-img + .group:hover rule */}
                  <Image
                    src={img}
                    alt=""
                    aria-hidden
                    fill
                    style={{ objectFit: "cover" }}
                    className="absolute inset-0 z-0 svc-img"
                  />
                  {/* darkening gradient — stays fixed (not inside the zoom container) */}
                  <div
                    aria-hidden
                    className="absolute inset-0 z-[1]"
                    style={{
                      background:
                        "linear-gradient(to top,rgba(4,28,49,0.92) 8%,rgba(4,28,49,0.45) 45%,rgba(4,28,49,0.1) 100%)",
                    }}
                  />
                  <div className="relative z-[2] p-6 text-white">
                    <div className="mb-4 grid h-12 w-12 place-items-center rounded-full border-[1.6px] border-white/70">
                      <Icon className="h-6 w-6 text-white" strokeWidth={1.8} />
                    </div>
                    <h3 className="mb-2 text-white text-[1.4rem]">{title}</h3>
                    <p className="text-[0.9rem] text-white/85">{desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-14 text-center">
              <a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-[0.95rem] font-bold text-white shadow-brand transition-all duration-300 hover:bg-brand-dark hover:-translate-y-0.5"
              >
                See All Services
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
              </a>
            </Reveal>
          </div>

          {/* wave divider: services → about */}
          <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg viewBox="0 0 1440 52" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
              <path d="M0,22 C320,48 640,4 960,26 C1120,38 1280,10 1440,20 L1440,52 L0,52 Z" fill="#f8f2e9" />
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
              {/* oval */}
              <div
                className="absolute left-0 top-0 h-full w-[64%] overflow-hidden rounded-[200px] shadow-card"
                style={{ background: "linear-gradient(160deg,#0a527f,#063b66)" }}
              >
                <Image src="/about-1.jpg" alt="" fill style={{ objectFit: "cover" }} />
              </div>
              {/* circle */}
              <div className="absolute right-0 bottom-9 h-[54%] w-1/2 overflow-hidden rounded-full border-8 border-cream shadow-card bg-gradient-to-br from-brand-soft to-brand">
                <Image src="/about-2.jpg" alt="" fill style={{ objectFit: "cover" }} />
              </div>
              {/* count-up badge */}
              <div className="absolute left-[42%] top-7 z-10 rounded-[18px] bg-brand px-5 py-4 text-center text-white shadow-card">
                <CountUpBadge to={15} suffix="+" />
                <span className="text-[0.74rem] uppercase tracking-[0.12em] opacity-90">
                  Years of Trust
                </span>
              </div>
            </Reveal>

            {/* text */}
            <Reveal>
              <span className={`${eyebrowBase} text-brand`}>About BlueLine</span>
              <h2 className="mb-6 text-[clamp(2rem,3.6vw,2.9rem)]">
                Discover More, <span className="text-brand">Stress Less</span>{" "}
                with BlueLine
              </h2>
              <p className="mb-5 text-[1.05rem] text-ink-soft">
                At BlueLine, we bring water and air comfort to homes and
                businesses with precision and care. From heat pumps and solar
                systems to air conditioning, pool heating, and water filtration
                — we design, install, and maintain it all under one roof.
              </p>
              <div className="my-7 border-l-[3px] border-brand pl-5 font-heading text-[1.15rem] italic text-ink">
                &ldquo;We don&apos;t just install systems. We deliver comfort,
                efficiency, and water you can trust.&rdquo;
              </div>
              <p className="mb-6 text-[1.05rem] text-ink-soft">
                Our certified team combines quality equipment with dependable
                after-sales support, so every solution is built to last.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-[0.95rem] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3a322a]"
              >
                Learn More
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ─────────── WHY CHOOSE US ─────────── */}
        <section className="relative bg-cream-2 py-[130px] max-sm:py-[90px]">
          <div
            className={`${wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[70px]`}
          >
            {/* checklist — heading + staggered items */}
            <div>
              <Reveal>
                <span className={`${eyebrowBase} text-brand`}>Why Choose Us</span>
                <h2 className="mb-8 text-[clamp(2rem,3.6vw,2.9rem)]">
                  Trusted Water &amp; Air{" "}
                  <span className="text-brand">Experts</span>
                </h2>
              </Reveal>
              <ul className="space-y-5">
                {checks.map(({ title, desc }, i) => (
                  <Reveal key={title} delay={i * 100} as="li" className="flex items-start gap-4">
                    <span className="mt-0.5 grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-brand">
                      <Check className="h-4 w-4 text-white" strokeWidth={2.4} />
                    </span>
                    <div>
                      <b className="block text-[1.06rem] font-bold text-ink">{title}</b>
                      <p className="text-[0.95rem] text-ink-soft">{desc}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>

            {/* visual */}
            <Reveal className="relative h-[480px] overflow-hidden rounded-[24px] shadow-card">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "linear-gradient(160deg,#0a527f,#063b66)" }}
              />
              <Image src="/why.jpg" alt="" fill style={{ objectFit: "cover" }} />
              <div className="absolute inset-x-6 bottom-6 rounded-[18px] bg-paper/90 p-6 shadow-card backdrop-blur-md">
                <b className="block font-heading text-[1.2rem] text-ink">
                  Comfort, Delivered.
                </b>
                <p className="mt-1 text-[0.9rem] text-ink-soft">
                  Trusted by homeowners and businesses for water &amp; air
                  solutions that simply work.
                </p>
              </div>
            </Reveal>
          </div>

          {/* wave divider: why → process */}
          <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg viewBox="0 0 1440 52" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
              <path d="M0,30 C200,52 400,8 720,30 C1040,52 1280,4 1440,22 L1440,52 L0,52 Z" fill="#f8f2e9" />
            </svg>
          </div>
        </section>

        {/* ─────────── PROCESS ─────────── */}
        <section
          id="process"
          className="relative py-[130px] max-sm:py-[90px]"
        >
          <div className={wrap}>
            <Reveal className="mx-auto mb-16 max-w-[640px] text-center">
              <span className={`${eyebrowBase} text-brand`}>How It Works</span>
              <h2 className="text-[clamp(2rem,4vw,3rem)]">
                Simple From <span className="text-brand">Start</span> to{" "}
                <span className="text-brand">Finish</span>
              </h2>
              <p className="mt-4 text-[1.08rem] text-ink-soft">
                Three easy steps to comfort — no stress, no surprises.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-[26px] lg:grid-cols-3">
              {steps.map(({ num, title, desc }, i) => (
                <Reveal
                  key={num}
                  delay={i * 100}
                  variant="slide-left"
                  className="card-interactive group relative rounded-[22px] border border-line bg-paper p-10 transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-card"
                >
                  <div
                    className="mb-2 font-heading text-[3.4rem] font-semibold leading-none text-cream-2"
                    style={{ WebkitTextStroke: "1px #0078b7" }}
                  >
                    {num}
                  </div>
                  <h3 className="mb-2.5 text-[1.35rem]">{title}</h3>
                  <p className="text-[0.96rem] text-ink-soft">{desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── CONTACT ─────────── */}
        <section
          id="contact"
          className="relative bg-paper py-[130px] max-sm:py-[90px]"
        >
          <div className={wrap}>
            <Reveal className="mx-auto mb-16 max-w-[640px] text-center">
              <span className={`${eyebrowBase} text-brand`}>Get In Touch</span>
              <h2 className="text-[clamp(2rem,4vw,3rem)]">
                Let&apos;s Bring <span className="text-brand">Comfort</span> to
                Your Space
              </h2>
              <p className="mt-4 text-[1.08rem] text-ink-soft">
                Tell us what you need and our team will get back to you with a
                tailored quote.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              {/* contact info cards */}
              <Reveal className="space-y-[18px]">
                {contactCards.map(({ icon: Icon, title, value }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 rounded-[18px] border border-line bg-cream p-5"
                  >
                    <span className="grid h-[50px] w-[50px] flex-none place-items-center rounded-[14px] bg-brand/10">
                      <Icon className="h-6 w-6 text-brand" strokeWidth={1.8} />
                    </span>
                    <div>
                      <b className="block font-heading text-[1.1rem] text-ink">{title}</b>
                      <span className="text-[0.95rem] text-ink-soft">{value}</span>
                    </div>
                  </div>
                ))}
              </Reveal>

              {/* form */}
              <Reveal className="rounded-[24px] border border-line bg-cream p-9 shadow-soft">
                <h3 className="mb-6 text-[1.6rem]">Send Us a Message</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full rounded-xl border-[1.5px] border-line bg-paper px-4 py-3.5 text-[0.95rem] text-ink transition-all duration-200 placeholder:text-ink-soft/60 focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
                    />
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full rounded-xl border-[1.5px] border-line bg-paper px-4 py-3.5 text-[0.95rem] text-ink transition-all duration-200 placeholder:text-ink-soft/60 focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
                    />
                  </div>
                  <input
                    type="tel"
                    placeholder="Phone number"
                    className="w-full rounded-xl border-[1.5px] border-line bg-paper px-4 py-3.5 text-[0.95rem] text-ink transition-all duration-200 placeholder:text-ink-soft/60 focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
                  />
                  <textarea
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full resize-y rounded-xl border-[1.5px] border-line bg-paper px-4 py-3.5 text-[0.95rem] text-ink transition-all duration-200 placeholder:text-ink-soft/60 focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
                  />
                  <button
                    type="button"
                    className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-[0.95rem] font-bold text-white shadow-brand transition-all duration-300 hover:bg-brand-dark hover:-translate-y-0.5"
                  >
                    Send Message
                    <Send className="h-[18px] w-[18px]" strokeWidth={2} />
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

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
                  className="brightness-0 invert"
                  style={{ width: "auto", height: "44px" }}
                />
                <BrandLockup size="sm" dark />
              </a>
              <p className="mt-5 max-w-[340px] text-[0.95rem] leading-[1.8]">
                Complete water and air comfort solutions — heating, cooling,
                pools, and pure water, delivered by a team you can trust.
              </p>
              <div className="mt-5 flex gap-3">
                {[
                  { icon: InstagramIcon, label: "Instagram" },
                  { icon: FacebookIcon,  label: "Facebook"  },
                  { icon: WhatsAppIcon,  label: "WhatsApp"  },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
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
              <h4 className="mb-5 text-[1.05rem] text-white">Services</h4>
              <ul className="space-y-3">
                {services.map(({ title }) => (
                  <li key={title}>
                    <a
                      href="#services"
                      className="block text-[0.94rem] text-white/65 transition-all duration-200 hover:pl-1.5 hover:text-brand-soft"
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* company column */}
            <div>
              <h4 className="mb-5 text-[1.05rem] text-white">Company</h4>
              <ul className="space-y-3">
                {[
                  { label: "About Us",    href: "#about"   },
                  { label: "How It Works", href: "#process" },
                  { label: "Contact",     href: "#contact"  },
                  { label: "Get a Quote", href: "#contact"  },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="block text-[0.94rem] text-white/65 transition-all duration-200 hover:pl-1.5 hover:text-brand-soft"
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
              © {new Date().getFullYear()} BlueLine —{" "}
              <span lang="ar" dir="rtl" className="text-brand-soft">
                مَيّ و هَوَا
              </span>
              . All rights reserved.
            </span>
            <span>Water &amp; Air Comfort Solutions</span>
          </div>
        </div>
      </footer>
    </>
  );
}
