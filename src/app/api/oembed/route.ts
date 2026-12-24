import { NextRequest, NextResponse } from "next/server";
import { parseMusicUrl } from "@/lib/music";

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("url") ?? "";
  const parsed = parseMusicUrl(raw);
  if (!parsed) {
    return NextResponse.json({ error: "Unsupported URL" }, { status: 400 });
  }

  const endpoint =
    parsed.provider === "spotify"
      ? `https://open.spotify.com/oembed?url=${encodeURIComponent(parsed.url)}`
      : `https://www.youtube.com/oembed?url=${encodeURIComponent(parsed.url)}&format=json`;

  const response = await fetch(endpoint, { next: { revalidate: 86400 } });
  if (!response.ok) {
    return NextResponse.json({ error: "Song not found" }, { status: 404 });
  }

  const data = (await response.json()) as { title?: string; thumbnail_url?: string; provider_name?: string };
  return NextResponse.json({
    title: data.title ?? parsed.url,
    artwork: data.thumbnail_url ?? "",
    provider: data.provider_name ?? parsed.provider,
  });
}
