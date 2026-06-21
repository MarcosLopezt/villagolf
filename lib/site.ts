export const SITE = {
  name: "Village Golf & Tenis",
  tagline: "Donde cada día es una experiencia",
  city: "Pilar",
  province: "Buenos Aires",
  country: "Argentina",
  address: "Pilar, Provincia de Buenos Aires, Argentina",
  rating: 4.5,
  reviewCount: 364,
  hoursClose: "20:00",
  whatsappNumber: "5491100000000",
  whatsappDisplay: "+54 9 11 0000-0000",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Pilar,Buenos+Aires,Argentina&output=embed",
  mapsLinkSrc: "https://www.google.com/maps?q=Pilar,Buenos+Aires,Argentina",
};

export const NAV_LINKS = [
  { href: "#club", label: "El Club" },
  { href: "#instalaciones", label: "Instalaciones" },
  { href: "#restaurante", label: "Restaurante" },
  { href: "#galeria", label: "Galería" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#info", label: "Info" },
  { href: "#contacto", label: "Contacto" },
];

export const FACILITIES = [
  {
    key: "golf",
    label: "Golf",
    description: "Cancha de golf con fairways cuidados en un entorno natural.",
  },
  {
    key: "tenis",
    label: "Tenis",
    description: "Canchas de tenis en excelente estado para todos los niveles.",
  },
  {
    key: "futbol",
    label: "Fútbol",
    description: "Espacio de fútbol para disfrutar en familia o con amigos.",
  },
  {
    key: "restaurant",
    label: "Restaurant",
    description: "Gastronomía con vista, ideal para almorzar o cenar.",
  },
  {
    key: "clubhouse",
    label: "Club House",
    description: "Un punto de encuentro elegante para socios y visitantes.",
  },
  {
    key: "verde",
    label: "Espacios Verdes",
    description: "Amplios espacios verdes para relajarse al aire libre.",
  },
] as const;

export const REVIEWS = [
  {
    quote: "Se puede almorzar o cenar con una hermosa vista.",
    author: "Reseña de Google",
  },
  {
    quote:
      "Con cancha de golf, fútbol, tenis, club house y espacios verdes.",
    author: "Reseña de Google",
  },
  {
    quote: "Hermosas canchas, muy buen lugar.",
    author: "Reseña de Google",
  },
];

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1200&q=80&auto=format&fit=crop",
    alt: "Cancha de golf",
  },
  {
    src: "https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=1200&q=80&auto=format&fit=crop",
    alt: "Cancha de tenis",
  },
  {
    src: "https://images.unsplash.com/photo-1592919505780-303950717480?w=1200&q=80&auto=format&fit=crop",
    alt: "Espacios verdes",
  },
  {
    src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80&auto=format&fit=crop",
    alt: "Club house",
  },
  {
    src: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1200&q=80&auto=format&fit=crop",
    alt: "Detalle de la cancha de golf",
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80&auto=format&fit=crop",
    alt: "Atardecer en el club",
  },
];
