"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

type Theme = "light" | "dark";

function getEffectiveTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Light/dark toggle. Defaults to the OS setting on first visit; once toggled,
 * the choice is persisted to localStorage and applied via `data-theme` on
 * <html> (read by an inline script in the document head to avoid any flash).
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(getEffectiveTheme());
    setMounted(true);
    // While in system mode (no stored choice), follow OS changes live.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMQ = () => {
      if (!localStorage.getItem("theme")) setTheme(mq.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onMQ);
    return () => mq.removeEventListener("change", onMQ);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    document.documentElement.setAttribute("data-theme", next);
    // Let theme-aware non-CSS consumers (e.g. the 3D hero) react.
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-11 w-11 items-center justify-center text-ink hover:text-accent transition-colors duration-200 focus-visible:text-accent cursor-pointer ${className}`}
    >
      {/* Render the icon only after mount to avoid a hydration mismatch. */}
      {mounted ? (
        isDark ? (
          <Sun size={20} strokeWidth={1.5} />
        ) : (
          <Moon size={20} strokeWidth={1.5} />
        )
      ) : (
        <span className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
