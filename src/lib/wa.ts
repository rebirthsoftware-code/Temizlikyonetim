export const waLink = (whatsapp: string, text: string) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;

/** Hizmet adı (ve isteğe bağlı temizlik türü) ile hazır mesaj üretir. */
export const serviceMessage = (template: string, service: string, type?: string) =>
  template.replace("{s}", type ? `${service} (${type})` : service);
