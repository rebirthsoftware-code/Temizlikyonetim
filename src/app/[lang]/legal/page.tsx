import { site } from "@/config/site";
import { getLegal } from "@/i18n/legal";
import { load, pageMeta, type LangParams } from "@/lib/page";
import LegalBody from "@/components/LegalBody";
import { PageHero } from "@/components/sections";

export async function generateMetadata({ params }: LangParams) {
  const { lang } = await load(params);
  const l = await getLegal(lang);
  return pageMeta(lang, "/legal", l.legal.title, l.legal.intro);
}

export default async function Page({ params }: LangParams) {
  const { lang } = await load(params);
  const l = await getLegal(lang);
  return (
    <>
      <PageHero eyebrow={l.eyebrow} title={l.legal.title} text={l.legal.intro} />
      <LegalBody sections={l.legal.sections} updated={`${l.updated}: ${site.legalUpdated}`}>
        <section className="rounded-[24px] border border-line bg-cream p-7 md:p-10">
          <h2 className="text-[clamp(26px,3vw,38px)]">{l.legal.companyTitle}</h2>
          <dl className="mt-6 grid gap-x-8 gap-y-3 text-[15px] sm:grid-cols-[auto_1fr]">
            {(
              [
                ["owner", site.legal.owner || site.brand],
                ["address", site.legal.address],
                ["taxOffice", site.legal.taxOffice],
                ["taxNo", site.legal.taxNo],
                ["mersis", site.legal.mersis],
                ["email", site.legal.email],
                ["kep", site.legal.kep],
                ["phone", site.phoneText],
              ] as const
            )
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-semibold text-olive">{l.legal.fields[k]}</dt>
                  <dd dir={k === "phone" || k === "email" || k === "kep" ? "ltr" : undefined} className="rtl:text-right">
                    {v}
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      </LegalBody>
    </>
  );
}
