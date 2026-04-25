"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { galleryCategories } from "../data/gallery";
import { GalleryModalTargets } from "./GalleryModal";

function SectionHeader() {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brass">
        Galería
      </p>
      <h2 className="font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">
        Trabajos listos para enseñar
      </h2>
      <p className="mt-4 text-base leading-7 text-zinc-300">
        Galería preparada para mostrar cortes reales, barba, interior del local y
        transformaciones cuando el negocio añada sus fotos.
      </p>
    </div>
  );
}

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function closeWithEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && window.location.hash.startsWith("#gallery-")) {
        window.location.hash = "galeria";
      }
    }

    window.addEventListener("keydown", closeWithEscape);

    return () => window.removeEventListener("keydown", closeWithEscape);
  }, []);

  return (
    <section id="galeria" className="bg-ink px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryCategories.map((category, index) => (
            <motion.div
              key={category.id}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-graphite text-left shadow-lg transition hover:border-brass/70"
              initial={prefersReducedMotion ? false : { y: 28 }}
              whileInView={prefersReducedMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.07, ease: "easeOut" }}
              whileHover={prefersReducedMotion ? undefined : { y: -7 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            >
              <Image
                src={category.images[0].src}
                alt={category.images[0].alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black via-black/42 to-transparent" />
              <span className="absolute inset-0 bg-brass/0 transition group-hover:bg-brass/10" />
              <span className="absolute left-4 top-4 rounded-md border border-white/15 bg-black/35 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-sm">
                Ver fotos
              </span>
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className="block font-display text-2xl uppercase leading-none text-cream">
                  {category.title}
                </span>
                <span className="mt-3 block text-sm leading-6 text-zinc-300">
                  {category.subtitle}
                </span>
              </span>
              <a
                href={`#gallery-${category.id}-0`}
                role="button"
                aria-label={`Ver fotos de ${category.title}`}
                data-gallery-category={category.id}
                className="absolute inset-0 z-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink"
              />
            </motion.div>
          ))}
        </div>
      </div>
      <GalleryModalTargets categories={galleryCategories} />
    </section>
  );
}
