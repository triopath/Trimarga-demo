"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function PageEffects() {
  const path = usePathname();
  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      !matchMedia("(hover:none) and (prefers-reduced-motion:no-preference)")
        .matches
    )
      return;
    const io = new IntersectionObserver(
      (items) =>
        items.forEach((i) =>
          i.target.classList.toggle("observed", i.isIntersecting),
        ),
      {
        rootMargin: "-18% 0px -18% 0px",
      },
    );
    document.querySelectorAll(".medallion").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.animate(
            [
              {
                transform: "translateY(22px)",
                opacity: 0.45,
              },
              {
                transform: "none",
                opacity: 1,
              },
            ],
            {
              duration: 620,
              easing: "cubic-bezier(.2,.8,.25,1)",
            },
          );
          observer.unobserve(target);
        }
      }),
    );
    document
      .querySelectorAll(".step,.cols article,.projects>a,.service")
      .forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight) observer.observe(el);
      });
    return () => observer.disconnect();
  }, [path]);
  return null;
}
