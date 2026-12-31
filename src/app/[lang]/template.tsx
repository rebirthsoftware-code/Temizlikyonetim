"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { ease } from "@/components/motion";

/** Her sayfa geçişinde zeytin rengi perde yukarı çekilir. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease }}
        className="curtain pointer-events-none fixed inset-0 z-[70] origin-top bg-deep"
      />
      <motion.div className="page-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }}>
        {children}
      </motion.div>
    </>
  );
}
