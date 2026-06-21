"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CardIcon } from "./icons";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Restaurant() {
  return (
    <section id="restaurante" className="bg-forest px-6 py-24 text-ivory sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            Restaurante
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium sm:text-5xl">
            Gastronomía con la mejor vista
          </h2>
          <p className="mt-6 font-display text-2xl italic text-gold-light">
            “Se puede almorzar o cenar con una hermosa vista.”
          </p>
          <p className="mt-6 text-base leading-relaxed text-ivory/80">
            Nuestro restaurante combina una propuesta gastronómica cuidada con
            vistas abiertas a la cancha de golf y los espacios verdes del
            club. El lugar ideal para un almuerzo en familia, una cena entre
            amigos o un encuentro de negocios.
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-ivory/80">
            <CardIcon className="h-7 w-9 text-gold" />
            <span>Se aceptan tarjetas de crédito y débito</span>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative h-80 w-full overflow-hidden rounded-sm sm:h-[28rem]"
        >
          <Image
            src="/images/restaurant-interior.png"
            alt="Interior del restaurante del club house con vista a la cancha de golf"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/30" />
        </motion.div>
      </div>
    </section>
  );
}
