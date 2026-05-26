"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { BadgeCheck, Zap, ShieldCheck, Clock, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import BrandLockup from "./BrandLockup";

const features = [
  { icon: BadgeCheck, title: "Certified Technicians", desc: "Trained, licensed, and reliable." },
  { icon: Zap,        title: "Energy-Efficient",      desc: "Systems that lower your bills." },
  { icon: ShieldCheck, title: "Warranty Backed",      desc: "Peace of mind, guaranteed." },
  { icon: Clock,      title: "Fast Local Service",    desc: "Quick response when you need it." },
];

const wrap = "mx-auto max-w-[1180px] px-7";

export default function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      requestAnimationFrame(() => {
        if (parallaxRef.current && window.innerWidth >= 768) {
          parallaxRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.3}px, 0)`;
        }
        ticking = false;
      });
      ticking = true;
    };

    // Set initial position (handles page loads that start mid-scroll)
    if (parallaxRef.current && window.innerWidth >= 768) {
      parallaxRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.3}px, 0)`;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative z-10 block lg:flex lg:items-center min-h-screen pt-[150px] pb-[200px] lg:pt-[150px] lg:pb-[200px] max-lg:pt-[130px] max-lg:pb-[80px] text-white">
      {/* animated gradient base */}
      <div aria-hidden className="absolute inset-0 -z-20 hero-gradient-anim" />

      {/* parallax photo overlay — container is taller than section to give room to travel */}
      <div
        ref={parallaxRef}
        aria-hidden
        className="absolute -z-20 hero-parallax"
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
          style={{ objectFit: "cover", opacity: 0.34, mixBlendMode: "luminosity" }}
        />
      </div>

      {/* text-readability darkening overlay — stays fixed over the parallax image */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg,rgba(4,28,49,0.92) 0%,rgba(4,28,49,0.65) 60%,rgba(4,28,49,0.35) 100%)",
        }}
      />

      {/* hero copy */}
      <Reveal className={`${wrap} relative z-10`}>
        <div className="max-w-[720px]">
          <div className="mb-6">
            <BrandLockup size="lg" dark />
          </div>
          <h1 className="mb-6 text-white text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[1.1]">
            Complete{" "}
            <span className="text-brand-soft">Water &amp; Air</span>{" "}
            Solutions for Your Home
          </h1>
          <p className="mb-9 max-w-[560px] text-[1.18rem] text-white/80">
            Heating, cooling, pools, and pure water — designed, installed,
            and maintained by certified experts you can trust, all year round.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-[0.95rem] font-bold text-white shadow-brand transition-all duration-300 hover:bg-brand-dark hover:-translate-y-0.5"
            >
              Get a Free Quote
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-white/60 bg-white/10 px-8 py-4 text-[0.95rem] font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5"
            >
              Explore Services
            </a>
          </div>
        </div>
      </Reveal>

      {/* floating feature cards */}
      <div className="relative z-20 mt-12 w-full lg:absolute lg:inset-x-0 lg:bottom-[-60px] lg:mt-0">
        <div className={wrap}>
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <Reveal
                key={title}
                delay={i * 100}
                className="card-interactive rounded-[20px] border border-white/60 bg-paper/85 p-6 shadow-card backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:scale-[1.02]"
              >
                <div className="mb-3.5 grid h-[50px] w-[50px] place-items-center rounded-[14px] bg-brand/10">
                  <Icon className="h-6 w-6 text-brand" strokeWidth={1.8} />
                </div>
                <h4 className="mb-1 text-[1.05rem] font-semibold text-ink">{title}</h4>
                <p className="text-[0.86rem] text-ink-soft">{desc}</p>
              </Reveal>
            ))}
          </div>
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
