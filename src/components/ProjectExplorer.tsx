"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { projects, type ProjectCategory } from "@/data/profile";

const filters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "ml", label: "Machine Learning" },
  { id: "security", label: "Security" },
  { id: "systems", label: "Systems" },
];

type Props = {
  featuredOnly?: boolean;
};

export default function ProjectExplorer({ featuredOnly = false }: Props) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const list = useMemo(() => {
    const source = featuredOnly
      ? projects.filter((project) =>
          ["rea-sports", "medidiagnose", "zero-trust", "mitm"].includes(project.id),
        )
      : [...projects];
    if (filter === "all") return source;
    return source.filter((project) => project.category === filter);
  }, [featuredOnly, filter]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? "btn-matrix" : "btn-ghost"}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="panel text-[var(--muted)]">No projects match this filter.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((project) => {
            const open = openId === project.id;
            return (
              <motion.article
                key={project.id}
                layout
                className="panel cursor-pointer"
                onClick={() => setOpenId(open ? null : project.id)}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--matrix-dim)]">
                  {project.category.toUpperCase()}
                </p>
                <h3 className="mt-2 text-xl text-[var(--matrix)]">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text)]">{project.summary}</p>
                {open ? (
                  <div className="mt-4 border-t border-[var(--matrix-line)] pt-4">
                    <p className="text-xs text-[var(--muted)]">Stack: {project.stack.join(", ")}</p>
                    {project.links.length ? (
                      <div className="mt-3 flex flex-wrap gap-3">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm text-[var(--matrix)] underline"
                            onClick={(event) => event.stopPropagation()}
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-[var(--muted)]">Lab work. Ask for details.</p>
                    )}
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-[var(--muted)]">Select to inspect stack and links.</p>
                )}
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
