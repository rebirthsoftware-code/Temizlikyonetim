import { asset } from "@/lib/asset";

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
  /** Yasal bilgiler sayfasında gösterilen işletme bilgileri. Boş kalan satır sitede görünmez. */
  legal: {
    /** Ticaret unvanı ya da (şahıs işletmesinde) ad soyad */
    owner: "",
    address: "",
    taxOffice: "",
    taxNo: "",
    /** Yalnızca tacirler / şirketler için */
    mersis: "",
    email: "",
    kep: "",
  },
  /** Yasal metinlerin son güncellenme tarihi (GG.AA.YYYY) */
  legalUpdated: "19.12.2026",
  /** Sitenin yayındaki adresi (SEO için), ör. "https://ecora.com.tr" */
  url: "https://ecora.vercel.app",
};

export const serviceSlugs = ["home", "villa", "yacht", "hotel", "construction", "upholstery", "carpet", "window"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/** Hizmet fotoğrafları (public/img). Fotoğrafı olmayan hizmette çizim görünür. */
export const servicePhotos: Record<ServiceSlug, string | null> = {
  home: asset("/img/s1.jpg"),
  villa: asset("/img/s2.jpg"),
  yacht: asset("/img/s3.jpg"),
  hotel: asset("/img/s4.jpg"),
  construction: asset("/img/s5.jpg"),
  upholstery: asset("/img/s6.jpg"),
  carpet: asset("/img/s7.jpg"),
  window: asset("/img/s8.jpg"),
};
