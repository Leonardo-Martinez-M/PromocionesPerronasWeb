import { Mail, Plus } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { about, cookiesPolicy, privacyNotice, terms, type LegalDocument } from "@/content/legal";
import { PrivacyPreferences } from "@/features/consent/PrivacyPreferences";
import { Faq } from "@/features/faq/Faq";
import { HowToBuy } from "@/features/how-to-buy/HowToBuy";
import { WhatsAppGlyph } from "@/shared/ui/WhatsAppGlyph";
import { SOCIAL_HOVER_CLASSES, SocialIcon, type SocialNetwork } from "@/shared/ui/SocialIcon";

const SHORTCUTS = [
  { href: "#como-comprar", label: "Cómo comprar" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
  { href: "#privacidad", label: "Privacidad" },
  { href: "#terminos", label: "Términos" },
  { href: "#cookies", label: "Cookies" },
] as const;

function LegalAccordion({ id, document, children }: { id: string; document: LegalDocument; children?: React.ReactNode }) {
  return (
    <details
      id={id}
      className="faq group scroll-mt-28 rounded-2xl bg-glass px-5 ring-1 ring-line transition-[box-shadow,border-color] duration-300 open:shadow-[0_12px_30px_-22px_rgb(0_0_0/0.25)] open:ring-ink/25 dark:open:shadow-none sm:px-7"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-[18px] font-bold text-ink sm:text-[20px]">{document.title}</span>
          <span className="mt-0.5 block text-[13px] text-mute">
            {document.description} · Actualizado: {document.updated}
          </span>
        </span>
        <Plus
          className="size-8 shrink-0 rounded-full bg-paper p-2 text-ink ring-1 ring-line transition-[rotate,background-color,color] duration-300 ease-[var(--ease-soft)] group-hover:bg-ink group-hover:text-paper group-open:rotate-[135deg] group-open:bg-sky group-open:text-[#111] group-open:ring-0 motion-reduce:transition-none"
          strokeWidth={2.4}
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-line pb-7 pt-5 text-[15px] leading-relaxed text-ink/85">
        <p className="text-[16px] text-ink">{document.intro}</p>
        <div className="mt-6 space-y-5">
          {document.sections.map((section) => (
            <section key={section.heading}>
              <h3 className="text-[15px] font-bold text-ink">{section.heading}</h3>
              {section.list && (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-mute marker:text-sky">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-2 text-mute">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        {children}
      </div>
    </details>
  );
}

/**
 * Centro unificado de ayuda, información y documentos legales en una sola pantalla escaneable.
 */
export function HelpHub() {
  const { links, contactEmail } = siteConfig;
  const channels: { label: string; href: string; hoverClass: string; icon: React.ReactNode }[] = [
    {
      label: "Canal de WhatsApp",
      href: links.whatsappChannel,
      hoverClass: "hover:bg-[#25D366] hover:text-[#0b2e17] hover:ring-[#25D366]",
      icon: <WhatsAppGlyph className="size-4 shrink-0" />,
    },
    ...([
      { label: "TikTok", href: links.tiktok, network: "tiktok" },
      { label: "Instagram", href: links.instagram, network: "instagram" },
      { label: "Facebook", href: links.facebook, network: "facebook" },
    ] satisfies { label: string; href: string; network: SocialNetwork }[]).map((item) => ({
      label: item.label,
      href: item.href,
      hoverClass: SOCIAL_HOVER_CLASSES[item.network],
      icon: <SocialIcon network={item.network} className="size-4" />,
    })),
  ];

  return (
    <div className="pb-14">
      {/* Cabecera del centro de ayuda + atajos */}
      <section className="mx-auto max-w-[1240px] px-4 pb-6 pt-6 sm:px-8 md:pt-10">
        <h1 className="display text-[clamp(2.2rem,5vw,3.6rem)]">
          Centro de ayuda
        </h1>
        <p className="mt-3 max-w-[58ch] text-[16px] leading-relaxed text-mute">
          Todo en un solo lugar: cómo comprar con nuestros códigos, preguntas frecuentes, quiénes somos, contacto y avisos legales.
        </p>

        <nav aria-label="Secciones de ayuda" className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {SHORTCUTS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="fx-chip inline-flex h-10 shrink-0 items-center rounded-full bg-glass px-4 text-[13px] font-semibold text-ink ring-1 ring-line hover:bg-sky hover:text-[#111] hover:ring-transparent"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </section>

      {/* Cómo comprar y Preguntas frecuentes (reutiliza los componentes existentes) */}
      <HowToBuy />
      <Faq />

      {/* Nosotros + Contacto */}
      <section className="mx-auto grid max-w-[1240px] gap-4 px-4 py-8 sm:px-8 md:grid-cols-2 md:py-12">
        <article id="nosotros" className="scroll-mt-28 rounded-3xl bg-glass p-6 ring-1 ring-line sm:p-8">
          <h2 className="display text-[clamp(1.6rem,3vw,2.2rem)]">{about.title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-mute">{about.intro}</p>
          <div className="mt-5 space-y-4">
            {about.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="text-[14px] font-bold text-ink">{section.heading}</h3>
                {section.list && (
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14px] text-mute marker:text-sky">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-1.5 text-[14px] leading-relaxed text-mute">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </article>

        <article id="contacto" className="scroll-mt-28 flex flex-col justify-between rounded-3xl bg-glass p-6 ring-1 ring-line sm:p-8">
          <div>
            <h2 className="display text-[clamp(1.6rem,3vw,2.2rem)]">Contacto</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mute">
              ¿Tienes dudas, quieres sugerir un producto o enviar una solicitud de derechos ARCO? Escríbenos por cualquiera de estos medios. Para pedidos, envíos o garantías, contacta directamente al vendedor en Mercado Libre.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {contactEmail && (
                <li>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="fx-press inline-flex h-11 items-center gap-2 rounded-xl bg-paper px-4 text-[14px] font-semibold text-ink ring-1 ring-line transition-colors duration-300 hover:bg-sky hover:text-[#111] hover:ring-sky"
                  >
                    <Mail className="size-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                    {contactEmail}
                  </a>
                </li>
              )}
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`fx-press inline-flex h-11 items-center gap-2 rounded-xl bg-paper px-4 text-[14px] font-semibold text-ink ring-1 ring-line transition-colors duration-300 ${channel.hoverClass}`}
                  >
                    {channel.icon}
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 border-t border-line pt-4 text-[12px] text-mute">
            Respondemos solicitudes de derechos ARCO en un máximo de 20 días hábiles conforme a la LFPDPPP.
          </p>
        </article>
      </section>

      {/* Documentos legales y preferencias de privacidad */}
      <section className="mx-auto max-w-[1240px] px-4 py-6 sm:px-8">
        <h2 className="display text-[clamp(1.7rem,3.5vw,2.4rem)]">Información legal y privacidad</h2>
        <p className="mt-2 text-[14px] text-mute">
          Toca cualquier apartado para leer el detalle completo o ajustar tus preferencias de cookies.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <LegalAccordion id="privacidad" document={privacyNotice} />
          <LegalAccordion id="terminos" document={terms} />
          <LegalAccordion id="cookies" document={cookiesPolicy}>
            <div className="mt-4">
              <PrivacyPreferences />
            </div>
          </LegalAccordion>
        </div>
      </section>
    </div>
  );
}
