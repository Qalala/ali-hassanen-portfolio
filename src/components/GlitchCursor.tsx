"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$#@%&*<>[]{}|/\\=+~";

export default function GlitchCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const glyphRef = useRef<HTMLSpanElement | null>(null);
  const trailRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduce) return;

    setEnabled(true);
    document.body.classList.add("glitch-cursor-on");

    const move = (event: PointerEvent) => {
      const node = cursorRef.current;
      if (!node) return;
      node.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    };

    const scramble = window.setInterval(() => {
      if (glyphRef.current) {
        glyphRef.current.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      if (trailRef.current) {
        trailRef.current.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      const node = cursorRef.current;
      if (node) {
        node.style.setProperty("--glitch-x", `${(Math.random() - 0.5) * 6}px`);
        node.style.setProperty("--glitch-y", `${(Math.random() - 0.5) * 6}px`);
      }
    }, 45);

    window.addEventListener("pointermove", move);
    return () => {
      window.clearInterval(scramble);
      window.removeEventListener("pointermove", move);
      document.body.classList.remove("glitch-cursor-on");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className="glitch-cursor" aria-hidden="true">
      <span ref={glyphRef} className="glitch-cursor-main">
        0
      </span>
      <span ref={trailRef} className="glitch-cursor-trail">
        #
      </span>
    </div>
  );
}
