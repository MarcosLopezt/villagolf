"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionDivider from "./SectionDivider";
import { GALLERY_IMAGES } from "@/lib/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Gallery() {
  return (
    <section id="galeria" className="bg-ivory px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.3em] text-gold-dark"
          >
            Galería
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium text-forest sm:text-5xl"
          >
            Un vistazo al club
          </motion.h2>
        </div>

        <SectionDivider />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {GALLERY_IMAGES.map((img, i) => {
            const id = `lightbox-${i}`;
            return (
              <motion.div
                key={id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                className={i === 0 ? "col-span-2 row-span-2" : ""}
              >
                <a
                  href={`#${id}`}
                  className="block h-full w-full overflow-hidden rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label={`Ampliar imagen: ${img.alt}`}
                >
                  <div className="relative h-44 w-full sm:h-56">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 640px) 33vw, 50vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      unoptimized
                    />
                  </div>
                </a>

                <div id={id} className="lightbox-target">
                  <a
                    href="#galeria"
                    aria-label="Cerrar imagen ampliada"
                    className="absolute inset-0"
                  />
                  <div className="relative z-10 w-full max-w-3xl px-6 max-h-[80vh]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm shadow-2xl">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="90vw"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <a
                      href="#galeria"
                      aria-label="Cerrar"
                      className="absolute -top-10 right-0 text-2xl text-ivory hover:text-gold"
                    >
                      ✕
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
