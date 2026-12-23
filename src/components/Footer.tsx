import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/content";
import type { Dict, Locale } from "@/i18n";
import { waLink } from "@/lib/wa";
import Wordmark from "./Wordmark";
import { InstagramIcon } from "./icons";
import { instagramHandle } from "@/content/model";

const credits = [
  ["Bruno Acampora", "CC BY-SA 3.0", "Villa_Miragalli_infinity_swimminh_pool.jpg"],
  ["Jkrona, alternate-immobilien.de", "CC BY-SA 4.0", "Alternate_Art_%26_Design.jpg"],
  ["BaonguyenCaravelas", "CC BY-SA 4.0", "Caravelle_Saigon_-_Signature_Studio_Room.jpg"],
  ["Shixart1985", "CC BY 2.0", "Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg"],
];

export default async function Footer({
  lang,
  dict,
  items,
  legal,
}: {
  legal: { privacy: string; legal: string };
  lang: Locale;
  dict: Dict;
  items: { href: string; label: string }[];
}) {
  const { site, images } = await getContent();
  return (
    <footer className="border-t border-line bg-cream">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Image src={images.logo} alt={`${site.brand}, ${site.tagline}`} width={900} height={394} className="h-auto w-[240px]" />
          <p className="mt-5 max-w-[30ch] text-[15px] text-muted">{dict.footer.note}</p>
        </div>
        <div>
          <h2 className="!font-body text-xs font-semibold uppercase tracking-[0.2em] text-olive rtl:tracking-normal">
            {dict.footer.pages}
          </h2>
          <ul className="mt-5 grid gap-2.5 text-[15px]">
            {items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="link-line">
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="!font-body text-xs font-semibold uppercase tracking-[0.2em] text-olive rtl:tracking-normal">
            {dict.footer.contact}
          </h2>
          <ul className="mt-5 grid gap-2.5 text-[15px]">
            <li>
              <a href={waLink(site.whatsapp, dict.wa.general)} target="_blank" rel="noopener noreferrer" className="link-line">
                WhatsApp: <span dir="ltr">{site.phoneText}</span>
              </a>
            </li>
            {site.area && (
              <li>
                {dict.contactPage.area}: {site.area}
              </li>
            )}
            {site.hours && (
              <li>
                {dict.contactPage.hours}: {site.hours}
              </li>
            )}
            {site.instagram && (
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2">
                  <InstagramIcon className="h-[18px] w-[18px]" />
                  <span dir="ltr">{instagramHandle(site.instagram) || "Instagram"}</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <Wordmark />
      <div className="wrap border-t border-line py-6 text-xs leading-relaxed text-muted">
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          <span>
            © {new Date().getFullYear()} {site.legal.owner || site.brand}. {dict.footer.rights}
          </span>
          <Link href={`/${lang}/privacy`} className="underline underline-offset-2">
            {legal.privacy}
          </Link>
          <Link href={`/${lang}/legal`} className="underline underline-offset-2">
            {legal.legal}
          </Link>
        </p>
        <p className="mt-2">
          {dict.footer.credits}:{" "}
          {credits.map(([name, lic, file], i) => (
            <span key={file}>
              <a href={`https://commons.wikimedia.org/wiki/File:${file}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {name}
              </a>{" "}
              ({lic}){i < credits.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
