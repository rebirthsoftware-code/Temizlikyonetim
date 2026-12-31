import type { Metadata } from "next";
import { load, pageMeta, type LangParams } from "@/lib/page";
import { waLink } from "@/lib/wa";
import MessageBuilder from "@/components/MessageBuilder";
import WaButton from "@/components/WaButton";
import { Magnetic, Reveal } from "@/components/motion";
import { PageHero } from "@/components/sections";
import { InstagramIcon } from "@/components/icons";
import { instagramHandle } from "@/content/model";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await load(params);
  return pageMeta(lang, "/contact", lang === "tr" ? "Bodrum Temizlik Hizmetleri – İletişim ve Teklif" : d.contactPage.title, d.contactPage.text);
}

export default async function Contact({ params }: LangParams) {
  const { d, site, services } = await load(params);
  const p = d.contactPage;
  const info = [
    { k: p.phone, v: site.phoneText, href: waLink(site.whatsapp, d.wa.general), ltr: true },
    ...(site.area ? [{ k: p.area, v: site.area }] : []),
    ...(site.hours ? [{ k: p.hours, v: site.hours }] : []),
    ...(site.instagram ? [{ k: "Instagram", v: instagramHandle(site.instagram), href: site.instagram, ltr: true, icon: true }] : []),
  ];
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text}>
        <Magnetic>
          <WaButton message={d.wa.general} className="!min-h-16 !px-10 !text-base">
            {d.common.whatsapp}
          </WaButton>
        </Magnetic>
      </PageHero>

      <section className="wrap grid gap-12 pb-24 md:grid-cols-[1fr_1.2fr] md:gap-20 md:pb-36">
        <Reveal>
          <dl className="border-t border-line">
            {info.map((it) => (
              <div key={it.k} className="border-b border-line py-6">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-olive rtl:tracking-normal">{it.k}</dt>
                <dd className="mt-2 font-display text-[clamp(30px,3.6vw,46px)] leading-tight">
                  {"href" in it && it.href ? (
                    <a href={it.href} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-3" dir="ltr">
                      {"icon" in it && it.icon && <InstagramIcon className="h-[0.8em] w-[0.8em] flex-none text-olive" />}
                      {it.v}
                    </a>
                  ) : (
                    it.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-[40ch] text-sm text-muted">{d.footer.note}</p>
        </Reveal>
        <Reveal delay={0.1} className="rounded-[32px] bg-cream p-7 md:p-12">
          <h2 className="text-[clamp(32px,4vw,52px)]">{p.builderTitle}</h2>
          <p className="mb-9 mt-4 max-w-[44ch] text-muted">{p.builderText}</p>
          <MessageBuilder
            services={services.map((s) => ({ id: s.slug, label: d.services[s.slug].name }))}
            types={[
              { id: "std", label: d.common.standard },
              { id: "eco", label: d.common.eco },
            ]}
            labels={{ service: p.pickService, type: p.pickType, preview: p.preview, send: p.send }}
            templates={d.wa}
          />
        </Reveal>
      </section>
    </>
  );
}
