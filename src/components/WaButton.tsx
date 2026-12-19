import type { ReactNode } from "react";
import { waLink } from "@/lib/wa";
import { WhatsAppIcon } from "./icons";

/** Hazır mesajla WhatsApp'ı açan düğme. */
export default function WaButton({
  message,
  children,
  variant = "solid",
  className = "",
}: {
  message: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "light";
  className?: string;
}) {
  const v = variant === "ghost" ? "btn-ghost" : variant === "light" ? "btn-light" : "";
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`btn ${v} ${className}`}>
      <WhatsAppIcon />
      <span>{children}</span>
    </a>
  );
}
