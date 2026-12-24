export type MusicProvider = "youtube" | "spotify";

export type MusicTrack = {
  provider: MusicProvider;
  id: string;
  url: string;
  title: string;
  artwork: string;
};

export const DEFAULT_TRACK: MusicTrack = {
  provider: "youtube",
  id: "pAgnJDJN4VA",
  url: "https://www.youtube.com/watch?v=pAgnJDJN4VA",
  title: "AC/DC - Back In Black (Official 4K Video)",
  artwork: "https://i.ytimg.com/vi/pAgnJDJN4VA/hqdefault.jpg",
};

const YOUTUBE_ID = /^[a-zA-Z0-9_-]{11}$/;
const SPOTIFY_ID = /^[a-zA-Z0-9]{22}$/;

export function parseMusicUrl(raw: string): { provider: MusicProvider; id: string; url: string } | null {
  const value = raw.trim();
  if (!value) return null;

  try {
    if (value.startsWith("spotify:track:")) {
      const id = value.slice("spotify:track:".length);
      if (!SPOTIFY_ID.test(id)) return null;
      return { provider: "spotify", id, url: `https://open.spotify.com/track/${id}` };
    }

    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0] ?? "";
      if (!YOUTUBE_ID.test(id)) return null;
      return { provider: "youtube", id, url: `https://www.youtube.com/watch?v=${id}` };
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com" || host === "youtube-nocookie.com") {
      const watchId = url.searchParams.get("v") ?? "";
      const parts = url.pathname.split("/").filter(Boolean);
      const pathId = parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live" ? parts[1] ?? "" : "";
      const id = YOUTUBE_ID.test(watchId) ? watchId : pathId;
      if (!YOUTUBE_ID.test(id)) return null;
      return { provider: "youtube", id, url: `https://www.youtube.com/watch?v=${id}` };
    }

    if (host === "open.spotify.com") {
      const parts = url.pathname.split("/").filter(Boolean);
      const trackAt = parts.indexOf("track");
      if (trackAt === -1) return null;
      const id = parts[trackAt + 1] ?? "";
      if (!SPOTIFY_ID.test(id)) return null;
      return { provider: "spotify", id, url: `https://open.spotify.com/track/${id}` };
    }
  } catch {
    return null;
  }

  return null;
}

export async function resolveTrack(raw: string): Promise<MusicTrack> {
  const parsed = parseMusicUrl(raw);
  if (!parsed) {
    throw new Error("Paste a YouTube or Spotify song link.");
  }

  const response = await fetch(`/api/oembed?url=${encodeURIComponent(parsed.url)}`);
  if (!response.ok) {
    throw new Error("Could not load that song from YouTube or Spotify.");
  }

  const data = (await response.json()) as { title?: string; artwork?: string };
  return {
    ...parsed,
    title: data.title || parsed.url,
    artwork:
      data.artwork ||
      (parsed.provider === "youtube" ? `https://i.ytimg.com/vi/${parsed.id}/hqdefault.jpg` : DEFAULT_TRACK.artwork),
  };
}
