/* Yayına almadan önce burayı doldurun. */
export const site = {
  brand: "ECORA",
  tagline: "Clean Home & Green Living",
  /** WhatsApp numarası: ülke koduyla, + ve boşluk olmadan */
  whatsapp: "905000000000",
  /** Sayfada görünecek yazılışı */
  phoneText: "+90 5XX XXX XX XX",
  /** İsteğe bağlı: hizmet bölgesi, ör. "Bodrum ve çevresi". Boşsa görünmez. */
  area: "",
  /** İsteğe bağlı: çalışma saatleri, ör. "Her gün 08.00-20.00". Boşsa görünmez. */
  hours: "",
  /** İsteğe bağlı: Instagram adresi. Boşsa görünmez. */
  instagram: "",
  /** Sitenin yayındaki adresi (SEO için), ör. "https://ecora.com.tr" */
  url: "https://ecora.vercel.app",
};

export const serviceSlugs = ["home", "villa", "yacht", "hotel", "construction", "upholstery", "carpet"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/** Hizmet fotoğrafları (public/img). Fotoğrafı olmayan hizmette çizim görünür. */
export const servicePhotos: Record<ServiceSlug, string | null> = {
  home: "/img/s1.jpg",
  villa: "/img/s2.jpg",
  yacht: "/img/s3.jpg",
  hotel: "/img/s4.jpg",
  construction: null,
  upholstery: "/img/s6.jpg",
  carpet: "/img/s7.jpg",
};
