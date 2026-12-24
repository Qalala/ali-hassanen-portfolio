"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&ابتثجحخدذرزسشصضطظعغفقكلمنهوي";

type Props = {
  text: string;
  className?: string;
  encryptedClassName?: string;
  animateOn?: "view" | "hover" | "click";
  speed?: number;
  as?: "span" | "p" | "h1" | "h2" | "h3";
};

export default function DecryptedText({
  text,
  className = "",
  encryptedClassName = "text-[var(--matrix-dim)]",
  animateOn = "view",
  speed = 36,
  as = "span",
}: Props) {
  const chars = useMemo(() => Array.from(text), [text]);
  const [display, setDisplay] = useState(text);
  const [revealed, setRevealed] = useState(true);
  const nodeRef = useRef<HTMLElement | null>(null);
  const played = useRef(false);

  const scramble = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      setRevealed(true);
      return;
    }
    setRevealed(false);
    let iteration = 0;
    const max = Math.max(8, chars.length);
    const timer = window.setInterval(() => {
      iteration += 1;
      setDisplay(
        chars
          .map((char, index) => {
            if (/\s/.test(char)) return char;
            if (index < iteration - 4) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      if (iteration >= max + 4) {
        window.clearInterval(timer);
        setDisplay(text);
        setRevealed(true);
      }
    }, speed);
    return () => window.clearInterval(timer);
  };

  useEffect(() => {
    if (animateOn !== "view") return;
    const node = nodeRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !played.current) {
          played.current = true;
          scramble();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
    // scramble is recreated each render; text/animateOn are the real triggers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animateOn, text]);

  const Tag = as;

  return (
    <Tag
      ref={nodeRef as never}
      className={`${className} ${revealed ? "" : encryptedClassName}`}
      onMouseEnter={animateOn === "hover" ? () => scramble() : undefined}
      onClick={animateOn === "click" ? () => scramble() : undefined}
    >
      {display}
    </Tag>
  );
}
