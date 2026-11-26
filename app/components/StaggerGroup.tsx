"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  itemDelay?: number;
  as?: "div" | "ul" | "ol";
  threshold?: number;
};

export default function StaggerGroup({
  children,
  className = "",
  itemDelay = 100,
  as: Tag = "div",
  threshold = 0.06,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Snapshot children at observation time so the list is stable
    const items = Array.from(node.children) as HTMLElement[];

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          items.forEach((child, i) => {
            window.setTimeout(() => child.classList.add("in"), i * itemDelay);
          });
        }
      },
      { threshold },
    );

    io.observe(node);
    return () => io.disconnect();
  }, [itemDelay, threshold]);

  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const TagAny = Tag as any;
  return (
    <TagAny ref={setRef} className={className}>
      {children}
    </TagAny>
  );
}
