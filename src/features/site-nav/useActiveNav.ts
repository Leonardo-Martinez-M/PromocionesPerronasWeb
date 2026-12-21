"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CircleHelp, Heart, House, LayoutGrid, Search, type LucideIcon } from "lucide-react";

export type NavId = "home" | "deals" | "categories" | "favorites" | "help";

export const NAV_ITEMS: { id: NavId; label: string; href: string; icon: LucideIcon }[] = [
  { id: "home", label: "Inicio", href: "/", icon: House },
  { id: "deals", label: "Buscar", href: "/#ofertas", icon: Search },
  { id: "categories", label: "Categorías", href: "/#categorias", icon: LayoutGrid },
  { id: "help", label: "Ayuda", href: "/ayuda", icon: CircleHelp },
  { id: "favorites", label: "Favoritos", href: "/favoritos", icon: Heart },
];

/** Homepage section anchors that activate each nav item while scrolling, in visual order. */
const SECTIONS: { id: string; nav: NavId }[] = [
  { id: "ofertas", nav: "deals" },
  { id: "categorias", nav: "categories" },
  { id: "como-comprar", nav: "help" },
  { id: "preguntas", nav: "help" },
];

/** Prevents intermediate sections from flashing active during smooth click scrolling. */
const CLICK_LOCK_MS = 1100;

function sectionAtCenter(): NavId {
  if (window.scrollY < 240) return "home";
  const middle = window.innerHeight * 0.45;
  let current: NavId = "home";
  for (const section of SECTIONS) {
    const el = document.getElementById(section.id);
    if (el && el.getBoundingClientRect().top <= middle) current = section.nav;
  }
  return current;
}

type Listener = (id: NavId) => void;
const listeners = new Set<Listener>();
let lockUntil = 0;

/** Sección activa compartida por la barra de arriba y la de abajo (celular). */
export function useActiveNav() {
  const pathname = usePathname();
  const [section, setSection] = useState<NavId>("home");
  const setRef = useRef(setSection);

  useEffect(() => {
    const listener: Listener = (id) => setRef.current(id);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (performance.now() < lockUntil) return;
      setSection(sectionAtCenter());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const select = (id: NavId) => {
    lockUntil = performance.now() + CLICK_LOCK_MS;
    listeners.forEach((listener) => listener(id));
  };

  let active: NavId | null = section;
  if (pathname.startsWith("/favoritos")) active = "favorites";
  else if (pathname.startsWith("/categoria")) active = "categories";
  else if (
    pathname.startsWith("/ayuda") ||
    pathname.startsWith("/nosotros") ||
    pathname.startsWith("/contacto") ||
    pathname.startsWith("/aviso-de-privacidad") ||
    pathname.startsWith("/terminos-y-condiciones") ||
    pathname.startsWith("/politica-de-cookies") ||
    pathname.startsWith("/preferencias-de-privacidad")
  )
    active = "help";
  else if (pathname !== "/") active = null;

  return { active, select };
}

/** true en cuanto la página se desplaza un poco (para compactar la barra). */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > threshold);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);
  return scrolled;
}
