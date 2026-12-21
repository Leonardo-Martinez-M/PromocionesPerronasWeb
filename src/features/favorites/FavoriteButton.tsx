"use client";

import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useFavorites } from "./favoritesStore";

interface FavoriteButtonProps {
  productId: string;
  productName: string;
  className?: string;
}

/** Corazón para guardar un producto; rebota como gelatina al marcarlo. */
export function FavoriteButton({ productId, productName, className = "" }: FavoriteButtonProps) {
  const { has, toggle } = useFavorites();
  const reduceMotion = useReducedMotion();
  const active = has(productId);

  return (
    <motion.button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        toggle(productId);
      }}
      aria-pressed={active}
      aria-label={active ? `Quitar ${productName} de favoritos` : `Guardar ${productName} en favoritos`}
      whileHover={reduceMotion ? undefined : { scale: 1.1, rotate: -8 }}
      whileTap={reduceMotion ? undefined : { scale: 0.8 }}
      transition={{ type: "spring", stiffness: 520, damping: 14 }}
      className={`grid size-9 cursor-pointer place-items-center rounded-full transition-colors ${
        active
          ? "bg-sky text-[#111]"
          : "bg-glass/95 text-ink ring-1 ring-line hover:bg-ink hover:text-paper"
      } ${className}`}
    >
      <motion.span
        key={active ? "on" : "off"}
        initial={reduceMotion || !active ? false : { scale: 0.4 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 11 }}
        className="grid place-items-center"
      >
        <Heart className="size-4" strokeWidth={2.2} fill={active ? "currentColor" : "none"} aria-hidden="true" />
      </motion.span>
    </motion.button>
  );
}
