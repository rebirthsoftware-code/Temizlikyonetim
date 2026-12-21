"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";

export const inputCls =
  "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors focus:border-olive";
export const btnCls =
  "inline-flex items-center justify-center gap-2 rounded-full bg-deep px-5 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-90 disabled:opacity-40";
export const ghostCls =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-deep disabled:opacity-40";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[13px] font-semibold text-deep">{label}</span>
      {children}
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Text({ value, onChange, rtl, placeholder }: { value: string; onChange: (v: string) => void; rtl?: boolean; placeholder?: string }) {
  const long = value.length > 70 || value.includes("\n");
  return long ? (
    <textarea dir={rtl ? "rtl" : undefined} value={value} placeholder={placeholder} rows={Math.min(10, Math.ceil(value.length / 80) + 1)} onChange={(e) => onChange(e.target.value)} className={inputCls} />
  ) : (
    <input dir={rtl ? "rtl" : undefined} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={inputCls} />
  );
}

export function Card({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <section className="rounded-[22px] border border-line bg-paper p-5 md:p-7">
      <h2 className="!font-body text-lg font-semibold text-deep">{title}</h2>
      {text && <p className="mt-1 text-sm text-muted">{text}</p>}
      <div className="mt-5 grid gap-5">{children}</div>
    </section>
  );
}

/** Görsel deposu (Vercel Blob) bağlı mı? Bağlı değilse yükleme düğmesi gösterilmez. */
export const UploadsContext = createContext(false);

const uploadErrors: Record<string, string> = {
  size: "Dosya 4 MB'tan büyük.",
  type: "Yalnızca JPEG, PNG ya da WebP yüklenebilir.",
  setup: "Görsel deposu bağlı değil (Vercel Blob).",
  auth: "Oturum süresi doldu, yeniden giriş yapın.",
};

/** Görsel seçici: önizleme, yükleme ve varsayılana dönme. */
export function ImagePicker({ label, value, fallback, onChange, hint }: { label: string; value: string | null; fallback: string | null; onChange: (v: string | null) => void; hint?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const shown = value ?? fallback;
  const canUpload = useContext(UploadsContext);
  const [name, setName] = useState("");
  const path = `/img/${name.trim().replace(/^\/?(public\/)?(img\/)?/, "")}`;
  const nameOk = /^\/img\/[A-Za-z0-9._-]+\.(jpe?g|png|webp)$/i.test(path);

  async function upload(file: File) {
    setBusy(true);
    setError("");
    const body = new FormData();
    body.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) onChange(data.url);
      else setError(uploadErrors[data.error] ?? "Yükleme başarısız oldu.");
    } catch {
      setError("Bağlantı kurulamadı.");
    }
    setBusy(false);
  }

  return (
    <div className="grid gap-2">
      <span className="text-[13px] font-semibold text-deep">{label}</span>
      <div className="flex flex-wrap items-center gap-4">
        <div className="grid h-24 w-36 flex-none place-items-center overflow-hidden rounded-xl border border-line bg-sage text-xs text-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {shown ? <img src={shown} alt="" className="h-full w-full object-cover" /> : "Görsel yok"}
        </div>
        <div className="flex flex-wrap gap-2">
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = ""; }} />
          {canUpload && (
            <button type="button" className={ghostCls} disabled={busy} onClick={() => input.current?.click()}>
              {busy ? "Yükleniyor…" : "Görsel yükle"}
            </button>
          )}
          {value !== fallback && (
            <button type="button" className={ghostCls} onClick={() => onChange(fallback)}>
              Varsayılana dön
            </button>
          )}
          {shown && fallback === null && (
            <button type="button" className={ghostCls} onClick={() => onChange(null)}>
              Kaldır
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Depodaki dosya adı, ör. villa-2.jpg"
          className="min-w-[220px] flex-1 rounded-xl border border-line bg-paper px-3 py-2 text-sm"
        />
        <button type="button" className={ghostCls} disabled={!nameOk} onClick={() => { onChange(path); setName(""); }}>
          Bu dosyayı kullan
        </button>
      </div>
      <span className="text-xs text-muted">
        Fotoğrafı GitHub deposunda <b>public/img</b> klasörüne ekleyin, sonra dosya adını buraya yazın. Yeni eklenen dosya yaklaşık 2 dakika sonra görünür.
        {value?.startsWith("/img/") ? ` Şu an: ${value}` : ""}
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Depodaki dosya adı, ör. villa-2.jpg"
          className="min-w-[220px] flex-1 rounded-xl border border-line bg-paper px-3 py-2 text-sm"
        />
        <button type="button" className={ghostCls} disabled={!nameOk} onClick={() => { onChange(path); setName(""); }}>
          Bu dosyayı kullan
        </button>
      </div>
      <span className="text-xs text-muted">
        Fotoğrafı GitHub deposunda <b>public/img</b> klasörüne ekleyin, sonra dosya adını buraya yazın. Yeni eklenen dosya yaklaşık 2 dakika sonra görünür.
        {value?.startsWith("/img/") ? ` Şu an: ${value}` : ""}
      </span>
      {hint && <span className="text-xs text-muted">{hint}</span>}
      {error && <span className="text-xs font-medium text-red-700">{error}</span>}
    </div>
  );
}
