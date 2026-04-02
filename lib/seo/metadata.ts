import type { Metadata, Viewport } from "next";

// ─── Site constants ────────────────────────────────────────────────────────────
const SITE_NAME = "Zizu Barber Shop";
const SITE_URL = "https://www.zizubarbershop.com"; // ✅ Replace with your real domain
const SITE_DESCRIPTION =
  "Zizu Barber Shop — Winnipeg's premier men's grooming studio. Precision haircuts, skin fades, beard sculpting, and line-ups in Downtown Winnipeg. Book online today.";
const OG_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/hero-barber-KVj5v3qLvwRvcCBRYQFmos.webp";

// ─── Viewport (separate export required by Next.js 14+) ───────────────────────
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

// ─── Primary Metadata ──────────────────────────────────────────────────────────
export const siteMetadata: Metadata = {
  // Core
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Men's Haircuts & Grooming in Winnipeg, MB`,
    template: `%s | ${SITE_NAME} Winnipeg`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "barber shop Winnipeg",
    "men's haircut Winnipeg",
    "barber downtown Winnipeg",
    "skin fade Winnipeg",
    "beard trim Winnipeg",
    "line up haircut Winnipeg",
    "Zizu barber",
    "Zizu Barber Shop",
    "255 Vaughan St barber",
    "Winnipeg grooming",
    "Manitoba barber",
    "best barber Winnipeg",
    "fade haircut Manitoba",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  // Canonical
  alternates: {
    canonical: SITE_URL,
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ─── Open Graph ─────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Men's Precision Haircuts in Winnipeg, MB`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Zizu Barber Shop — Precision grooming in Downtown Winnipeg",
        type: "image/webp",
      },
    ],
  },

  // ─── Twitter / X Card ───────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Winnipeg's Premier Men's Barber`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
    // creator: "@your_twitter_handle", // ✅ Add if you have one
  },

  // ─── Verification (add when you have these) ──────────────────────────────────
  verification: {
    // google: "YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE",
    // other: { "msvalidate.01": "YOUR_BING_VERIFICATION_CODE" },
  },

  // ─── Icons ───────────────────────────────────────────────────────────────────
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};
