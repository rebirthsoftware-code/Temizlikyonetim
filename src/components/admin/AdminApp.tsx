"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { locales, localeNames, type Locale } from "@/i18n";
import { blankService, cleanImages, cleanServices, cleanSite, cleanTheme, conform, mergeDict, SLUG, type Images, type ServiceMeta, type Site, type Theme } from "@/content/model";
import Tree from "./Tree";
import { btnCls, Card, Field, ghostCls, ImagePicker, inputCls, Text } from "./ui";

type Rec = Record<string, unknown>;
type DictLike = Rec & { services: Record<string, typeof blankService> };
type Base = { site: Site; images: Images; theme: Theme; services: ServiceMeta[]; dict: Record<Locale, DictLike>; legal: Record<Locale, Rec> };
type Draft = { site: Site; images: Images; theme: Theme; services: ServiceMeta[]; dict: Record<Locale, DictLike>; legal: Record<Locale, Rec> };
type Status = { password: boolean; store: boolean; uploads: boolean; loggedIn: boolean };

const tabs = [
  ["general", "Genel ve iletişim"],
  ["images", "Görseller"],
  ["services", "Hizmetler"],
  ["texts", "Sayfa metinleri"],
  ["legal", "Yasal metinler"],
  ["colors", "Renkler"],
] as const;
type Tab = (typeof tabs)[number][0];

const sections: [string, string][] = [
  ["home", "Ana sayfa"], ["servicesPage", "Hizmetler sayfası"], ["ecoPage", "Eco temizlik sayfası"], ["aboutPage", "Hakkımızda sayfası"],
  ["processPage", "Nasıl çalışır sayfası"], ["steps", "Çalışma adımları"], ["faq", "Sık sorulan sorular"], ["contactPage", "İletişim sayfası"],
  ["nav", "Menü"], ["common", "Ortak düğme ve ifadeler"], ["wa", "WhatsApp hazır mesajları"], ["footer", "Alt bilgi"], ["meta", "Arama motoru başlığı (SEO)"],
];
const colorNames: Record<keyof Theme, string> = {
  paper: "Sayfa zemini", cream: "İkinci zemin", ink: "Yazı", muted: "Soluk yazı", olive: "Vurgu yeşili", deep: "Koyu yeşil (düğmeler)", gold: "Altın", sage: "Açık yeşil", line: "Çizgiler",
};
const imageNames: [keyof Images, string, string][] = [
  ["hero", "Ana sayfa açılış fotoğrafı", "Dikey kemerli pencerede görünür; dikey ya da kare fotoğraf en iyi sonucu verir."],
  ["expand", "Ana sayfadaki büyüyen fotoğraf", "Tüm ekranı kaplar; yatay ve yüksek çözünürlüklü olmalı."],
  ["about", "Hakkımızda sayfası fotoğrafı", ""],
  ["logo", "Logo (alt bilgi ve Hakkımızda)", "Şeffaf zeminli PNG önerilir."],
  ["logoMark", "Logo simgesi (üst menü, açılış, sekme simgesi)", "Yazısız, şeffaf zeminli PNG önerilir."],
];
const trMap: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
const slugify = (v: string) =>
  v.toLowerCase().replace(/[çğıöşü]/g, (c) => trMap[c]).normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);

const errors: Record<string, string> = {
  wrong: "Şifre yanlış.",
  rate: "Çok fazla deneme yapıldı. 15 dakika sonra yeniden deneyin.",
  setup: "Kurulum tamamlanmamış.",
  auth: "Oturum süresi doldu, yeniden giriş yapın.",
  size: "İçerik çok büyük.",
  store: "Veritabanına yazılamadı.",
  origin: "İstek reddedildi.",
};

function buildDraft(base: Base, ov: Rec): Draft {
  const dictOv = (ov.dict ?? {}) as Rec;
  const legalOv = (ov.legal ?? {}) as Rec;
  return {
    site: cleanSite(ov.site),
    images: cleanImages(ov.images),
    theme: cleanTheme(ov.theme),
    services: cleanServices(ov.services),
    dict: Object.fromEntries(locales.map((l) => [l, mergeDict(base.dict[l], dictOv[l])])) as Draft["dict"],
    legal: Object.fromEntries(locales.map((l) => [l, conform(base.legal[l], legalOv[l])])) as Draft["legal"],
  };
}

export default function AdminApp() {
  const [status, setStatus] = useState<Status | null>(null);
  const [base, setBase] = useState<Base | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [tab, setTab] = useState<Tab>("general");
  const [lang, setLang] = useState<Locale>("tr");
  const [section, setSection] = useState("home");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const loadContent = useCallback(async () => {
    const res = await fetch("/api/admin/content", { cache: "no-store" });
    if (!res.ok) return false;
    const data = (await res.json()) as { base: Base; overrides: Rec };
    setBase(data.base);
    setDraft(buildDraft(data.base, data.overrides ?? {}));
    setDirty(false);
    return true;
  }, []);

  useEffect(() => {
    (async () => {
      const s = (await fetch("/api/admin/status", { cache: "no-store" }).then((r) => r.json())) as Status;
      if (s.loggedIn) await loadContent();
      setStatus(s);
    })().catch(() => setStatus({ password: false, store: false, uploads: false, loggedIn: false }));
  }, [loadContent]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = useCallback((fn: (d: Draft) => Draft) => {
    setDraft((d) => (d ? fn(d) : d));
    setDirty(true);
    setNotice(null);
  }, []);

  async function save() {
    if (!draft) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && base) {
        setDraft(buildDraft(base, data.overrides ?? {}));
        setDirty(false);
        setNotice({ ok: true, text: "Kaydedildi. Site güncellendi." });
      } else {
        if (res.status === 401) setStatus((s) => (s ? { ...s, loggedIn: false } : s));
        setNotice({ ok: false, text: errors[data.error] ?? "Kaydedilemedi." });
      }
    } catch {
      setNotice({ ok: false, text: "Bağlantı kurulamadı." });
    }
    setSaving(false);
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => null);
    setDraft(null);
    setStatus((s) => (s ? { ...s, loggedIn: false } : s));
  }

  if (!status) return <p className="p-10 text-center text-muted">Yükleniyor…</p>;
  if (!status.loggedIn || !draft || !base)
    return <Login status={status} onDone={async () => { if (await loadContent()) setStatus((s) => (s ? { ...s, loggedIn: true } : s)); }} />;

  const rtl = lang === "ar";
  const langBar = (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-deep">Dil:</span>
      {locales.map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} className={`rounded-full border px-4 py-1.5 text-sm ${l === lang ? "border-deep bg-deep font-semibold text-paper" : "border-line bg-paper"}`}>
          {localeNames[l]}
        </button>
      ))}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-32 pt-6 md:px-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-3xl font-medium text-deep">{draft.site.brand} yönetim paneli</p>
          <p className="text-sm text-muted">Değişiklikler “Kaydet”e bastığınızda yayına girer.</p>
        </div>
        <div className="flex gap-2">
          <a href="/tr" target="_blank" rel="noopener noreferrer" className={ghostCls}>Siteyi aç</a>
          <button type="button" className={ghostCls} onClick={logout}>Çıkış</button>
        </div>
      </header>

      {(!status.store || !status.uploads) && (
        <p className="mt-5 rounded-2xl border border-gold bg-paper p-4 text-sm">
          {!status.store && <span className="block"><b>Veritabanı bağlı değil:</b> değişiklikler kaydedilemez. Vercel projenize Upstash Redis ekleyin.</span>}
          {!status.uploads && <span className="block"><b>Görsel deposu bağlı değil:</b> fotoğraf yüklenemez. Vercel projenize Blob deposu ekleyin.</span>}
        </p>
      )}

      <nav className="mt-6 flex flex-wrap gap-2">
        {tabs.map(([id, name]) => (
          <button key={id} type="button" onClick={() => setTab(id)} className={`rounded-full border px-4 py-2 text-sm font-medium ${tab === id ? "border-deep bg-deep text-paper" : "border-line bg-paper hover:border-deep"}`}>
            {name}
          </button>
        ))}
      </nav>

      <div className="mt-6 grid gap-6">
        {tab === "general" && <General draft={draft} update={update} />}
        {tab === "images" && (
          <Card title="Site görselleri" text="JPEG, PNG ya da WebP; en çok 4 MB. Hizmet fotoğrafları “Hizmetler” sekmesindedir.">
            {imageNames.map(([k, name, hint]) => (
              <ImagePicker key={k} label={name} hint={hint} value={draft.images[k]} fallback={base.images[k]} onChange={(v) => update((d) => ({ ...d, images: { ...d.images, [k]: v ?? base.images[k] } }))} />
            ))}
          </Card>
        )}
        {tab === "services" && <>{langBar}<Services draft={draft} base={base} lang={lang} rtl={rtl} update={update} /></>}
        {tab === "texts" && (
          <>
            {langBar}
            <div className="grid gap-6 md:grid-cols-[230px_1fr]">
              <div className="flex flex-wrap gap-2 md:flex-col md:flex-nowrap">
                {sections.map(([id, name]) => (
                  <button key={id} type="button" onClick={() => setSection(id)} className={`rounded-xl border px-3.5 py-2 text-start text-sm ${section === id ? "border-olive bg-sage font-semibold text-deep" : "border-line bg-paper"}`}>
                    {name}
                  </button>
                ))}
              </div>
              <Card title={sections.find(([id]) => id === section)?.[1] ?? ""} text={lang === "tr" ? undefined : "Her alanın altında Türkçe karşılığı gösterilir."}>
                <Tree
                  label=""
                  value={draft.dict[lang][section]}
                  template={base.dict[lang][section]}
                  hint={lang === "tr" ? undefined : draft.dict.tr[section]}
                  rtl={rtl}
                  onChange={(v) => update((d) => ({ ...d, dict: { ...d.dict, [lang]: { ...d.dict[lang], [section]: v } } }))}
                />
              </Card>
            </div>
          </>
        )}
        {tab === "legal" && (
          <>
            {langBar}
            <p className="rounded-2xl border border-line bg-paper p-4 text-sm text-muted">
              Metinlerde geçen <code>{"{controller}"}</code> ifadesinin yerine sitede işletme unvanınız yazılır. Yasal metinleri değiştirmeden önce bir hukukçuya danışmanız önerilir.
            </p>
            <Card title="Yasal metinler">
              <Tree label="" value={draft.legal[lang]} template={base.legal[lang]} hint={lang === "tr" ? undefined : draft.legal.tr} rtl={rtl} onChange={(v) => update((d) => ({ ...d, legal: { ...d.legal, [lang]: v as Rec } }))} />
            </Card>
          </>
        )}
        {tab === "colors" && (
          <Card title="Renkler" text="Sitenin ana renkleri. Akan arka plan dokusu ve köpükler sabit renklidir.">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(Object.keys(colorNames) as (keyof Theme)[]).map((k) => (
                <label key={k} className="flex items-center gap-3 rounded-xl border border-line p-3">
                  <input type="color" value={draft.theme[k]} onChange={(e) => update((d) => ({ ...d, theme: { ...d.theme, [k]: e.target.value } }))} className="h-10 w-12 flex-none cursor-pointer rounded border-0 bg-transparent p-0" />
                  <span className="text-sm"><b className="block text-deep">{colorNames[k]}</b><span className="text-muted">{draft.theme[k]}</span></span>
                </label>
              ))}
            </div>
            <button type="button" className={`${ghostCls} justify-self-start`} onClick={() => update((d) => ({ ...d, theme: base.theme }))}>Varsayılan renklere dön</button>
          </Card>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
          <p role="status" className={`text-sm ${notice ? (notice.ok ? "font-semibold text-olive" : "font-semibold text-red-700") : "text-muted"}`}>
            {notice?.text ?? (dirty ? "Kaydedilmemiş değişiklikler var." : "Tüm değişiklikler kayıtlı.")}
          </p>
          <div className="flex gap-2">
            <button type="button" className={ghostCls} disabled={!dirty || saving} onClick={() => { if (window.confirm("Kaydedilmemiş değişiklikler silinsin mi?")) loadContent(); }}>Vazgeç</button>
            <button type="button" className={btnCls} disabled={!dirty || saving || !status.store} onClick={save}>{saving ? "Kaydediliyor…" : "Kaydet"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function General({ draft, update }: { draft: Draft; update: (fn: (d: Draft) => Draft) => void }) {
  const s = draft.site;
  const set = (k: keyof Site, v: string) => update((d) => ({ ...d, site: { ...d.site, [k]: v } }));
  const setLegal = (k: keyof Site["legal"], v: string) => update((d) => ({ ...d, site: { ...d.site, legal: { ...d.site.legal, [k]: v } } }));
  const legal: [keyof Site["legal"], string][] = [
    ["owner", "Ticaret unvanı ya da ad soyad"], ["address", "Adres"], ["taxOffice", "Vergi dairesi"], ["taxNo", "Vergi numarası"], ["mersis", "MERSİS numarası (şirketler)"], ["email", "E-posta"], ["kep", "KEP adresi"],
  ];
  return (
    <>
      <Card title="Marka">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Marka adı"><Text value={s.brand} onChange={(v) => set("brand", v)} /></Field>
          <Field label="Slogan"><Text value={s.tagline} onChange={(v) => set("tagline", v)} /></Field>
          <Field label="Site adresi" hint="https:// ile başlamalı. Arama motorları için kullanılır."><Text value={s.url} onChange={(v) => set("url", v)} /></Field>
        </div>
      </Card>
      <Card title="İletişim" text="Sitedeki tüm WhatsApp düğmeleri bu numaraya gider.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="WhatsApp numarası" hint="Ülke koduyla, yalnızca rakam. Örnek: 905321234567"><input inputMode="numeric" value={s.whatsapp} onChange={(e) => set("whatsapp", e.target.value.replace(/\D/g, ""))} className={inputCls} /></Field>
          <Field label="Telefonun sitede görünen yazılışı" hint="Örnek: +90 532 123 45 67"><Text value={s.phoneText} onChange={(v) => set("phoneText", v)} /></Field>
          <Field label="Hizmet bölgesi" hint="Boş bırakılırsa sitede görünmez."><Text value={s.area} onChange={(v) => set("area", v)} /></Field>
          <Field label="Çalışma saatleri" hint="Boş bırakılırsa sitede görünmez."><Text value={s.hours} onChange={(v) => set("hours", v)} /></Field>
          <Field label="Instagram adresi" hint="https:// ile başlamalı. Boşsa görünmez."><Text value={s.instagram} onChange={(v) => set("instagram", v)} /></Field>
        </div>
      </Card>
      <Card title="İşletme bilgileri" text="“Yasal bilgiler” sayfasında gösterilir. Boş bırakılan satır sitede görünmez.">
        <div className="grid gap-5 sm:grid-cols-2">
          {legal.map(([k, name]) => (
            <Field key={k} label={name}><Text value={s.legal[k]} onChange={(v) => setLegal(k, v)} /></Field>
          ))}
          <Field label="Yasal metinlerin güncellenme tarihi" hint="GG.AA.YYYY"><Text value={s.legalUpdated} onChange={(v) => set("legalUpdated", v)} /></Field>
        </div>
      </Card>
    </>
  );
}

function Services({ draft, base, lang, rtl, update }: { draft: Draft; base: Base; lang: Locale; rtl: boolean; update: (fn: (d: Draft) => Draft) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const [name, setName] = useState("");
  const builtin = useMemo(() => new Map(base.services.map((s) => [s.slug, s.photo])), [base]);
  const setList = (fn: (list: ServiceMeta[]) => ServiceMeta[]) => update((d) => ({ ...d, services: fn(d.services) }));
  const patch = (slug: string, p: Partial<ServiceMeta>) => setList((list) => list.map((s) => (s.slug === slug ? { ...s, ...p } : s)));
  const move = (i: number, by: number) =>
    setList((list) => {
      const next = [...list];
      const j = i + by;
      if (j < 0 || j >= next.length) return list;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  const slug = slugify(name);
  const taken = draft.services.some((s) => s.slug === slug);
  const canAdd = SLUG.test(slug) && !taken && draft.services.length < 30;

  function add() {
    update((d) => ({
      ...d,
      services: [...d.services, { slug, photo: null }],
      dict: Object.fromEntries(locales.map((l) => [l, { ...d.dict[l], services: { ...d.dict[l].services, [slug]: { ...blankService, name: l === "tr" ? name.trim() : "" } } }])) as Draft["dict"],
    }));
    setOpen(slug);
    setName("");
  }
  function remove(s: string) {
    if (!window.confirm("Bu hizmet ve metinleri silinsin mi?")) return;
    update((d) => ({
      ...d,
      services: d.services.filter((x) => x.slug !== s),
      dict: Object.fromEntries(locales.map((l) => { const rest = { ...d.dict[l].services }; delete rest[s]; return [l, { ...d.dict[l], services: rest }]; })) as Draft["dict"],
    }));
  }

  return (
    <>
      <Card title="Hizmetler" text="Sıralama sitedeki sırayı belirler. Gizlenen hizmet sitede görünmez ama metinleri saklanır.">
        <div className="grid gap-3">
          {draft.services.map((s, i) => {
            const text = draft.dict[lang].services[s.slug] ?? blankService;
            const title = text.name || draft.dict.tr.services[s.slug]?.name || s.slug;
            const custom = !builtin.has(s.slug);
            return (
              <div key={s.slug} className={`rounded-2xl border p-4 ${s.hidden ? "border-line bg-cream/70 opacity-70" : "border-line bg-paper"}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="w-7 text-sm font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <b className="flex-1 text-deep" dir={rtl ? "rtl" : undefined}>{title}{custom && <span className="ms-2 rounded-full bg-sage px-2 py-0.5 text-xs font-medium">yeni</span>}</b>
                  <button type="button" aria-label="Yukarı taşı" className="h-9 w-9 rounded-full border border-line disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                  <button type="button" aria-label="Aşağı taşı" className="h-9 w-9 rounded-full border border-line disabled:opacity-30" disabled={i === draft.services.length - 1} onClick={() => move(i, 1)}>↓</button>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!s.hidden} onChange={(e) => patch(s.slug, { hidden: !e.target.checked })} /> Sitede göster</label>
                  <button type="button" className={ghostCls} onClick={() => setOpen(open === s.slug ? null : s.slug)}>{open === s.slug ? "Kapat" : "Düzenle"}</button>
                  {custom && <button type="button" className={`${ghostCls} !text-red-700`} onClick={() => remove(s.slug)}>Sil</button>}
                </div>
                {open === s.slug && (
                  <div className="mt-5 grid gap-5 border-t border-line pt-5">
                    <ImagePicker label="Hizmet fotoğrafı" hint="Fotoğraf yoksa sitede çizim gösterilir." value={s.photo} fallback={builtin.get(s.slug) ?? null} onChange={(v) => patch(s.slug, { photo: v })} />
                    <Tree
                      label=""
                      value={text}
                      template={blankService}
                      hint={lang === "tr" ? undefined : draft.dict.tr.services[s.slug]}
                      rtl={rtl}
                      onChange={(v) => update((d) => ({ ...d, dict: { ...d.dict, [lang]: { ...d.dict[lang], services: { ...d.dict[lang].services, [s.slug]: v as typeof blankService } } } }))}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>
      <Card title="Yeni hizmet ekle" text="Önce Türkçe adını yazın; açıklamaları ve diğer dilleri ekledikten sonra düzenleyebilirsiniz. Bir dilde metin yoksa o dilde Türkçesi gösterilir.">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[240px] flex-1"><Field label="Hizmetin adı" hint={slug ? `Adres: /services/${slug}${taken ? " (bu adres kullanılıyor)" : ""}` : undefined}><Text value={name} onChange={setName} placeholder="Örnek: Ofis temizliği" /></Field></div>
          <button type="button" className={btnCls} disabled={!canAdd} onClick={add}>Ekle</button>
        </div>
      </Card>
    </>
  );
}

function Login({ status, onDone }: { status: Status; onDone: () => Promise<void> }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      if (res.ok) await onDone();
      else setError(errors[(await res.json().catch(() => ({}))).error] ?? "Giriş yapılamadı.");
    } catch {
      setError("Bağlantı kurulamadı.");
    }
    setBusy(false);
  }
  return (
    <div className="grid min-h-screen place-items-center p-5">
      <div className="w-full max-w-[420px] rounded-[26px] border border-line bg-paper p-7 md:p-9">
        <p className="font-display text-4xl font-medium text-deep">Yönetim paneli</p>
        {status.password ? (
          <div className="mt-6 grid gap-4">
            <Field label="Şifre">
              <input type="password" autoComplete="current-password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && password) submit(); }} className={inputCls} />
            </Field>
            {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
            <button type="button" className={btnCls} disabled={busy || !password} onClick={submit}>{busy ? "Giriş yapılıyor…" : "Giriş yap"}</button>
          </div>
        ) : (
          <div className="mt-5 grid gap-3 text-sm text-muted">
            <p><b className="text-deep">Panel henüz kurulmamış.</b> Vercel projenizin ayarlarında şu adımları tamamlayın:</p>
            <ol className="grid list-decimal gap-2 ps-5">
              <li>Environment Variables bölümüne <code>ADMIN_PASSWORD</code> adıyla en az 10 karakterlik bir şifre ekleyin.</li>
              <li>Storage bölümünden bir <b>Upstash Redis</b> veritabanı ve bir <b>Blob</b> deposu oluşturup projeye bağlayın.</li>
              <li>Projeyi yeniden yayınlayın (Redeploy).</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
