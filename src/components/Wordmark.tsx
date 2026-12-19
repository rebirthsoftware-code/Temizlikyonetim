"use client";

import { motion } from "motion/react";
import { useSite } from "./site-context";
import { ease } from "./motion";

/** Alt bilgideki dev marka yazısı: harfler sırayla yükselir. */
export default function Wordmark() {
  const { site } = useSite();
  return (
    <motion.p
      aria-hidden
      dir="ltr"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      className="flex select-none justify-center overflow-hidden font-display text-[25vw] font-medium leading-[0.8] tracking-[0.04em] text-deep/90"
    >
      {site.brand.split("").map((ch, i) => (
        <motion.span
          key={i}
          variants={{ hidden: { y: "100%" }, show: { y: "8%", transition: { duration: 1.1, delay: i * 0.08, ease } } }}
        >
          {ch}
        </motion.span>
      ))}
    </motion.p>
  );
}
