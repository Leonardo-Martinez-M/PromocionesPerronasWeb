import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/siteConfig";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Tarjeta OG (1200x630) para WhatsApp, Facebook, X y Discord:
 * fondo azul cielo de la marca (#4CC3F7), acento amarillo Mercado Libre (#FFE600)
 * y la mascota pingüino en tarjeta blanca tipo estampa.
 */
export async function renderOgImage({ title, subtitle, kicker }: { title: string; subtitle: string; kicker: string }) {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-pinguino.png"), "base64");
  const host = new URL(siteConfig.url).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#4CC3F7",
          color: "#111111",
          padding: 58,
          fontFamily: "sans-serif",
          borderBottom: "18px solid #FFE600",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            paddingRight: 36,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              alignSelf: "flex-start",
              background: "#FFFFFF",
              color: "#111111",
              borderRadius: 999,
              padding: "10px 24px",
              fontSize: 25,
              fontWeight: 700,
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#FFE600" }} />
            <span>{kicker}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 74,
                fontWeight: 800,
                lineHeight: 1.03,
                letterSpacing: -2.2,
                color: "#111111",
                maxWidth: 680,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: 29,
                marginTop: 20,
                maxWidth: 630,
                lineHeight: 1.35,
                color: "#0F2938",
                fontWeight: 500,
              }}
            >
              {subtitle}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "#111111",
                color: "#FFFFFF",
                borderRadius: 14,
                padding: "10px 20px",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {host}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 390,
            height: 390,
            alignSelf: "center",
            borderRadius: 56,
            background: "#FFFFFF",
            border: "4px solid #111111",
            boxShadow: "0 18px 40px rgba(17,17,17,0.16)",
            padding: 24,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} width={332} height={332} style={{ objectFit: "contain" }} alt="" />
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
