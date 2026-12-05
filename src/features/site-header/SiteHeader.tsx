import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/es";
import { getCategoriesWithProducts } from "@/services/catalog";

export async function SiteHeader() {
  const categories = await getCategoriesWithProducts(0);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4 md:px-16">
        <Link href="/" className="flex shrink-0 items-center gap-3.5">
          <Image
            src="/brand/logo-pinguino.png"
            alt=""
            width={48}
            height={48}
            priority
            className="size-12 rounded-full bg-white object-cover"
          />
          <span className="text-lg font-bold md:text-xl">{siteContent.brandName}</span>
        </Link>

        <nav aria-label="Categorías" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {categories.slice(0, 7).map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/#${category.slug}`}
                  className="relative py-2 text-[15px] font-medium text-mute transition-colors hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-0.5 after:w-0 after:bg-fire after:transition-[width] after:duration-200 hover:after:w-6"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={siteContent.links.whatsappChannel}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-[10px] bg-white px-5 py-3 text-[15px] font-semibold text-black transition-colors hover:bg-fire sm:inline-flex"
        >
          {siteContent.header.whatsappButton}
        </a>
      </div>
    </header>
  );
}
