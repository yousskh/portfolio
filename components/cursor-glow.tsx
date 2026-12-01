"use client";

import { useEffect, useRef } from "react";

type RGBA = [number, number, number, number];

// Convertit n'importe quelle couleur CSS (oklch, oklab, color-mix…) en sRGB via un canvas 1x1
const colorCache = new Map<string, RGBA>();
let probe: CanvasRenderingContext2D | null = null;

function toRGBA(color: string): RGBA {
  const cached = colorCache.get(color);
  if (cached) return cached;
  probe ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  let rgba: RGBA = [0, 0, 0, 0];
  if (probe) {
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = color;
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
    rgba = [r / 255, g / 255, b / 255, a / 255];
  }
  colorCache.set(color, rgba);
  return rgba;
}

// Clarté perçue (≈ L d'OKLab) du fond visible sous le point (x, y)
function backgroundLightness(x: number, y: number): number {
  let [r, g, b, a] = [0, 0, 0, 0];
  const layers = [...document.elementsFromPoint(x, y), document.body, document.documentElement];
  for (const el of layers) {
    const [lr, lg, lb, la] = toRGBA(getComputedStyle(el).backgroundColor);
    if (la === 0) continue;
    // Composition « sous » les couches déjà accumulées
    const w = (1 - a) * la;
    r += lr * w;
    g += lg * w;
    b += lb * w;
    a += w;
    if (a > 0.99) break;
  }
  if (a < 0.99) {
    const w = 1 - a;
    r += w;
    g += w;
    b += w;
  }
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return Math.cbrt(luminance);
}

// Halo bleu qui suit le curseur, derrière le contenu de la page
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const glow = glowRef.current;
    if (!el || !glow || window.matchMedia("(pointer: coarse)").matches) return;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    let started = false;

    // Plus le fond est sombre, plus le halo est discret
    const updateIntensity = () => {
      const l = backgroundLightness(target.x, target.y);
      glow.style.opacity = String(Math.min(1, Math.max(0.45, 0.6 + (l - 0.145) * 3)));
    };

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
      updateIntensity();
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onScroll = () => {
      if (started) updateIntensity();
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-[5] opacity-0 transition-opacity duration-500"
    >
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(90px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklch, var(--primary) 40%, transparent), color-mix(in oklch, var(--primary) 27%, transparent) 20%, color-mix(in oklch, var(--primary) 12%, transparent) 45%, color-mix(in oklch, var(--primary) 3%, transparent) 72%, transparent 100%)",
        }}
      />
    </div>
  );
}
