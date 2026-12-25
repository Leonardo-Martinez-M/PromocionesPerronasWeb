"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteContent } from "@/content/es";
import { NavLinks } from "@/features/site-nav/NavLinks";
import { useScrolled } from "@/features/site-nav/useActiveNav";
import { ThemeToggle } from "@/features/theme/ThemeToggle";
import { WhatsAppGlyph } from "@/shared/ui/WhatsAppGlyph";

interface NavBarProps {
  siteName: string;
  whatsappUrl: string;
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Misma duración para el ancho, la altura y los textos: la cápsula cambia de tamaño en un solo gesto. */
const DURATION = 600;
const FULL_WIDTH = 1176;
/** Todo mide 44 px y va separado por 6 px: así la cápsula compacta queda pareja. */
const ITEM = 44;
const GAP = 6;
const PADDING = 6;

/** Texto que se pliega sin cortarse: primero se desvanece y luego cierra su espacio (y al revés al mostrarse). */
function revealStyle(visible: boolean): CSSProperties {
  return {
    gridTemplateColumns: visible ? "1fr" : "0fr",
    opacity: visible ? 1 : 0,
    transition: visible
      ? `grid-template-columns ${DURATION}ms ${EASE}, opacity 300ms ease 220ms`
      : `opacity 160ms ease, grid-template-columns ${DURATION}ms ${EASE}`,
  };
}

/**
 * Barra única en cápsula. Orden por jerarquía: marca → navegación → preferencias → llamado a la acción.
 * Arriba se ve amplia con el logotipo y "Canal de WhatsApp"; al hacer scroll se despega y queda del
 * tamaño exacto de su contenido: pingüino, iconos, tema y WhatsApp, todos con la misma separación.
 * En celular los iconos de navegación van en la barra de abajo.
 */
export function NavBar({ siteName, whatsappUrl }: NavBarProps) {
  const scrolled = useScrolled();
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const [navWidth, setNavWidth] = useState(0);
  const isCategoryPage = pathname.startsWith("/categoria/");

  function handleBack() {
    if (typeof window !== "undefined") {
      const fromSameOrigin =
        document.referrer === "" || document.referrer.startsWith(window.location.origin);
      if (window.history.length > 1 && fromSameOrigin) {
        router.back();
        return;
      }
    }
    router.push("/#categorias");
  }

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => setNavWidth(getComputedStyle(nav).display === "none" ? 0 : nav.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const compactWidth = PADDING * 2 + ITEM * 3 + GAP * 2 + (navWidth > 0 ? navWidth + GAP : 0);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 sm:px-8">
        <div className="flex w-full max-w-[1176px] items-center justify-center gap-2 sm:gap-2.5">
          {isCategoryPage && (
            <motion.button
              type="button"
              onClick={handleBack}
              aria-label="Volver"
              whileHover={reduceMotion ? undefined : { x: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.92 }}
              transition={{ type: "spring", stiffness: 520, damping: 18 }}
              style={{
                transition: `height ${DURATION}ms ${EASE}, padding ${DURATION}ms ${EASE}, background-color 300ms ease, box-shadow 400ms ease`,
              }}
              className={`pointer-events-auto flex shrink-0 cursor-pointer items-center justify-center rounded-full text-[14px] font-bold text-ink ring-1 ring-line hover:ring-ink/40 ${
                scrolled
                  ? "h-14 min-w-14 bg-glass/85 px-0 shadow-[0_14px_36px_-14px_rgb(0_0_0/0.35)] backdrop-blur-xl"
                  : "h-[72px] min-w-[56px] bg-glass px-0 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:px-5"
              }`}
            >
              <ArrowLeft className="size-5 shrink-0" strokeWidth={2.4} aria-hidden="true" />
              <span className="hidden overflow-hidden whitespace-nowrap sm:grid" style={revealStyle(!scrolled)} aria-hidden={scrolled}>
                <span className="min-w-0">
                  <span className="ml-2">Volver</span>
                </span>
              </span>
            </motion.button>
          )}
          <div
            style={{
              maxWidth: scrolled ? compactWidth : FULL_WIDTH,
              transition: `max-width ${DURATION}ms ${EASE}, height ${DURATION}ms ${EASE}, padding ${DURATION}ms ${EASE}, background-color 300ms ease, box-shadow 400ms ease`,
            }}
            className={`pointer-events-auto flex min-w-0 items-center justify-between gap-1.5 overflow-hidden rounded-full ring-1 ring-line ${
              scrolled
                ? "h-14 w-full bg-glass/85 px-1.5 shadow-[0_14px_36px_-14px_rgb(0_0_0/0.35)] backdrop-blur-xl"
                : "h-[72px] flex-1 bg-glass px-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)] md:pl-4"
            }`}
          >
          {/* 1. Marca */}
          <Link href="/" aria-label={`${siteName}, inicio`} className="group flex shrink-0 items-center rounded-full">
            <motion.span
              whileHover={reduceMotion ? undefined : { rotate: [0, -10, 8, 0] }}
              whileTap={reduceMotion ? undefined : { scale: 0.85 }}
              transition={{ duration: 0.5 }}
              className="grid size-11 shrink-0 place-items-center"
            >
              <Image src="/brand/pinguino.svg" alt="Promociones Perronas" width={44} height={44} priority className="size-11 dark:hidden" />
              <Image src="/brand/pinguino-dark.svg" alt="Promociones Perronas" width={44} height={44} priority className="hidden size-11 dark:block" />
            </motion.span>
            <span className={`grid overflow-hidden ${isCategoryPage ? "max-sm:hidden" : ""}`} style={revealStyle(!scrolled)} aria-hidden={scrolled}>
              <span className="min-w-0">
                <Image src="/brand/wordmark.svg" alt="Logo Promociones Perronas" width={110} height={42} className="ml-2 h-[42px] w-auto max-w-none dark:hidden" />
                <Image src="/brand/wordmark-dark.svg" alt="Logo Promociones Perronas" width={110} height={42} className="ml-2 hidden h-[42px] w-auto max-w-none dark:block" />
              </span>
            </span>
          </Link>

          {/* 2. Navegación (en celular va abajo) */}
          <nav ref={navRef} aria-label="Navegación principal" className="shrink-0 max-md:hidden">
            <NavLinks jellyId="nav-jelly-top" />
          </nav>

          {/* 3. Preferencias y 4. llamado a la acción */}
          <div className="flex shrink-0 items-center gap-1.5">
            <ThemeToggle variant="ghost" />
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-event="unirse_whatsapp"
              aria-label={siteContent.header.whatsappButton}
              whileHover={reduceMotion ? undefined : { scale: 1.06 }}
              whileTap={reduceMotion ? undefined : { scale: 0.85 }}
              transition={{ type: "spring", stiffness: 520, damping: 14 }}
              className="flex h-11 min-w-11 items-center justify-center rounded-full bg-chip-green px-3 text-[14px] font-bold text-[#0b2e17] transition-colors hover:bg-[#1fbe5b]"
            >
              <WhatsAppGlyph className="size-5 shrink-0" />
              <span className="hidden overflow-hidden whitespace-nowrap lg:grid" style={revealStyle(!scrolled)} aria-hidden="true">
                <span className="min-w-0">
                  <span className="ml-2">{siteContent.header.whatsappButton}</span>
                </span>
              </span>
            </motion.a>
          </div>
          </div>
        </div>
      </header>
      <div className="h-[96px]" aria-hidden="true" />
    </>
  );
}
