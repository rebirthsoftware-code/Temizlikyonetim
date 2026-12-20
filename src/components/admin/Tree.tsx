"use client";

import { Text, ghostCls } from "./ui";

const names: Record<string, string> = {
  title: "Başlık", text: "Metin", eyebrow: "Üst etiket", sub: "Alt metin", note: "Not", name: "Ad", short: "Kısa açıklama",
  intro: "Tanıtım", includes: "Kapsam maddeleri", suited: "Kimler için uygun", items: "Maddeler", t: "Başlık", d: "Açıklama",
  q: "Soru", a: "Yanıt", h: "Başlık", p: "Paragraflar", list: "Liste", description: "Açıklama", cta: "Düğme yazısı", main: "Ana metin", mission: "Misyon", vision: "Vizyon", cta2: "İkinci düğme yazısı", cards: "Standard / Eco kutuları", lead: "Hizmet sayfası giriş yazısı (boşsa kısa açıklama)", options: "Standard / Eco tanıtımı", std: "Standard", eco: "Eco",
  hero: "Açılış", types: "Temizlik seçenekleri", services: "Hizmetler", why: "Neden biz", process: "Nasıl çalışır", final: "Son çağrı",
  compare: "Önce / sonra (kullanılmıyor)", sections: "Bölümler", fields: "Alan adları", privacy: "Gizlilik ve KVKK", legal: "Yasal bilgiler",
  nav: "Menü", updated: "Güncelleme etiketi", companyTitle: "İşletme bilgileri başlığı",
};
export const labelOf = (k: string) => names[k] ?? k;

const plain = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const blank = (t: unknown): unknown =>
  typeof t === "string" ? "" : Array.isArray(t) ? [] : plain(t) ? Object.fromEntries(Object.entries(t).map(([k, v]) => [k, blank(v)])) : "";

type Props = { label: string; value: unknown; template: unknown; hint?: unknown; rtl?: boolean; onChange: (v: unknown) => void; depth?: number };

/** Metin ağacını olduğu gibi forma çevirir: yazı, liste, tekrar eden öğe ve alt bölüm. */
export default function Tree({ label, value, template, hint, rtl, onChange, depth = 0 }: Props) {
  if (typeof value === "string") {
    return (
      <label className="grid gap-1.5">
        <span className="text-[13px] font-semibold text-deep">{label}</span>
        <Text value={value} rtl={rtl} onChange={onChange} />
        {typeof hint === "string" && hint && hint !== value && <span className="text-xs text-muted">Türkçesi: {hint}</span>}
      </label>
    );
  }

  if (Array.isArray(value)) {
    const tpl = Array.isArray(template) ? template[0] : undefined;
    const hints = Array.isArray(hint) ? hint : [];
    const set = (i: number, v: unknown) => onChange(value.map((x, j) => (j === i ? v : x)));
    const remove = (i: number) => onChange(value.filter((_, j) => j !== i));
    const move = (i: number, by: number) => {
      const next = [...value];
      const j = i + by;
      if (j < 0 || j >= next.length) return;
      [next[i], next[j]] = [next[j], next[i]];
      onChange(next);
    };
    return (
      <div className="grid gap-2">
        <span className="text-[13px] font-semibold text-deep">{label}</span>
        <div className="grid gap-2.5">
          {value.map((item, i) => (
            <div key={i} className={`flex items-start gap-2 ${plain(item) ? "rounded-2xl border border-line bg-cream/60 p-4" : ""}`}>
              <div className="grid flex-1 gap-3">
                {plain(item) ? (
                  Object.keys(item).map((k) => (
                    <Tree key={k} label={labelOf(k)} value={item[k]} template={plain(tpl) ? tpl[k] : undefined} hint={plain(hints[i]) ? (hints[i] as Record<string, unknown>)[k] : undefined} rtl={rtl} onChange={(v) => set(i, { ...item, [k]: v })} depth={depth + 1} />
                  ))
                ) : (
                  <Text value={String(item)} rtl={rtl} onChange={(v) => set(i, v)} />
                )}
              </div>
              <div className="flex flex-none gap-1 pt-1">
                <button type="button" aria-label="Yukarı taşı" className="h-8 w-8 rounded-full border border-line bg-paper text-sm disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                <button type="button" aria-label="Aşağı taşı" className="h-8 w-8 rounded-full border border-line bg-paper text-sm disabled:opacity-30" disabled={i === value.length - 1} onClick={() => move(i, 1)}>↓</button>
                <button type="button" aria-label="Sil" className="h-8 w-8 rounded-full border border-line bg-paper text-sm text-red-700" onClick={() => remove(i)}>×</button>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className={`${ghostCls} justify-self-start`} onClick={() => onChange([...value, plain(tpl) ? blank(tpl) : ""])}>
          + Ekle
        </button>
      </div>
    );
  }

  if (plain(value)) {
    const body = (
      <div className="grid gap-4">
        {Object.keys(value).map((k) => (
          <Tree key={k} label={labelOf(k)} value={value[k]} template={plain(template) ? template[k] : undefined} hint={plain(hint) ? hint[k] : undefined} rtl={rtl} onChange={(v) => onChange({ ...value, [k]: v })} depth={depth + 1} />
        ))}
      </div>
    );
    if (depth === 0) return body;
    return (
      <fieldset className="rounded-2xl border border-line p-4">
        <legend className="px-2 text-sm font-semibold text-olive">{label}</legend>
        {body}
      </fieldset>
    );
  }
  return null;
}
