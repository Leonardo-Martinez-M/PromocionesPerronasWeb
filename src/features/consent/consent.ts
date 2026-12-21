"use client";

import { useSyncExternalStore } from "react";

export type ConsentChoice = "granted" | "denied";

const STORAGE_KEY = "promociones_consent";
const EVENT = "promociones-consent-change";

export function readConsent(): ConsentChoice | null {
  const value = window.localStorage.getItem(STORAGE_KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function saveConsent(choice: ConsentChoice) {
  window.localStorage.setItem(STORAGE_KEY, choice);
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Elección actual. "unknown" mientras se hidrata en el servidor. */
export function useConsent(): ConsentChoice | null | "unknown" {
  return useSyncExternalStore(subscribe, readConsent, () => "unknown" as const);
}
