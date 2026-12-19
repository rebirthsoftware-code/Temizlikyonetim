# ECORA web sitesi

ECORA temizlik firmasının çok sayfalı, beş dilli (Türkçe, İngilizce, Rusça, Almanca, Arapça) tanıtım sitesi.
Sitede form yoktur; her düğme hazır bir mesajla WhatsApp'ı açar.

## Teknoloji

- [Next.js 15](https://nextjs.org) (App Router, statik üretim) ve TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) ile animasyonlar, [Lenis](https://lenis.darkroom.engineering) ile yumuşak kaydırma

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # yayın derlemesi
```

## GitHub Pages'te yayınlama

Her gönderimde `.github/workflows/pages.yml` siteyi derleyip GitHub Pages'e yükler.
Bir kez yapılacak ayar: depoda **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Adres: `https://<kullanıcı>.github.io/<depo>/`

## Vercel'de yayınlama

1. [vercel.com/new](https://vercel.com/new) adresinde bu GitHub deposunu seçin.
2. Ayar değiştirmeden **Deploy** düğmesine basın (Vercel, Next.js'i kendisi tanır).

## Yayından önce doldurulacaklar

`src/config/site.ts` dosyasında:

- `whatsapp` ve `phoneText`: gerçek WhatsApp numarası
- `area`, `hours`, `instagram`: isteğe bağlı; boş bırakılırsa sitede görünmez
- `url`: sitenin yayındaki adresi

## Nerede ne var

| Ne | Nerede |
| --- | --- |
| Metinler (her dil ayrı dosya) | `src/i18n/` |
| Firma bilgileri, hizmet fotoğrafları | `src/config/site.ts` |
| Sayfalar | `src/app/[lang]/` |
| Bileşenler ve animasyonlar | `src/components/` |
| Logo ve fotoğraflar | `public/img/` |

## Fotoğraflar

Fotoğraflar Wikimedia Commons'tan alınmıştır ve temsilîdir. Lisansları gereği yazar atıfları alt bilgide
(`src/components/Footer.tsx`) yer alır; fotoğraf değiştirilirse atıf da güncellenmelidir.

## Yasal sayfalar ve güvenlik

- İşletme bilgileri (unvan, adres, vergi dairesi/no, MERSİS, e-posta, KEP) `src/config/site.ts` içindeki `legal` alanına yazılır; dolu olan satırlar **Yasal bilgiler** sayfasında görünür.
- Yasal metinler `src/i18n/legal/` klasöründedir. Taslaktır; yayından önce bir hukukçuya gösterin.
- Site çerez kullanmaz, form ve üçüncü taraf betik içermez.
- Güvenlik başlıkları (CSP, HSTS, X-Frame-Options vb.) `next.config.mjs` içindedir ve Vercel'de geçerlidir. GitHub Pages yanıt başlığı gönderemez; orada yalnızca sayfadaki `<meta>` içerik güvenlik politikası çalışır.
