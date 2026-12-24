import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Page not found",
  "The requested page is not part of the Ali Hassanen portfolio.",
  "/404",
);

export default function NotFound() {
  return (
    <main className="section">
      <p className="kicker">ERROR 404</p>
      <h1 className="mt-2 text-4xl text-[var(--matrix)]">Signal lost</h1>
      <p className="mt-4 max-w-xl text-sm leading-7">
        This path is not in the construct. Return home or open the project archive.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="btn-matrix">
          Home
        </Link>
        <Link href="/projects" className="btn-ghost">
          Projects
        </Link>
      </div>
    </main>
  );
}
