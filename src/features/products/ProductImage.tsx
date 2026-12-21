"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Foto del producto limpia sobre superficie neutra, carga perezosa y decodificación asíncrona
 * para que las transiciones hacia páginas de categoría con muchos productos sean rápidas.
 */
export function ProductImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <span className="skeleton absolute inset-0 z-10" aria-hidden="true" />}

      <span className="absolute inset-3 flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <Image
          src={src}
          alt={alt}
          fill
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1280px) 280px, (min-width: 640px) 28vw, 40vw"
          onLoad={() => setLoaded(true)}
          className={`object-contain transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      </span>
    </>
  );
}
