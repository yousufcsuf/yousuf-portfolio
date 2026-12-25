"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const wantsLessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const onServer = () => false;

/** Plays an animation only while it is on screen, not paused, and motion is welcome. */
export function usePlayback(target: RefObject<HTMLElement | null>) {
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const lessMotion = useSyncExternalStore(subscribeToMotion, wantsLessMotion, onServer);

  useEffect(() => {
    if (!target.current) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [target]);

  return { playing: onScreen && !paused && !lessMotion, paused, lessMotion, togglePaused: () => setPaused((value) => !value) };
}
