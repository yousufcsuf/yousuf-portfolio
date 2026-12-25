"use client";

import { useSyncExternalStore, type MouseEvent } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const isNight = () => document.documentElement.dataset.theme === "dark";
const onServer = () => false;

export function ThemeToggle() {
  const night = useSyncExternalStore(subscribe, isNight, onServer);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = isNight() ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch { /* Private browsing: the choice lasts for this visit. */ }
    };
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    // The new colors open as a circle from the middle of this button.
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    root.style.setProperty("--reveal-x", `${x}px`);
    root.style.setProperty("--reveal-y", `${y}px`);
    root.style.setProperty("--reveal-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    document.startViewTransition(apply);
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-pressed={night} aria-label="Night mode" title={night ? "Switch to day" : "Switch to night"}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <mask id="moon"><rect width="24" height="24" fill="#fff" /><circle className="moon-shadow" cx="17" cy="7" r="6.5" fill="#000" /></mask>
        <circle className="sun" cx="12" cy="12" r="7" fill="currentColor" mask="url(#moon)" />
        <path className="rays" d="M12 1v2.5M12 20.500v2.500M1 12h2.500M20.5 12h2.500M4.2 4.200l1.8 1.800M18 18l1.8 1.800M4.2 19.800l1.8-1.800M18 6l1.8-1.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </button>
  );
}
