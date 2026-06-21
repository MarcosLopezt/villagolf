"use client";

import { motion } from "framer-motion";
import SectionDivider from "./SectionDivider";
import { WheelchairIcon, ClockIcon, PinIcon, CardIcon } from "./icons";
import { SITE } from "@/lib/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const items = [
  {
    icon: WheelchairIcon,
    title: "Accesibilidad",
    description:
      "Entrada y estacionamiento accesibles para personas con movilidad reducida.",
  },
  {
    icon: ClockIcon,
    title: "Horarios",
    description: `Abierto todos los días hasta las ${SITE.hoursClose} hs.`,
  },
  {
    icon: PinIcon,
    title: "Ubicación",
    description: SITE.address,
  },
  {
    icon: CardIcon,
    title: "Medios de pago",
    description: "Se aceptan tarjetas de crédito y débito.",
  },
];

export default function AccessibilityInfo() {
  return (
    <section id="info" className="bg-ivory px-6 py-24 sm:py-32">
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
            Accesibilidad & Info
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium text-forest sm:text-5xl"
          >
            Pensado para que todos disfruten
          </motion.h2>
        </div>

        <SectionDivider />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-start gap-3 border-t-2 border-gold/40 pt-5"
            >
              <item.icon className="h-8 w-8 text-forest" />
              <h3 className="font-display text-xl font-medium text-forest">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-forest/70">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
