const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...stroke} strokeWidth={1.8}>
      <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.7-5.2A8.5 8.5 0 1 1 21 12z" />
    </svg>
  );
}

/** WhatsApp işareti: konuşma balonu içinde ahize. Sitenin renklerinde çizilir. */
export function WhatsAppLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...stroke} strokeWidth={1.7}>
      <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.7-5.2A8.5 8.5 0 1 1 21 12z" />
      <path
        d="M9.5 7.9c-.4 0-.8.2-1 .7-.5 1.300.1 3.100 1.800 4.900s3.600 2.500 4.900 2.100c.5-.2.8-.6.800-1v-1l-1.900-1-.900.900c-.900-.400-1.900-1.400-2.300-2.300l.9-.9-.9-1.900z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...stroke} strokeWidth={1.7}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function Arrow({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`${className} rtl:-scale-x-100`} {...stroke} strokeWidth={1.6}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const paths: Record<string, string> = {
  home: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
  villa:
    "M2 12l7-6 7 6M4 11v7h10v-7M8 18v-4h2v4M17 18V9h4v9M2 21.5c1.7-1.2 3.3-1.2 5 0s3.3 1.2 5 0 3.3-1.2 5 0 3.3 1.2 5 0",
  yacht: "M3 16h18l-3 4H6zM12 3v13M12 5l6 9h-6M12 8l-4.5 6H12",
  hotel: "M4 21V4h10v17M14 10h6v11M2 21h20M7 8h1M10 8h1M7 12h1M10 12h1M7 16h1M10 16h1M17 14h1M17 17.5h1",
  construction: "M4 4h13v5H4zM17 6.5h3V12h-8v3M10.5 15h3v6h-3z",
  upholstery: "M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2",
  carpet: "M6 5h12v14H6zM9 8h6v8H9zM8 3v2M12 3v2M16 3v2M8 19v2M12 19v2M16 19v2",
  office: "M4 21V4h10v17M14 9h6v12M2 21h20M7.5 8h3M7.5 12h3M7.5 16h3M17 13v0M17 17v0",
  window: "M4 3h16v18H4zM12 3v18M4 12h16M6.5 8.5l2.5-2.5M14.5 9.5l3-3M15 17.5l2-2",
};

/** Panelden eklenen hizmetlerde genel bir parıltı çizimi kullanılır. */
const generic = "M12 3l1.8 5.6L19.5 10l-5.7 1.4L12 17l-1.8-5.6L4.5 10l5.7-1.4zM18.5 15.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7z";

export function ServiceIcon({ slug, className = "h-10 w-10" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...stroke}>
      <path d={paths[slug] ?? generic} />
    </svg>
  );
}

export function Check({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...stroke} strokeWidth={1.6}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

/** Altın dört köşeli yıldız: kayan yazıda ayırıcı. */
export function Spark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 0l2 10 10 2-10 2-2 10-2-10L0 12l10-2z" />
    </svg>
  );
}
