"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { AnimatedSection } from "../components/AnimatedSection";
import { GallerySection } from "../components/GallerySection";

const BUSINESS_NAME = "Barbería Valencia Barber Shop";
const ADDRESS = ""; // Pendiente de confirmar: no se ha verificado una direccion publica exacta.
const PHONE = ""; // Pendiente de confirmar.
const WHATSAPP_URL = ""; // Ejemplo: "https://wa.me/34XXXXXXXXX"
const INSTAGRAM_URL = ""; // Pendiente de confirmar.
const GOOGLE_MAPS_URL = ""; // Pendiente de confirmar.
const OPENING_HOURS = ""; // Pendiente de confirmar.

const assumedLocalArea = "Laguna de Duero";

const services = [
  {
    title: "Corte de pelo",
    description: "Corte limpio, definido y adaptado a tu estilo diario.",
    price: "Consultar precio"
  },
  {
    title: "Degradado / fade",
    description: "Transiciones cuidadas, contornos marcados y acabado actual.",
    price: "Consultar precio"
  },
  {
    title: "Arreglo de barba",
    description: "Forma, volumen y perfilado para una barba ordenada.",
    price: "Consultar precio"
  },
  {
    title: "Corte + barba",
    description: "Servicio completo para renovar corte, barba y presencia.",
    price: "Consultar precio"
  },
  {
    title: "Perfilado",
    description: "Lineas precisas en nuca, patillas, cuello y contorno.",
    price: "Consultar precio"
  },
  {
    title: "Niños y jóvenes",
    description: "Cortes practicos y actuales para edades tempranas.",
    price: "Consultar disponibilidad"
  }
];

const reasons = [
  "Atención cercana y trato directo",
  "Corte adaptado al estilo de cada cliente",
  "Barbería local con enfoque de barrio",
  "Reserva pensada para ser rápida y sencilla",
  "Ambiente limpio, cómodo y sin complicaciones",
  "Resultado cuidado desde el primer vistazo"
];

const reviewPlaceholders = [
  "Reseña pendiente de añadir",
  "Reseña pendiente de añadir",
  "Reseña pendiente de añadir"
];

const bookingHref = WHATSAPP_URL || INSTAGRAM_URL || (PHONE ? `tel:${PHONE}` : "#contacto");
const mapsHref = GOOGLE_MAPS_URL || "#ubicacion";

function displayValue(value: string, fallback = "Pendiente de confirmar") {
  return value.trim() || fallback;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brass">
      {children}
    </p>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-zinc-300">{subtitle}</p>
    </div>
  );
}

function PrimaryButton({
  href,
  children,
  className = ""
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-md bg-brass px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-ink transition hover:bg-cream focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink ${className}`}
      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
    >
      {children}
    </motion.a>
  );
}

function SecondaryButton({
  href,
  children,
  className = ""
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-cream transition hover:border-brass hover:text-brass focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink ${className}`}
      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
    >
      {children}
    </motion.a>
  );
}

function PhotoPlaceholder({
  label,
  className = ""
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-white/10 bg-graphite ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(143,31,45,0.62),rgba(11,11,12,0.12)_34%,rgba(201,154,75,0.42))]" />
      <div className="absolute inset-0 opacity-25 [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_18px,rgba(255,255,255,0.2)_19px,rgba(255,255,255,0.2)_20px)]" />
      <div className="relative flex h-full min-h-48 items-end p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">
            Espacio para foto real
          </p>
          <p className="mt-2 font-display text-2xl uppercase leading-none text-cream">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.12
      }
    }
  };
  const itemVariants: Variants = {
    hidden: { y: 24 },
    show: {
      y: 0,
      transition: { duration: 0.62, ease: "easeOut" }
    }
  };

  return (
    <section className="barber-grid relative overflow-hidden border-b border-white/10 bg-ink">
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#8f1f2d,#c99a4b,#f5f0e6,#c99a4b,#8f1f2d)]" />
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10">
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
          <motion.h1
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="font-display text-5xl uppercase leading-[0.95] text-cream sm:text-6xl lg:text-7xl"
          >
            {BUSINESS_NAME}
          </motion.h1>
          <motion.p
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mt-6 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl"
          >
            Cortes actuales, barba cuidada y estilo propio en{" "}
            {assumedLocalArea} <span className="text-sm text-brass">(pendiente de confirmar)</span>
          </motion.p>
          <motion.p
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mt-5 max-w-xl text-lg leading-8 text-zinc-300"
          >
            Reserva tu cita y sal con un corte limpio, definido y adaptado a tu estilo.
          </motion.p>
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <PrimaryButton href={bookingHref}>Reservar cita</PrimaryButton>
            <SecondaryButton href={mapsHref}>Ver ubicación</SecondaryButton>
          </motion.div>
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mt-10 grid max-w-xl grid-cols-3 gap-3 text-center"
          >
            {["Corte", "Barba", "Fade"].map((item) => (
              <motion.div
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-4"
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              >
                <p className="font-display text-xl uppercase text-cream">{item}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-zinc-400">
                  Servicio
                </p>
              </motion.div>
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
            label="Local, barbero o corte destacado"
            className="min-h-[470px] shadow-glow"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection id="servicios" className="bg-charcoal px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Servicios"
          title="Lo que el cliente viene buscando"
          subtitle="Una carta clara para que la persona entienda en segundos qué puede reservar, sin precios inventados ni promesas vacías."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              className="rounded-lg border border-white/10 bg-ink p-6 transition hover:-translate-y-1 hover:border-brass/50"
              initial={prefersReducedMotion ? false : { y: 28 }}
              whileInView={prefersReducedMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
            >
              <div className="mb-5 h-1 w-14 rounded bg-brass" />
              <h3 className="font-display text-2xl uppercase text-cream">{service.title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-zinc-300">
                {service.description}
              </p>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-brass">
                {service.price}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function WhyChooseUs() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection className="bg-ink px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
        <div>
          <Eyebrow>Por qué elegirnos</Eyebrow>
          <h2 className="font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">
            Una barbería cercana con resultado cuidado
          </h2>
          <p className="mt-5 text-base leading-7 text-zinc-300">
            La propuesta pone el foco en lo que realmente mueve una reserva:
            confianza, facilidad, limpieza visual y una sensación de trato profesional
            desde el primer contacto.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason}
              className="flex min-h-24 items-center gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-5"
              initial={prefersReducedMotion ? false : { x: 18 }}
              whileInView={prefersReducedMotion ? undefined : { x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.46, delay: index * 0.04, ease: "easeOut" }}
              whileHover={prefersReducedMotion ? undefined : { x: 4 }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brass text-sm font-black text-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm font-bold leading-6 text-cream">{reason}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function Reviews() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection className="bg-charcoal px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Reseñas"
          title="Prueba social lista para Google"
          subtitle="El bloque queda preparado para añadir reseñas reales cuando el propietario confirme el perfil público correcto."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {reviewPlaceholders.map((review, index) => (
            <motion.article
              key={index}
              className="rounded-lg border border-white/10 bg-ink p-6"
              initial={prefersReducedMotion ? false : { y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.48, delay: index * 0.07, ease: "easeOut" }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            >
              <div className="flex gap-1 text-brass" aria-label="Valoración pendiente">
                {"*****".split("").map((star, starIndex) => (
                  <span key={starIndex}>{star}</span>
                ))}
              </div>
              <p className="mt-5 min-h-24 text-base leading-7 text-zinc-300">"{review}"</p>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-zinc-500">
                Cliente pendiente
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function Location() {
  const addressConfirmed = Boolean(ADDRESS.trim());
  const mapsConfirmed = Boolean(GOOGLE_MAPS_URL.trim());

  return (
    <AnimatedSection id="ubicacion" className="bg-charcoal px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <div className="rounded-lg border border-white/10 bg-ink p-7 sm:p-8">
          <Eyebrow>Ubicación</Eyebrow>
          <h2 className="font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">
            Fácil de encontrar y preparado para recibir reservas
          </h2>
          <p className="mt-5 text-base leading-7 text-zinc-300">
            Estamos preparando la información de ubicación exacta para clientes de{" "}
            {assumedLocalArea} y alrededores. La dirección definitiva debe confirmarse
            antes de publicar.
          </p>
          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="font-bold uppercase tracking-[0.16em] text-brass">Dirección</dt>
              <dd className="mt-2 text-zinc-300">{displayValue(ADDRESS)}</dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-[0.16em] text-brass">Horario</dt>
              <dd className="mt-2 text-zinc-300">{displayValue(OPENING_HOURS)}</dd>
            </div>
          </dl>
          <div className="mt-8">
            <SecondaryButton href={mapsConfirmed ? GOOGLE_MAPS_URL : "#contacto"}>
              {mapsConfirmed ? "Abrir Google Maps" : "Mapa pendiente"}
            </SecondaryButton>
          </div>
        </div>
        <div className="flex min-h-80 items-center justify-center rounded-lg border border-white/10 bg-ink p-6">
          <div className="w-full rounded-lg border border-dashed border-brass/45 p-8 text-center">
            <p className="font-display text-3xl uppercase text-cream">
              {addressConfirmed ? "Mapa confirmado" : "Mapa pendiente de confirmar"}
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

function CTA() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedSection id="contacto" className="bg-ink px-5 py-20 sm:px-8 lg:px-10">
      <motion.div
        className="mx-auto max-w-5xl rounded-lg border border-brass/30 bg-[linear-gradient(135deg,rgba(143,31,45,0.32),rgba(22,22,22,1)_45%,rgba(201,154,75,0.22))] p-8 text-center shadow-glow sm:p-12"
        whileInView={prefersReducedMotion ? undefined : { boxShadow: "0 18px 70px rgba(201, 154, 75, 0.22)" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Eyebrow>Cita rápida</Eyebrow>
        <h2 className="font-display text-4xl uppercase leading-tight text-cream sm:text-5xl">
          ¿Necesitas un corte limpio para esta semana?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-300">
          Deja preparado el enlace de WhatsApp, Instagram o teléfono y convierte cada
          visita a la web en una oportunidad real de reserva.
        </p>
        <PrimaryButton href={bookingHref} className="mt-8 w-full sm:w-auto">
          Pedir cita ahora
        </PrimaryButton>
      </motion.div>
    </AnimatedSection>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 text-sm text-zinc-400 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl uppercase text-cream">{BUSINESS_NAME}</p>
          <p className="mt-3 max-w-md leading-6">
            Landing preparada para presentar servicios, reforzar confianza y facilitar
            reservas desde móvil.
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

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Reviews />
      <GallerySection />
      <Location />
      <CTA />
      <Footer />
    </main>
  );
}
