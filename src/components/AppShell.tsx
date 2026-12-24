"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/MatrixRain";
import BootSequence from "@/components/BootSequence";
import Terminal from "@/components/Terminal";
import CookieBanner from "@/components/CookieBanner";
import StickyCta from "@/components/StickyCta";
import SmoothScroll from "@/components/SmoothScroll";
import AnalyticsGate from "@/components/AnalyticsGate";
import GlitchCursor from "@/components/GlitchCursor";
import KeyClickAudio from "@/components/KeyClickAudio";
import MouseClickAudio from "@/components/MouseClickAudio";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "`" && !terminalOpen) {
        if (
          document.body.classList.contains("boot-active") ||
          document.body.classList.contains("boot-opening")
        ) {
          return;
        }
        const target = event.target as HTMLElement | null;
        if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
        event.preventDefault();
        setTerminalOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [terminalOpen]);

  return (
    <>
      <SmoothScroll />
      <BootSequence />
      <KeyClickAudio />
      <MouseClickAudio />
      <GlitchCursor />
      <div className="site-reveal">
        <MatrixRain />
        <div className="site-shell relative z-10 flex min-h-dvh flex-1 flex-col">
          <Header onOpenTerminal={() => setTerminalOpen(true)} />
          <div className="flex flex-1 flex-col pb-20 md:pb-0">{children}</div>
          <Footer />
        </div>
        <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
        <CookieBanner />
        <StickyCta />
        <AnalyticsGate />
      </div>
    </>
  );
}
