export const BUSINESS_NAME = "Barbería Valencia Barber Shop";
export const ADDRESS = ""; // Pendiente de confirmar.
export const PHONE = ""; // Pendiente de confirmar.
export const WHATSAPP_URL = ""; // Ejemplo: "https://wa.me/34XXXXXXXXX"
export const INSTAGRAM_URL = ""; // Pendiente de confirmar.
export const GOOGLE_MAPS_URL = ""; // Pendiente de confirmar.
export const OPENING_HOURS = ""; // Pendiente de confirmar.
export const BOOKING_URL = ""; // Si hay sistema externo de reservas, añadir aquí.

export const LOCAL_AREA = "Laguna de Duero"; // Pendiente de confirmar.

export const bookingHref =
  BOOKING_URL || WHATSAPP_URL || INSTAGRAM_URL || (PHONE ? `tel:${PHONE}` : "#reservar");

export const phoneHref = PHONE ? `tel:${PHONE}` : "#contacto";
export const mapsHref = GOOGLE_MAPS_URL || "#ubicacion";

export function displayValue(value: string, fallback = "Pendiente de confirmar") {
  return value.trim() || fallback;
}
