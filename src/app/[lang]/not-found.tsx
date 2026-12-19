import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[70vh] place-items-center pt-[120px] text-center">
      <div>
        <p className="font-display text-[clamp(120px,24vw,280px)] leading-none text-sage">404</p>
        <Link href="/" className="btn mt-6">
          ECORA
        </Link>
      </div>
    </section>
  );
}
