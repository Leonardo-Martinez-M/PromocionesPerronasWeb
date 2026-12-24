"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { siteContent } from "@/content/es";
import { useScrolled } from "@/features/site-nav/useActiveNav";
import {
  COPY_CODE_EVENT,
  COPY_FEEDBACK_DURATION_MS,
  type CopyCodeEventDetail,
} from "@/shared/lib/copyFeedback";

interface CopiedPayload {
  code: string;
  message?: string;
  id: number;
}

/**
 * Toast flotante invertido de alto contraste debajo del navbar.
 * En modo claro es negro; en modo oscuro es blanco. Se actualiza al instante al copiar otro código.
 */
export function CopyToast() {
  const [toast, setToast] = useState<CopiedPayload | null>(null);
  const scrolled = useScrolled();
  const hostRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const counterRef = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onCopied = (event: Event) => {
      const detail = (event as CustomEvent<Partial<CopyCodeEventDetail>>).detail;
      const code = detail?.code;
      if (!code) return;

      counterRef.current += 1;
      setToast({ code, message: detail?.message, id: counterRef.current });
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setToast(null), COPY_FEEDBACK_DURATION_MS);
    };

    window.addEventListener(COPY_CODE_EVENT, onCopied);
    return () => {
      window.removeEventListener(COPY_CODE_EVENT, onCopied);
      clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof el.showPopover !== "function") return;
    if (toast) {
      try {
        // Re-promueve el popover al frente de la top layer (encima de un <dialog> abierto).
        if (el.matches(":popover-open")) el.hidePopover();
        el.showPopover();
      } catch {
        // Fallback silencioso si el navegador no permite popover en este contexto.
      }
    }
  }, [toast]);

  const handleExitComplete = () => {
    if (toast) return;
    const el = hostRef.current;
    if (!el || typeof el.hidePopover !== "function") return;
    try {
      if (el.matches(":popover-open")) el.hidePopover();
    } catch {
      // Sin acción si ya estaba cerrado.
    }
  };

  return (
    <div
      ref={hostRef}
      popover="manual"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-auto z-[70] m-0 mx-auto flex w-fit max-w-[calc(100vw-1.5rem)] justify-center overflow-visible border-0 bg-transparent p-0 px-3 transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "top-[76px]" : "top-[92px]"
      }`}
    >
      <AnimatePresence mode="popLayout" onExitComplete={handleExitComplete}>
        {toast && (
          <motion.div
            key={toast.id}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.94, transition: { duration: 0.14 } }}
            transition={{ type: "spring", stiffness: 520, damping: 28 }}
            className="max-w-full"
          >
            <div className="relative flex items-center gap-2.5 overflow-hidden rounded-full bg-[#111111] px-4 py-2.5 text-white shadow-[0_20px_48px_-14px_rgb(0_0_0/0.55)] ring-1 ring-black/15 dark:bg-white dark:text-[#111111] dark:ring-black/10">
              <motion.span
                initial={reduceMotion ? false : { scale: 0.3, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 520, damping: 14, delay: 0.05 }}
                className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-[#111] dark:bg-[#111] dark:text-brand"
              >
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              </motion.span>
              <span className="shrink-0 rounded-full bg-white/14 px-2.5 py-0.5 font-mono text-[12px] font-bold tracking-wide text-brand dark:bg-[#111]/10 dark:text-[#111]">
                {toast.code}
              </span>
              <span className="truncate text-[12px] font-semibold text-white/90 dark:text-[#111]/85 sm:text-[13px]">
                {toast.message ?? siteContent.products.codeCopiedToast}
              </span>
              {!reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{ duration: COPY_FEEDBACK_DURATION_MS / 1000, ease: "linear" }}
                  style={{ transformOrigin: "left center" }}
                  className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-sky via-brand to-sky"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
