import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import type { Dict, Locale } from "@/i18n";
import { waLink } from "@/lib/wa";
import Wordmark from "./Wordmark";

const credits = [
  ["Bruno Acampora", "CC BY-SA 3.0", "Villa_Miragalli_infinity_swimminh_pool.jpg"],
  ["Jkrona, alternate-immobilien.de", "CC BY-SA 4.0", "Alternate_Art_%26_Design.jpg"],
  ["BaonguyenCaravelas", "CC BY-SA 4.0", "Caravelle_Saigon_-_Signature_Studio_Room.jpg"],
  ["Dustfreeworld", "CC BY-SA 4.0", "A_shop_under_renovation,_with_debris_of_construction_materials_all_around,_Tai_Po,_Hong_Kong.jpg"],
  ["Andrés Nieto Porras", "CC BY-SA 2.0", "Cleaning_windows.jpg"],
  ["Shixart1985", "CC BY 2.0", "Cozy_living_room_setting_with_a_yellow_sofa_and_a_coffee_table_adorned_with_cups_and_a_flower_pot.jpg"],
  ["Shixart1985", "CC BY 2.0", "Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg"],
];

export default function Footer({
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
  return (
    <footer className="border-t border-line bg-cream">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Image src={asset("/img/logo.png")} alt={`${site.brand}, ${site.tagline}`} width={900} height={394} className="h-auto w-[240px]" />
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
              <a href={waLink(dict.wa.general)} target="_blank" rel="noopener noreferrer" className="link-line">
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
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-line">
                  Instagram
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
