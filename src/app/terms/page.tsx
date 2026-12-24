import { profile } from "@/data/profile";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Terms",
  "Terms of use for the Ali Hassanen portfolio website.",
  "/terms",
);

export default function TermsPage() {
  return (
    <main className="section max-w-3xl">
      <h1 className="text-4xl text-[var(--matrix)]">Terms</h1>
      <div className="mt-6 space-y-4 text-sm leading-7">
        <p>
          This website presents the work and credentials of {profile.fullName}. Content is provided for
          professional introduction and project review.
        </p>
        <p>
          Project descriptions come from the published CV and public repositories. External links lead to
          third-party sites with their own terms.
        </p>
        <p>
          Music plays through official YouTube and Spotify embeds. Rights stay with the artists, labels,
          and those platforms.
        </p>
        <p>
          Do not misuse the contact form, attempt to disrupt the site, or submit unlawful content.
        </p>
        <p>
          Questions about these terms can be sent to {profile.email}.
        </p>
      </div>
    </main>
  );
}
