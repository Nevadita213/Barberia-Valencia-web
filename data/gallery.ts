export type GalleryImage = {
  src: string;
  alt: string;
};

export type GalleryCategory = {
  id: string;
  title: string;
  subtitle: string;
  images: GalleryImage[];
};

export const galleryCategories: GalleryCategory[] = [
  {
    id: "cortes",
    title: "Cortes actuales",
    subtitle: "Degradados, cortes clásicos y estilos modernos",
    images: [
      {
        src: "/gallery/cortes-1.jpg",
        alt: "Corte actual realizado en Barbería Valencia Barber Shop"
      },
      {
        src: "/gallery/cortes-2.jpg",
        alt: "Degradado moderno preparado como imagen de muestra"
      },
      {
        src: "/gallery/cortes-3.jpg",
        alt: "Corte clásico preparado como imagen reemplazable"
      }
    ]
  },
  {
    id: "degradados",
    title: "Degradados",
    subtitle: "Fades limpios, transiciones suaves y contornos precisos",
    images: [
      {
        src: "/gallery/degradado-1.jpg",
        alt: "Degradado limpio preparado como imagen reemplazable"
      },
      {
        src: "/gallery/degradado-2.jpg",
        alt: "Fade moderno preparado como imagen de muestra"
      },
      {
        src: "/gallery/degradado-3.jpg",
        alt: "Transición precisa preparada para sustituir por foto real"
      }
    ]
  },
  {
    id: "barba",
    title: "Barba y perfilado",
    subtitle: "Contornos limpios, barba cuidada y acabado definido",
    images: [
      {
        src: "/gallery/barba-1.jpg",
        alt: "Barba definida preparada como imagen de muestra"
      },
      {
        src: "/gallery/barba-2.jpg",
        alt: "Perfilado limpio preparado como imagen reemplazable"
      },
      {
        src: "/gallery/barba-3.jpg",
        alt: "Acabado de barba cuidado preparado para sustituir por foto real"
      }
    ]
  },
  {
    id: "local",
    title: "Interior del local",
    subtitle: "Ambiente limpio, cómodo y con estética barber shop",
    images: [
      {
        src: "/gallery/local-1.jpg",
        alt: "Interior del local preparado como imagen de muestra"
      },
      {
        src: "/gallery/local-2.jpg",
        alt: "Zona de trabajo preparada como imagen reemplazable"
      },
      {
        src: "/gallery/local-3.jpg",
        alt: "Ambiente barber shop preparado para foto real"
      }
    ]
  },
  {
    id: "antes-despues",
    title: "Antes / después",
    subtitle: "Transformaciones para mostrar el resultado final",
    images: [
      {
        src: "/gallery/antes-despues-1.jpg",
        alt: "Comparativa antes y después preparada como imagen de muestra"
      },
      {
        src: "/gallery/antes-despues-2.jpg",
        alt: "Transformación preparada como imagen reemplazable"
      },
      {
        src: "/gallery/antes-despues-3.jpg",
        alt: "Resultado final preparado para sustituir por foto real"
      }
    ]
  }
];
