"use client";

import Link from "next/link";
import { siteContent } from "@/content/es";
import { saveConsent, useConsent } from "./consent";

/** Aviso de cookies: aparece hasta que el usuario elige. */
export function ConsentBanner() {
  const consent = useConsent();
  if (consent !== null) return null;
  const { consent: text } = siteContent;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={text.title}
      className="fixed bottom-24 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-[440px] -translate-x-1/2 rounded-2xl bg-glass/95 p-4 text-center shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] ring-1 ring-line backdrop-blur-xl md:bottom-5"
    >
      <p className="text-[13px] leading-relaxed text-mute">
        {text.message}{" "}
        <Link href="/ayuda#cookies" className="font-semibold text-ink underline underline-offset-4">
          {text.policyLink}
        </Link>
      </p>
      <div className="mt-3 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => saveConsent("granted")}
          className="fx-press h-10 cursor-pointer rounded-xl bg-ink px-5 text-[13px] font-semibold text-paper"
        >
          {text.accept}
        </button>
        <button
          type="button"
          onClick={() => saveConsent("denied")}
          className="fx-press h-10 cursor-pointer rounded-xl px-5 text-[13px] font-semibold ring-1 ring-line hover:bg-paper"
        >
          {text.reject}
        </button>
      </div>
    </div>
  );
}
