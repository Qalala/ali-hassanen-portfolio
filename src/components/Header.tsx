"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconTerminal } from "@/components/Icons";
import MatrixHoverText from "@/components/MatrixHoverText";
import MusicPlayer from "@/components/MusicPlayer";
import TerminalName from "@/components/TerminalName";
import { profile } from "@/data/profile";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

type Props = {
  onOpenTerminal: () => void;
};

export default function Header({ onOpenTerminal }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="site-header-bar mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-3 sm:gap-4 sm:px-4">
        <Link href="/" className="site-brand nav-tab justify-self-start font-mono text-sm tracking-[0.18em] text-[var(--matrix)]">
          <TerminalName text="ALI.HASSANEN" />
        </Link>
        <MusicPlayer />
        <nav className="hidden items-center justify-end gap-5 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-tab text-sm ${pathname === link.href ? "is-active" : ""}`}
            >
              <MatrixHoverText text={link.label} />
            </Link>
          ))}
          <a href={profile.cvPath} className="nav-tab text-sm" target="_blank" rel="noopener noreferrer">
            <MatrixHoverText text="Download CV" />
          </a>
          <button type="button" className="btn-matrix inline-flex items-center gap-2" onClick={onOpenTerminal}>
            <IconTerminal className="h-4 w-4" title="" />
            <MatrixHoverText text="Terminal" />
          </button>
        </nav>
        <div className="justify-self-end md:hidden">
          <button
            type="button"
            className="btn-matrix"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
        </div>
      </div>
      {open ? (
        <div className="px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-tab ${pathname === link.href ? "is-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <MatrixHoverText text={link.label} />
              </Link>
            ))}
            <a href={profile.cvPath} className="nav-tab" target="_blank" rel="noopener noreferrer">
              <MatrixHoverText text="Download CV" />
            </a>
            <button
              type="button"
              className="btn-matrix w-fit"
              onClick={() => {
                setOpen(false);
                onOpenTerminal();
              }}
            >
              Open terminal
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
