import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/i18n";
import { getContent } from "@/content";
import { load, pageMeta } from "@/lib/page";
import Bubbles from "@/components/Bubbles";
import MessageBuilder from "@/components/MessageBuilder";
import { Arrow, Check, ServiceIcon } from "@/components/icons";
import { Lines, Parallax, Reveal, Stagger, StaggerItem, Unveil } from "@/components/motion";

type Props = { params: Promise<{ lang: string; slug: string }> };

/* Panelden eklenen yeni hizmetlerin sayfası ilk ziyarette üretilir. */
export const dynamicParams = true;
export async function generateStaticParams() {
  const { services } = await getContent();
  return locales.flatMap((lang) => services.map(({ slug }) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { lang, d, services } = await load(params);
  if (!services.some((s) => s.slug === slug)) return {};
  return pageMeta(lang, `/services/${slug}`, d.services[slug].name, d.services[slug].short);
}

export default async function Service({ params }: Props) {
  const { slug } = await params;
  const { lang, d, services } = await load(params);
  const index = services.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const s = d.services[slug];
  const p = d.servicesPage;
  const photo = services[index].photo;
  const next = services[(index + 1) % services.length].slug;

  return (
    <>
      <section className="relative overflow-hidden pt-[150px] md:pt-[190px]">
        <Bubbles count={10} />
        <div className="wrap relative">
          <Reveal y={12}>
            <Link href={`/${lang}/services`} className="eyebrow link-line">
              {p.eyebrow} · {String(index + 1).padStart(2, "0")}
            </Link>
          </Reveal>
          <h1 className="mt-6 text-[clamp(50px,10vw,150px)]">
            <Lines lines={[s.name]} delay={0.1} />
          </h1>
          <Reveal delay={0.35}>
            <p className="mt-7 max-w-[52ch] text-lg text-muted md:text-xl">{s.lead || s.short}</p>
          </Reveal>
        </div>
        <div className="wrap relative mt-12 md:mt-16">
          <Unveil delay={0.2} className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-sage md:aspect-[2/1]">
            {photo ? (
              <Parallax amount={36} className="absolute -inset-y-[8%] inset-x-0">
                <Image src={photo} alt="" fill priority sizes="(min-width: 1280px) 1180px, 100vw" className="object-cover" />
              </Parallax>
            ) : (
              <div className="grid h-full place-items-center text-olive">
                <div className="arch grid h-[70%] w-[min(40%,240px)] place-items-center bg-paper shadow-xl">
                  <ServiceIcon slug={slug} className="h-24 w-24" />
                </div>
              </div>
            )}
          </Unveil>
          {photo && <p className="mt-3 text-xs text-muted">{d.common.illustrative}</p>}
        </div>
      </section>

      <section className="wrap grid gap-14 py-24 md:grid-cols-[1fr_1.1fr] md:gap-20 md:py-36">
        <div>
          <Reveal>
            <p className="font-display text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.12] rtl:leading-[1.5]">{s.intro}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 border-t border-line pt-6">
            <p className="eyebrow">{p.suited}</p>
            <p className="mt-4 max-w-[44ch] text-muted">{s.suited}</p>
          </Reveal>
        </div>
        <div>
          <Reveal y={12}>
            <p className="eyebrow">{p.includes}</p>
          </Reveal>
          <Stagger className="mt-6 border-t border-line">
            {s.includes.map((it) => (
              <StaggerItem key={it} className="flex items-start gap-4 border-b border-line py-5">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full bg-sage text-deep">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-[17px]">{it}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-4 text-sm text-muted">{p.scopeNote}</p>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="wrap grid gap-10 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="text-[clamp(36px,5vw,68px)]">
              <Lines lines={[p.typesTitle]} onView />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[42ch] text-muted">{p.typesText}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="rounded-[28px] bg-paper p-7 md:p-10">
            <MessageBuilder
              compact
              initialService={slug}
              services={[{ id: slug, label: s.name }]}
              types={[
                { id: "std", label: d.common.standard },
                { id: "eco", label: d.common.eco },
              ]}
              labels={{ service: d.contactPage.pickService, type: d.contactPage.pickType, preview: d.contactPage.preview, send: d.common.askService }}
              templates={d.wa}
            />
          </Reveal>
        </div>
      </section>

      <Link href={`/${lang}/services/${next}`} className="group on-dark relative block overflow-hidden bg-deep text-paper">
        <div className="wrap flex items-center justify-between gap-6 py-16 md:py-24">
          <div>
            <p className="eyebrow">{d.common.next}</p>
            <p className="mt-4 font-display text-[clamp(40px,8vw,120px)] font-medium leading-none transition-transform duration-700 group-hover:translate-x-4 rtl:group-hover:-translate-x-4">
              {d.services[next].name}
            </p>
          </div>
          <span className="grid h-16 w-16 flex-none place-items-center rounded-full border border-paper/40 transition-all duration-500 group-hover:bg-paper group-hover:text-deep md:h-24 md:w-24">
            <Arrow className="h-7 w-7" />
          </span>
        </div>
      </Link>
    </>
  );
}
