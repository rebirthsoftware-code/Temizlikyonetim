import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/i18n";
import { getContent } from "@/content";
import { load, pageMeta } from "@/lib/page";
import Bubbles from "@/components/Bubbles";
import MessageBuilder from "@/components/MessageBuilder";
import { Arrow, ServiceIcon, Spark } from "@/components/icons";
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
  const { name, short } = d.services[slug];
  const title = lang === "tr" ? `Bodrum ${name}` : name;
  return pageMeta(lang, `/services/${slug}`, title, short);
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
      <section className="relative overflow-hidden pb-20 pt-[150px] md:pb-28 md:pt-[190px]">
        <Bubbles count={10} />
        <div className="wrap relative">
          <Reveal y={12}>
            <Link href={`/${lang}/services`} className="eyebrow link-line">
              {p.eyebrow}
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

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-6">
            <StaggerItem className="rounded-[24px] bg-cream p-6 md:p-8">
              <Spark className="h-8 w-8 text-olive" />
              <h2 className="mt-4 text-[22px] !font-semibold md:text-[26px]">{p.cards.std.t}</h2>
              <p className="mt-2 max-w-[34ch] text-muted">{p.cards.std.d}</p>
            </StaggerItem>
            <StaggerItem className="rounded-[24px] bg-sage p-6 md:p-8">
              <svg viewBox="0 0 24 24" aria-hidden className="h-8 w-8 text-olive" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 4C10 4 5 9 5 15c0 1.6.5 3 1.2 4C13 19 20 14 20 4z" />
                <path d="M4 20c2.5-5 6.5-9 12-12" />
              </svg>
              <h2 className="mt-4 text-[22px] !font-semibold md:text-[26px]">{p.cards.eco.t}</h2>
              <p className="mt-2 max-w-[34ch] text-muted">{p.cards.eco.d}</p>
            </StaggerItem>
          </Stagger>

          <Reveal delay={0.1} className="mt-4 rounded-[24px] border border-line bg-paper p-6 md:mt-6 md:p-10">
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
