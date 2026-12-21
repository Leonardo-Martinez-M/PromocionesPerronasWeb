import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import type { LegalDocument } from "@/content/legal";

/** Frases que se convierten en enlace dentro de los textos legales. */
const INLINE_LINKS: Record<string, string> = {
  "página de Contacto": "/ayuda#contacto",
  "Preferencias de privacidad": "/ayuda#cookies",
};
const LINK_PATTERN = new RegExp(`(${Object.keys(INLINE_LINKS).join("|")})`, "g");

function withLinks(text: string): ReactNode {
  return text.split(LINK_PATTERN).map((part, index) =>
    INLINE_LINKS[part] ? (
      <Link key={index} href={INLINE_LINKS[part]} className="font-semibold text-ink underline decoration-sky decoration-2 underline-offset-4 transition-colors hover:decoration-ink">
        {part}
      </Link>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** Página de texto (legales y Nosotros) con el estilo del sitio. */
export function LegalPage({ document, children }: { document: LegalDocument; children?: ReactNode }) {
  return (
    <article className="mx-auto max-w-[760px] px-5 pb-20 pt-14 sm:px-8 md:pt-20">
      <h1 className="display text-[clamp(2.4rem,6vw,3.6rem)]">{document.title}</h1>
      <p className="mt-3 text-sm text-mute">Última actualización: {document.updated}</p>
      <p className="mt-8 text-[18px] leading-relaxed">{withLinks(document.intro)}</p>

      {document.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-xl font-bold">{section.heading}</h2>
          {section.list && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-ink/80 marker:text-sky">
              {section.list.map((item) => (
                <li key={item}>{withLinks(item)}</li>
              ))}
            </ul>
          )}
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[16px] leading-relaxed text-ink/80">
              {withLinks(paragraph)}
            </p>
          ))}
        </section>
      ))}
      {children}
    </article>
  );
}
