"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { locales, localeNames, type Locale } from "@/i18n";
import { useSite } from "./site-context";
import { waLink } from "@/lib/wa";
import { WhatsAppIcon } from "./icons";
import { ease } from "./motion";

type Item = { href: string; label: string };

export default function Header({
  lang,
  items,
  labels,
  waMessage,
}: {
  lang: Locale;
  items: Item[];
  labels: { menu: string; close: string; language: string; whatsapp: string };
  waMessage: string;
}) {
  const { site, images } = useSite();
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 160 && y > prev);
    setScrolled(y > 24);
  });

  useEffect(() => {
    setOpen(false);
    setLangOpen(false);
  }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const rest = pathname.split("/").slice(2).join("/");
  const switchTo = (l: Locale) => `/${l}${rest ? `/${rest}` : ""}`;
  const isActive = (href: string) => (href === `/${lang}` ? pathname === href : pathname.startsWith(href));

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled && !open ? "bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : ""
        }`}
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-2 sm:gap-4">
          <Link href={`/${lang}`} className="flex flex-none items-center gap-2 sm:gap-3" aria-label={site.brand}>
            <Image src={images.logoMark} alt="" width={300} height={178} priority className="h-8 w-auto sm:h-10" />
            <span className="font-display text-[21px] font-medium tracking-[0.14em] text-deep sm:text-[26px] sm:tracking-[0.16em]">{site.brand}</span>
          </Link>

          <nav className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
            {items.slice(1).map((it) => (
              <Link
                key={it.href}
                href={it.href}
                aria-current={isActive(it.href) ? "page" : undefined}
                className="link-line text-ink/80 transition-colors hover:text-deep aria-[current=page]:text-deep"
              >
                {it.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-label={labels.language}
                className={`flex h-11 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold text-deep transition-colors sm:px-4 ${
                  open ? "border-paper/40 bg-paper" : "border-olive/40 bg-sage hover:border-deep"
                }`}
              >
                <svg viewBox="0 0 24 24" aria-hidden className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9" />
                </svg>
                <span className="hidden xl:inline">{localeNames[lang]}</span>
                <span className="uppercase tracking-wider xl:hidden">{lang}</span>
                <svg viewBox="0 0 12 12" aria-hidden className={`h-3 w-3 transition-transform max-[339px]:hidden ${langOpen ? "rotate-180" : ""}`}>
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease }}
                    className="absolute end-0 top-[52px] min-w-[160px] overflow-hidden rounded-2xl border border-line bg-paper p-1.5 shadow-xl"
                  >
                    {locales.map((l) => (
                      <li key={l}>
                        <Link
                          href={switchTo(l)}
                         
                          lang={l}
                          className={`block rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-cream ${
                            l === lang ? "font-semibold text-deep" : "text-ink/75"
                          }`}
                        >
                          {localeNames[l]}
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <a
              href={waLink(site.whatsapp, waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn !min-h-11 !px-5 !py-2 max-md:!hidden"
            >
              <WhatsAppIcon />
              <span>{labels.whatsapp}</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? labels.close : labels.menu}
              className="relative grid h-11 w-11 flex-none place-items-center rounded-full border border-line lg:hidden"
            >
              <span className={`absolute h-px w-5 bg-deep transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-5 bg-deep transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-deep pt-[96px] text-paper lg:hidden"
          >
            <nav className="wrap flex flex-col pb-10">
              {items.map((it, i) => (
                <motion.div
                  key={it.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease }}
                >
                  <Link
                    href={it.href}
                    className="flex items-baseline gap-4 border-b border-paper/15 py-4 font-display text-[clamp(30px,8vw,44px)]"
                  >
                    <span className="font-body text-xs text-gold">0{i + 1}</span>
                    {it.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex flex-wrap gap-2">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={switchTo(l)}
                   
                    lang={l}
                    className={`rounded-full border px-4 py-2 text-sm ${
                      l === lang ? "border-paper bg-paper font-semibold text-deep" : "border-paper/30"
                    }`}
                  >
                    {localeNames[l]}
                  </Link>
                ))}
              </div>
              <a href={waLink(site.whatsapp, waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-8 self-start">
                <WhatsAppIcon />
                <span>{labels.whatsapp}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
