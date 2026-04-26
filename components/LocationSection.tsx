import {
  ADDRESS,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  OPENING_HOURS,
  PHONE,
  WHATSAPP_URL,
  bookingHref,
  displayValue,
  mapsHref
} from "../data/business";
import { AnimatedSection } from "./AnimatedSection";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { Eyebrow } from "./SectionHeader";

export function LocationSection() {
  const mapsConfirmed = Boolean(GOOGLE_MAPS_URL.trim());

  return (
    <AnimatedSection id="ubicacion" className="bg-charcoal px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <div className="rounded-lg border border-white/10 bg-ink p-7 sm:p-8">
          <Eyebrow>Ubicación y contacto</Eyebrow>
          <h2 className="font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">
            Todo listo para que el cliente sepa dónde ir y cómo reservar
          </h2>
          <dl className="mt-8 grid gap-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-bold uppercase tracking-[0.16em] text-brass">Dirección</dt>
              <dd className="mt-2 text-zinc-300">{displayValue(ADDRESS)}</dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-[0.16em] text-brass">Horario</dt>
              <dd className="mt-2 text-zinc-300">{displayValue(OPENING_HOURS)}</dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-[0.16em] text-brass">Teléfono</dt>
              <dd className="mt-2 text-zinc-300">{displayValue(PHONE)}</dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-[0.16em] text-brass">Instagram</dt>
              <dd className="mt-2 text-zinc-300">{displayValue(INSTAGRAM_URL)}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href={bookingHref}>
              {WHATSAPP_URL ? "Reservar por WhatsApp" : "Reservar cita"}
            </PrimaryButton>
            <SecondaryButton href={mapsHref}>
              {mapsConfirmed ? "Abrir en Google Maps" : "Mapa pendiente"}
            </SecondaryButton>
          </div>
        </div>
        <div className="flex min-h-80 items-center justify-center rounded-lg border border-white/10 bg-ink p-6">
          <div className="w-full rounded-lg border border-dashed border-brass/45 p-8 text-center">
            <p className="font-display text-3xl uppercase text-cream">
              Mapa editable
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-zinc-400">
              Cuando se confirme la ficha de Google Maps, este espacio puede sustituirse
              por un mapa embebido o un enlace directo a la ruta.
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
