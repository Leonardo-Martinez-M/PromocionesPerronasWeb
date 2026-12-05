import { siteContent } from "@/content/es";
import { Flame } from "@/shared/ui/Flame";

const REPEAT = 6;

/** Cinta roja que se desplaza sin fin. La lista va duplicada para que el bucle no tenga corte. */
export function DealsTicker() {
  const items = Array.from({ length: REPEAT * 2 }, (_, index) => index);

  return (
    <div className="overflow-hidden bg-sale py-3.5" role="marquee" aria-label={siteContent.ticker}>
      <div className="ticker-track flex w-max items-center gap-7" aria-hidden="true">
        {items.map((index) => (
          <span key={index} className="flex items-center gap-7">
            <span className="display whitespace-nowrap text-[26px] italic leading-none">{siteContent.ticker}</span>
            <Flame variant="light" animated={false} className="h-7 w-5" />
          </span>
        ))}
      </div>
    </div>
  );
}
