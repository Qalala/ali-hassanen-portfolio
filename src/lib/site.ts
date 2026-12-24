import { profile, siteUrl } from "@/data/profile";

export const defaultTitle = `${profile.shortName} | Software Engineering Portfolio`;

export function pageMeta(title: string, description: string, path = "/") {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: `${profile.shortName} Portfolio`,
      locale: "en_US",
      type: "website" as const,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
    },
  };
}
