"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  to: number;
  suffix?: string;
  duration?: number;
};

export default function CountUpBadge({ to, suffix = "", duration = 1500 }: Props) {
  // null = animation not yet started; renders `to` so SSR and pre-scroll state
  // show the final value instead of "0"
  const [count, setCount] = useState<number | null>(null);
  const elementRef = useRef<HTMLElement | null>(null);
  const fired = useRef(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No animation; value is already showing correctly via null → `to` fallback
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          io.disconnect();

          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(Math.round(eased * to));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );

    io.observe(node);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <b
      ref={(el) => { elementRef.current = el; }}
      className="block font-heading text-[2rem] leading-none"
    >
      {count === null ? to : count}{suffix}
    </b>
  );
}
