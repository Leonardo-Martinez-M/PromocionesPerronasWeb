import type { Metadata } from "next";
import { Barlow_Condensed, Familjen_Grotesk } from "next/font/google";
import { SiteHeader } from "@/features/site-header/SiteHeader";
import { SiteFooter } from "@/features/site-footer/SiteFooter";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["800"],
  style: ["normal", "italic"],
});

const familjenGrotesk = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Promociones Perronas | Ofertas de Mercado Libre que sí valen la pena",
  description:
    "Recomendaciones calidad-precio de Mercado Libre: audífonos, relojes, mochilas, gamer y más, con códigos para encontrarlos al instante.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${barlowCondensed.variable} ${familjenGrotesk.variable} antialiased`}>
      <body className="min-h-dvh">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
