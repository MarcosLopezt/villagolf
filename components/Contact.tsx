"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import SectionDivider from "./SectionDivider";
import { WhatsAppIcon } from "./icons";
import { SITE } from "@/lib/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contacto" className="bg-forest px-6 py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.3em] text-gold"
          >
            Contacto & Reservas
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium sm:text-5xl"
          >
            Escribinos y coordinamos tu visita
          </motion.h2>
        </div>

        <SectionDivider light />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm">
                Nombre
                <input
                  type="text"
                  name="name"
                  required
                  className="border border-ivory/30 bg-transparent px-4 py-3 text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                  placeholder="Tu nombre"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                Actividad
                <select
                  name="activity"
                  required
                  defaultValue=""
                  className="border border-ivory/30 bg-forest px-4 py-3 text-ivory focus:border-gold focus:outline-none"
                >
                  <option value="" disabled>
                    Seleccioná una opción
                  </option>
                  <option value="golf">Golf</option>
                  <option value="tenis">Tenis</option>
                  <option value="futbol">Fútbol</option>
                  <option value="restaurant">Restaurant</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm">
                Fecha
                <input
                  type="date"
                  name="date"
                  className="border border-ivory/30 bg-transparent px-4 py-3 text-ivory focus:border-gold focus:outline-none [color-scheme:dark]"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                Cantidad de personas
                <input
                  type="number"
                  name="groupSize"
                  min={1}
                  className="border border-ivory/30 bg-transparent px-4 py-3 text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                  placeholder="Ej: 4"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 text-sm">
              Mensaje
              <textarea
                name="message"
                rows={4}
                className="border border-ivory/30 bg-transparent px-4 py-3 text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                placeholder="Contanos qué necesitás"
              />
            </label>

            <button
              type="submit"
              className="mt-2 rounded-sm border border-gold bg-gold px-8 py-3 text-sm uppercase tracking-wider text-forest-dark transition-colors hover:bg-gold-light"
            >
              Enviar consulta
            </button>

            <p role="status" className="text-sm text-gold-light">
              {submitted
                ? "¡Gracias! Te contactaremos a la brevedad."
                : "Próximamente: reservas online."}
            </p>

            <a
              href={`https://wa.me/${SITE.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-3 rounded-sm bg-[#25D366] px-8 py-3 text-sm uppercase tracking-wider text-white transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Reservar por WhatsApp
            </a>
          </motion.form>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="overflow-hidden rounded-sm border border-gold/20">
              <iframe
                title={`Mapa de ubicación de ${SITE.name} en ${SITE.city}`}
                src={SITE.mapsEmbedSrc}
                width="100%"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[20%]"
              />
            </div>
            <div className="text-sm text-ivory/70">
              <p>{SITE.address}</p>
              <p className="mt-1">Abierto hasta las {SITE.hoursClose} hs.</p>
              <p className="mt-1">WhatsApp: {SITE.whatsappDisplay}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
