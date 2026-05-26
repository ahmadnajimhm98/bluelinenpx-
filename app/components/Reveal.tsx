"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Variant = "fade-up" | "slide-left";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "span";
  variant?: Variant;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  variant = "fade-up",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.setTimeout(() => entry.target.classList.add("in"), delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    io.observe(node);
    return () => io.disconnect();
  }, [delay]);

  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };

  const revealClass = variant === "slide-left" ? "reveal-left" : "reveal";

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const TagAny = Tag as any;
  return (
    <TagAny ref={setRef} className={`${revealClass} ${className}`}>
      {children}
    </TagAny>
  );
}
