import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MapPin, Clock } from "lucide-react";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";

const locationDetails = [
  {
    icon: MapPin,
    title: "Address",
    lines: ["255 Vaughan St", "Winnipeg, MB"],
    href: null,
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["(204) 783-8388"],
    href: "tel:(204) 783-8388",
  },
  {
    icon: Clock,
    title: "Hours",
    lines: ["Open Daily", "Late Hours Available"],
    href: null,
  },
];

export default function LocationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 md:py-32 bg-black text-white" ref={ref}>
      <div className="container">
        <motion.h2
          className="text-4xl md:text-5xl mb-12 text-center"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Downtown Winnipeg
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Info */}
          <motion.div className="space-y-8" variants={slideInLeft}>
            {locationDetails.map(({ icon: Icon, title, lines, href }, idx) => (
              <div key={idx} className="flex gap-4">
                <Icon className="w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2">{title}</h3>
                  {lines.map((line, i) =>
                    href ? (
                      <a
                        key={i}
                        href={href}
                        className="text-lg text-gray-300 hover:text-white block"
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={i} className="text-lg text-gray-300">{line}</p>
                    )
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Interior Image */}
          <motion.div
            className="overflow-hidden border-2 border-white"
            variants={slideInRight}
            whileHover="hover"
          >
            <motion.img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/barbershop-interior-JbpUrjtqRa6ezvULGDK29Y.webp"
              alt="Barbershop location"
              className="w-full h-80 object-cover"
              variants={{
                hover: { scale: 1.04, transition: { duration: 0.4 } },
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
