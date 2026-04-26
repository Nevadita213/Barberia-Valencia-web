import { AnimatedSection } from "./AnimatedSection";
import { Eyebrow } from "./SectionHeader";

const steps = [
  {
    title: "Llegada y atención",
    text: "Una recepción cercana para entender qué necesitas antes de empezar."
  },
  {
    title: "Asesoramiento previo",
    text: "Revisión de estilo, forma del rostro y mantenimiento que buscas."
  },
  {
    title: "Corte adaptado",
    text: "Trabajo de corte, degradado o barba ajustado a tu imagen diaria."
  },
  {
    title: "Acabado final",
    text: "Perfilado, revisión de detalles y recomendaciones para mantener el resultado."
  }
];

export function ExperienceSection() {
  return (
    <AnimatedSection id="experiencia" className="bg-ink px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <div>
          <Eyebrow>Experiencia</Eyebrow>
          <h2 className="font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">
            Una visita pensada para salir con seguridad
          </h2>
          <p className="mt-5 text-base leading-7 text-zinc-300">
            La experiencia no empieza con la máquina. Empieza escuchando qué estilo
            quieres, cómo llevas el pelo en tu día a día y qué resultado esperas ver al salir.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
              <span className="text-sm font-black uppercase tracking-[0.18em] text-brass">
                Paso {index + 1}
              </span>
              <h3 className="mt-4 font-display text-xl uppercase text-cream">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
