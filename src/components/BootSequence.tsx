"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { playKeyClick, unlockKeyAudio } from "@/lib/keyClicks";

const PAYLOAD_BEFORE_INPUT = [
  "viewer@ali:~$ cat payload.cpp",
  "#include <iostream>",
  "#include <string>",
  "using namespace std;",
  "",
  "int main() {",
  "    string newUser;",
  '    cout << "Identify yourself." << endl;',
  "    cin >> newUser;",
];

const PAYLOAD_AFTER_INPUT = [
  "viewer",
  '    cout << "Welcome, viewer." << endl;',
  "    return 0;",
  "}",
  "",
  "ACCESS GRANTED",
];

const CHAR_MS = 62;
const LINE_MS = 180;
const SPLIT_CLOSED = "inset(50% 0% 50% 0%)";
const SPLIT_OPEN = "inset(0% 0% 0% 0%)";
const SPLIT_DURATION = 0.7;
const SPLIT_EASE = "power2.inOut";

function sleep(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => resolve(), ms);
    const onAbort = () => {
      window.clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    };
    if (signal.aborted) {
      onAbort();
      return;
    }
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

function splitTarget() {
  return document.querySelector(".site-reveal") as HTMLElement | null;
}

export default function BootSequence() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"boot" | "jackin" | "typing" | "ready" | "closing" | "opening">(
    "boot",
  );
  const [output, setOutput] = useState("");
  const outputRef = useRef<HTMLPreElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const startedRef = useRef(false);
  const closingRef = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem("matrix-boot") === "done" || reduce) {
      sessionStorage.setItem("matrix-boot", "done");
      document.documentElement.classList.remove("boot-pending");
      return;
    }
    document.body.classList.add("boot-active");
    document.documentElement.classList.remove("boot-pending");
    setVisible(true);
    return () => {
      document.body.classList.remove("boot-active", "boot-opening");
      document.documentElement.classList.remove("boot-pending");
    };
  }, []);

  useEffect(() => {
    if (!visible || phase !== "boot") return;
    const overlay = document.getElementById("boot-overlay");
    const reveal = splitTarget();
    if (!overlay) return;
    gsap.set(overlay, { clipPath: SPLIT_CLOSED });
    if (reveal) gsap.set(reveal, { clipPath: SPLIT_CLOSED });
    const tween = gsap.fromTo(
      overlay,
      { clipPath: SPLIT_CLOSED },
      {
        clipPath: SPLIT_OPEN,
        duration: SPLIT_DURATION,
        ease: SPLIT_EASE,
        onComplete: () => setPhase("jackin"),
      },
    );
    return () => {
      tween.kill();
    };
  }, [visible, phase]);

  useEffect(() => {
    const node = outputRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [output, phase]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const revealSite = () => {
    const reveal = splitTarget();
    if (reveal) gsap.set(reveal, { clipPath: SPLIT_CLOSED });
    document.body.classList.add("boot-opening");
    document.body.classList.remove("boot-active");
    setVisible(false);
    if (!reveal) {
      document.body.classList.remove("boot-opening");
      return;
    }
    gsap.fromTo(
      reveal,
      { clipPath: SPLIT_CLOSED },
      {
        clipPath: SPLIT_OPEN,
        duration: SPLIT_DURATION,
        ease: SPLIT_EASE,
        onComplete: () => {
          gsap.set(reveal, { clipPath: "none" });
          document.body.classList.remove("boot-opening");
        },
      },
    );
  };

  const finish = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    abortRef.current?.abort();
    sessionStorage.setItem("matrix-boot", "done");
    setPhase("closing");
    const overlay = document.getElementById("boot-overlay");
    if (!overlay) {
      revealSite();
      return;
    }
    gsap.fromTo(
      overlay,
      { clipPath: SPLIT_OPEN },
      {
        clipPath: SPLIT_CLOSED,
        duration: SPLIT_DURATION,
        ease: SPLIT_EASE,
        onComplete: () => revealSite(),
      },
    );
  };

  useEffect(() => {
    if (phase !== "ready") return;
    const timer = window.setTimeout(() => finish(), 650);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const typeLines = async (lines: string[], signal: AbortSignal) => {
    for (const line of lines) {
      for (const char of line) {
        if (signal.aborted) return;
        flushSync(() => {
          setOutput((prev) => prev + char);
        });
        playKeyClick(char === " " ? "space" : "char");
        await sleep(CHAR_MS, signal);
      }
      flushSync(() => {
        setOutput((prev) => `${prev}\n`);
      });
      playKeyClick("enter");
      await sleep(LINE_MS, signal);
    }
  };

  const startSequence = async () => {
    if (startedRef.current) return;
    startedRef.current = true;
    unlockKeyAudio();
    setPhase("typing");
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      await typeLines(PAYLOAD_BEFORE_INPUT, controller.signal);
      await typeLines(PAYLOAD_AFTER_INPUT, controller.signal);
      if (!controller.signal.aborted) setPhase("ready");
    } catch {
      // Sequence was skipped.
    }
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        finish();
        return;
      }
      if (phase === "jackin") {
        event.preventDefault();
        void startSequence();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, phase]);

  if (!visible) return null;

  return (
    <div
      id="boot-overlay"
      className="crt-stage fixed inset-0 z-[80]"
      role="dialog"
      aria-modal="true"
      aria-label="CRT boot terminal"
    >
      <div
        className="crt-glass"
        onClick={() => {
          if (phase === "jackin") void startSequence();
        }}
      >
        {phase === "boot" || phase === "jackin" ? (
          <div className="crt-jackin">
            <p>PHOSPHOR TERMINAL READY</p>
            <p className="crt-jackin-prompt">PRESS ANY KEY TO JACK IN</p>
            <p className="crt-jackin-hint">or tap the screen</p>
          </div>
        ) : (
          <pre ref={outputRef} className="crt-output" aria-live="polite">
            {output}
            <span className="crt-caret" aria-hidden="true" />
          </pre>
        )}
      </div>
      <button type="button" className="crt-skip" onClick={finish}>
        Skip
      </button>
    </div>
  );
}
