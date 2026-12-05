"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/content/es";

const COPIED_DURATION_MS = 2000;

interface CopyCodeButtonProps {
  code: string;
}

/** Muestra el código de Mercado Libre y lo copia al portapapeles. */
export function CopyCodeButton({ code }: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_DURATION_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      window.prompt("Copia este código:", code);
    }
  }

  return (
    <button
      type="button"
      onClick={copyCode}
      className={`relative z-10 flex w-full items-center justify-between rounded-[10px] px-3.5 py-3 text-left transition-colors duration-200 ${
        copied ? "bg-fire text-black" : "bg-coal text-white hover:bg-coal-light"
      }`}
    >
      <span className="text-sm font-semibold tracking-wide">{code}</span>
      <span className={`text-[13px] font-bold ${copied ? "text-black" : "text-fire"}`} aria-live="polite">
        {copied ? siteContent.products.copied : siteContent.products.copyCode}
      </span>
    </button>
  );
}
