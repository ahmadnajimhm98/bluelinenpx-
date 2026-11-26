import type { CSSProperties } from "react";

type Props = {
  size?: "sm" | "lg";
  /** true when sitting on a dark background (hero, footer, transparent header) */
  dark?: boolean;
};

export default function BrandLockup({ size = "sm", dark = false }: Props) {
  const blue = dark ? "#2A9BD8" : "#0078b7";
  const green = dark ? "#1ed14a" : "#0fa83a";
  const neutral = dark ? "#ffffff" : "#241f1a";
  const isLg = size === "lg";

  const transition = "color 0.3s ease";
  const bgTransition = "background-color 0.3s ease";

  const wordmarkStyle: CSSProperties = {
    fontFamily: "var(--font-poppins), 'Segoe UI', system-ui, sans-serif",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    fontSize: isLg ? "1.95rem" : "1.5rem",
    lineHeight: 1,
  };

  const dividerStyle: CSSProperties = {
    display: "inline-block",
    width: 2,
    height: isLg ? 34 : 26,
    backgroundColor: blue,
    borderRadius: 2,
    flexShrink: 0,
    alignSelf: "center",
    transition: bgTransition,
  };

  const arabicStyle: CSSProperties = {
    fontFamily: "var(--font-cairo), 'Segoe UI', Arial, sans-serif",
    fontWeight: 700,
    fontSize: isLg ? "1.5rem" : "1.1rem",
    letterSpacing: 0,
    lineHeight: 1,
    direction: "rtl",
    unicodeBidi: "isolate",
    display: "inline-block",
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: isLg ? "10px" : "8px",
      }}
    >
      {/* Wordmark: "Blue" in brand blue, "Line" in contextual neutral */}
      <span style={wordmarkStyle}>
        <span style={{ color: blue, transition }}>Blue</span>
        <span style={{ color: neutral, transition }}>Line</span>
      </span>

      {/* Vertical divider */}
      <span aria-hidden style={dividerStyle} />

      {/* Arabic slogan: مَيّ (blue) · و (neutral) · هَوَا (green) */}
      <span lang="ar" style={arabicStyle}>
        <span style={{ color: blue, transition }}>مَيّ</span>
        {" "}
        <span style={{ color: neutral, transition }}>و</span>
        {" "}
        <span style={{ color: green, transition }}>هَوَا</span>
      </span>
    </span>
  );
}
