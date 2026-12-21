"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { SPLASH_KEY } from "./splashScript";

const MIN_MS = 1500;
const MAX_MS = 3500;
const EXIT_MS = 920;

const WORDS = ["Promociones", "perronas"];

/**
 * Pantalla de bienvenida la primera vez que entras al sitio en la sesión: el pingüino salta,
 * el nombre sube letra por letra y, cuando la página terminó de cargar, todo se levanta como cortina.
 * Va en el HTML desde el servidor, así cubre la carga desde el primer cuadro.
 */
export function Splash() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    if (document.documentElement.classList.contains("splash-off")) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));

    Promise.race([Promise.all([wait(MIN_MS), loaded, document.fonts.ready]), wait(MAX_MS)]).then(() => {
      if (cancelled) return;
      try {
        sessionStorage.setItem(SPLASH_KEY, "1");
      } catch {
        // Sin almacenamiento: se mostrará de nuevo en la siguiente carga, no pasa nada.
      }
      setPhase("leave");
      setTimeout(() => !cancelled && setPhase("gone"), EXIT_MS);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (phase === "gone") return null;

  let index = 0;
  return (
    <div
      id="splash"
      data-phase={phase}
      aria-hidden="true"
      className="splash fixed inset-0 z-[100] grid h-dvh place-items-center overflow-hidden bg-sky px-4 py-6 text-[#111]"
    >
      <div className="splash-inner flex max-w-full flex-col items-center">
        <div className="relative grid place-items-center">
          <span className="splash-ring absolute size-[108px] rounded-full ring-[3px] ring-white/70 sm:size-[132px] md:size-[148px] [@media(max-height:520px)]:size-[92px]" />
          <Image
            src="/brand/pinguino.svg"
            alt=""
            width={136}
            height={136}
            priority
            className="splash-penguin relative size-[96px] sm:size-[120px] md:size-[136px] [@media(max-height:520px)]:size-[80px]"
          />
        </div>

        <p className="mt-4 flex flex-wrap items-baseline justify-center gap-x-[0.26em] gap-y-0.5 text-[clamp(1.75rem,7.5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] sm:mt-6">
          {WORDS.map((word, wordIndex) => (
            <span key={word} className="inline-flex overflow-hidden whitespace-nowrap px-[0.1em] pb-[0.08em] pt-[0.06em]">
              {[...word].map((letter) => (
                <span key={index} className="splash-letter" style={{ "--i": index++ } as CSSProperties}>
                  {letter}
                </span>
              ))}
              {wordIndex === WORDS.length - 1 && (
                <span
                  className="splash-dot mb-[0.2em] ml-[0.06em] mr-[0.04em] inline-block size-[0.24em] shrink-0 self-end rounded-full bg-brand ring-[0.05em] ring-[#111]"
                  style={{ "--i": index } as CSSProperties}
                />
              )}
            </span>
          ))}
        </p>

        <div className="mt-5 h-1.5 w-32 overflow-hidden rounded-full bg-[#111]/15 sm:mt-7 sm:w-40">
          <span className="splash-fill block h-full origin-left rounded-full bg-[#111]" />
        </div>
      </div>
    </div>
  );
}
