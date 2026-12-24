"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*<>/\\|";

type Props = {
  text: string;
  className?: string;
};

export default function MatrixHoverText({ text, className = "" }: Props) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const stop = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setDisplay(text);
  };

  const start = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setDisplay(
        Array.from(text)
          .map((char) => (char === " " ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
    }, 42);
  };

  useEffect(() => () => stop(), []);

  return (
    <span className={className} onMouseEnter={start} onMouseLeave={stop}>
      {display}
    </span>
  );
}
