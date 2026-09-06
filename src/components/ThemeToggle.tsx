"use client";

import { useCallback, useSyncExternalStore } from "react";

type Mode = "light" | "dark" | "system";
const STORAGE_KEY = "theme";

function readMode(): Mode {
  if (typeof window === "undefined") return "system";
  const raw = window.localStorage.getItem(STORAGE_KEY);
  return raw === "light" || raw === "dark" || raw === "system"
    ? (raw as Mode)
    : "system";
}

function subscribe(notify: () => void): () => void {
  // React when the user manually changes localStorage from another tab or
  // when the cycle button dispatches a synthetic storage event.
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) notify();
  };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}

function getSnapshot(): Mode {
  return readMode();
}

function getServerSnapshot(): Mode {
  return "system";
}

/**
 * Three-state theme toggle: light → dark → system → light …
 *
 * The `<html>` class is managed by `ThemeScript` (set pre-paint). This
 * component only mirrors the stored preference into UI state and
 * persists the user's next choice.
 */
export function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const cycle = useCallback(() => {
    const next: Mode =
      mode === "light" ? "dark" : mode === "dark" ? "system" : "light";
    window.localStorage.setItem(STORAGE_KEY, next);
    // Apply the class immediately (mirrors ThemeScript logic).
    const c = document.documentElement.classList;
    c.remove("light", "dark");
    if (
      next === "dark" ||
      (next === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      c.add("dark");
    } else if (next === "light") {
      c.add("light");
    }
    // Notify other subscribers (this tab).
    window.dispatchEvent(
      new StorageEvent("storage", { key: STORAGE_KEY, newValue: next }),
    );
  }, [mode]);

  const label =
    mode === "light"
      ? "切換至深色模式"
      : mode === "dark"
        ? "切換至跟隨系統"
        : "切換至淺色模式";

  return (
    <button
      type="button"
      className="theme-toggle"
      data-mode={mode}
      aria-label={label}
      title={label}
      onClick={cycle}
    >
      {/* Sun — explicit light */}
      <svg
        className="theme-icon-light"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      {/* Moon — explicit dark */}
      <svg
        className="theme-icon-dark"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      {/* Monitor — system */}
      <svg
        className="theme-icon-system"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    </button>
  );
}