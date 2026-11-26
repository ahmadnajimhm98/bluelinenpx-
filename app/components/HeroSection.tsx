"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { BadgeCheck, Zap, ShieldCheck, Clock, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import BrandLockup from "./BrandLockup";
import StaggerGroup from "./StaggerGroup";
import { useLanguage } from "../context/LanguageContext";

const featureIcons = [BadgeCheck, Zap, ShieldCheck, Clock];

const wrap = "mx-auto max-w-[1180px] px-7";

export default function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;

    const onScroll = () => {
      if (window.innerWidth < 768) return;
      if (ticking) return;
      requestAnimationFrame(() => {
        if (parallaxRef.current) {
          parallaxRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.3}px, 0)`;
        }
        ticking = false;
      });
      ticking = true;
    };

    if (parallaxRef.current && window.innerWidth >= 768) {
      parallaxRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.3}px, 0)`;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative z-10 block lg:flex lg:items-center min-h-screen pt-[150px] pb-[200px] lg:pt-[150px] lg:pb-[200px] max-lg:pt-[130px] max-lg:pb-[80px] text-white">
      {/* clip wrapper — confines both the gradient and parallax to hero section bounds */}
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        {/* animated gradient base */}
        <div className="absolute inset-0 hero-gradient-anim" />

        {/* parallax photo overlay — taller than wrapper to give room to travel */}
        <div
          ref={parallaxRef}
          className="absolute hero-parallax"
          style={{
            top: "-20%",
            left: 0,
            right: 0,
            bottom: "-20%",
            transform: "translate3d(0,0,0)",
          }}
        >
          <Image
            src="/hero.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            style={{ objectFit: "cover", opacity: 0.52 }}
          />
        </div>
      </div>

      {/* text-readability darkening overlay — stays fixed over the parallax image */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg,rgba(4,28,49,0.78) 0%,rgba(4,28,49,0.50) 60%,rgba(4,28,49,0.18) 100%)",
        }}
      />

      {/* hero copy */}
      <Reveal className={`${wrap} relative z-10`}>
        <div className="max-w-[720px]">
          <div className="mb-6">
            <BrandLockup size="lg" dark />
          </div>
          <h1 className="mb-6 text-white text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[1.1]">
            {t.hero.headingPre}{" "}
            <span className="text-white">{t.hero.headingHighlight}</span>{" "}
            {t.hero.headingPost}
          </h1>
          <p className="mb-9 max-w-[560px] text-[1.18rem] text-white/80">
            {t.hero.sub}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-[0.95rem] font-bold text-white shadow-brand transition-all duration-300 hover:bg-brand-dark hover:-translate-y-0.5"
            >
              {t.hero.cta1}
              <ArrowRight className="h-[18px] w-[18px] rtl:rotate-180" strokeWidth={2} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-white/60 bg-white/10 px-8 py-4 text-[0.95rem] font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5"
            >
              {t.hero.cta2}
            </a>
          </div>
        </div>
      </Reveal>

      {/* floating feature cards */}
      <div className="relative z-20 mt-12 w-full lg:absolute lg:inset-x-0 lg:bottom-[-60px] lg:mt-0">
        <div className={wrap}>
          <StaggerGroup className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {t.hero.features.map(({ title, desc }, i) => {
              const Icon = featureIcons[i];
              return (
                <div
                  key={i}
                  className="hero-trust-card reveal card-interactive rounded-[20px] p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_36px_-8px_rgba(0,120,183,0.52),0_0_0_1px_rgba(0,120,183,0.2)]"
                >
                  <div
                    className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] shadow-[0_4px_14px_rgba(0,120,183,0.38)]"
                    style={{ background: "linear-gradient(135deg,#0a527f 0%,#063b66 100%)" }}
                  >
                    <Icon className="h-[22px] w-[22px] text-white" strokeWidth={1.8} />
                  </div>
                  <h3 className="mb-1.5 text-[1.03rem] font-semibold text-white">{title}</h3>
                  <p className="text-[0.84rem] leading-snug text-white/65">{desc}</p>
                </div>
              );
            })}
          </StaggerGroup>
        </div>
      </div>

      {/* wave divider: hero → services */}
      <div aria-hidden className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
        >
          <path
            d="M0,28 C360,56 1080,0 1440,28 L1440,56 L0,56 Z"
            fill="#fffdfa"
          />
        </svg>
      </div>
    </section>
  );
}
