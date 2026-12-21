import Link from "next/link";
import { Plus } from "lucide-react";
import { siteContent } from "@/content/es";
import { InView } from "@/shared/ui/InView";

/**
 * Preguntas frecuentes: lista minimalista con divisores de 1px.
 */
export function Faq() {
  const { faq } = siteContent;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id="preguntas" aria-labelledby="faq-title" className="scroll-mt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <InView className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="faq-title" className="display text-balance text-[clamp(2rem,4.5vw,3.1rem)] text-ink">
            {faq.title}
          </h2>
          <p className="mt-5 text-[15px] text-mute">
            {faq.contactPrompt}{" "}
            <Link href="/ayuda#contacto" className="font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink">
              {faq.contactLink}
            </Link>
          </p>
        </InView>

        <ul className="flex flex-col gap-2">
          {faq.items.map((item, index) => (
            <InView as="li" key={item.question} delay={index * 0.05}>
              <details className="faq group rounded-2xl bg-glass px-5 ring-1 ring-line transition-[box-shadow,translate] duration-300 hover:ring-ink/30 open:ring-ink/30 open:shadow-[0_12px_30px_-22px_rgb(0_0_0/0.28)] dark:open:shadow-none">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden [&:active_svg]:scale-90">
                  <span>{item.question}</span>
                  {/* Al pasar el mouse crece y se oscurece; al abrir gira a "x" con rebote y se vuelve azul */}
                  <Plus
                    className="size-8 shrink-0 rounded-full bg-paper p-2 text-ink ring-1 ring-line transition-[rotate,background-color,color] duration-300 ease-[var(--ease-soft)] group-hover:bg-ink group-hover:text-paper group-open:rotate-[135deg] group-open:bg-sky group-open:text-[#111] group-open:ring-0 motion-reduce:transition-none"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-5 pr-2 text-[14px] leading-relaxed text-mute sm:pr-10">{item.answer}</p>
              </details>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
