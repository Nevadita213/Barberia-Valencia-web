"use client";

import { motion, useReducedMotion } from "framer-motion";
import { reviews } from "../data/reviews";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

export function ReviewsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection className="bg-ink px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Reseñas"
          title="Opiniones preparadas para Google Reviews"
          subtitle="Las opiniones reales de clientes ayudan a que nuevos visitantes reserven con más confianza."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.article
              key={`${review.name}-${index}`}
              className="rounded-lg border border-white/10 bg-charcoal p-6"
              initial={prefersReducedMotion ? false : { y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.48, delay: index * 0.07, ease: "easeOut" }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            >
              <div className="flex gap-1 text-brass" aria-label="Valoración pendiente">
                {"*****".split("").map((star, starIndex) => (
                  <span key={starIndex}>{star}</span>
                ))}
              </div>
              <p className="mt-5 min-h-24 text-base leading-7 text-zinc-300">"{review.text}"</p>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-zinc-500">
                {review.name}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
