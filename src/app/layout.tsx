import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/features/site-header/SiteHeader";
import { SiteFooter } from "@/features/site-footer/SiteFooter";
import { siteConfig } from "@/config/siteConfig";
import { Analytics } from "@/features/consent/Analytics";
import { ConsentBanner } from "@/features/consent/ConsentBanner";
import { themeScript } from "@/features/theme/themeScript";
import { CopyToast } from "@/shared/ui/CopyToast";
import { BottomNav } from "@/features/bottom-nav/BottomNav";
import { ProductSheet } from "@/features/product-sheet/ProductSheet";
import { getCategoriesWithProducts } from "@/services/catalog";
import { Splash } from "@/features/splash/Splash";
import { splashScript } from "@/features/splash/splashScript";
import "./globals.css";

// Tipografía única del sitio: Plus Jakarta Sans.
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const title = `${siteConfig.name} | Ofertas y recomendaciones calidad-precio en Mercado Libre`;
const description =
  "Selección de ofertas y recomendaciones calidad-precio en tecnología, hogar, moda, belleza, mascotas y más. Enlaces directos y códigos para comprar fácil y seguro.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description,
  applicationName: siteConfig.name,
  keywords: [
    "ofertas México",
    "promociones perronas",
    "recomendaciones calidad-precio",
    "descuentos Mercado Libre",
    "ofertas Mercado Libre",
    "recomendaciones TikTok",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "mask-icon", url: "/favicon.svg", color: "#4CC3F7" }],
  },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: siteConfig.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categoryNames = Object.fromEntries((await getCategoriesWithProducts(0)).map((cat) => [cat.slug, cat.name]));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/icon-512x512.png`,
        ...(siteConfig.contactEmail
          ? {
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: siteConfig.contactEmail,
                availableLanguage: "Spanish",
              },
            }
          : {}),
        sameAs: [
          siteConfig.links.whatsappChannel,
          siteConfig.links.tiktok,
          siteConfig.links.instagram,
          siteConfig.links.facebook,
        ],
      },
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: "es-MX",
        description,
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteConfig.url}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html
      lang="es-MX"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + splashScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body className="min-h-dvh">
        <Splash />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {siteConfig.gaId && <ConsentBanner />}
        <CopyToast />
        <BottomNav />
        <ProductSheet categoryNames={categoryNames} tiktokProfileUrl={siteConfig.links.tiktok} />
        <Analytics gaId={siteConfig.gaId} />
      </body>
    </html>
  );
}
