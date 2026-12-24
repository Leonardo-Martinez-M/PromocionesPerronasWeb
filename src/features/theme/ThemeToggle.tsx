"use client";

import { useRef, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { THEME_KEY } from "./themeScript";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.classList.contains("dark");

/**
 * Interruptor sol/luna con transición de cortina curva (estilo Splash, sin logo).
 * Recuerda la elección en este navegador y respeta prefers-reduced-motion.
 */
export function ThemeToggle({ variant = "chip" }: { variant?: "chip" | "ghost" }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const reduceMotion = useReducedMotion();
  const busyRef = useRef(false);

  function applyTheme(next: boolean) {
    const root = document.documentElement;
    root.classList.toggle("dark", next);
    root.style.colorScheme = next ? "only dark" : "only light";
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute("content", next ? "#000000" : "#FAF9F6"));
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {}
  }

  function toggle() {
    if (busyRef.current) return;
    const next = !isDark();

    if (reduceMotion) {
      applyTheme(next);
      return;
    }

    busyRef.current = true;
    const curtain = document.createElement("div");
    curtain.className = "theme-curtain";
    curtain.setAttribute("aria-hidden", "true");
    curtain.style.backgroundColor = next ? "#000000" : "#FAF9F6";
    curtain.dataset.phase = "in";
    document.body.appendChild(curtain);

    window.setTimeout(() => {
      applyTheme(next);
      curtain.dataset.phase = "out";
    }, 260);

    window.setTimeout(() => {
      curtain.remove();
      busyRef.current = false;
    }, 740);
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileHover={reduceMotion ? undefined : { scale: 1.1, rotate: -12 }}
      whileTap={reduceMotion ? undefined : { scale: 0.82 }}
      transition={{ type: "spring", stiffness: 520, damping: 14 }}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      aria-pressed={dark}
      className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors ${
        variant === "ghost"
          ? "text-ink hover:bg-paper"
          : "border border-line bg-surface text-ink hover:border-ink/40"
      }`}
    >
      {/* El icono gira y rebota al cambiar, como el corazón de favoritos */}
      <motion.span
        key={dark ? "sun" : "moon"}
        initial={reduceMotion ? false : { scale: 0.3, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 13 }}
        className="grid place-items-center"
      >
        {dark ? <Sun className="size-[18px]" aria-hidden="true" /> : <Moon className="size-[18px]" aria-hidden="true" />}
      </motion.span>
    </motion.button>
  );
}
