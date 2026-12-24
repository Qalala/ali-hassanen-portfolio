"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="section">
      <p className="kicker">SYSTEM FAULT</p>
      <h1 className="mt-2 text-4xl text-[var(--matrix)]">Something went wrong</h1>
      <p className="mt-4 max-w-xl text-sm leading-7">
        The page failed to load. Retry, or use the contact links in the footer.
      </p>
      <button type="button" className="btn-matrix mt-6" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
