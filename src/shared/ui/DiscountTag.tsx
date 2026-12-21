interface DiscountTagProps {
  percent: number;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Etiqueta clásica de descuento con punta triangular, ojillo perforado y borde blanco tipo estampa
 * para sobresalir sobre fondos claros u oscuros sin perder contraste.
 */
export function DiscountTag({ percent, size = "sm", className = "" }: DiscountTagProps) {
  const isMd = size === "md";
  const clipPath = isMd
    ? "polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%)"
    : "polygon(0 0, calc(100% - 11px) 0, 100% 50%, calc(100% - 11px) 100%, 0 100%)";

  return (
    <span
      className={`pointer-events-none inline-flex origin-center rotate-[6deg] select-none items-center drop-shadow-[0_6px_12px_rgba(0,0,0,0.24)] ${className}`}
    >
      <span
        style={{ clipPath }}
        className={`inline-flex items-center rounded-l-[7px] bg-white p-[2px] ${isMd ? "h-[36px]" : "h-[32px]"}`}
      >
        <span
          style={{ clipPath }}
          className={`inline-flex items-center gap-1.5 rounded-l-[5px] bg-sale font-extrabold leading-none tabular-nums text-white ${
            isMd ? "h-8 pl-3.5 pr-[21px] text-[13.5px]" : "h-7 pl-3 pr-[18px] text-[12.5px]"
          }`}
        >
          <span>-{percent}%</span>
          <span
            aria-hidden="true"
            className={`shrink-0 rounded-full bg-white shadow-[inset_0_1px_1.5px_rgba(0,0,0,0.28)] ${
              isMd ? "size-2" : "size-[7px]"
            }`}
          />
        </span>
      </span>
    </span>
  );
}
