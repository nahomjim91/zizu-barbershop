import type { Metadata, Viewport } from "next";
import { Oswald, Inter, Roboto_Mono } from "next/font/google";
import { siteMetadata, viewport as siteViewport } from "@/lib/seo/metadata";
import { JsonLd } from "@/lib/seo/jsonld";
import "./globals.css";

// ─── Font loading (next/font — zero layout shift, self-hosted) ──────────────
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto-mono",
  display: "swap",
  preload: false, // accent font — not critical path
});

// ─── Exports consumed by Next.js ─────────────────────────────────────────────
export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

// ─── Layout ──────────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-CA"
      className={`${oswald.variable} ${inter.variable} ${robotoMono.variable}`}
    >
      <head>
        {/* JSON-LD Structured Data — LocalBusiness + BarberShop */}
        <JsonLd />

        {/*
         * Preconnect to image CDN for faster LCP.
         * ✅ Keep this matching whatever CDN your images are served from.
         */}
        <link rel="preconnect" href="https://d2xsxph8kpxj0f.cloudfront.net" />
        <link
          rel="dns-prefetch"
          href="https://d2xsxph8kpxj0f.cloudfront.net"
        />

        {/* Preconnect to Squarespace Appointments */}
        <link rel="preconnect" href="https://squareappointments.com" />

        {/*
         * Geo meta tags — help local search engines understand location.
         * ✅ Confirm lat/lng for 255 Vaughan St, Winnipeg.
         */}
        <meta name="geo.region" content="CA-MB" />
        <meta name="geo.placename" content="Winnipeg, Manitoba, Canada" />
        <meta name="geo.position" content="49.8936;-97.1413" />
        <meta name="ICBM" content="49.8936, -97.1413" />

        {/* Language */}
        <meta httpEquiv="content-language" content="en-CA" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}