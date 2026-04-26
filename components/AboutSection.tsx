import { AnimatedSection } from "./AnimatedSection";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { Eyebrow } from "./SectionHeader";

export function AboutSection() {
  return (
    <AnimatedSection id="sobre-nosotros" className="bg-charcoal px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <PhotoPlaceholder label="Foto del barbero o del local" className="min-h-[420px]" />
        <div>
          <Eyebrow>Sobre nosotros</Eyebrow>
          <h2 className="font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">
            Un espacio cercano para cuidar tu imagen
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-300">
            Barbería Valencia Barber Shop nace con la idea de ofrecer un servicio
            cercano, cuidado y actual. Un espacio donde cada cliente pueda encontrar
            un corte limpio, una barba bien definida y una atención adaptada a su estilo.
          </p>
          <p className="mt-5 text-sm leading-7 text-zinc-400">
            Este bloque está preparado para completarse con historia real, equipo,
            fotos del local y detalles que el propietario quiera destacar.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
