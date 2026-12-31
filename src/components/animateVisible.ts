/** Ekran dışındaki dekoratif katmanlar için kare isteme. */
export function animateVisible(element: Element, draw: FrameRequestCallback) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  let frame: number | undefined;
  const tick = (time: number) => {
    draw(time);
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
  };
  const start = () => {
    if (frame === undefined) frame = requestAnimationFrame(tick);
  };

  if (typeof IntersectionObserver === "undefined") {
    start();
    return stop;
  }
  const observer = new IntersectionObserver((entries) => {
    if (entries[entries.length - 1].isIntersecting) start();
    else stop();
  });
  observer.observe(element);
  return () => {
    observer.disconnect();
    observer.takeRecords();
    stop();
  };
}
