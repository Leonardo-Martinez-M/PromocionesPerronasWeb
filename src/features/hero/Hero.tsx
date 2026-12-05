import { siteContent } from "@/content/es";
import { getFeaturedProduct } from "@/services/catalog";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { Flame } from "@/shared/ui/Flame";
import { HangingPriceTag } from "./HangingPriceTag";

export async function Hero() {
  const featured = await getFeaturedProduct();
  const { hero } = siteContent;

  return (
    <section className="relative overflow-hidden bg-black">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-0 pt-14 md:px-16 lg:min-h-[700px] lg:grid-cols-[1.35fr_1fr] lg:pt-16">
        <div className="relative z-10 lg:pb-20">
          <h1 className="display text-[clamp(3.75rem,9.6vw,9.25rem)] leading-[0.84]">
            {hero.title.map((line) => (
              <span key={line} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-9 max-w-[520px] text-[19px] leading-relaxed text-mute">{hero.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#ofertas" withArrow>
              {hero.primaryAction}
            </ButtonLink>
            <ButtonLink href="#como-comprar" variant="outline">
              {hero.secondaryAction}
            </ButtonLink>
          </div>
        </div>

        <div className="relative h-[560px] lg:h-auto" aria-label={hero.featuredLabel}>
          <div
            className="flame-glow absolute left-1/2 top-[45%] size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,122,0,0.55)_0%,rgba(227,23,30,0.2)_45%,transparent_70%)]"
            aria-hidden="true"
          />
          <Flame className="absolute -bottom-10 left-1/2 w-[340px] -translate-x-[45%] md:w-[400px]" />
          {featured && <HangingPriceTag product={featured} />}
        </div>
      </div>
    </section>
  );
}
