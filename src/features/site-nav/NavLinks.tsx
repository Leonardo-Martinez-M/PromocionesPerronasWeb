"use client";

import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { useFavorites } from "@/features/favorites/favoritesStore";
import { NAV_ITEMS, useActiveNav } from "./useActiveNav";

/** Rebote corto, el mismo del corazón de favoritos. */
export const POP = { type: "spring", stiffness: 520, damping: 11 } as const;

/** Icono (20 px) + relleno a los lados (12 px): ancho de un enlace cerrado (coincide con ITEM=44 en NavBar). */
const ICON_WIDTH = 44;
/** Separación entre enlaces (gap-0.5). */
const ITEM_GAP = 2;
/** Una sola curva y duración para todo: la cápsula, los anchos y el nombre se mueven juntos. */
const DURATION = 520;
const EASE = "cubic-bezier(0.34, 1.22, 0.64, 1)";

/**
 * Iconos de navegación: solo la sección actual muestra su nombre, dentro de una cápsula azul
 * que salta de un icono a otro. Los anchos se calculan de antemano (se mide cada nombre una vez),
 * así la cápsula y los enlaces viajan con la misma curva y nunca se desfasan.
 */
export function NavLinks({ jellyId }: { jellyId: string }) {
  const { active, select } = useActiveNav();
  const reduceMotion = useReducedMotion();
  const { ids: favoriteIds } = useFavorites();
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [labelWidths, setLabelWidths] = useState<number[] | null>(null);
  const [transitionsReady, setTransitionsReady] = useState(false);
  const favoriteCount = favoriteIds.length;

  // Mide el ancho natural de cada nombre (cambia con la fuente, viewport o número de favoritos).
  useLayoutEffect(() => {
    let rafId = 0;
    const measure = () => {
      const list = listRef.current;
      if (!list || list.offsetParent === null || getComputedStyle(list).display === "none") return;

      const measured = labelRefs.current.map((el) =>
        el ? Math.ceil(el.getBoundingClientRect().width) + 12 : 0,
      );
      if (measured.some((width) => width > 0)) {
        setLabelWidths(measured);
        if (!rafId) {
          rafId = requestAnimationFrame(() => setTransitionsReady(true));
        }
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (listRef.current) observer.observe(listRef.current);
    labelRefs.current.forEach((el) => el && observer.observe(el));
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [favoriteCount]);

  /** En la portada, los enlaces a secciones se desplazan directo, sin pasar por el router (evita tirones). */
  const onNavigate = (event: MouseEvent<HTMLAnchorElement>, id: (typeof NAV_ITEMS)[number]["id"], href: string) => {
    select(id);
    if (pathname !== "/" || !(href === "/" || href.startsWith("/#"))) return;
    event.preventDefault();
    const hash = href.slice(1);
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    const top = target ? target.getBoundingClientRect().top + window.scrollY - 96 : 0;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", hash || "/");
  };

  const activeIndex = NAV_ITEMS.findIndex((item) => item.id === active);
  const widths = NAV_ITEMS.map((_, index) =>
    labelWidths && index === activeIndex ? ICON_WIDTH + labelWidths[index] : ICON_WIDTH,
  );
  const pillLeft = widths.slice(0, Math.max(activeIndex, 0)).reduce((sum, width) => sum + width + ITEM_GAP, 0);
  const pillWidth = activeIndex >= 0 ? widths[activeIndex] : ICON_WIDTH;
  const animate = transitionsReady && !reduceMotion;
  const timing = animate ? `${DURATION}ms ${EASE}` : "none";
  const sizeTransition = animate ? `width ${timing}, left ${timing}` : "none";

  return (
    <ul ref={listRef} className="relative flex items-center gap-0.5">
      {/* Cápsula azul: se estira de un icono al otro y tiembla como gelatina al llegar */}
      {labelWidths && (
        <li
          aria-hidden="true"
          className="pointer-events-none absolute top-0 h-11"
          style={{
            left: pillLeft,
            width: pillWidth,
            opacity: activeIndex >= 0 ? 1 : 0,
            transition: `${sizeTransition}, opacity 200ms ease`,
          }}
        >
          <span key={`${jellyId}-${active}`} className="nav-jelly block size-full rounded-full bg-sky" />
        </li>
      )}

      {NAV_ITEMS.map(({ id, label, href, icon: Icon }, index) => {
        const isActive = active === id;
        const badge = id === "favorites" && favoriteCount > 0 ? favoriteCount : null;

        return (
          <li key={id} className="relative">
            <Link
              href={href}
              onClick={(event) => onNavigate(event, id, href)}
              aria-current={isActive ? "page" : undefined}
              aria-label={label}
              style={
                labelWidths
                  ? { width: widths[index], transition: animate ? `width ${timing}, color 200ms ease` : "none" }
                  : undefined
              }
              className={`relative flex h-11 items-center overflow-hidden rounded-full pl-3 ${
                isActive ? `text-[#111] ${labelWidths ? "" : "bg-sky pr-3"}` : "pr-3 text-mute hover:bg-paper hover:text-ink"
              }`}
            >
              <span className="relative grid shrink-0 place-items-center">
                <motion.span
                  key={isActive ? "on" : "off"}
                  initial={reduceMotion || !isActive ? false : { scale: 0.4, rotate: -14 }}
                  animate={{ scale: 1, rotate: 0 }}
                  whileHover={reduceMotion || isActive ? undefined : { scale: 1.15, rotate: -8 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.75 }}
                  transition={POP}
                  className="grid place-items-center"
                >
                  <Icon
                    className="size-5"
                    strokeWidth={isActive ? 2.4 : 2}
                    fill={isActive && id === "favorites" ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                </motion.span>
                {badge !== null && !isActive && (
                  <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-[#111]">
                    {badge}
                  </span>
                )}
              </span>

              {/* El nombre siempre existe (para medirlo); se ve solo en el enlace activo */}
              <span
                ref={(el) => {
                  labelRefs.current[index] = el;
                }}
                aria-hidden="true"
                className={`shrink-0 whitespace-nowrap pl-2.5 text-[14px] font-bold sm:text-[15px] ${!labelWidths && !isActive ? "absolute invisible" : ""}`}
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "none" : "translateX(-6px)",
                  transition: !animate
                    ? "none"
                    : isActive
                      ? `opacity 260ms ease 140ms, transform ${timing}`
                      : "opacity 120ms ease, transform 200ms ease",
                }}
              >
                {label}
                {badge !== null && <span className="pl-1.5">{badge}</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
