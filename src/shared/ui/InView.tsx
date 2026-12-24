"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface InViewProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}

type RevealCallback = () => void;
const callbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              cb();
              callbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.05 },
    );
  }
  return sharedObserver;
}

/**
 * Aparece suavemente al entrar en pantalla usando un único IntersectionObserver compartido
 * y transiciones CSS en GPU (cero overhead de montaje al navegar entre páginas).
 */
export function InView({ children, delay = 0, className = "", as = "div" }: InViewProps) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const observer = getSharedObserver();
    if (prefersReduced || !observer) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    callbacks.set(el, () => setVisible(true));
    observer.observe(el);
    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, []);

  const Tag = as;
  return (
    <Tag
      ref={ref}
      style={{
        transitionDelay: visible && delay > 0 ? `${delay}s` : undefined,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-[opacity,transform] duration-300 will-change-[opacity,transform] motion-reduce:transition-none ${
        visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-5 scale-[0.985] opacity-0"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
