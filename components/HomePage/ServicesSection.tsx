import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp, staggerContainer, slideInLeft } from "@/lib/animations";

const services = [
  { title: "Executive Haircuts", desc: "Clean, sharp cuts for the boardroom." },
  { title: "Skin Fades / Tapers", desc: "Precision blending from skin to length." },
  { title: "Beard Sculpting", desc: "Defined lines and professional grooming." },
  { title: "Line-ups", desc: "Sharp edges that demand attention." },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 md:py-32 bg-black text-white" ref={ref}>
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 className="text-4xl md:text-5xl mb-4" variants={fadeInUp}>
            Precision Grooming Services
          </motion.h2>
          <motion.p className="text-xl mb-16 text-gray-300" variants={fadeInUp}>
            Details define the man.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                className="border-l-4 border-white pl-6"
                variants={slideInLeft}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
              >
                <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-300">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="border-2 border-white p-8 text-center"
            variants={fadeInUp}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", transition: { duration: 0.2 } }}
          >
            <h3 className="text-2xl font-bold mb-4">Full Grooming Sessions</h3>
            <p className="text-lg text-gray-300">
              Complete grooming experience: haircut, beard sculpting, and line-ups in one session.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
