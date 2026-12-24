"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { profile, projects } from "@/data/profile";
import { clickKindFromKey, playKeyClick } from "@/lib/keyClicks";

type Props = {
  open: boolean;
  onClose: () => void;
};

const HELP = [
  "help        : list commands",
  "about       : professional summary",
  "projects    : list project names",
  "skills      : open skills on home",
  "contact     : open contact page",
  "github      : open GitHub",
  "linkedin    : open LinkedIn",
  "instagram   : open Instagram",
  "whatsapp    : open WhatsApp",
  "location    : show location",
  "whoami      : show identity",
  "clear       : clear the terminal",
  "exit        : close the terminal",
];

export default function Terminal({ open, onClose }: Props) {
  const router = useRouter();
  const [lines, setLines] = useState<string[]>([
    "Ali Hassanen terminal. Type help.",
  ]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines, open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "`") {
        event.preventDefault();
        if (open) onClose();
      }
      if (event.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setLines([]);
      return;
    }
    if (command === "exit") {
      onClose();
      return;
    }
    if (command === "help") {
      setLines((prev) => [...prev, `> ${raw}`, ...HELP]);
      return;
    }
    if (command === "about") {
      setLines((prev) => [...prev, `> ${raw}`, profile.summary]);
      return;
    }
    if (command === "projects") {
      setLines((prev) => [
        ...prev,
        `> ${raw}`,
        ...projects.map((project) => `- ${project.title}`),
      ]);
      return;
    }
    if (command === "skills") {
      router.push("/#skills");
      onClose();
      return;
    }
    if (command === "contact") {
      router.push("/contact");
      onClose();
      return;
    }
    if (command === "github") {
      window.open(profile.github, "_blank", "noopener,noreferrer");
      setLines((prev) => [...prev, `> ${raw}`, profile.github]);
      return;
    }
    if (command === "linkedin") {
      window.open(profile.linkedin, "_blank", "noopener,noreferrer");
      setLines((prev) => [...prev, `> ${raw}`, profile.linkedin]);
      return;
    }
    if (command === "instagram") {
      window.open(profile.instagram, "_blank", "noopener,noreferrer");
      setLines((prev) => [...prev, `> ${raw}`, profile.instagramHandle]);
      return;
    }
    if (command === "whatsapp") {
      window.open(profile.whatsapp, "_blank", "noopener,noreferrer");
      setLines((prev) => [...prev, `> ${raw}`, profile.phoneDisplay]);
      return;
    }
    if (command === "location") {
      setLines((prev) => [...prev, `> ${raw}`, profile.location]);
      return;
    }
    if (command === "whoami") {
      setLines((prev) => [...prev, `> ${raw}`, `${profile.fullName} | ${profile.role}`]);
      return;
    }
    setLines((prev) => [...prev, `> ${raw}`, `Unknown command: ${command}. Type help.`]);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    run(value);
    setValue("");
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-4 sm:items-center">
      <div
        className="flex h-[70vh] w-full max-w-2xl flex-col border border-[var(--matrix)] bg-black font-mono text-sm text-[var(--matrix)] shadow-[0_0_40px_rgba(0,255,65,0.2)]"
        role="dialog"
        aria-modal="true"
        aria-label="Interactive terminal"
      >
        <div className="flex items-center justify-between border-b border-[var(--matrix-line)] px-3 py-2">
          <span>visitor@matrix:~</span>
          <button type="button" onClick={onClose} className="text-[var(--muted)] hover:text-[var(--matrix)]">
            Close
          </button>
        </div>
        <div className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {lines.map((line, index) => (
            <p key={`${line}-${index}`}>{line}</p>
          ))}
          <div ref={endRef} />
        </div>
        <form onSubmit={onSubmit} className="flex border-t border-[var(--matrix-line)]">
          <label htmlFor="terminal-input" className="px-3 py-2">
            $
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              const kind = clickKindFromKey(event.key);
              if (kind && !event.repeat) playKeyClick(kind);
            }}
            className="w-full bg-transparent py-2 pr-3 outline-none"
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}
