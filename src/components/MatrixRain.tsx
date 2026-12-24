"use client";

import { useEffect, useRef } from "react";

const ENGLISH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const ARABIC = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي";
const SYMBOLS = "0123456789$#@%&*+<>¦";
const GLYPHS = `${ENGLISH}${ARABIC}${SYMBOLS}`;

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let animation = 0;
    const pointer = { x: -9999, y: -9999 };
    const fontSize = 15;
    const readFontStack = () => {
      const styles = getComputedStyle(document.documentElement);
      const arabic = styles.getPropertyValue("--font-arabic").trim();
      const share = styles.getPropertyValue("--font-share").trim();
      return `15px ${arabic || '"Noto Sans Arabic"'}, ${share || '"Share Tech Mono"'}, "Segoe UI", Tahoma, monospace`;
    };
    let fontStack = readFontStack();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      columns = Math.ceil(width / (fontSize - 2));
      drops = Array.from({ length: columns }, () => Math.random() * -50);
      speeds = Array.from({ length: columns }, () => 0.45 + Math.random() * 1.05);
      fontStack = readFontStack();
    };

    const draw = () => {
      ctx.fillStyle = "rgba(0, 8, 0, 0.32)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = fontStack;

      for (let i = 0; i < columns; i += 1) {
        const x = i * (fontSize - 2);
        const y = drops[i] * fontSize;
        const dist = Math.hypot(pointer.x - x, pointer.y - y);
        const glow = Math.max(0, 1 - dist / 200);
        const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        ctx.fillStyle = glow > 0.12 ? `rgba(210, 255, 210, ${0.55 + glow * 0.25})` : "#00ff41";
        ctx.globalAlpha = 0.38 + glow * 0.32;
        ctx.fillText(glyph, x, y);
        ctx.globalAlpha = 1;
        if (y > height && Math.random() > 0.965) drops[i] = 0;
        drops[i] += speeds[i] + glow * 0.9;
      }

      if (!reduce) animation = window.requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    if (reduce) {
      ctx.fillStyle = "#000800";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#00ff41";
      ctx.globalAlpha = 0.28;
      ctx.font = fontStack;
      for (let i = 0; i < columns; i += 1) {
        for (let j = 0; j < height / fontSize; j += 2) {
          ctx.fillText(GLYPHS[(i + j) % GLYPHS.length], i * (fontSize - 2), j * fontSize);
        }
      }
      ctx.globalAlpha = 1;
    } else {
      draw();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);

    return () => {
      window.cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
      aria-hidden="true"
    />
  );
}
