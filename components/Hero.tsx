"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { BUSINESS_NAME, bookingHref } from "../data/business";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

const badges = ["Corte caballero", "Barba", "Degradados", "Cita fácil"];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const containerVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } }
  };
  const itemVariants: Variants = {
    hidden: { y: 24 },
    show: { y: 0, transition: { duration: 0.62, ease: "easeOut" } }
  };

  return (
    <section id="inicio" className="barber-grid relative overflow-hidden border-b border-white/10 bg-ink">
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#8f1f2d,#c99a4b,#f5f0e6,#c99a4b,#8f1f2d)]" />
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10">
        <motion.div
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          animate={prefersReducedMotion ? undefined : "show"}
        >
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mb-6 inline-flex rounded-md border border-brass/40 bg-brass/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brass"
          >
            Barbería local
          </motion.div>
          <motion.p
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-zinc-400"
          >
            {BUSINESS_NAME}
          </motion.p>
          <motion.h1
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="font-display text-4xl uppercase leading-[0.96] text-cream sm:text-6xl lg:text-7xl"
          >
            Tu barbería de confianza para cortes actuales, barba y estilo cuidado
          </motion.h1>
          <motion.p
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl"
          >
            Cortes modernos, degradados, arreglo de barba y atención cercana para que
            salgas con una imagen limpia y definida.
          </motion.p>
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <PrimaryButton href={bookingHref}>Reservar cita</PrimaryButton>
            <SecondaryButton href="#servicios">Ver servicios</SecondaryButton>
          </motion.div>
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mt-9 flex flex-wrap gap-2"
          >
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-zinc-200"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          className="relative"
          initial={prefersReducedMotion ? false : { x: 36, scale: 0.98 }}
          animate={prefersReducedMotion ? undefined : { x: 0, scale: 1 }}
          transition={{ duration: 0.76, delay: 0.28, ease: "easeOut" }}
        >
          <div className="absolute -inset-4 rounded-lg border border-brass/20" />
          <PhotoPlaceholder
            label="Barbero, local o corte destacado"
            className="min-h-[470px] shadow-glow"
          />
        </motion.div>
      </div>
    </section>
  );
}
