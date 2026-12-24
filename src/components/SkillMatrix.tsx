"use client";

import { useState } from "react";
import { skillGroups } from "@/data/profile";

export default function SkillMatrix() {
  const [active, setActive] = useState<string>(skillGroups[0].name);
  const group = skillGroups.find((item) => item.name === active) ?? skillGroups[0];

  return (
    <div className="grid gap-4 md:grid-cols-[240px_1fr]">
      <div className="flex flex-wrap gap-2 md:flex-col">
        {skillGroups.map((item) => (
          <button
            key={item.name}
            type="button"
            className={active === item.name ? "btn-matrix text-left" : "btn-ghost text-left"}
            onClick={() => setActive(item.name)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="panel min-h-48">
        <p className="font-mono text-xs tracking-[0.2em] text-[var(--matrix-dim)]">SELECTED NODE</p>
        <h3 className="mt-2 text-xl text-[var(--matrix)]">{group.name}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <li
              key={skill}
              className="skill-chip border border-[var(--matrix-line)] px-3 py-1 text-sm text-[var(--text)]"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
