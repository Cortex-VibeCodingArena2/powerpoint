"use client";

import React, { useEffect, useRef } from "react";

interface ObsidianHorizonCanvasProps {
  className?: string;
  density?: "normal" | "subtle";
}

/**
 * Champ orbital génératif "Obsidian & Liquid Prism" issu de la DA Ajna.
 * 8 anneaux elliptiques contre-rotatifs avec parallaxe curseur amortie.
 */
export function ObsidianHorizonCanvas({
  className = "",
  density = "normal",
}: ObsidianHorizonCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetPointer = useRef({ x: 0, y: 0 });
  const currentPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    interface Dot {
      ring: number;
      angle: number;
      jitterR: number;
      size: number;
      alpha: number;
      speed: number;
      tint: "ink" | "cyan" | "indigo";
    }

    const dots: Dot[] = [];
    let seed = 42197;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const ringCount = density === "normal" ? 8 : 6;
    const factor = density === "normal" ? 1 : 0.55;

    for (let r = 0; r < ringCount; r++) {
      const normalized = (r + 1) / ringCount;
      const count = Math.round((95 + r * 68) * factor);
      for (let i = 0; i < count; i++) {
        const baseAngle = (i / count) * Math.PI * 2;
        const spread = (rand() - 0.5) * 0.09;
        const jitterR = (rand() - 0.5) * 0.055;
        const tintRoll = rand();
        const tint: Dot["tint"] =
          tintRoll > 0.87 ? "cyan" : tintRoll > 0.74 ? "indigo" : "ink";
        dots.push({
          ring: 0.16 + normalized * 0.84,
          angle: baseAngle + spread,
          jitterR,
          size: 0.9 + rand() * 1.45,
          alpha: (0.14 + rand() * 0.52) * (1 - normalized * 0.24),
          speed: (r % 2 === 0 ? 1 : -1) * (0.00014 + (1 - normalized) * 0.0002),
          tint,
        });
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        currentPointer.current.x += (targetPointer.current.x - currentPointer.current.x) * 0.06;
        currentPointer.current.y += (targetPointer.current.y - currentPointer.current.y) * 0.06;
      }

      const cx = width * 0.5 + currentPointer.current.x * 22;
      const cy = height * 0.52 + currentPointer.current.y * 12;
      const rxMax = Math.max(width * 0.56, 480);
      const ryMax = height * 0.44;
      const elapsed = reducedMotion ? 0 : time;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const a = d.angle + elapsed * d.speed;
        const r = d.ring + d.jitterR;
        const x = cx + Math.cos(a) * rxMax * r;
        const y = cy + Math.sin(a) * ryMax * r;

        if (x < -4 || x > width + 4 || y < -4 || y > height + 4) continue;
        const depthBoost = 0.65 + 0.35 * ((Math.sin(a) + 1) * 0.5);
        const finalAlpha = Math.max(0.03, Math.min(0.75, d.alpha * depthBoost));

        const rgb =
          d.tint === "cyan"
            ? "165, 243, 252"
            : d.tint === "indigo"
              ? "199, 210, 254"
              : "245, 245, 247";

        ctx.fillStyle = `rgba(${rgb}, ${finalAlpha.toFixed(3)})`;
        ctx.fillRect(x, y, d.size, d.size);
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw(0);

    const onResize = () => {
      resize();
      if (reducedMotion) draw(0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetPointer.current.x = Math.max(-1, Math.min(1, nx));
      targetPointer.current.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
