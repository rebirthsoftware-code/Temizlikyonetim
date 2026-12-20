"use client";

/** Sayfada beklenmeyen bir hata olursa boş ekran yerine gösterilir. */
export default function PageError({ reset }: { reset: () => void }) {
  return (
    <section className="wrap grid min-h-[70vh] place-items-center py-40 text-center">
      <div className="grid justify-items-center gap-6">
        <p className="font-display text-[clamp(32px,5vw,56px)]">ECORA</p>
        <p className="max-w-[40ch] text-muted">Sayfa yüklenirken bir sorun oluştu. · Something went wrong while loading the page.</p>
        <button type="button" onClick={() => (typeof reset === "function" ? reset() : window.location.reload())} className="btn">
          <span>Yeniden dene · Try again</span>
        </button>
      </div>
    </section>
  );
}
