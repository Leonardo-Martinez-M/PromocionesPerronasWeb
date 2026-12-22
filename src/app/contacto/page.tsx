import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { BrandLogo, type BrandName } from "@/shared/ui/BrandLogo";

const CHANNEL_LINK_CLASSES =
  "fx-press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-glass px-4 text-[14px] font-semibold text-ink ring-1 ring-line hover:ring-ink/40";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por redes o correo para dudas, sugerencias de productos o derechos ARCO.",
  alternates: { canonical: "/contacto" },
  openGraph: {
    url: "/contacto",
    title: "Contacto",
    description: "Canal de WhatsApp, TikTok, Instagram, Facebook y atención de solicitudes de privacidad.",
  },
};

export default function ContactPage() {
  const { links, contactEmail } = siteConfig;
  const channels: { label: string; href: string; brand: BrandName }[] = [
    { label: "Canal de WhatsApp", href: links.whatsappChannel, brand: "whatsapp" },
    { label: "Mensaje en TikTok", href: links.tiktok, brand: "tiktok" },
    { label: "Mensaje en Instagram", href: links.instagram, brand: "instagram" },
    { label: "Facebook", href: links.facebook, brand: "facebook" },
  ];

  return (
    <section className="mx-auto max-w-[760px] px-5 pb-20 pt-14 sm:px-8 md:pt-20">
      <h1 className="display text-[clamp(2.4rem,6vw,3.6rem)]">Contacto</h1>
      <p className="mt-8 text-[18px] leading-relaxed">
        ¿Dudas, un producto que quieras que revisemos o una solicitud de derechos ARCO? Escríbenos por donde te quede
        mejor. Para pedidos, envíos o garantías, contacta al vendedor en Mercado Libre.
      </p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {contactEmail && (
          <li>
            <a href={`mailto:${contactEmail}`} className={CHANNEL_LINK_CLASSES}>
              <Mail className="size-[18px]" strokeWidth={1.9} aria-hidden="true" />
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
              className={CHANNEL_LINK_CLASSES}
            >
              <BrandLogo brand={channel.brand} />
              {channel.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
