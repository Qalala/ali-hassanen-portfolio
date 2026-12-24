import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/profile";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Contact",
  "Contact Ali Hassanen in Giza, Egypt by form, email, WhatsApp, LinkedIn, GitHub, or Instagram.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main className="section">
      <p className="kicker">CHANNEL OPEN</p>
      <h1 className="mt-2 text-4xl text-[var(--matrix)]">Contact</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
        Based in {profile.location}. Send a message, or reach me directly by email, WhatsApp, or social profiles.
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />
        <aside className="space-y-4">
          <div className="panel text-sm leading-7">
            <p>
              Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p>
              WhatsApp:{" "}
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                {profile.phoneDisplay}
              </a>
            </p>
            <p>
              Location: <span className="glow-item">{profile.location}</span>
            </p>
            <p>
              GitHub:{" "}
              <a href={profile.github} target="_blank" rel="noreferrer">
                {profile.githubHandle}
              </a>
            </p>
            <p>
              LinkedIn:{" "}
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                ali-m-hassanen22
              </a>
            </p>
            <p>
              Instagram:{" "}
              <a href={profile.instagram} target="_blank" rel="noreferrer">
                {profile.instagramHandle}
              </a>
            </p>
          </div>
          <div className="panel grid gap-4 sm:grid-cols-2">
            <figure>
              <Image
                src="/qr-whatsapp.png"
                alt="QR code that opens WhatsApp chat with Ali Hassanen"
                width={180}
                height={180}
                className="border border-[var(--matrix-line)]"
                loading="eager"
              />
              <figcaption className="mt-2 text-xs text-[var(--muted)]">Scan for WhatsApp</figcaption>
            </figure>
            <figure>
              <Image
                src="/qr-email.png"
                alt="QR code that opens an email to Ali Hassanen"
                width={180}
                height={180}
                className="border border-[var(--matrix-line)]"
                loading="eager"
              />
              <figcaption className="mt-2 text-xs text-[var(--muted)]">Scan for email</figcaption>
            </figure>
          </div>
        </aside>
      </div>
    </main>
  );
}
