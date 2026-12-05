import { siteContent } from "@/content/es";

export function HowToBuy() {
  const { howToBuy } = siteContent;

  return (
    <section id="como-comprar" aria-labelledby="como-comprar-title" className="scroll-mt-24 bg-white text-black">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16 md:py-24">
        <h2 id="como-comprar-title" className="display max-w-[900px] text-[clamp(3rem,6vw,4.5rem)] leading-[0.9]">
          {howToBuy.title}
        </h2>
        <ol className="mt-12 grid gap-12 md:grid-cols-3">
          {howToBuy.steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3">
              <span className="display text-[120px] leading-[0.85] text-fire" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="text-[22px] font-bold">{step.title}</h3>
              <p className="max-w-[380px] text-base leading-relaxed text-[#57524c]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
