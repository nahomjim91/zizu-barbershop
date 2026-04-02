import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp, staggerContainer, lineGrow } from "@/lib/animations";

const SQUARESPACE_BOOKING_URL = "https://YOUR-SITE.squareappointments.com";
export default function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 md:py-32 bg-white text-center" ref={ref}>
      <div className="container max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 className="text-5xl md:text-6xl mb-8" variants={fadeInUp}>
            Discipline Shows.
            <br />
            Make It Visible.
          </motion.h2>

          <motion.div
            className="accent-line mx-auto mb-12"
            variants={lineGrow}
            style={{ transformOrigin: "center" }}
          />

          <motion.p className="text-xl text-gray-700 mb-12" variants={fadeInUp}>
            Your appearance is your first statement. Make it count.
          </motion.p>

          <motion.a
            href={SQUARESPACE_BOOKING_URL}
            className="btn-cta text-lg"
            variants={fadeInUp}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Book Your Cut Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
