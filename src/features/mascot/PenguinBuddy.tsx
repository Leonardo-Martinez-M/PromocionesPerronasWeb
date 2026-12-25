"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useAnimation, useReducedMotion } from "motion/react";
import { siteContent } from "@/content/es";

const TALK_EVERY_MS = 3800;

/**
 * La mascota nueva (el pingüino de la marca) con su globo de mensajes.
 * Cambia de frase cada pocos segundos; al picarle rebota como gelatina y dice otra.
 */
export function PenguinBuddy({ tone = "auto" }: { tone?: "auto" | "dark" }) {
  const onDark = tone === "dark";
  const { penguinBuddy } = siteContent;
  const reduceMotion = useReducedMotion();
  const body = useAnimation();
  const [index, setIndex] = useState(0);

  const next = () => setIndex((current) => (current + 1) % penguinBuddy.messages.length);

  useEffect(() => {
    if (reduceMotion) return;
    const talk = setInterval(next, TALK_EVERY_MS);
    return () => clearInterval(talk);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  function poke() {
    next();
    if (reduceMotion) return;
    body.start({
      scaleX: [1, 1.16, 0.92, 1.04, 1],
      scaleY: [1, 0.82, 1.1, 0.97, 1],
      transition: { duration: 0.6, ease: "easeOut" },
    });
  }

  const message = penguinBuddy.messages[index];

  return (
    <button
      type="button"
      onClick={poke}
      aria-label={penguinBuddy.label}
      className="relative mx-auto block cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink"
    >
      <span className="pointer-events-none absolute bottom-[calc(100%+6px)] left-1/2 -translate-x-1/2" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.span
            key={message}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 500, damping: 26 }}
            className={`relative block whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-bold ${onDark ? "bg-white text-[#111]" : "bg-ink text-paper"}`}
          >
            {message}
            <span className={`absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px] ${onDark ? "bg-white" : "bg-ink"}`} aria-hidden="true" />
          </motion.span>
        </AnimatePresence>
      </span>

      <motion.span animate={body} style={{ originY: 1 }} className="block">
        <span className="block origin-bottom motion-safe:animate-[buddy-sway_3.2s_ease-in-out_infinite]">
          {onDark ? (
            <Image src="/brand/pinguino-dark.svg" alt="Mascota de Promociones Perronas" width={150} height={150} className="size-[130px] md:size-[150px]" />
          ) : (
            <>
              <Image src="/brand/pinguino.svg" alt="Mascota de Promociones Perronas" width={150} height={150} className="size-[130px] dark:hidden md:size-[150px]" />
              <Image src="/brand/pinguino-dark.svg" alt="Mascota de Promociones Perronas" width={150} height={150} className="hidden size-[130px] dark:block md:size-[150px]" />
            </>
          )}
        </span>
      </motion.span>
    </button>
  );
}
