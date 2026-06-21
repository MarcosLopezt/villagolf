"use client";

import { motion } from "framer-motion";
import SectionDivider from "./SectionDivider";
import { SITE } from "@/lib/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stats = [
  { value: `${SITE.reviewCount}`, label: "Reseñas en Google" },
  { value: `${SITE.rating}★`, label: "Promedio de calificación" },
  { value: `${SITE.city}, GBA`, label: "Ubicación" },
];

export default function AboutClub() {
  return (
    <section
      id="club"
      className="relative overflow-hidden bg-forest-gradient px-6 py-24 text-ivory sm:py-32"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.3em] text-gold"
        >
          El Club
        </motion.p>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 font-display text-4xl font-medium sm:text-5xl"
        >
          Un club pensado para disfrutar cada día
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg"
        >
          En el corazón de {SITE.city}, Village Golf & Tenis combina golf,
          tenis, fútbol y amplios espacios verdes con un club house y
          restaurante de categoría. Un lugar diseñado para socios, familias y
          visitantes que buscan deporte, naturaleza y buena mesa en un mismo
          entorno.
        </motion.p>

        <SectionDivider light />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <span className="font-display text-4xl font-medium text-gold sm:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 text-xs uppercase tracking-[0.2em] text-ivory/70">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
