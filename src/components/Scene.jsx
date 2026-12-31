"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, PenTool, Search, Play, Code2 } from "lucide-react";
import { projects, media } from "../data/site";
export default function Scene() {
  const [rich, enable] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    const mq = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    if (
      !mq.matches ||
      navigator.connection?.saveData ||
      navigator.connection?.effectiveType?.includes("2g")
    )
      return;
    let frame = requestAnimationFrame(() => {
      enable(true);
      el.classList.add("motion");
    });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty(
        "--rx",
        (0.5 - (e.clientY - r.top) / r.height) * 23 + "deg",
      );
      el.style.setProperty(
        "--ry",
        ((e.clientX - r.left) / r.width - 0.5) * 29 + "deg",
      );
    };
    const reset = () => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, []);
  const web = projects.find((p) => p.slug === "bhavani")?.cover,
    art = projects.find((p) => p.slug === "signature-events")?.gallery[3]?.file;
  return (
    <div className="scene" ref={ref} aria-hidden="true">
      <div className="orbit" />
      <div className="orbit second" />
      <div className="space">
        <div className="model">
          {Array.from(
            {
              length: rich ? 14 : 1,
            },
            (_, i) => (
              <img
                key={i}
                style={{
                  transform: "translateZ(" + i * 1.6 + "px)",
                }}
                src="/image/trimarga-symbol.webp"
                alt=""
              />
            ),
          )}
        </div>
        <div className="device">
          {web ? <img src={media(web)} alt="" /> : <Code2 size={48} />}
        </div>
        <div className="art">
          {art ? <img src={media(art)} alt="" /> : <PenTool size={40} />}
          <Play size={16} fill="currentColor" />
        </div>
        <div className="query">
          <Search size={21} />
          <span />
          <ArrowUpRight size={18} />
        </div>
      </div>
    </div>
  );
}
