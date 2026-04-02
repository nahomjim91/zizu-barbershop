import StickyBookingCTA from "./StickyBookingCTA";
import HeroSection from "./HeroSection";
import SocialProofSection from "./SocialProofSection";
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

      {/* 2 — Social Proof */}
      <SocialProofSection />

      {/* 3 — Services */}
      <ServicesSection />

      {/* 4 — Booking Banner (between services and identity) */}
      <BookingBanner />

      {/* 5 — Alpha Identity */}
      <IdentitySection />

      {/* 6 — Gallery */}
      <GallerySection />

      {/* 7 — Lead Capture (Squarespace CTA with bg image) */}
      <LeadCaptureSection />

      {/* 8 — Location */}
      <LocationSection />

      {/* 9 — Final CTA */}
      <FinalCTASection />

      <Footer />
    </div>
  );
}