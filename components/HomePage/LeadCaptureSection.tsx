import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp, staggerContainer, lineGrow } from "@/lib/animations";

// ✅ Replace this with your real Squarespace Appointments URL when ready
const SQUARESPACE_BOOKING_URL = "https://YOUR-SITE.squareappointments.com";

const trustSignals = [
  { heading: "Priority", sub: "Scheduling" },
  { heading: "No", sub: "Waiting" },
  { heading: "Consistent", sub: "Routine" },
];

export default function LeadCaptureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="book"
      aria-label="Book an appointment at Zizu Barber Shop Winnipeg"
      className="relative py-24 md:py-40 overflow-hidden"
      ref={ref}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/hero-barber-KVj5v3qLvwRvcCBRYQFmos.webp')",
        }}
        aria-hidden="true"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/78" aria-hidden="true" />

      <div className="relative z-10 container max-w-2xl text-white text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.p
            className="text-xs uppercase tracking-[0.25em] text-gray-400 mb-4 font-mono"
            variants={fadeInUp}
          >
            Online Booking — Zizu Barber Shop
          </motion.p>

          <motion.h2 className="text-4xl md:text-5xl mb-4" variants={fadeInUp}>
            Stay Ready. Stay Sharp.
          </motion.h2>

          <motion.div
            className="h-px bg-white mx-auto mb-8"
            style={{ width: 60, transformOrigin: "center" }}
            variants={lineGrow}
          />

          <motion.p
            className="text-lg text-gray-300 mb-10"
            variants={fadeInUp}
          >
            Book your next cut online — quick, easy, no waiting around.
          </motion.p>

          <motion.a
            href={SQUARESPACE_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a haircut at Zizu Barber Shop in Winnipeg, Manitoba"
            className="btn-cta inline-block text-lg border-2 border-white"
            variants={fadeInUp}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Book Your Cut Now →
          </motion.a>

          {/* Trust signals */}
          <motion.div
            className="grid grid-cols-3 gap-4 text-center border-t border-white/25 mt-14 pt-8"
            variants={staggerContainer}
          >
            {trustSignals.map((signal, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <p className="font-bold text-lg">{signal.heading}</p>
                <p className="text-sm text-gray-400">{signal.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}