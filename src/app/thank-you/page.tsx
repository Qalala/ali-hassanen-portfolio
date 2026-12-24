import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Message sent",
  "Thank you for contacting Ali Hassanen. Your message was received.",
  "/thank-you",
);

export default function ThankYouPage() {
  return (
    <main className="section">
      <p className="kicker">TRANSMISSION COMPLETE</p>
      <h1 className="mt-2 text-4xl text-[var(--matrix)]">Thank you</h1>
      <p className="mt-4 max-w-xl text-sm leading-7">
        Your message was received. I will reply by email. For a faster path, use WhatsApp from the footer.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="btn-matrix">
          Back home
        </Link>
        <Link href="/projects" className="btn-ghost">
          View projects
        </Link>
      </div>
    </main>
  );
}
