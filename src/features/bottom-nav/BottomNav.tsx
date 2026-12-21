"use client";

import { useEffect, useState } from "react";
import { NavLinks } from "@/features/site-nav/NavLinks";

/**
 * En celular los iconos de navegación viven abajo, al alcance del pulgar.
 * Al llegar al final de la página se esconde para dejar ver el nombre del footer.
 */
export function BottomNav() {
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const end = document.getElementById("fin-de-pagina");
    if (!end) return;
    const observer = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(end);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navegación principal"
      className={`pointer-events-none fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] md:hidden ${
        atEnd ? "translate-y-[140%] opacity-0" : ""
      }`}
    >
      <div className="pointer-events-auto max-w-[calc(100vw-16px)] overflow-hidden rounded-full bg-glass/90 p-1.5 shadow-[0_14px_36px_-14px_rgb(0_0_0/0.35)] ring-1 ring-line backdrop-blur-xl">
        <NavLinks jellyId="nav-jelly-bottom" />
      </div>
    </nav>
  );
}
