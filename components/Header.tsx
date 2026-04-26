import { BUSINESS_NAME, bookingHref } from "../data/business";
import { PrimaryButton } from "./Buttons";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Galería", href: "#galeria" },
  { label: "Productos", href: "#productos" },
  { label: "Ubicación", href: "#ubicacion" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/88 px-4 py-3 backdrop-blur-xl sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl lg:flex lg:items-center lg:gap-4">
        <div className="flex items-center justify-between gap-3">
          <a href="#inicio" className="shrink-0 font-display text-lg uppercase text-cream sm:text-xl">
            <span className="sm:hidden">Valencia Barber</span>
            <span className="hidden sm:inline">{BUSINESS_NAME}</span>
          </a>
          <PrimaryButton href={bookingHref} className="hidden min-h-10 px-4 py-2 text-xs lg:inline-flex">
            Reservar
          </PrimaryButton>
        </div>
        <nav className="no-scrollbar mt-3 flex min-w-0 items-center gap-2 overflow-x-auto lg:ml-auto lg:mt-0 lg:justify-end">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-md px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-zinc-300 transition hover:bg-white/5 hover:text-brass"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
