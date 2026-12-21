"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { Check, Copy } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteContent } from "@/content/es";
import {
  COPY_CODE_EVENT,
  COPY_FEEDBACK_DURATION_MS,
  dispatchCodeCopied,
  type CopyCodeEventDetail,
} from "@/shared/lib/copyFeedback";

interface CopyCodeButtonProps {
  code: string;
  size?: "sm" | "lg";
  tone?: "default" | "onBrand";
}

/** Muestra el código de Mercado Libre y lo copia al portapapeles, sincronizado con el toast global. */
export function CopyCodeButton({ code, size = "sm", tone = "default" }: CopyCodeButtonProps) {
  const sourceId = useId();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onCopied = (event: Event) => {
      const detail = (event as CustomEvent<CopyCodeEventDetail>).detail;
      if (!detail) return;
      clearTimeout(timerRef.current);

      if (detail.sourceId === sourceId) {
        setCopied(true);
        timerRef.current = setTimeout(() => setCopied(false), COPY_FEEDBACK_DURATION_MS);
      } else {
        setCopied(false);
      }
    };

    window.addEventListener(COPY_CODE_EVENT, onCopied);
    return () => {
      window.removeEventListener(COPY_CODE_EVENT, onCopied);
      clearTimeout(timerRef.current);
    };
  }, [sourceId]);

  async function copyCode(event: MouseEvent) {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
      dispatchCodeCopied(code, sourceId);
    } catch {
      window.prompt("Copia este código:", code);
    }
  }

  return (
    <motion.button
      type="button"
      onClick={copyCode}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94, y: 0 }}
      transition={{ type: "spring", stiffness: 520, damping: 18 }}
      data-event="copiar_codigo"
      data-code={code}
      className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl transition-colors duration-300 ease-out ${
        size === "lg" ? "h-11 px-4 text-[13px]" : "h-9 px-2.5 text-[11px] sm:px-3 sm:text-[12px]"
      } ${
        tone === "onBrand"
          ? copied
            ? "bg-[#111] text-white"
            : "bg-white/90 text-[#111] ring-1 ring-black/15 hover:bg-white"
          : copied
            ? "bg-ink text-paper"
            : "bg-paper text-mute ring-1 ring-line hover:text-ink hover:ring-ink/40"
      }`}
    >
      <span className="truncate font-mono font-semibold tracking-tight">{code}</span>
      <span className="h-3.5 w-px shrink-0 bg-current opacity-20" aria-hidden="true" />
      <span className="flex shrink-0 items-center gap-1 font-semibold" aria-live="polite">
        {copied ? (
          <motion.span
            initial={reduceMotion ? false : { scale: 0.2, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 520, damping: 11 }}
            className="grid place-items-center"
          >
            <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
          </motion.span>
        ) : (
          <Copy className={`size-3.5 ${size === "lg" ? "" : "xl:hidden"}`} aria-hidden="true" />
        )}
        <span className={size === "lg" ? "" : "hidden xl:inline"}>
          {copied ? siteContent.products.copied : siteContent.products.copyCode}
        </span>
      </span>
    </motion.button>
  );
}
