import { useRef, useEffect } from "react";
export default function useScrollRail(count, pace) {
  const root = useRef(null);
  useEffect(() => {
    if (!count) return;
    const section = root.current;
    const panel = section.querySelector("[data-panel]");
    const viewport = panel;
    const track = panel.querySelector("[data-track]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      distance = 0,
      pin = 0;
    function paint() {
      frame = 0;
      const x = Math.min(
        distance,
        Math.max(0, (pin - section.getBoundingClientRect().top) / pace),
      );
      track.style.setProperty("--shift", -x + "px");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function measure() {
      const free = window.innerHeight - track.offsetHeight;
      const enabled = !reduced.matches && free >= 0;
      distance = enabled
        ? Math.max(0, track.scrollWidth - viewport.clientWidth)
        : 0;
      pin = 0;
      section.style.setProperty("--travel", distance * pace + "px");
      panel.style.setProperty("--pin", distance ? pin + "px" : "auto");
      viewport.style.setProperty("--overflow", distance ? "clip" : "auto");
      if (distance) viewport.scrollLeft = 0;
      schedule();
    }
    function focus(e) {
      if (!distance || !e.target.matches("button:focus-visible")) return;
      const rect = e.target.getBoundingClientRect(),
        box = viewport.getBoundingClientRect();
      if (rect.left < box.left - 1 || rect.right > box.right + 1) {
        window.scrollBy({
          top:
            section.getBoundingClientRect().top -
            pin +
            Math.min(distance, e.target.offsetLeft) * pace,
          behavior: "instant",
        });
      }
    }
    const observer = new ResizeObserver(measure);
    [panel, track, ...track.children].forEach((el) => observer.observe(el));
    track.addEventListener("focusin", focus);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      track.removeEventListener("focusin", focus);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
    };
  }, [count, pace]);
  return root;
}
