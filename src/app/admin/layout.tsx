import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/onest";
import "@fontsource/cormorant-garamond/500.css";
import "../globals.css";

export const metadata: Metadata = { title: "Yönetim paneli", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body className="bg-cream">{children}</body>
    </html>
  );
}
