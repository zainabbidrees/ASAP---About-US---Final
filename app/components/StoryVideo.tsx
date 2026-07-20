"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO_ID = "fLjQn4KerFs";

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function StoryVideo() {
  const holderRef = useRef<HTMLDivElement>(null); // the API replaces this node with its <iframe>
  const wrapRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  /* ---- load the IFrame Player API (privacy host) + build the player ---- */
  useEffect(() => {
    let cancelled = false;

    function createPlayer() {
      if (cancelled || !holderRef.current || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player(holderRef.current, {
        videoId: VIDEO_ID,
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: VIDEO_ID, // required for loop
          controls: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          playsinline: 1,
        },
        events: {
          onReady: (e: any) => {
            e.target.mute();
            setReady(true);
          },
          onStateChange: (e: any) => {
            const state = window.YT?.PlayerState;
            if (!state) return;
            if (e.data === state.PLAYING) setPlaying(true);
            else if (e.data === state.PAUSED || e.data === state.ENDED) setPlaying(false);
          },
        },
      });
    }

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        createPlayer();
      };
      if (!document.getElementById("yt-iframe-api")) {
        const s = document.createElement("script");
        s.id = "yt-iframe-api";
        s.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(s);
      }
    }

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy?.();
      } catch {}
    };
  }, []);

  /* ---- autoplay on scroll into view, pause on scroll out ---- */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible) setRevealed(true);
        const p = playerRef.current;
        if (!p?.playVideo) return;
        try {
          if (visible) {
            p.mute();
            p.playVideo();
          } else {
            p.pauseVideo();
          }
        } catch {}
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ready]);

  /* ---- only surface a play button if autoplay genuinely hasn't started ---- */
  useEffect(() => {
    if (!revealed || playing) {
      setShowFallback(false);
      return;
    }
    const t = setTimeout(() => setShowFallback(true), 1600);
    return () => clearTimeout(t);
  }, [revealed, playing]);

  function manualPlay() {
    try {
      playerRef.current?.mute?.();
      playerRef.current?.playVideo?.();
    } catch {}
  }

  return (
    <section className="relative overflow-hidden bg-navy-950 pt-12 pb-16 md:pt-14 md:pb-24">
      {/* soft cinematic glow behind the frame */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1160px] px-6">
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow-dark">Inside ASAP</span>
          <h2 className="font-display mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.1] tracking-tight text-white">
            See How We <span className="text-blue">Deliver.</span>
          </h2>
        </div>

        {/* cinematic frame */}
        <div
          ref={wrapRef}
          className={`group relative mt-10 aspect-video w-full overflow-hidden rounded-2xl bg-navy-900 shadow-[0_50px_130px_-45px_rgba(37,99,235,0.55)] ring-1 ring-white/10 transition-all duration-1000 ease-out [&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:scale-[1.02] ${
            revealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {/* the API turns this into the <iframe> */}
          <div ref={holderRef} className="absolute inset-0 h-full w-full" />

          {/* very subtle premium darkening */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/25 via-transparent to-navy-950/10" />

          {/* full-cover blocker so no YouTube UI/suggestions can ever surface;
              also acts as the play/pause affordance */}
          <button
            aria-label={playing ? "Pause video" : "Play video"}
            onClick={() => (playing ? playerRef.current?.pauseVideo?.() : manualPlay())}
            className="absolute inset-0 h-full w-full cursor-default"
          />

          {/* minimal centered play button, appears only if autoplay didn't start */}
          {showFallback && (
            <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-2xl backdrop-blur transition-transform duration-300 group-hover:scale-105">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M8 5v14l11-7z" fill="#0c1220" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
