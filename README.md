# Barbería Valencia Barber Shop

Landing page profesional para una barbería local, construida con **Next.js**, **TypeScript** y **Tailwind CSS**.

La página está pensada para presentar el negocio, explicar servicios, generar confianza y facilitar que nuevos clientes pidan cita desde el móvil.

## Estado de los datos

Durante la preparación no se ha confirmado públicamente una ficha única y fiable de **Barbería Valencia Barber Shop** con dirección, teléfono, horario, Instagram o enlace de reserva.

Por eso, los datos sensibles están centralizados en `app/page.tsx` y aparecen como pendientes hasta que el propietario los confirme.

```ts
const BUSINESS_NAME = "Barbería Valencia Barber Shop";
const ADDRESS = ""; // Pendiente de confirmar
const PHONE = ""; // Pendiente de confirmar
const WHATSAPP_URL = ""; // Ejemplo: "https://wa.me/34XXXXXXXXX"
const INSTAGRAM_URL = ""; // Pendiente de confirmar
const GOOGLE_MAPS_URL = ""; // Pendiente de confirmar
const OPENING_HOURS = ""; // Pendiente de confirmar
```

## Requisitos

- Node.js 18.18 o superior
- npm, pnpm, yarn o bun

## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

En Windows, si PowerShell muestra un error de política de ejecución con `npm.ps1`, usa:

```bash
npm.cmd install
```

También puedes usar otro gestor:

```bash
pnpm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

En Windows también puedes usar:

```bash
npm.cmd run dev
```

Después abre:

```text
http://localhost:3000
```

## Crear versión de producción

```bash
npm run build
```

Para arrancar la versión compilada:

```bash
npm run start
```

## Estructura principal

```text
app/
  globals.css     Estilos globales y Tailwind
  layout.tsx      Layout base y metadatos
  page.tsx        Landing page completa
components/
  AnimatedSection.tsx  Animaciones suaves de secciones
  GallerySection.tsx   Tarjetas interactivas de la galería
  GalleryModal.tsx     Lightbox/modal de galería
data/
  gallery.ts       Categorías e imágenes editables
public/
  gallery/         Imágenes locales reemplazables
```

En `app/page.tsx` están los bloques principales:

- `Hero`
- `Services`
- `WhyChooseUs`
- `Reviews`
- `Gallery`
- `Location`
- `CTA`
- `Footer`

## Editar datos del negocio

Abre `app/page.tsx` y cambia las constantes iniciales:

```ts
const ADDRESS = "Calle ejemplo, 1, Laguna de Duero";
const PHONE = "+34600000000";
const WHATSAPP_URL = "https://wa.me/34600000000";
const INSTAGRAM_URL = "https://www.instagram.com/usuario";
const GOOGLE_MAPS_URL = "https://maps.google.com/?q=...";
const OPENING_HOURS = "Lunes a viernes: 10:00-20:00. Sábado: 10:00-14:00.";
```

Si algún dato no está confirmado, déjalo vacío. La web mostrará “Pendiente de confirmar”.

## Conectar botones de reserva

Los botones **Reservar cita** y **Pedir cita ahora** usan esta prioridad:

1. `WHATSAPP_URL`
2. `INSTAGRAM_URL`
3. `PHONE`
4. Sección de contacto de la página

Para enlazar a WhatsApp, usa este formato:

```ts
const WHATSAPP_URL = "https://wa.me/34XXXXXXXXX";
```

Para teléfono:

```ts
const PHONE = "+34XXXXXXXXX";
```

## Google Maps

Cuando la dirección esté confirmada, añade el enlace real:

```ts
const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/...";
```

El botón **Ver ubicación** abrirá ese enlace automáticamente.

## Reseñas

La sección de reseñas está preparada con placeholders:

```ts
const reviewPlaceholders = [
  "Reseña pendiente de añadir",
  "Reseña pendiente de añadir",
  "Reseña pendiente de añadir"
];
```

Sustituye esos textos solo por reseñas reales y autorizadas. Evita copiar reseñas largas literalmente.

## Galería

La galería es interactiva y está preparada por categorías:

- Cortes actuales
- Barba y perfilado
- Interior del local
- Antes / después

Las imágenes se configuran en `data/gallery.ts`:

```ts
export const galleryCategories = [
  {
    id: "cortes",
    title: "Cortes actuales",
    subtitle: "Degradados, cortes clásicos y estilos modernos",
    images: [
      {
        src: "/gallery/cortes-1.jpg",
        alt: "Corte actual realizado en Barbería Valencia Barber Shop"
      }
    ]
  }
];
```

Las imágenes actuales están en `public/gallery/` y son placeholders locales, pensados para sustituirse por fotos reales del local, barbero o trabajos realizados. Mantén el mismo nombre de archivo o actualiza el `src` en `data/gallery.ts`.

El lightbox se abre con enlaces tipo `#gallery-cortes-0`, permite cerrar con la X, cerrar haciendo click fuera, navegar con anterior/siguiente y usar miniaturas.

## Personalizar servicios

Los servicios se editan en:

```ts
const services = [
  {
    title: "Corte de pelo",
    description: "Corte limpio, definido y adaptado a tu estilo diario.",
    price: "Consultar precio"
  }
];
```

No hay precios inventados. Si el negocio confirma tarifas, puedes cambiarlas ahí.

## Comandos disponibles

```bash
npm run dev      Ejecuta la web en desarrollo
npm run build    Compila la web para producción
npm run start    Arranca la versión de producción
npm run typecheck Ejecuta la comprobación de TypeScript
```

## Notas de publicación

Antes de publicar la web:

- Confirmar dirección exacta
- Confirmar teléfono o WhatsApp
- Confirmar Instagram
- Confirmar horario
- Añadir enlace real de Google Maps
- Sustituir placeholders por fotos propias o autorizadas
- Añadir reseñas reales solo si el propietario las aprueba
