"use client";

import { useEffect, useRef } from "react";

/** Plays silently while on screen, stops when scrolled away, and stays paused if the visitor pauses it. */
export function DemoVideo({ src, poster, name }: { src: string; poster?: string; name: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    let stoppedByVisitor = false;
    const onPause = () => { if (onScreen && !video.ended) stoppedByVisitor = true; };
    const onPlay = () => { stoppedByVisitor = false; };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      // Browsers may refuse to autoplay. The visitor can still press play.
      if (!onScreen) video.pause();
      else if (!stoppedByVisitor) video.play().catch(() => {});
    }, { threshold: 0.5 });
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, []);

  return <video ref={ref} src={src} poster={poster} controls muted loop playsInline preload="none" aria-label={`Short demo video of ${name}`} />;
}
