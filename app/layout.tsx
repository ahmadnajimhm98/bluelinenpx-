import type { Metadata } from "next";
import { Fraunces, Mulish, Cairo, Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bluelinenpx.vercel.app";

const ogImage = {
  url: `${siteUrl}/og.jpg`,
  width: 1200,
  height: 630,
  alt: "BlueLine | Water & Air Solutions in Jordan",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BlueLine | Water & Air Solutions in Jordan",
  description:
    "Water filtration and pools, water heating, renewable solar systems, and air conditioning. Installed and maintained by certified experts across Jordan. Based in Amman.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "BlueLine | Water & Air Solutions in Jordan",
    description:
      "Water filtration and pools, water heating, renewable solar systems, and air conditioning. Installed and maintained by certified experts across Jordan. Based in Amman.",
    url: siteUrl,
    siteName: "BlueLine",
    images: [ogImage],
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_JO",
  },
  twitter: {
    card: "summary_large_image",
    title: "BlueLine | Water & Air Solutions in Jordan",
    description:
      "Water filtration, water heating, solar systems, and air conditioning. Certified installation and maintenance across Jordan.",
    images: [`${siteUrl}/og.jpg`],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: "BlueLine",
  alternateName: "بلولاين",
  description:
    "Water filtration and pools, water heating, renewable solar systems, and air conditioning across Jordan. Based in Amman.",
  url: siteUrl,
  logo: `${siteUrl}/blueline_logo_final.png`,
  image: `${siteUrl}/hero.jpg`,
  telephone: "+962788400504",
  email: "asbbartech@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Amman",
    addressCountry: "JO",
  },
  areaServed: {
    "@type": "Country",
    name: "Jordan",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Water Filtration & Pools",
          description:
            "Home water filtration, pool filtration, pool construction & setup, pool equipment",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Water Heating & Home Water Systems",
          description:
            "Water heaters, heat pumps, solar water heating, whole-home water systems",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Renewable Solar Systems",
          description: "Residential solar, hotel systems, industrial solar",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Air Conditioning",
          description:
            "Split units, central AC, installation, maintenance & servicing",
        },
      },
    ],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which areas do you serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We're based in Amman and provide installation and service across all of Jordan.",
      },
    },
    {
      "@type": "Question",
      name: "What services do you offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover four core areas: water filtration and pools (home filtration, pool filtration, pool construction, pool equipment); water heating and home water systems (water heaters, heat pumps, solar water heating, whole-home systems); renewable solar systems (residential, hotel, and industrial); and air conditioning (split units, central AC, installation, and maintenance).",
      },
    },
    {
      "@type": "Question",
      name: "Do you handle maintenance as well as installation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we service and maintain all types of air conditioning units and water systems, including ones we didn't originally install.",
      },
    },
    {
      "@type": "Question",
      name: "How do I get a quote?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fill in the 'Request a Quote' form on this page, or message us directly on WhatsApp for a fast reply.",
      },
    },
    {
      "@type": "Question",
      name: "Are your drinking water filters safe for everyday use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, our filtration systems are designed to deliver clean, safe drinking water for daily home use.",
      },
    },
    {
      "@type": "Question",
      name: "How long does solar water heater installation take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most residential installations are completed in a single day, depending on your roof setup and system size.",
      },
    },
    {
      "@type": "Question",
      name: "When are you available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We're available any time. Reach out whenever you need us and we'll arrange a visit.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${mulish.variable} ${cairo.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
