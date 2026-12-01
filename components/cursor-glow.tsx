"use client";

import { useEffect, useRef } from "react";

// Halo bleu qui suit le curseur, derrière le contenu de la page
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    let started = false;

    const render = () => {
      // Léger retard pour un suivi plus doux
      pos.x += (target.x - pos.x) * 0.15;
      pos.y += (target.y - pos.y) * 0.15;
      el.style.setProperty("--x", `${pos.x}px`);
      el.style.setProperty("--y", `${pos.y}px`);
      frame =
        Math.abs(target.x - pos.x) > 0.5 || Math.abs(target.y - pos.y) > 0.5
          ? requestAnimationFrame(render)
          : 0;
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!started) {
        pos.x = target.x;
        pos.y = target.y;
        started = true;
      }
      el.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-[5] opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(90px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklch, var(--primary) 35%, transparent), color-mix(in oklch, var(--primary) 24%, transparent) 20%, color-mix(in oklch, var(--primary) 11%, transparent) 45%, color-mix(in oklch, var(--primary) 3%, transparent) 72%, transparent 100%)",
      }}
    />
  );
}
