import { motion } from "framer-motion";
import { fadeInUp, fadeIn, staggerContainer } from "@/lib/animations";

const SQUARESPACE_BOOKING_URL = "https://YOUR-SITE.squareappointments.com";
export default function HeroSection() {

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/hero-barber-KVj5v3qLvwRvcCBRYQFmos.webp')",
        }}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 container max-w-4xl text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-white text-6xl md:text-7xl font-bold mb-6 leading-tight"
          variants={fadeInUp}
        >
          Look Sharp.
          <br />
          Move Different.
        </motion.h1>

        <motion.p
          className="text-white text-xl md:text-2xl mb-12 font-light"
          variants={fadeInUp}
        >
          Precision grooming for men who demand respect.
        </motion.p>

        <motion.a
          href={SQUARESPACE_BOOKING_URL}
          className="btn-cta text-lg"
          variants={fadeIn}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Book Your Cut Now
        </motion.a>
      </motion.div>

      {/* Diagonal Divider */}
      <svg
        className="absolute bottom-0 left-0 w-full h-24 text-white"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path d="M0,50 L1200,0 L1200,120 L0,120 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
