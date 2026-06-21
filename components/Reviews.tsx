"use client";

import { motion } from "framer-motion";
import SectionDivider from "./SectionDivider";
import { StarIcon, QuoteIcon, GoogleLogo } from "./icons";
import { REVIEWS, SITE } from "@/lib/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Reviews() {
  return (
    <section id="resenas" className="bg-forest-gradient px-6 py-24 text-ivory sm:py-32">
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
            Reseñas
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium sm:text-5xl"
          >
            Lo que dicen nuestros socios
          </motion.h2>
        </div>

        <SectionDivider light />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <motion.figure
              key={review.quote}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col gap-4 rounded-sm border border-gold/20 bg-ivory/5 p-8"
            >
              <QuoteIcon className="h-6 w-8 text-gold" />
              <div className="flex gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <StarIcon key={idx} className="h-4 w-4 text-gold" />
                ))}
              </div>
              <blockquote className="font-display text-xl italic leading-relaxed text-ivory/90">
                “{review.quote}”
              </blockquote>
              <figcaption className="text-xs uppercase tracking-wider text-ivory/60">
                {review.author}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex items-center justify-center gap-3"
        >
          <GoogleLogo className="h-7 w-7" />
          <span className="text-sm text-ivory/80">
            {SITE.rating}★ · {SITE.reviewCount} opiniones en Google
          </span>
        </motion.div>
      </div>
    </section>
  );
}
