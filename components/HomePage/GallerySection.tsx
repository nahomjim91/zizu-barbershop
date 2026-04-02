import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";

const galleryImages = [
  {
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/authority-barber-e5Yks9q5wKuzeGaHdSxXnx.webp",
    alt: "Precision barber work",
    colSpan: false,
  },
  {
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/grooming-discipline-ZGshFpAWRq2bkHbNMT3BV3.webp",
    alt: "Executive grooming",
    colSpan: false,
  },
  {
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Nsmi23vEUt9SNhJWec6JMw/fade-showcase-2bdfPzTTBRhaBKqYZVegwu.webp",
    alt: "Fade showcase",
    colSpan: true,
  },
];

export default function GallerySection() {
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
            Clean. Sharp. Controlled.
          </motion.h2>
          <motion.p className="text-xl mb-16 text-gray-300" variants={fadeInUp}>
            Every cut tells a story of precision.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                className={`overflow-hidden ${img.colSpan ? "md:col-span-2" : ""}`}
                variants={scaleIn}
                whileHover="hover"
              >
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-80 object-cover"
                  variants={{
                    hover: { scale: 1.05, transition: { duration: 0.4 } },
                  }}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="border-2 border-white p-8 text-center"
            variants={fadeInUp}
          >
            <p className="text-lg">
              Tight fades. Sharp line-ups. Clean beards. Professional looks. No excuses.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
