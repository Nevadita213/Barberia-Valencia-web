"use client";

import { motion, useReducedMotion } from "framer-motion";
import { services } from "../data/services";
import { bookingHref } from "../data/business";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection id="servicios" className="bg-charcoal px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Servicios"
          title="Servicios claros para reservar sin dudas"
          subtitle="Una carta de barbería pensada para explicar qué puede pedir cada cliente, sin precios inventados y con llamadas directas a reserva."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              className="rounded-lg border border-white/10 bg-ink p-6 transition hover:border-brass/50"
              initial={prefersReducedMotion ? false : { y: 28 }}
              whileInView={prefersReducedMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: "easeOut" }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
            >
              <div className="mb-5 h-1 w-14 rounded bg-brass" />
              <h3 className="font-display text-2xl uppercase text-cream">{service.title}</h3>
              <p className="mt-3 min-h-24 text-sm leading-6 text-zinc-300">
                {service.description}
              </p>
              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                  {service.duration}
                </p>
                <a
                  href={bookingHref}
                  className="rounded-md border border-brass/50 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-brass transition hover:bg-brass hover:text-ink"
                >
                  Consultar / reservar
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
