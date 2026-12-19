"use client";

import { useState } from "react";
import { waLink, serviceMessage } from "@/lib/wa";
import { WhatsAppIcon } from "./icons";
import { useSite } from "./site-context";

type Option = { id: string; label: string };

const chip = (on: boolean) =>
  `rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-300 ${
    on ? "border-deep bg-deep text-paper" : "border-line bg-paper hover:border-deep"
  }`;

/** Seçimlere göre hazır WhatsApp mesajı kurar. Form değildir; hiçbir şey göndermez, yalnızca WhatsApp'ı açar. */
export default function MessageBuilder({
  services,
  types,
  labels,
  templates,
  initialService,
  compact = false,
}: {
  services: Option[];
  types: Option[];
  labels: { service: string; type: string; preview: string; send: string };
  templates: { general: string; service: string };
  initialService?: string;
  compact?: boolean;
}) {
  const { site } = useSite();
  const [service, setService] = useState<string | null>(initialService ?? null);
  const [type, setType] = useState<string | null>(null);
  const s = services.find((o) => o.id === service);
  const t = types.find((o) => o.id === type);
  const message = s ? serviceMessage(templates.service, s.label, t?.label) : t ? serviceMessage(templates.service, t.label) : templates.general;

  return (
    <div className="grid gap-7">
      {!compact && (
        <div role="group" aria-label={labels.service}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-olive rtl:tracking-normal">{labels.service}</p>
          <div className="flex flex-wrap gap-2">
            {services.map((o) => (
              <button key={o.id} type="button" aria-pressed={service === o.id} onClick={() => setService(service === o.id ? null : o.id)} className={chip(service === o.id)}>
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <div role="group" aria-label={labels.type}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-olive rtl:tracking-normal">{labels.type}</p>
        <div className="flex flex-wrap gap-2">
          {types.map((o) => (
            <button key={o.id} type="button" aria-pressed={type === o.id} onClick={() => setType(type === o.id ? null : o.id)} className={chip(type === o.id)}>
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-olive rtl:tracking-normal">{labels.preview}</p>
        <p aria-live="polite" className="rounded-[20px] rounded-es-md border border-line bg-sage/60 px-5 py-4 text-[15px]">
          {message}
        </p>
      </div>
      <a href={waLink(site.whatsapp, message)} target="_blank" rel="noopener noreferrer" className="btn self-start justify-self-start">
        <WhatsAppIcon />
        <span>{labels.send}</span>
      </a>
    </div>
  );
}
