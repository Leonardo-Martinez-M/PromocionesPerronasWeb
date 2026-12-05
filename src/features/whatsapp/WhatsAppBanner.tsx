import Image from "next/image";
import { siteContent } from "@/content/es";
import { ButtonLink } from "@/shared/ui/ButtonLink";

export function WhatsAppBanner() {
  const { whatsapp } = siteContent;

  return (
    <section aria-labelledby="canal-title" className="relative overflow-hidden bg-black">
      <div className="absolute inset-y-0 right-0 w-full md:left-[39%] md:w-auto">
        <Image
          src="/brand/banner-pinguino.webp"
          alt="El pingüino de Promociones Perronas entre cajas, bolsas y billetes"
          fill
          sizes="(min-width: 768px) 61vw, 100vw"
          className="object-cover object-[42%_50%]"
        />
      </div>
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,#000_0%,#000_40%,transparent_62%)] max-md:bg-[linear-gradient(0deg,#000_35%,rgba(0,0,0,0.4)_100%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#000_0%,transparent_22%,transparent_78%,#000_100%)]" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[600px] max-w-[1440px] flex-col justify-end px-5 py-16 md:justify-center md:px-16">
        <h2 id="canal-title" className="display text-[clamp(3.5rem,7vw,6rem)]">
          {whatsapp.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-6 max-w-[500px] text-[19px] leading-relaxed text-[#d6d0c9]">{whatsapp.description}</p>
        <div className="mt-8">
          <ButtonLink href={siteContent.links.whatsappChannel} external withArrow>
            {whatsapp.action}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
