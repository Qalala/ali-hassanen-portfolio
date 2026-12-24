import { profile } from "@/data/profile";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Privacy Policy",
  "Privacy Policy for the Ali Hassanen portfolio, covering contact form data, cookies, and analytics.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <main className="section max-w-3xl">
      <h1 className="text-4xl text-[var(--matrix)]">Privacy Policy</h1>
      <div className="mt-6 space-y-4 text-sm leading-7">
        <p>
          This portfolio is operated by {profile.fullName} in {profile.location}. It collects only the
          information needed to reply to messages and to remember cookie choices.
        </p>
        <p>
          The contact form asks for your name, email, and message. That data is used to respond to your
          inquiry. It is not sold.
        </p>
        <p>
          Essential cookies store your cookie banner choice. Optional analytics load only if you accept
          cookies.
        </p>
        <p>
          The header music player uses official YouTube and Spotify embeds. Those services may set their
          own cookies when a song loads. This site does not host or download the audio files.
        </p>
        <p>
          You can request access or deletion of a message you sent by emailing {profile.email}.
        </p>
      </div>
    </main>
  );
}
