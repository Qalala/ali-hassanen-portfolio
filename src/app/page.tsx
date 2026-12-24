import Link from "next/link";
import ProjectExplorer from "@/components/ProjectExplorer";
import TerminalName from "@/components/TerminalName";
import SkillMatrix from "@/components/SkillMatrix";
import {
  certifications,
  education,
  experiences,
  ieeePaper,
  languages,
  profile,
} from "@/data/profile";
import { pageMeta } from "@/lib/site";

const homeMeta = pageMeta(
  "Home",
  "Ali Mohamed Hassanen is a software engineering graduate in Giza, Egypt. View web, machine learning, and security projects, then get in touch.",
  "/",
);

export const metadata = {
  ...homeMeta,
  title: {
    absolute: `${profile.shortName} | Software Engineering Portfolio`,
  },
  twitter: {
    ...homeMeta.twitter,
    title: `${profile.shortName} | Software Engineering Portfolio`,
  },
  openGraph: {
    ...homeMeta.openGraph,
    title: `${profile.shortName} | Software Engineering Portfolio`,
  },
};

export default function HomePage() {
  return (
    <main>
      <section className="section grid min-h-[78vh] items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="kicker">GIZA, EGYPT</p>
          <h1 className="hero-name mt-4 break-words text-3xl leading-tight text-[var(--matrix)] sm:text-5xl lg:text-6xl">
            <TerminalName text={profile.fullName} prompt="ali@hassanen:~$" caret />
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--text)]">
            Software engineering graduate. I build web products, machine learning systems, and security labs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn-matrix">
              View projects
            </Link>
            <Link href="/contact" className="btn-ghost">
              Contact me
            </Link>
            <a href={profile.cvPath} className="btn-ghost" target="_blank" rel="noopener noreferrer">
              Download CV
            </a>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">{profile.summary}</p>
          <p className="mt-4 text-xs text-[var(--muted)]">
            Press ` or open Terminal to navigate by command.
          </p>
        </div>
        <aside className="panel">
          <p className="kicker">IDENTITY FILE</p>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-[var(--muted)]">Role</dt>
              <dd>{profile.role}</dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Location</dt>
              <dd className="glow-item">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Phone / WhatsApp</dt>
              <dd>
                <a href={profile.whatsapp}>{profile.phoneDisplay}</a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <section id="experience" className="section pt-0">
        <p className="kicker">EXPERIENCE</p>
        <h2 className="mt-2 text-3xl text-[var(--matrix)]">Work and training</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {experiences.map((item) => (
            <article key={item.title} className="panel">
              <p className="text-xs text-[var(--muted)]">{item.period}</p>
              <h3 className="mt-2 text-xl text-[var(--matrix)]">{item.title}</h3>
              <p className="text-sm">
                {item.org} | {item.mode}
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section pt-0">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="kicker">PROJECTS</p>
            <h2 className="mt-2 text-3xl text-[var(--matrix)]">Selected work</h2>
          </div>
          <Link href="/projects" className="btn-ghost">
            All projects
          </Link>
        </div>
        <ProjectExplorer featuredOnly />
      </section>

      <section id="skills" className="section pt-0">
        <p className="kicker">SKILLS</p>
        <h2 className="mt-2 text-3xl text-[var(--matrix)]">Skill matrix</h2>
        <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
          Select a category to inspect the tools listed on the CV.
        </p>
        <div className="mt-6">
          <SkillMatrix />
        </div>
      </section>

      <section id="education" className="section pt-0">
        <p className="kicker">EDUCATION AND CREDENTIALS</p>
        <h2 className="mt-2 text-3xl text-[var(--matrix)]">Academic record</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className="panel">
            <h3 className="text-xl text-[var(--matrix)]">{education.degree}</h3>
            <p className="mt-2 text-sm">{education.school}</p>
            <p className="text-sm text-[var(--muted)]">{education.status}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
              {education.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              {education.links.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-[var(--matrix)] underline" target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </article>
          <article className="panel">
            <h3 className="text-xl text-[var(--matrix)]">Certifications</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {certifications.map((item) => (
                <li key={item.name}>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="credential-item underline">
                      {item.name}
                    </a>
                  ) : (
                    <span className="credential-item underline">{item.name}</span>
                  )}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-xl text-[var(--matrix)]">Languages</h3>
            <ul className="mt-3 space-y-1 text-sm">
              {languages.map((item) => (
                <li key={item.name}>
                  {item.name}: {item.level}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <article className="panel mt-4 scroll-mt-24">
          <p className="kicker">IEEE XPLORE</p>
          <h3 className="mt-2 text-xl text-[var(--matrix)]">{ieeePaper.title}</h3>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {ieeePaper.grade} · {ieeePaper.venue} · {ieeePaper.publisher} · {ieeePaper.location}
          </p>
          <p className="mt-3 text-sm leading-7">{ieeePaper.description}</p>
          <a
            href={ieeePaper.href}
            className="credential-item mt-4 inline-flex text-sm text-[var(--matrix)] underline"
            target="_blank"
            rel="noreferrer"
          >
            Read the paper on IEEE Xplore
          </a>
        </article>
      </section>
    </main>
  );
}
