import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

// ✅ Replace this with your real Squarespace Appointments URL when ready
const SQUARESPACE_BOOKING_URL = "https://YOUR-SITE.squareappointments.com";

export default function BookingBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      aria-label="Quick booking banner"
      className="relative overflow-hidden py-16 md:py-20 bg-black"
    >
      {/* Subtle background image strip */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/authority-barber-e5Yks9q5wKuzeGaHdSxXnx.webp')",
          backgroundPosition: "center 30%",
        }}
        aria-hidden="true"
      />

      {/* Left accent bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-white"
        initial={{ scaleY: 0, originY: 0 }}
        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
      {/* Right accent bar */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-1 bg-white"
        initial={{ scaleY: 0, originY: 1 }}
        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />

      <div className="relative z-10 container">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeInUp}>
            <p className="text-xs uppercase tracking-[0.25em] text-gray-400 mb-2 font-mono">
              Zizu Barber Shop · Downtown Winnipeg
            </p>
            <h2 className="text-3xl md:text-4xl text-white leading-tight">
              Ready for a Fresh Cut?
            </h2>
          </motion.div>

          <motion.a
            href={SQUARESPACE_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book your haircut online at Zizu Barber Shop Winnipeg"
            className="btn-cta text-base whitespace-nowrap flex-shrink-0 border-2 border-white"
            variants={fadeInUp}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Book Online Now →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}