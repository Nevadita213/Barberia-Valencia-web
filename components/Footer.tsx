import {
  ADDRESS,
  BUSINESS_NAME,
  INSTAGRAM_URL,
  OPENING_HOURS,
  PHONE,
  displayValue
} from "../data/business";

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-white/10 bg-charcoal px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 text-sm text-zinc-400 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl uppercase text-cream">{BUSINESS_NAME}</p>
          <p className="mt-3 max-w-md leading-6">
            Web preparada para presentar servicios, enseñar trabajos, reforzar confianza
            y facilitar reservas desde móvil.
          </p>
        </div>
        <div>
          <p className="mb-3 font-bold uppercase tracking-[0.16em] text-brass">Contacto</p>
          <p>Dirección: {displayValue(ADDRESS)}</p>
          <p>Teléfono / WhatsApp: {displayValue(PHONE)}</p>
          <p>Instagram: {displayValue(INSTAGRAM_URL)}</p>
        </div>
        <div>
          <p className="mb-3 font-bold uppercase tracking-[0.16em] text-brass">Horario</p>
          <p>{displayValue(OPENING_HOURS)}</p>
        </div>
      </div>
    </footer>
  );
}
