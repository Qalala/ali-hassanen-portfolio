import ProjectExplorer from "@/components/ProjectExplorer";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Projects",
  "Projects by Ali Hassanen covering web development, machine learning, cloud security, and systems work.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <main className="section">
      <p className="kicker">ARCHIVE</p>
      <h1 className="mt-2 text-4xl text-[var(--matrix)]">Projects</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
        Filter by domain, then select a card to inspect the stack and open the live site or repository.
      </p>
      <div className="mt-8">
        <ProjectExplorer />
      </div>
    </main>
  );
}
