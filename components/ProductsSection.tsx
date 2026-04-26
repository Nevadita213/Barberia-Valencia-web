"use client";

import { motion, useReducedMotion } from "framer-motion";
import { products } from "../data/products";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

export function ProductsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection id="productos" className="bg-charcoal px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Productos"
          title="Cuidado en casa y venta adicional"
          subtitle="También puedes añadir aquí los productos que el negocio recomiende o venda para mantener el corte y la barba en casa."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <motion.article
              key={product.title}
              className="rounded-lg border border-white/10 bg-ink p-6"
              initial={prefersReducedMotion ? false : { y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: index * 0.06, ease: "easeOut" }}
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-md bg-brass/15 text-brass">
                <span className="font-display text-2xl uppercase">{index + 1}</span>
              </div>
              <h3 className="font-display text-xl uppercase text-cream">{product.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{product.description}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                Marca pendiente de confirmar
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
