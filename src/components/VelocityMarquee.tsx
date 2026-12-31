import { Spark } from "./icons";

export default function VelocityMarquee({ words }: { words: string[] }) {
  const row = [...words, ...words];

  return (
    <div aria-hidden dir="ltr" className="overflow-hidden border-y border-line py-6 md:py-8">
      <div className="marquee-track service-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex flex-none items-center">
            {row.map((w, i) => (
              <span key={i} className="flex items-center whitespace-nowrap font-display text-[clamp(40px,7vw,104px)] leading-none">
                <span className={i % 2 ? "italic text-olive" : ""}>{w}</span>
                <Spark className="mx-6 h-5 w-5 text-gold md:mx-10 md:h-7 md:w-7" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
