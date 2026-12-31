import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { load, pageMeta, type LangParams } from "@/lib/page";
import { Arrow, ServiceIcon } from "@/components/icons";
import { Parallax, Reveal, Unveil } from "@/components/motion";
import { FinalCta, PageHero } from "@/components/sections";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await load(params);
  return pageMeta(lang, "/services", lang === "tr" ? "Bodrum Profesyonel Temizlik Hizmetleri" : d.servicesPage.title, d.servicesPage.text);
}

export default async function Services({ params }: LangParams) {
  const { lang, d, services } = await load(params);
  const p = d.servicesPage;
  const two = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} />
      <section className="wrap grid gap-24 pb-24 md:gap-36 md:pb-36">
        {services.map(({ slug, photo }, i) => {
          const s = d.services[slug];
          const flip = i % 2 === 1;
          return (
            <article key={slug} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <Link href={`/${lang}/services/${slug}`} className={`group block ${flip ? "md:order-2" : ""}`} aria-label={s.name}>
                <Unveil className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-sage">
                  {photo ? (
                    <Parallax amount={34} className="absolute -inset-y-[10%] inset-x-0">
                      <Image
                        src={photo}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      />
                    </Parallax>
                  ) : (
                    <div className="grid h-full place-items-center text-olive">
                      <div className="arch grid h-[62%] w-[38%] place-items-center bg-paper shadow-xl">
                        <ServiceIcon slug={slug} className="h-20 w-20" />
                      </div>
                    </div>
                  )}
                </Unveil>
              </Link>
              <Reveal delay={0.1}>
                <span className="text-sm text-gold [font-variant-numeric:tabular-nums]">{two(i + 1)} / {two(services.length)}</span>
                <h2 className="mt-3 text-[clamp(38px,5.4vw,76px)]">{s.name}</h2>
                <p className="mt-5 max-w-[48ch] text-muted">{s.intro}</p>
                <Link href={`/${lang}/services/${slug}`} className="btn btn-ghost mt-8">
                  <span>{d.common.details}</span>
                  <Arrow />
                </Link>
              </Reveal>
            </article>
          );
        })}
      </section>
      <FinalCta title={d.home.final.title} sub={d.home.final.sub} cta={d.home.final.cta} message={d.wa.general} />
    </>
  );
}
