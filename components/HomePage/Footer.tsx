import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeIn } from "@/lib/animations";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.footer
      ref={ref}
      className="py-8 bg-black text-white text-center border-t-4 border-white"
      variants={fadeIn}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <p className="text-sm text-gray-400">
        © 2026 Zizu Barber Shop. Winnipeg, MB.
      </p>
      <p className="text-xs text-gray-500 mt-2">
        Sharp cuts. Strong presence. Built for men who lead.
      </p>
    </motion.footer>
  );
}
