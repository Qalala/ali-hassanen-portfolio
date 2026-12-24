import Link from "next/link";
import CopyrightYear from "@/components/CopyrightYear";
import {
  IconGithub,
  IconInstagram,
  IconLinkedin,
  IconMail,
  IconPin,
  IconWhatsapp,
} from "@/components/Icons";
import { certifications, profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="site-footer relative z-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-mono text-sm tracking-[0.2em] text-[var(--matrix)]">CONTACT</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <IconPin className="h-4 w-4 text-[var(--matrix)]" />
              <span className="glow-item">{profile.location}</span>
            </li>
            <li className="flex items-center gap-2">
              <IconMail className="h-4 w-4 text-[var(--matrix)]" />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li className="flex items-center gap-2">
              <IconWhatsapp className="h-4 w-4 text-[var(--matrix)]" />
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp {profile.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-sm tracking-[0.2em] text-[var(--matrix)]">SOCIAL</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <IconGithub className="h-4 w-4 text-[var(--matrix)]" />
              <a href={profile.github} target="_blank" rel="noreferrer">
                github.com/{profile.githubHandle}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <IconLinkedin className="h-4 w-4 text-[var(--matrix)]" />
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li className="flex items-center gap-2">
              <IconInstagram className="h-4 w-4 text-[var(--matrix)]" />
              <a href={profile.instagram} target="_blank" rel="noreferrer">
                Instagram {profile.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-sm tracking-[0.2em] text-[var(--matrix)]">CREDENTIALS</p>
          <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
            {certifications.map((item) => (
              <li key={item.name}>
                {item.href ? (
                  <a className="credential-item" href={item.href} target="_blank" rel="noreferrer">
                    {item.name}
                  </a>
                ) : (
                  <span className="credential-item">{item.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--matrix-line)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            <CopyrightYear />
          </p>
          <div className="flex gap-4">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
