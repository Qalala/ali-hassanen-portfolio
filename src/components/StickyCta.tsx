"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function StickyCta() {
  const pathname = usePathname();
  if (pathname === "/contact" || pathname === "/thank-you") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--matrix-line)] bg-black/90 p-3 md:hidden">
      <Link href="/contact" className="btn-matrix flex w-full items-center justify-center">
        Contact Ali
      </Link>
    </div>
  );
}
