import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/siteConfig";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Tarjeta para WhatsApp, Facebook, X, etc.: lienzo editorial cálido (#FAF9F6),
 * acentos azul cielo (#4CC3F7) y amarillo Mercado Libre (#FFE600), título limpio y la mascota pingüino.
 * Se genera al hacer build (no en cada visita).
 */
export async function renderOgImage({ title, subtitle, kicker }: { title: string; subtitle: string; kicker: string }) {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-pinguino.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FAF9F6",
          color: "#111111",
          padding: 64,
          fontFamily: "sans-serif",
          borderBottom: "14px solid #FFE600",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              alignSelf: "flex-start",
              background: "#EBF8FF",
              color: "#0EA5E9",
              border: "2px solid #4CC3F7",
              borderRadius: 999,
              padding: "10px 24px",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#FFE600" }} />
            <span>{kicker}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                fontSize: 80,
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: -2.5,
                maxWidth: 700,
              }}
            >
              <span>{title}</span>
              <span style={{ color: "#FFE600" }}>.</span>
            </div>
            <div style={{ fontSize: 30, marginTop: 22, maxWidth: 640, lineHeight: 1.35, color: "#5C6470" }}>
              {subtitle}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 25, fontWeight: 700, color: "#111111" }}>
            <span>{new URL(siteConfig.url).host}</span>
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
            borderRadius: 64,
            background: "#FFFFFF",
            border: "2px solid #E7E5E0",
            padding: 24,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} width={340} height={340} style={{ objectFit: "contain" }} alt="" />
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
