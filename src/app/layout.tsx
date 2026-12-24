import type { Metadata } from "next";
import { Noto_Sans_Arabic, Share_Tech_Mono } from "next/font/google";
import AppShell from "@/components/AppShell";
import JsonLd from "@/components/JsonLd";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

const share = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-share",
});

const arabic = Noto_Sans_Arabic({
  weight: "400",
  subsets: ["arabic"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.shortName} | Software Engineering Portfolio`,
    template: `%s | ${profile.shortName}`,
  },
  description:
    "Portfolio of Ali Mohamed Hassanen, a software engineering graduate in Giza, Egypt. Web development, machine learning, and cybersecurity projects.",
  applicationName: `${profile.shortName} Portfolio`,
  authors: [{ name: profile.fullName }],
  alternates: { canonical: siteUrl },
  openGraph: {
    title: `${profile.shortName} | Software Engineering Portfolio`,
    description:
      "Software engineering graduate based in Giza, Egypt. Projects in web, machine learning, and security.",
    url: siteUrl,
    siteName: `${profile.shortName} Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.shortName} | Software Engineering Portfolio`,
    description:
      "Software engineering graduate based in Giza, Egypt. Projects in web, machine learning, and security.",
  },
  robots: { index: true, follow: true },
};

const bootPendingScript = `(function(){try{if(sessionStorage.getItem("matrix-boot")!=="done"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("boot-pending");}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${share.variable} ${arabic.variable} min-h-dvh`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col antialiased">
        <script dangerouslySetInnerHTML={{ __html: bootPendingScript }} />
        <JsonLd />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
