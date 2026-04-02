/**
 * JSON-LD Structured Data for Zizu Barber Shop
 *
 * Implements:
 *  - LocalBusiness (BarberShop subtype) — Google Maps / Local Pack
 *  - AggregateRating — Star rating rich results
 *  - OpeningHoursSpecification — Hours in Knowledge Panel
 *  - Service items — Rich service listings
 *
 * ✅ Replace SITE_URL with your real domain before going live.
 */

const SITE_URL = "https://www.zizubarbershop.com";
const BOOKING_URL = "https://YOUR-SITE.squareappointments.com";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "BarberShop"],

  // ─── Identity ──────────────────────────────────────────────────────────────
  name: "Zizu Barber Shop",
  alternateName: "Zizu Barbers",
  description:
    "Winnipeg's premier men's grooming studio. Precision haircuts, skin fades, beard sculpting, and executive line-ups in Downtown Winnipeg.",
  url: SITE_URL,
  image:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/hero-barber-KVj5v3qLvwRvcCBRYQFmos.webp",
  logo: `${SITE_URL}/logo.png`, // ✅ Add your logo path

  // ─── Contact & Location ────────────────────────────────────────────────────
  telephone: "+12047838388",
  address: {
    "@type": "PostalAddress",
    streetAddress: "255 Vaughan St",
    addressLocality: "Winnipeg",
    addressRegion: "MB",
    postalCode: "R3B 2N8", // ✅ Confirm postal code
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 49.8936,   // ✅ Confirm exact lat/lng for 255 Vaughan St
    longitude: -97.1413,
  },
  hasMap: "https://maps.google.com/?q=255+Vaughan+St,+Winnipeg,+MB",

  // ─── Business Details ──────────────────────────────────────────────────────
  priceRange: "$$",
  currenciesAccepted: "CAD",
  paymentAccepted: "Cash, Credit Card, Debit Card",
  areaServed: [
    {
      "@type": "City",
      name: "Winnipeg",
    },
    {
      "@type": "AdministrativeArea",
      name: "Manitoba",
    },
  ],

  // ─── Opening Hours ─────────────────────────────────────────────────────────
  // ✅ Update these to your real hours
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],

  // ─── Aggregate Rating ──────────────────────────────────────────────────────
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.2",
    reviewCount: "100",
    bestRating: "5",
    worstRating: "1",
  },

  // ─── Services ─────────────────────────────────────────────────────────────
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Grooming Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Executive Haircut",
          description: "Clean, sharp haircut for professionals.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Skin Fade & Taper",
          description: "Precision blending from skin to length.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Beard Sculpting",
          description: "Defined lines and professional beard grooming.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Line-ups",
          description: "Sharp, clean edges for a polished look.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Full Grooming Session",
          description:
            "Complete experience: haircut, beard sculpting, and line-ups.",
        },
      },
    ],
  },

  // ─── Booking ──────────────────────────────────────────────────────────────
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: BOOKING_URL,
      actionPlatform: [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform",
      ],
    },
    result: {
      "@type": "Reservation",
      name: "Haircut Booking",
    },
  },

  // ─── Social Profiles ──────────────────────────────────────────────────────
  // ✅ Add your real social URLs
  sameAs: [
    // "https://www.instagram.com/zizubarbershop",
    // "https://www.facebook.com/zizubarbershop",
    // "https://www.google.com/maps?cid=YOUR_CID",
  ],
};

/**
 * Renders the JSON-LD script tag.
 * Drop <JsonLd /> into your layout.tsx <head>.
 */
export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessSchema),
      }}
    />
  );
}
