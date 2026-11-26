"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  type Locale,
  type Translations,
  translations,
} from "../i18n/translations";

// Must match the 0.3s backdrop-filter transition on .lang-blur-overlay in globals.css
const FADE_MS = 300;

const STORAGE_KEY = "blueline-locale";

/* ── Locale store: localStorage exposed as an external store ──
   useSyncExternalStore renders the server snapshot ("en") during
   hydration, then re-renders with the persisted locale — same result
   as a mount effect, without setState-in-effect cascading renders */
const listeners = new Set<() => void>();

function subscribeLocale(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function readLocale(): Locale {
  return localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
}

function writeLocale(next: Locale) {
  localStorage.setItem(STORAGE_KEY, next);
  listeners.forEach((notify) => notify());
}

interface LangCtx {
  locale: Locale;
  toggle: () => void;
  t: Translations;
}

const LanguageContext = createContext<LangCtx>({
  locale: "en",
  toggle: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    readLocale,
    () => "en",
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync html[lang] + html[dir] whenever locale changes
  useEffect(() => {
    const doc = document.documentElement;
    doc.lang = locale;
    doc.dir = translations[locale].dir;
  }, [locale]);

  // Clean up pending timer on unmount
  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const toggle = () => {
    // Prevent double-firing if already mid-transition
    if (timerRef.current) clearTimeout(timerRef.current);
    const html = document.documentElement;

    // Phase 1: blur out — the overlay's backdrop-filter transitions
    // from blur(0) to full blur over FADE_MS
    html.classList.add("lang-blur");

    timerRef.current = setTimeout(() => {
      // Phase 2: freeze ALL transitions so the locale swap (new text,
      // dir flip, lang attr) is instantaneous and invisible
      html.classList.add("lang-switching");
      writeLocale(readLocale() === "en" ? "ar" : "en");

      // Phase 3: re-enable transitions (rAF 1), then remove blur class
      // in the next frame so the blur-out → blur-in transition fires
      requestAnimationFrame(() => {
        html.classList.remove("lang-switching"); // transitions live again
        requestAnimationFrame(() => {
          html.classList.remove("lang-blur"); // triggers blur-in animation
        });
      });
    }, FADE_MS + 20); // +20 ms safety buffer over the CSS transition
  };

  return (
    <LanguageContext.Provider
      value={{ locale, toggle, t: translations[locale] }}
    >
      {/* Full-viewport overlay: backdrop-filter blurs the entire page
          (including the fixed header) without creating a stacking context
          that would break position:fixed descendants */}
      <div aria-hidden className="lang-blur-overlay" />
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
