"use client";

import Image from "next/image";
import type { GalleryCategory } from "../data/gallery";

type GalleryModalTargetsProps = {
  categories: GalleryCategory[];
};

export function GalleryModalTargets({ categories }: GalleryModalTargetsProps) {
  return (
    <>
      {categories.map((category) =>
        category.images.map((activeImage, activeIndex) => {
          const previousIndex =
            activeIndex === 0 ? category.images.length - 1 : activeIndex - 1;
          const nextIndex = (activeIndex + 1) % category.images.length;

          return (
            <div
              key={`${category.id}-${activeImage.src}`}
              id={`gallery-${category.id}-${activeIndex}`}
              className="gallery-lightbox fixed inset-0 z-50 items-center justify-center bg-black/78 px-4 py-5 backdrop-blur-md sm:px-6"
              role="dialog"
              aria-modal="true"
              aria-label={`Galería de ${category.title}`}
            >
              <a
                href="#galeria"
                className="absolute inset-0"
                aria-label="Cerrar galería haciendo click fuera"
              />
              <div className="relative grid max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-lg border border-white/10 bg-ink shadow-2xl lg:grid-cols-[1fr_320px]">
                <a
                  href="#galeria"
                  aria-label="Cerrar galería"
                  className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-black/45 text-2xl leading-none text-cream transition hover:border-brass hover:text-brass focus:outline-none focus:ring-2 focus:ring-brass"
                >
                  ×
                </a>

                <div className="relative min-h-[360px] bg-black sm:min-h-[520px] lg:min-h-[680px]">
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="object-cover"
                    priority
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <a
                      href={`#gallery-${category.id}-${previousIndex}`}
                      aria-label="Imagen anterior"
                      className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/45 text-3xl text-cream transition hover:border-brass hover:text-brass focus:outline-none focus:ring-2 focus:ring-brass"
                    >
                      ‹
                    </a>
                    <p className="rounded-md bg-black/45 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-zinc-200">
                      {activeIndex + 1} / {category.images.length}
                    </p>
                    <a
                      href={`#gallery-${category.id}-${nextIndex}`}
                      aria-label="Imagen siguiente"
                      className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/45 text-3xl text-cream transition hover:border-brass hover:text-brass focus:outline-none focus:ring-2 focus:ring-brass"
                    >
                      ›
                    </a>
                  </div>
                </div>

                <aside className="overflow-y-auto p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-brass">
                    Galería
                  </p>
                  <h3 className="mt-3 font-display text-3xl uppercase leading-tight text-cream">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-300">
                    {category.subtitle}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 lg:grid-cols-1">
                    {category.images.map((image, index) => (
                      <a
                        key={image.src}
                        href={`#gallery-${category.id}-${index}`}
                        aria-label={`Ver imagen ${index + 1} de ${category.title}`}
                        className={`group relative aspect-[4/3] overflow-hidden rounded-md border transition focus:outline-none focus:ring-2 focus:ring-brass ${
                          activeIndex === index
                            ? "border-brass"
                            : "border-white/10 hover:border-brass/70"
                        }`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1024px) 280px, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-black/10" />
                      </a>
                    ))}
                  </div>
                </aside>
              </div>
            </div>
          );
        })
      )}
    </>
  );
}
