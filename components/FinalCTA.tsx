"use client";

import { motion, useReducedMotion } from "framer-motion";
import { bookingHref, mapsHref, phoneHref } from "../data/business";
import { AnimatedSection } from "./AnimatedSection";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { Eyebrow } from "./SectionHeader";

export function FinalCTA() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection id="reservar" className="bg-ink px-5 py-20 sm:px-8 lg:px-10">
      <motion.div
        className="mx-auto max-w-5xl rounded-lg border border-brass/30 bg-[linear-gradient(135deg,rgba(143,31,45,0.32),rgba(22,22,22,1)_45%,rgba(201,154,75,0.22))] p-8 text-center shadow-glow sm:p-12"
        whileInView={
          prefersReducedMotion ? undefined : { boxShadow: "0 18px 70px rgba(201, 154, 75, 0.22)" }
        }
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Eyebrow>Reserva</Eyebrow>
        <h2 className="font-display text-4xl uppercase leading-tight text-cream sm:text-5xl">
          ¿Quieres reservar tu próximo corte?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-300">
          Elige tu servicio, escríbenos y encuentra tu hueco de forma sencilla.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <PrimaryButton href={bookingHref}>Reservar cita</PrimaryButton>
          <SecondaryButton href={phoneHref}>Llamar</SecondaryButton>
          <SecondaryButton href={mapsHref}>Ver ubicación</SecondaryButton>
        </div>
      </motion.div>
    </AnimatedSection>
  );
}
