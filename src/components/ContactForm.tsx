"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { clickKindFromKey, playKeyClick } from "@/lib/keyClicks";

type Errors = Partial<Record<"name" | "email" | "message" | "form", string>>;

export default function ContactForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const company = String(data.get("company") || "").trim();
    const nextErrors: Errors = {};

    if (name.length < 2) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email.";
    if (message.length < 12) nextErrors.message = "Write a message with at least 12 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
        signal: controller.signal,
      });
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setErrors({ form: payload.error || "The message could not be sent. Try email or WhatsApp." });
        return;
      }
      router.push("/thank-you");
    } catch (error) {
      const aborted = error instanceof DOMException && error.name === "AbortError";
      setErrors({
        form: aborted
          ? "The request timed out. Check your connection and try again."
          : "The request failed. Use email or WhatsApp if this continues.",
      });
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="panel space-y-4" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="name" className="mb-1 block text-sm">
          Name
        </label>
        <input id="name" name="name" className="field" required />
        {errors.name ? <p className="mt-1 text-sm text-[#ff6b6b]">{errors.name}</p> : null}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="field"
          required
          onKeyDown={(event) => {
            const kind = clickKindFromKey(event.key);
            if (kind && !event.repeat) playKeyClick(kind);
          }}
        />
        {errors.email ? <p className="mt-1 text-sm text-[#ff6b6b]">{errors.email}</p> : null}
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm">
          Message
        </label>
        <textarea id="message" name="message" rows={6} className="field" required />
        {errors.message ? <p className="mt-1 text-sm text-[#ff6b6b]">{errors.message}</p> : null}
      </div>
      {errors.form ? <p className="text-sm text-[#ff6b6b]">{errors.form}</p> : null}
      <button type="submit" className="btn-matrix" disabled={loading}>
        {loading ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
