"use client";

import { Check } from "lucide-react";
import { siteContent } from "@/content/es";
import { saveConsent, useConsent } from "./consent";

/** Interruptor para aceptar o rechazar la analítica en cualquier momento, y lo que siempre está activo. */
export function PrivacyPreferences() {
  const consent = useConsent();
  const { consent: text } = siteContent;
  const hasAnalytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);
  const granted = consent === "granted";

  return (
    <div className="mt-10 flex flex-col gap-3">
      {hasAnalytics && <div className="rounded-2xl bg-glass p-6 ring-1 ring-line">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold">{text.analyticsTitle}</h2>
            <p className="mt-1 text-[15px] text-mute">{text.analyticsDescription}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={granted}
            aria-label={text.analyticsTitle}
            disabled={consent === "unknown"}
            onClick={() => saveConsent(granted ? "denied" : "granted")}
            className={`fx-chip relative h-9 w-16 shrink-0 cursor-pointer rounded-full ring-1 transition-colors disabled:cursor-wait ${
              granted ? "bg-sky ring-sky" : "bg-paper ring-line"
            }`}
          >
            <span
              className={`absolute top-1 grid size-7 place-items-center rounded-full shadow-[0_2px_6px_rgb(0_0_0/0.25)] transition-[left,background-color] duration-300 ease-[var(--ease-soft)] ${
                granted ? "left-8 bg-[#111] text-sky" : "left-1 bg-white text-transparent"
              }`}
            >
              <Check className="size-3.5" strokeWidth={3.2} aria-hidden="true" />
            </span>
          </button>
        </div>
        <p className="mt-4 text-sm font-semibold" aria-live="polite">
          {consent === "granted" ? text.statusGranted : consent === "denied" ? text.statusDenied : text.statusPending}
        </p>
      </div>}

      <div className="rounded-2xl bg-glass p-6 ring-1 ring-line">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold">Necesarias</h2>
            <p className="mt-1 text-[15px] text-mute">
              Guardan en tu navegador tus favoritos y el modo claro u oscuro{hasAnalytics ? ", además de esta elección" : ""}. No salen de tu dispositivo.
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-paper px-3 py-1.5 text-[12px] font-semibold text-mute ring-1 ring-line">Siempre activas</span>
        </div>
      </div>
    </div>
  );
}
