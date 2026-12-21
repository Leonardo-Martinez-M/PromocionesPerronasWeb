// Prepara las imágenes de marca a partir de los originales en assets/brand:
// - logo: recorta el espacio transparente y lo deja cuadrado.
// - íconos: favicon, ícono de la app y de iPhone en src/app (Next.js los detecta solos).
import sharp from "sharp";

const LOGO_SOURCE = "assets/brand/logo-pinguino-original.png";
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

async function prepareLogo() {
  const trimmed = await sharp(LOGO_SOURCE).trim({ threshold: 1 }).png().toBuffer();
  const square = (size, background = TRANSPARENT) =>
    sharp(trimmed).resize(size, size, { fit: "contain", background });

  await square(512).png({ compressionLevel: 9 }).toFile("public/brand/logo-pinguino.png");
  await square(512).png().toFile("src/app/icon.png");
  // iPhone no respeta transparencia: fondo blanco con margen.
  await sharp(await square(150).png().toBuffer())
    .extend({ top: 15, bottom: 15, left: 15, right: 15, background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .png()
    .toFile("src/app/apple-icon.png");
}

await prepareLogo();
console.log("Imágenes de marca listas");
