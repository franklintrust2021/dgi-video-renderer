import fs from "node:fs";
import path from "node:path";

/**
 * Prepara el payload del render:
 * 1. Descarga el clip vertical de Pixabay a public/bg.mp4.
 * 2. Si falla (red, tamaño, formato), cambia el fondo a degradado animado.
 *
 * Se ejecuta en el runner de GitHub, nunca en el VPS.
 */
const archivo = path.resolve("payload.json");
const payload = JSON.parse(fs.readFileSync(archivo, "utf8"));
const publicDir = path.resolve("public");
fs.mkdirSync(publicDir, { recursive: true });

const fondo = payload.fondo || {};
const colores =
  payload.paleta?.degradado || ["#0B1220", "#1E3A8A", "#0EA5E9"];

function usarDegradado(motivo) {
  if (motivo) console.warn(`[fondo] ${motivo}. Se usará degradado animado.`);
  payload.fondo = { tipo: "degradado", colores };
}

if (fondo.tipo === "video" && fondo.url) {
  try {
    console.log("[fondo] Descargando clip de Pixabay...");
    const resp = await fetch(fondo.url, {
      signal: AbortSignal.timeout(180000),
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; DGI-Remotion/1.0; +https://quantrum1.com)",
      },
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    const tamanoDeclarado = Number(resp.headers.get("content-length") || 0);
    if (tamanoDeclarado > 90_000_000) {
      throw new Error(`clip demasiado grande (${tamanoDeclarado} bytes)`);
    }

    const buffer = Buffer.from(await resp.arrayBuffer());
    if (buffer.length < 200_000) throw new Error("clip demasiado pequeño o vacío");
    if (buffer.length > 90_000_000) throw new Error("clip demasiado grande");

    // Verificación mínima de MP4/MOV: "ftyp" en los bytes 4..8.
    const marca = buffer.subarray(4, 8).toString("latin1");
    if (marca !== "ftyp") throw new Error("el archivo descargado no es un video MP4/MOV");

    fs.writeFileSync(path.join(publicDir, "bg.mp4"), buffer);
    payload.fondo = {
      tipo: "archivo",
      archivo: "bg.mp4",
      duracion: Number(fondo.duracion || 0),
    };
    console.log(`[fondo] OK: ${(buffer.length / 1024 / 1024).toFixed(1)} MB`);
  } catch (e) {
    usarDegradado(`No se pudo descargar el fondo (${e?.message || e})`);
  }
} else {
  usarDegradado(null);
}

fs.writeFileSync(archivo, JSON.stringify(payload, null, 2));
console.log(`[payload] Listo. Fondo: ${payload.fondo.tipo}`);
