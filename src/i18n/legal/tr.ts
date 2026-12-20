/* Yasal metinler. {controller} yerine src/config/site.ts içindeki işletme unvanı gelir.
   Bu metinler taslaktır; yayından önce bir hukukçuya gösterilmesi önerilir. */
const tr = {
  nav: { privacy: "Gizlilik ve KVKK", legal: "Yasal bilgiler" },
  eyebrow: "Yasal",
  updated: "Son güncelleme",
  privacy: {
    title: "Gizlilik ve KVKK aydınlatma metni",
    intro:
      "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (KVKK) 10. maddesi uyarınca, kişisel verilerinizin nasıl işlendiği konusunda sizi bilgilendirmek için hazırlanmıştır.",
    sections: [
      {
        h: "Veri sorumlusu",
        p: ["Kişisel verileriniz, veri sorumlusu sıfatıyla {controller} tarafından işlenir. İletişim bilgilerimiz Yasal bilgiler sayfasında yer alır."],
        list: [],
      },
      {
        h: "Bu sitede toplanan veriler",
        p: [
          "Bu sitede üyelik, form ya da ödeme adımı yoktur. Site çerez kullanmaz; analiz, reklam ya da izleme aracı içermez.",
          "Siteyi barındıran hizmet sağlayıcı, sitenin güvenli ve kesintisiz çalışması için IP adresi, tarayıcı türü ve erişim zamanı gibi teknik kayıtları tutabilir.",
        ],
        list: [],
      },
      {
        h: "WhatsApp üzerinden bize yazdığınızda işlenen veriler",
        p: ["Bizimle yalnızca siz WhatsApp üzerinden iletişim kurduğunuzda kişisel veri işleriz. Bu durumda işlenebilecek veriler şunlardır:"],
        list: [
          "Adınız ve telefon numaranız",
          "Mesajlarınızın içeriği",
          "Hizmet istenen mekânın adresi ve mekâna ilişkin bilgiler",
          "Gönderdiğiniz fotoğraf ve videolar",
          "Hizmet verilmesi halinde fatura ve ödeme bilgileri",
        ],
      },
      {
        h: "İşleme amaçları",
        p: ["Verileriniz yalnızca şu amaçlarla işlenir:"],
        list: [
          "Talebinizi yanıtlamak ve teklif hazırlamak",
          "Randevu planlamak ve hizmeti sunmak",
          "Hizmet sonrası iletişimi yürütmek",
          "Faturalama gibi yasal yükümlülükleri yerine getirmek",
        ],
      },
      {
        h: "Hukuki sebepler",
        p: ["Verileriniz KVKK'nın 5. maddesinin 2. fıkrasındaki şu hukuki sebeplere dayanılarak işlenir:"],
        list: [
          "Bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması (m. 5/2-c)",
          "Hukuki yükümlülüğün yerine getirilmesi (m. 5/2-ç)",
          "Temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaat (m. 5/2-f)",
        ],
      },
      {
        h: "Verilerin aktarılması",
        p: [
          "Verileriniz satılmaz ve pazarlama amacıyla üçüncü kişilerle paylaşılmaz. Yalnızca hizmeti verecek ekip üyeleriyle ve yasal zorunluluk halinde yetkili kamu kurumlarıyla paylaşılabilir.",
          "WhatsApp, Meta Platforms tarafından sunulan bir hizmettir. WhatsApp üzerinden yaptığınız yazışmalar WhatsApp'ın kendi koşullarına ve gizlilik politikasına tabidir ve bu veriler yurt dışındaki sunucularda işlenebilir.",
        ],
        list: [],
      },
      {
        h: "Saklama süresi",
        p: ["Verileriniz, talebiniz sonuçlanana kadar ve ilgili mevzuatta öngörülen saklama süreleri boyunca tutulur. Süre dolduğunda silinir, yok edilir ya da anonim hale getirilir."],
        list: [],
      },
      {
        h: "Haklarınız",
        p: ["KVKK'nın 11. maddesi uyarınca şu haklara sahipsiniz:"],
        list: [
          "Kişisel verilerinizin işlenip işlenmediğini öğrenme",
          "İşlenmişse buna ilişkin bilgi talep etme",
          "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
          "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme",
          "Eksik veya yanlış işlenmişse düzeltilmesini isteme",
          "Kanun'daki şartlar çerçevesinde silinmesini veya yok edilmesini isteme",
          "Düzeltme ve silme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme",
          "Otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme",
          "Kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme",
        ],
      },
      {
        h: "Başvuru",
        p: ["Haklarınıza ilişkin taleplerinizi Yasal bilgiler sayfasındaki iletişim kanallarından bize iletebilirsiniz. Başvurunuz en geç otuz gün içinde yanıtlanır."],
        list: [],
      },
      {
        h: "Çerezler",
        p: ["Bu site çerez kullanmaz ve cihazınızda izleme amaçlı bilgi saklamaz. Dil tercihiniz adres çubuğundaki dil kodu üzerinden belirlenir."],
        list: [],
      },
    ],
  },
  legal: {
    title: "Yasal bilgiler",
    intro: "Bu sitenin sahibi olan işletmeye ilişkin bilgiler ve sitenin kullanım koşulları.",
    companyTitle: "İşletme bilgileri",
    fields: {
      owner: "Unvan",
      address: "Adres",
      taxOffice: "Vergi dairesi",
      taxNo: "Vergi numarası",
      mersis: "MERSİS numarası",
      email: "E-posta",
      kep: "KEP adresi",
      phone: "Telefon (WhatsApp)",
    },
    sections: [
      {
        h: "Sitenin amacı",
        p: [
          "Bu site, {controller} tarafından sunulan temizlik hizmetlerini tanıtmak amacıyla hazırlanmıştır. Sitedeki bilgiler genel bilgilendirme niteliğindedir ve bağlayıcı bir teklif oluşturmaz.",
          "Hizmetin kapsamı, tarihi ve fiyatı, WhatsApp üzerinden yapılan görüşmede karşılıklı olarak teyit edilerek belirlenir.",
        ],
      },
      {
        h: "Görseller",
        p: ["Sitedeki fotoğraflar temsilîdir ve verilen hizmetlerin sonucunu göstermez. Fotoğrafların kaynak ve lisans bilgileri sayfa altında yer alır. Bazı görseller yapay zekâ ile üretilmiştir."],
      },
      {
        h: "Fikri haklar",
        p: ["Sitedeki marka, logo, metin ve tasarım {controller} işletmesine aittir. İzinsiz kopyalanamaz ve ticari amaçla kullanılamaz."],
      },
      {
        h: "Dış bağlantılar",
        p: ["Sitedeki düğmeler WhatsApp uygulamasını açar. WhatsApp'ın işleyişinden ve içeriğinden WhatsApp sorumludur."],
      },
      {
        h: "Uygulanacak hukuk",
        p: ["Bu sitenin kullanımından doğan uyuşmazlıklarda Türk hukuku uygulanır. Tüketicilerin yasal başvuru hakları saklıdır."],
      },
    ],
  },
};

export default tr;
export type LegalDict = typeof tr;
