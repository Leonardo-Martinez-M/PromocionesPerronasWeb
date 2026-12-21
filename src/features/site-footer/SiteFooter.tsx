import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { siteContent } from "@/content/es";
import { CategoryIcon } from "@/features/categories/CategoryIcon";
import { PenguinBuddy } from "@/features/mascot/PenguinBuddy";
import { getCategoriesWithProducts } from "@/services/catalog";
import { ArrowIcon } from "@/shared/ui/ArrowIcon";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { WhatsAppGlyph } from "@/shared/ui/WhatsAppGlyph";
import { SOCIAL_HOVER_CLASSES, SocialIcon, type SocialNetwork } from "@/shared/ui/SocialIcon";

const LINK_CLASSES = "fx-link inline-flex items-center gap-2.5 py-1 text-[15px] text-white/65 hover:text-white";
const ICON_CLASSES = "size-4 shrink-0 text-white/45";

/**
 * Footer en una tarjeta oscura grande: llamado al canal con la mascota, 3 columnas limpias
 * (descripción, categorías y redes con lenguaje visual uniforme) y enlaces esenciales al centro /ayuda.
 */
export async function SiteFooter() {
  const categories = (await getCategoriesWithProducts(0)).filter((category) => category.totalProducts > 0);
  const { footer, whatsapp } = siteContent;
  const { links } = siteConfig;

  const socialLinks: { label: string; href: string; network: SocialNetwork }[] = [
    { label: "TikTok", href: links.tiktok, network: "tiktok" },
    { label: "Instagram", href: links.instagram, network: "instagram" },
    { label: "Facebook", href: links.facebook, network: "facebook" },
  ];

  return (
    <footer className="pt-10">
      <div className="relative overflow-hidden rounded-t-[32px] bg-[#111] text-white dark:bg-[#0F1115] dark:ring-1 dark:ring-line sm:rounded-t-[44px]">
        <div className="mx-auto max-w-[1400px]">
          {/* Llamado al canal */}
          <section
            aria-labelledby="canal-title"
            className="grid items-end gap-10 px-6 pb-12 pt-14 text-center sm:px-10 md:grid-cols-[minmax(0,1fr)_auto] md:px-14 md:pt-16 md:text-left"
          >
            <div>
              <h2 id="canal-title" className="display mx-auto max-w-[14ch] text-[clamp(2.3rem,5.4vw,4.4rem)] md:mx-0">
                {whatsapp.title}
              </h2>
              <p className="mx-auto mt-4 max-w-[46ch] text-[16px] leading-relaxed text-white/65 md:mx-0">
                {whatsapp.description}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2.5 md:justify-start">
                <a
                  href={links.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="unirse_whatsapp"
                  className="fx-press inline-flex h-12 items-center gap-2.5 rounded-xl bg-chip-green px-6 text-[15px] font-semibold text-[#0b2e17] hover:bg-[#1fbe5b]"
                >
                  <WhatsAppGlyph className="size-5" />
                  {whatsapp.cta}
                </a>
                <a
                  href={links.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="ver_perfil_tiktok"
                  className="fx-press group inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-[15px] font-semibold text-[#111]"
                >
                  <BrandLogo brand="tiktok" className="size-[18px]" />
                  Ver videos en TikTok
                  <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
            <div className="justify-self-center pt-10 md:justify-self-end md:pr-6">
              <PenguinBuddy tone="dark" />
            </div>
          </section>

          {/* 3 columnas limpias (sin columna/título "Ayuda") */}
          <div className="mx-6 grid gap-10 border-t border-white/10 py-12 text-center sm:mx-10 md:mx-14 md:text-left lg:grid-cols-[1.4fr_1.1fr_0.9fr]">
            <p className="mx-auto max-w-[36ch] text-[15px] leading-relaxed text-white/65 md:mx-0">
              {footer.description}
            </p>

            <nav aria-labelledby="footer-categorias">
              <h2 id="footer-categorias" className="text-[13px] font-medium text-white/55">
                {footer.categoriesTitle}
              </h2>
              <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1.5 md:grid md:grid-cols-2 md:justify-items-start">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link href={`/categoria/${category.slug}`} className={LINK_CLASSES}>
                      <CategoryIcon slug={category.slug} className={ICON_CLASSES} />
                      <span>{category.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-redes">
              <h2 id="footer-redes" className="text-[13px] font-medium text-white/55">
                {footer.socialTitle}
              </h2>
              <ul className="mt-4 flex justify-center gap-3 md:justify-start">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      title={link.label}
                      className={`fx-pop grid size-11 place-items-center rounded-full bg-white/[0.08] text-white ring-1 ring-white/15 sm:size-12 ${
                        link.network === "tiktok"
                          ? "hover:bg-white hover:text-[#111] hover:ring-white"
                          : SOCIAL_HOVER_CLASSES[link.network]
                      }`}
                    >
                      <SocialIcon network={link.network} className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Cierre legal y acceso unificado a /ayuda */}
          <div className="mx-6 flex flex-col items-center gap-3 border-t border-white/10 py-6 text-center text-[13px] text-white/55 sm:mx-10 md:mx-14 md:flex-row md:items-start md:justify-between md:text-left">
            <div>
              <p>{footer.legal}</p>
              <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 md:justify-start">
                {footer.legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="fx-link inline-flex py-0.5 hover:text-white">
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="shrink-0">{footer.copyright(siteConfig.name)}</p>
          </div>
        </div>

        {/* Nombre completo cortado sutilmente en el borde inferior para que se lea claro */}
        <div id="fin-de-pagina" className="@container mx-auto max-w-[1400px] px-4 pt-4 sm:px-10 sm:pt-6 md:px-14">
          <p
            aria-hidden="true"
            className="pointer-events-none -mb-[0.17em] select-none whitespace-nowrap text-center text-[calc(100cqw/10.6)] font-extrabold leading-[0.95] tracking-[-0.05em] text-white/[0.34] sm:-mb-[0.19em]"
          >
            Promociones perronas<span className="text-brand">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
