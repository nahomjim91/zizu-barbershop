import StickyBookingCTA from "./StickyBookingCTA";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import BookingBanner from "./BookingBanner";
import IdentitySection from "./IdentitySection";
import GallerySection from "./GallerySection";
import LeadCaptureSection from "./LeadCaptureSection";
import LocationSection from "./LocationSection";
import FinalCTASection from "./FinalCTASection";
import Footer from "./Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      {/* Fixed floating booking button */}
      <StickyBookingCTA />

      {/* 1 — Hero */}
      <HeroSection />

      {/* 2 — Services */}
      <ServicesSection />

      {/* 3 — Booking Banner (between services and identity) */}
      <BookingBanner />

      {/* 4 — Alpha Identity */}
      <IdentitySection />

      {/* 5 — Gallery */}
      <GallerySection />

      {/* 6 — Lead Capture (Squarespace CTA with bg image) */}
      <LeadCaptureSection />

      {/* 7 — Location */}
      <LocationSection />

      {/* 8 — Final CTA */}
      <FinalCTASection />

      <Footer />
    </div>
  );
}