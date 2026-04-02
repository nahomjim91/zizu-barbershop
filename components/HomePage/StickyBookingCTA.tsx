import { motion } from "framer-motion";
const SQUARESPACE_BOOKING_URL = "https://YOUR-SITE.squareappointments.com";

export default function StickyBookingCTA() {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.a
        href={SQUARESPACE_BOOKING_URL}
        className="btn-cta shadow-2xl hover:shadow-lg block"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        Book Your Cut Now
      </motion.a>
    </motion.div>
  );
}
