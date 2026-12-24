"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { DEFAULT_TRACK, resolveTrack, type MusicTrack } from "@/lib/music";

type YouTubePlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (value: number) => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
};

type SpotifyController = {
  play: () => void;
  pause: () => void;
  destroy: () => void;
  addListener: (event: string, listener: (payload?: { data?: { isPaused?: boolean } }) => void) => void;
};

type SpotifyApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width?: string | number; height?: string | number },
    callback: (controller: SpotifyController) => void,
  ) => void;
};

type YouTubeNamespace = {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YouTubePlayer }) => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YouTubePlayer;
  PlayerState: { PLAYING: number };
};

declare global {
  interface Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
    __spotifyIframeApi?: SpotifyApi;
  }
}

const STORAGE_URL = "matrix-music-url";
const STORAGE_VOLUME = "matrix-music-volume";
const STORAGE_MUTED = "matrix-music-muted";

function siteReady() {
  return (
    !document.documentElement.classList.contains("boot-pending") &&
    !document.body.classList.contains("boot-active") &&
    !document.body.classList.contains("boot-opening")
  );
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Player failed to load"));
    document.body.appendChild(script);
  });
}

function withTimeout<T>(promise: Promise<T>, message: string) {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(message)), 12000);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        window.clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function waitForYouTube() {
  return new Promise<YouTubeNamespace>((resolve) => {
    if (window.YT?.Player) {
      resolve(window.YT);
      return;
    }
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT) resolve(window.YT);
    };
  });
}

function waitForSpotify() {
  return new Promise<SpotifyApi>((resolve) => {
    if (window.__spotifyIframeApi) {
      resolve(window.__spotifyIframeApi);
      return;
    }
    const previous = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (api) => {
      previous?.(api);
      window.__spotifyIframeApi = api;
      resolve(api);
    };
  });
}

export default function MusicPlayer() {
  const [open, setOpen] = useState(false);
  const [track, setTrack] = useState<MusicTrack>(DEFAULT_TRACK);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(55);
  const [muted, setMuted] = useState(false);
  const [entered, setEntered] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const youtubeHostRef = useRef<HTMLDivElement | null>(null);
  const spotifyHostRef = useRef<HTMLDivElement | null>(null);
  const youtubeRef = useRef<YouTubePlayer | null>(null);
  const spotifyRef = useRef<SpotifyController | null>(null);
  const volumeRef = useRef(volume);
  const mutedRef = useRef(muted);
  const wantPlayRef = useRef(false);
  const trackRef = useRef(track);

  volumeRef.current = volume;
  mutedRef.current = muted;
  trackRef.current = track;

  useEffect(() => {
    const storedUrl = localStorage.getItem(STORAGE_URL);
    const storedVolumeRaw = localStorage.getItem(STORAGE_VOLUME);
    const storedMuted = localStorage.getItem(STORAGE_MUTED) === "true";
    if (storedVolumeRaw !== null) {
      const storedVolume = Number(storedVolumeRaw);
      if (Number.isFinite(storedVolume)) setVolume(Math.min(100, Math.max(0, storedVolume)));
    }
    setMuted(storedMuted);
    void resolveTrack(storedUrl || DEFAULT_TRACK.url)
      .then((next) => setTrack(next))
      .catch(() => setTrack(DEFAULT_TRACK));
  }, []);

  useEffect(() => {
    const markEntered = () => {
      if (siteReady()) setEntered(true);
    };
    markEntered();
    const observer = new MutationObserver(markEntered);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointerdown", markEntered);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointerdown", markEntered);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    let cancelled = false;

    const mountYouTube = async () => {
      if (!youtubeHostRef.current) return;
      try {
        const ready = waitForYouTube();
        await loadScript("https://www.youtube.com/iframe_api");
        const YT = window.YT?.Player ? window.YT : await withTimeout(ready, "YouTube player failed to load");
        if (cancelled || !youtubeHostRef.current) return;
        youtubeHostRef.current.innerHTML = "";
        const mount = document.createElement("div");
        youtubeHostRef.current.appendChild(mount);
        youtubeRef.current = new YT.Player(mount, {
          videoId: track.id,
          width: "100%",
          height: 200,
          playerVars: {
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              event.target.setVolume(volumeRef.current);
              if (mutedRef.current) event.target.mute();
              else event.target.unMute();
              if (wantPlayRef.current) event.target.playVideo();
            },
            onStateChange: (event) => {
              setPlaying(event.data === YT.PlayerState.PLAYING);
            },
            onError: () => setError("This YouTube song cannot play here."),
          },
        });
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "YouTube player failed to load");
      }
    };

    const mountSpotify = async () => {
      if (!spotifyHostRef.current) return;
      try {
        const ready = waitForSpotify();
        await loadScript("https://open.spotify.com/embed/iframe-api/v1");
        const api = window.__spotifyIframeApi ?? (await withTimeout(ready, "Spotify player failed to load"));
        if (cancelled || !spotifyHostRef.current) return;
        spotifyHostRef.current.innerHTML = "";
        const mount = document.createElement("div");
        spotifyHostRef.current.appendChild(mount);
        api.createController(
          mount,
          { uri: `spotify:track:${track.id}`, width: "100%", height: 152 },
          (controller) => {
            spotifyRef.current = controller;
            controller.addListener("playback_update", (payload) => {
              setPlaying(payload?.data?.isPaused === false);
            });
            if (wantPlayRef.current && !mutedRef.current) controller.play();
          },
        );
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Spotify player failed to load");
      }
    };

    youtubeRef.current?.destroy();
    youtubeRef.current = null;
    spotifyRef.current?.destroy();
    spotifyRef.current = null;
    setError("");

    if (track.provider === "youtube") void mountYouTube();
    else void mountSpotify();

    return () => {
      cancelled = true;
      youtubeRef.current?.destroy();
      youtubeRef.current = null;
      spotifyRef.current?.destroy();
      spotifyRef.current = null;
    };
  }, [track.provider, track.id]);

  const applyYouTubeVolume = (nextVolume: number, nextMuted: boolean) => {
    const player = youtubeRef.current;
    if (!player) return;
    try {
      player.setVolume(nextVolume);
      if (nextMuted || nextVolume === 0) player.mute();
      else player.unMute();
    } catch {
      // Player methods are unavailable until the official embed is ready.
    }
  };

  useEffect(() => {
    if (track.provider === "youtube") applyYouTubeVolume(volume, muted);
  }, [volume, muted, track.provider]);

  const play = () => {
    wantPlayRef.current = true;
    if (trackRef.current.provider === "youtube") {
      youtubeRef.current?.playVideo();
      applyYouTubeVolume(volumeRef.current, mutedRef.current);
    } else if (!mutedRef.current) {
      spotifyRef.current?.play();
    }
  };

  const pause = () => {
    wantPlayRef.current = false;
    youtubeRef.current?.pauseVideo();
    spotifyRef.current?.pause();
    setPlaying(false);
  };

  useEffect(() => {
    if (!entered) return;
    play();
    const retry = () => {
      if (wantPlayRef.current) play();
    };
    window.addEventListener("pointerdown", retry);
    window.addEventListener("keydown", retry);
    return () => {
      window.removeEventListener("pointerdown", retry);
      window.removeEventListener("keydown", retry);
    };
  }, [entered, track.id]);

  const changeVolume = (next: number) => {
    const clamped = Math.min(100, Math.max(0, next));
    setVolume(clamped);
    localStorage.setItem(STORAGE_VOLUME, String(clamped));
    if (track.provider === "youtube") applyYouTubeVolume(clamped, muted);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    localStorage.setItem(STORAGE_MUTED, String(next));
    if (track.provider === "youtube") {
      applyYouTubeVolume(volume, next);
    } else if (next) {
      spotifyRef.current?.pause();
      setPlaying(false);
    } else if (wantPlayRef.current) {
      spotifyRef.current?.play();
    }
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      const next = await resolveTrack(input);
      localStorage.setItem(STORAGE_URL, next.url);
      wantPlayRef.current = true;
      setTrack(next);
      setInput("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load that song.");
    }
  };

  return (
    <div className="music-player" ref={rootRef}>
      <button
        type="button"
        className={`vinyl ${playing && !muted ? "is-playing" : ""}`}
        aria-expanded={open}
        aria-controls="music-menu"
        aria-label={open ? "Close music player" : "Open music player"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="vinyl-groove" aria-hidden="true" />
        {/* Official artwork comes from YouTube or Spotify oEmbed. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="vinyl-art" src={track.artwork} alt="" />
        <span className="vinyl-hole" aria-hidden="true" />
      </button>
      <div id="music-menu" className={`music-panel ${open ? "is-open" : "is-docked"}`}>
        {open ? (
          <div className="music-menu">
            <p className="music-title" title={track.title}>
              <span className="music-source">{track.provider === "youtube" ? "YouTube" : "Spotify"}</span>
              {track.title}
            </p>
            <div className="music-controls">
              <button type="button" className="btn-ghost music-btn" onClick={() => (playing ? pause() : play())}>
                {playing ? "Pause" : "Play"}
              </button>
              <button type="button" className="btn-ghost music-btn" onClick={toggleMute}>
                {muted ? "Unmute" : "Mute"}
              </button>
            </div>
            <label className="music-volume">
              Vol
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                disabled={track.provider === "spotify"}
                aria-label="Volume"
                onChange={(event) => changeVolume(Number(event.target.value))}
              />
            </label>
            {track.provider === "spotify" ? (
              <p className="music-note">Device volume. Mute pauses Spotify.</p>
            ) : null}
            <form className="music-form" onSubmit={(event) => void onSubmit(event)}>
              <label className="sr-only" htmlFor="music-url">
                YouTube or Spotify link
              </label>
              <input
                id="music-url"
                className="field music-url"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="YouTube or Spotify link"
                inputMode="url"
              />
              <button type="submit" className="btn-matrix music-btn music-load">
                Load
              </button>
            </form>
            {error ? <p className="music-error">{error}</p> : null}
          </div>
        ) : error ? (
          <p className="music-error">{error}</p>
        ) : null}
        <div className={`music-embed ${track.provider === "youtube" ? "is-youtube" : "is-spotify"}`}>
          <div ref={youtubeHostRef} className={track.provider === "youtube" ? "" : "music-embed-off"} />
          <div ref={spotifyHostRef} className={track.provider === "spotify" ? "" : "music-embed-off"} />
        </div>
      </div>
    </div>
  );
}
