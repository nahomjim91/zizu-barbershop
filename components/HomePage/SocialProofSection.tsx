import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp, staggerContainer, lineGrow, scaleIn } from "@/lib/animations";

const testimonials = [
  { quote: "Great cuts every time. No compromises.", author: "James M." },
  { quote: "Professional and consistent. That's the standard.", author: "Marcus T." },
];

const featuredTestimonial = {
  quote: "I keep coming back because Zizu understands what precision means.",
  author: "David R.",
};

export default function SocialProofSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-4xl md:text-5xl mb-4 text-center"
            variants={fadeInUp}
          >
            Trusted by Winnipeg Men
          </motion.h2>

          <motion.div
            className="accent-line mx-auto mb-16"
            variants={lineGrow}
            style={{ transformOrigin: "center" }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Rating Card */}
            <motion.div
              className="border-2 border-black p-8 text-center"
              variants={scaleIn}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="text-5xl font-bold mb-2">4.2★</div>
              <p className="text-lg font-semibold mb-2">100+ Reviews</p>
              <p className="text-gray-700">
                Consistent excellence recognized by our community
              </p>
            </motion.div>

            {/* Testimonials */}
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                className="border-2 border-black p-8"
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <p className="text-lg italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-bold text-sm">— {t.author}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="border-2 border-black p-8 text-center"
            variants={fadeInUp}
          >
            <p className="text-lg italic">&ldquo;{featuredTestimonial.quote}&rdquo;</p>
            <p className="font-bold text-sm mt-4">— {featuredTestimonial.author}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
