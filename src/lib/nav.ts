import type { Dict, Locale } from "@/i18n";

export const navItems = (lang: Locale, d: Dict) => [
  { href: `/${lang}`, label: d.nav.home },
  { href: `/${lang}/services`, label: d.nav.services },
  { href: `/${lang}/eco`, label: d.nav.eco },
  { href: `/${lang}/about`, label: d.nav.about },
  { href: `/${lang}/process`, label: d.nav.process },
  { href: `/${lang}/contact`, label: d.nav.contact },
];
