import { siteConfig } from "@/config/siteConfig";
import { siteContent } from "@/content/es";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { InView } from "@/shared/ui/InView";

/** Pasos para comprar como un rastreador de app: tarjeta en amarillo Mercado Libre con botón central. */
export function HowToBuy() {
  const { howToBuy } = siteContent;

  return (
    <section id="como-comprar" aria-labelledby="como-comprar-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-8 sm:py-14">
        <InView>
          <div className="w-full rounded-3xl bg-brand p-6 text-[#111] shadow-[0_12px_32px_-20px_rgb(0_0_0/0.2)] ring-1 ring-black/10 dark:shadow-none sm:p-10">
          <header className="max-w-[640px]">
            <h2 id="como-comprar-title" className="display text-[clamp(2rem,4vw,3rem)]">
              {howToBuy.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#111]/75">{howToBuy.description}</p>
          </header>

          <ol className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <span className="absolute left-5 right-5 top-5 hidden h-0.5 bg-[#111]/15 lg:block" aria-hidden="true" />
            {howToBuy.steps.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 lg:flex-col">
                <span
                  className={`relative grid size-10 shrink-0 place-items-center rounded-full text-[15px] font-extrabold ${
                    index === howToBuy.steps.length - 1
                      ? "bg-white text-[#111] ring-2 ring-[#111]"
                      : "bg-[#111] text-white"
                  }`}
                >
                  {index + 1}
                </span>
                <span>
                  <h3 className="text-[17px] font-bold leading-snug">{step.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#111]/75">{step.text}</p>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex justify-center">
            <a
              href={siteConfig.links.mercadoLibre}
              target="_blank"
              rel="noopener noreferrer"
              className="fx-press inline-flex h-14 items-center justify-center gap-3 rounded-xl bg-white px-8 text-[16px] font-semibold text-[#111] shadow-sm ring-1 ring-black/10 hover:bg-[#FAF9F6] dark:shadow-none sm:h-[60px] sm:px-10 sm:text-[17px]"
            >
              <BrandLogo brand="mercadoLibre" className="h-8 w-auto shrink-0" />
              <span>{howToBuy.openMercadoLibre}</span>
            </a>
          </div>
          </div>
        </InView>
      </div>
    </section>
  );
}
