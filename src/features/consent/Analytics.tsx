"use client";

import { useEffect } from "react";
import Script from "next/script";
import { useConsent } from "./consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

/**
 * Google Analytics 4: solo carga si el usuario aceptó y hay ID configurado.
 * Registra clics en elementos con data-event (ej. "Ver en Mercado Libre", "Copiar código").
 */
export function Analytics({ gaId }: { gaId: string | null }) {
  const consent = useConsent();
  const enabled = Boolean(gaId) && consent === "granted";

  useEffect(() => {
    if (!gaId) return;
    window[`ga-disable-${gaId}`] = !enabled;
    if (consent === "denied") {
      // Borra las cookies de GA si el usuario revoca su consentimiento.
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.split("=")[0].trim();
        if (name.startsWith("_ga")) {
          document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname.replace(/^www\./, "")}`;
          document.cookie = `${name}=; Max-Age=0; path=/`;
        }
      }
    }
  }, [gaId, enabled, consent]);

  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-event]");
      if (!target || !window.gtag) return;
      const { event: name, ...params } = target.dataset;
      window.gtag("event", name, params);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
    </>
  );
}
