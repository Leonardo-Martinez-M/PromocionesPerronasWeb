import { useId } from "react";

type FlameVariant = "fire" | "light";

interface FlameProps {
  className?: string;
  variant?: FlameVariant;
  animated?: boolean;
}

const OUTER_PATH =
  "M50 2C58 30 86 44 90 80c4 34-18 58-40 58S6 118 10 84c3-22 16-30 20-46 8 12 6 24 14 28C50 48 40 26 50 2z";
const INNER_PATH =
  "M50 62c6 16 22 24 22 46 0 16-10 26-22 26s-22-10-20-26c2-12 10-16 12-26 4 6 4 12 8 14 2-10-2-22 0-34z";

/** Llama dibujada en SVG. Con `animated` cambia de forma en bucle (solo CSS). */
export function Flame({ className, variant = "fire", animated = true }: FlameProps) {
  const id = useId();
  const outerFill = variant === "fire" ? `url(#${id}-outer)` : "#FFFFFF";
  const innerFill = variant === "fire" ? `url(#${id}-inner)` : "#FFB547";

  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-outer`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#E3171E" />
          <stop offset="0.55" stopColor="#FF7A00" />
          <stop offset="1" stopColor="#FFB547" />
        </linearGradient>
        <linearGradient id={`${id}-inner`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FF7A00" />
          <stop offset="1" stopColor="#FFE3A3" />
        </linearGradient>
      </defs>
      <path d={OUTER_PATH} fill={outerFill} className={animated ? "flame-outer" : undefined} />
      <path d={INNER_PATH} fill={innerFill} className={animated ? "flame-inner" : undefined} />
    </svg>
  );
}
