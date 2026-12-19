import { site } from "@/config/site";
import { getLegal } from "@/i18n/legal";
import { load, pageMeta, type LangParams } from "@/lib/page";
import LegalBody from "@/components/LegalBody";
import { PageHero } from "@/components/sections";

export async function generateMetadata({ params }: LangParams) {
  const { lang } = await load(params);
  const l = await getLegal(lang);
  return pageMeta(lang, "/privacy", l.privacy.title, l.privacy.intro);
}

export default async function Page({ params }: LangParams) {
  const { lang } = await load(params);
  const l = await getLegal(lang);
  return (
    <>
      <PageHero eyebrow={l.eyebrow} title={l.privacy.title} text={l.privacy.intro} />
      <LegalBody sections={l.privacy.sections} updated={`${l.updated}: ${site.legalUpdated}`}></LegalBody>
    </>
  );
}
