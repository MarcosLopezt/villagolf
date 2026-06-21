"use client";

import { motion } from "framer-motion";
import SectionDivider from "./SectionDivider";
import {
  GolfIcon,
  TennisIcon,
  FootballIcon,
  RestaurantIcon,
  ClubHouseIcon,
  LeafIcon,
} from "./icons";
import { FACILITIES } from "@/lib/site";

const ICONS: Record<string, (props: { className?: string }) => JSX.Element> = {
  golf: GolfIcon,
  tenis: TennisIcon,
  futbol: FootballIcon,
  restaurant: RestaurantIcon,
  clubhouse: ClubHouseIcon,
  verde: LeafIcon,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Facilities() {
  return (
    <section id="instalaciones" className="bg-ivory px-6 py-24 sm:py-32">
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
            Instalaciones
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium text-forest sm:text-5xl"
          >
            Todo lo que el club tiene para vos
          </motion.h2>
        </div>

        <SectionDivider />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((facility, i) => {
            const Icon = ICONS[facility.key];
            return (
              <motion.div
                key={facility.key}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="group flex flex-col items-start gap-4 rounded-sm border border-transparent bg-white/60 p-8 transition-colors duration-300 hover:border-gold"
              >
                <Icon className="h-10 w-10 text-forest transition-colors duration-300 group-hover:text-gold-dark" />
                <h3 className="font-display text-2xl font-medium text-forest">
                  {facility.label}
                </h3>
                <p className="text-sm leading-relaxed text-forest/70">
                  {facility.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
