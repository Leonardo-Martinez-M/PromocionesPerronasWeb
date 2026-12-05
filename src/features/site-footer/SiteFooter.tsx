import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/es";
import { getCategoriesWithProducts } from "@/services/catalog";

export async function SiteFooter() {
  const categories = await getCategoriesWithProducts(0);
  const { footer, links } = siteContent;
  const socialLinks = [
    { label: "TikTok", href: links.tiktok },
    { label: "Instagram", href: links.instagram },
    { label: "Facebook", href: links.facebook },
    { label: "Canal de WhatsApp", href: links.whatsappChannel },
  ];

  return (
    <footer className="bg-black">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 md:px-16">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-[400px]">
            <div className="flex items-center gap-3.5">
              <Image
                src="/brand/logo-pinguino.png"
                alt=""
                width={56}
                height={56}
                className="size-14 rounded-full bg-white object-cover"
              />
              <span className="text-xl font-bold">{siteContent.brandName}</span>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-mute">{footer.description}</p>
          </div>

          <div className="flex gap-16 md:gap-20">
            <nav aria-label={footer.categoriesTitle}>
              <h2 className="text-sm font-bold">{footer.categoriesTitle}</h2>
              <ul className="mt-3 flex flex-col gap-3">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link href={`/categoria/${category.slug}`} className="text-[15px] text-mute transition-colors hover:text-white">
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={footer.socialTitle}>
              <h2 className="text-sm font-bold">{footer.socialTitle}</h2>
              <ul className="mt-3 flex flex-col gap-3">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] text-mute transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-[13px] text-[#6f6963]">{footer.legal}</p>
      </div>
    </footer>
  );
}
