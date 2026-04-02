import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp, staggerContainer, lineGrow } from "@/lib/animations";

const pillars = [
  {
    title: "Your Appearance Reflects Your Standards",
    body: "A sharp cut isn't vanity—it's a statement. It says you care about details, that you respect yourself and those around you.",
  },
  {
    title: "Grooming is Part of Success",
    body: "Leaders understand: presentation matters. A clean, precise appearance opens doors and commands respect. It's part of the discipline that builds success.",
  },
  {
    title: "Clean Image = Respect",
    body: "This isn't just a haircut. It's how you present yourself to the world. Every line, every fade, every detail is intentional. That's the Zizu standard.",
  },
];

export default function IdentitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="container max-w-3xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 className="text-4xl md:text-5xl mb-4" variants={fadeInUp}>
            Built for Discipline.<br />
            Built for Confidence.
          </motion.h2>

          <motion.div className="accent-line mb-12" variants={lineGrow} />

          <div className="space-y-8 text-lg leading-relaxed">
            {pillars.map((p, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <h3 className="text-2xl font-bold mb-3">{p.title}</h3>
                <p className="text-gray-700">{p.body}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-12 p-8 bg-black text-white text-center"
            variants={fadeInUp}
            whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
          >
            <p className="text-xl font-bold">
              &ldquo;This isn&apos;t just a haircut. It&apos;s how you present yourself to the world.&rdquo;
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
