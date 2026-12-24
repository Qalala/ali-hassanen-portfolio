"use client";

import { useEffect, useState } from "react";

const KEY = "cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setVisible(true);
  }, []);

  const choose = (value: "accepted" | "rejected") => {
    localStorage.setItem(KEY, value);
    window.dispatchEvent(new Event("cookie-consent"));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed left-4 right-4 top-16 z-50 mx-auto max-w-3xl border border-[var(--matrix-line)] bg-black/95 p-4 text-sm shadow-[0_0_24px_rgba(0,255,65,0.15)]">
      <p>
        This site uses essential cookies to remember your consent choice. Optional analytics run only if you accept.
        The music player uses official YouTube and Spotify embeds. Read the <a href="/privacy">Privacy Policy</a>.
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className="btn-matrix" onClick={() => choose("accepted")}>
          Accept
        </button>
        <button type="button" className="btn-ghost" onClick={() => choose("rejected")}>
          Reject
        </button>
      </div>
    </div>
  );
}
