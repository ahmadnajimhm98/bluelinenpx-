"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  to: number;
  suffix?: string;
  duration?: number;
};

export default function CountUpBadge({ to, suffix = "", duration = 1500 }: Props) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const fired = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Skip animation in reduced-motion; jump straight to final value
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(to);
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
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * to));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 },
    );

    io.observe(node);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <b
      ref={ref as React.RefObject<HTMLElement>}
      className="block font-heading text-[2rem] leading-none"
    >
      {count}{suffix}
    </b>
  );
}
