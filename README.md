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

## Görsellerin adresi

Vercel'de `public/img` içindeki görseller Vercel'in kotasını harcamamak için GitHub Pages yayınından
(`https://rebirthsoftware-code.github.io/Temizlikyonetim/img/...`) çekilir (`src/lib/asset.ts`). Bu yüzden
GitHub Pages yayını açık kalmalıdır. Depoya eklenen yeni bir görsel, Pages yayını bittiğinde (yaklaşık 2 dakika) görünür.
Görsellerin yeniden Vercel'den gelmesi için Vercel'de `NEXT_PUBLIC_IMAGE_BASE` değişkenini boş değerle tanımlayın.
Vercel'in görsel dönüştürme özelliği kapalıdır (`images.unoptimized`).

## Yasal sayfalar ve güvenlik

- İşletme bilgileri (unvan, adres, vergi dairesi/no, MERSİS, e-posta, KEP) `src/content/model.ts` içindeki `siteDefaults.legal` alanına (ya da yönetim panelinden) yazılır; dolu olan satırlar **Yasal bilgiler** sayfasında görünür.
- Yasal metinler `src/i18n/legal/` klasöründedir. Taslaktır; yayından önce bir hukukçuya gösterin.
- Site çerez kullanmaz, form ve üçüncü taraf betik içermez.
- Eski telefon tarayıcıları: betikler `package.json` içindeki `browserslist` hedeflerine göre dönüştürülür, CSS katmanları düz kurallara çevrilir. Betikler hiç çalışmazsa sayfa 6 saniye sonra animasyonsuz yedek görünüme geçer (`layout.tsx` ve `globals.css`).
- Güvenlik başlıkları (CSP, HSTS, X-Frame-Options vb.) `next.config.mjs` içindedir ve Vercel'de geçerlidir. GitHub Pages yanıt başlığı gönderemez; orada yalnızca sayfadaki `<meta>` içerik güvenlik politikası çalışır.

## Yönetim paneli (`/admin`)

Panel yalnızca Vercel'de çalışır; GitHub Pages yayını panelsiz ve koddaki varsayılan içerikle derlenir.

### Kurulum (bir kez)

1. Vercel'de **Add New → Project** ile bu GitHub deposunu içe aktarın.
2. Proje ayarlarında **Environment Variables** bölümüne `ADMIN_PASSWORD` ekleyin: en az 10 karakter, tahmin edilmesi zor bir şifre.
3. **Storage** sekmesinden bir **Upstash Redis** veritabanı oluşturup projeye bağlayın (içerik burada durur).
4. Aynı sekmeden bir **Blob** deposu oluşturup projeye bağlayın (yüklenen fotoğraflar burada durur).
5. **Deployments** sekmesinden **Redeploy** deyin.
6. `https://<site-adresiniz>/admin` adresine gidip şifreyle girin.

### Panelden değiştirilebilenler

- Marka adı, slogan, WhatsApp numarası, bölge, çalışma saatleri, Instagram, işletme (yasal) bilgileri
- Açılış fotoğrafı, logo ve diğer site görselleri
- Hizmetler: ekleme, silme, sıralama, gizleme, fotoğraf ve beş dilde metin
- Tüm sayfa metinleri ve yasal metinler (beş dilde)
- Sitenin ana renkleri

Kaydedilen değişiklik birkaç saniye içinde yayına girer. Veritabanında yalnızca varsayılandan farklı alanlar tutulur; depo boşaltılırsa site koddaki içeriğe döner.

### Güvenlik

- Şifre yalnızca Vercel ortam değişkeninde durur; değiştirmek için değişkeni güncelleyip yeniden yayınlayın (açık oturumlar kapanır).
- Oturum 8 saat sürer; imzalı, yalnızca sunucunun okuyabildiği bir çerezle tutulur. Bu çerez yalnızca panele giriş yapan kişide oluşur, ziyaretçilerde çerez yoktur.
- Aynı adresten 15 dakikada en çok 5 şifre denemesi yapılabilir.
- Kaydedilen her alan sunucuda doğrulanır; yalnızca JPEG, PNG ve WebP görseller (en çok 4 MB) kabul edilir.

### Yerelde denemek

```bash
ADMIN_PASSWORD='en-az-10-karakter' CONTENT_FILE=./content.local.json UPLOAD_LOCAL=1 npm run dev
```
