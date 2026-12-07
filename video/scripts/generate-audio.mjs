import fs from "node:fs";
import path from "node:path";

/**
 * Música instrumental 100% sintetizada (libre de derechos, sin descargas).
 *
 * Genera un WAV de ~12 s para el estilo elegido. Se ejecuta en el runner antes
 * de Remotion. Si el usuario eligió "Sin música", no hace nada.
 */
const SR = 44100;
const payload = JSON.parse(fs.readFileSync(path.resolve("payload.json"), "utf8"));
const estilo = String(payload.audio || "none");
if (estilo === "none") {
  console.log("[audio] Sin música: se omite la generación.");
  process.exit(0);
}

const ESTILOS = {
  chill: {
    bpm: 76,
    chords: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [48, 52, 55, 59],
      [55, 59, 62, 65],
    ],
    pad: 1.0,
    pluck: 0.55,
    kick: 0.22,
  },
  energia: {
    bpm: 112,
    chords: [
      [60, 63, 67],
      [56, 60, 63],
      [68, 72, 75],
      [63, 67, 70],
    ],
    pad: 0.45,
    pluck: 1.0,
    kick: 0.9,
  },
  corporativo: {
    bpm: 92,
    chords: [
      [60, 64, 67],
      [55, 59, 62],
      [57, 60, 64],
      [53, 57, 60],
    ],
    pad: 0.8,
    pluck: 0.72,
    kick: 0.45,
  },
};

const cfg = ESTILOS[estilo] || ESTILOS.chill;
const duracion = Math.max(6, Number(payload.duracionSegundos) || 11) + 1;
const total = Math.ceil(duracion * SR);
const salida = new Float64Array(total);
const beat = 60 / cfg.bpm;
const acordeDur = duracion / cfg.chords.length;

const midiAFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

for (let c = 0; c < cfg.chords.length; c++) {
  const inicio = c * acordeDur;
  const notas = cfg.chords[c];

  // Pad sostenido con ligera desafinación para dar amplitud.
  for (const nota of notas) {
    const f = midiAFreq(nota);
    const f2 = f * 1.004;
    for (let t = 0; t < acordeDur; t += 1 / SR) {
      const i = Math.floor((inicio + t) * SR);
      if (i >= total) break;
      const env = Math.min(1, t / 0.7) * Math.min(1, (acordeDur - t) / 0.9);
      salida[i] +=
        (Math.sin(2 * Math.PI * f * t) * 0.055 +
          Math.sin(2 * Math.PI * f2 * t) * 0.03) *
        env *
        cfg.pad;
    }
  }

  // Bajo suave al inicio del acorde.
  {
    const f = midiAFreq(notas[0] - 12);
    for (let t = 0; t < Math.min(1.6, acordeDur); t += 1 / SR) {
      const i = Math.floor((inicio + t) * SR);
      if (i >= total) break;
      salida[i] += Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 2.2) * 0.16 * cfg.pad;
    }
  }

  // Arpegio (corcheas).
  const paso = beat / 2;
  const pasos = Math.floor(acordeDur / paso);
  for (let s = 0; s < pasos; s++) {
    const nota = notas[s % notas.length] + (s % 4 === 3 ? 12 : 0);
    const f = midiAFreq(nota);
    const t0 = inicio + s * paso;
    const len = Math.min(beat * 1.2, acordeDur - s * paso);
    for (let t = 0; t < len; t += 1 / SR) {
      const i = Math.floor((t0 + t) * SR);
      if (i >= total) break;
      const env = Math.exp(-t * 6.5);
      salida[i] += Math.sin(2 * Math.PI * f * t) * env * 0.14 * cfg.pluck;
    }
  }

  // Pulso rítmico suave.
  const golpes = Math.floor(acordeDur / beat);
  for (let b = 0; b < golpes; b++) {
    const t0 = inicio + b * beat;
    for (let t = 0; t < 0.18; t += 1 / SR) {
      const i = Math.floor((t0 + t) * SR);
      if (i >= total) break;
      const f = 118 * Math.exp(-t * 28) + 42;
      salida[i] += Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 18) * 0.36 * cfg.kick;
    }
  }
}

// Fade in/out y normalización para evitar clipping.
let pico = 0;
for (let i = 0; i < total; i++) {
  const fadeIn = Math.min(1, i / (0.35 * SR));
  const fadeOut = Math.min(1, (total - i) / (0.6 * SR));
  salida[i] *= fadeIn * fadeOut;
  pico = Math.max(pico, Math.abs(salida[i]));
}
const ganancia = pico > 0 ? 0.8 / pico : 1;

const buffer = Buffer.alloc(44 + total * 2);
buffer.write("RIFF", 0);
buffer.writeUInt32LE(36 + total * 2, 4);
buffer.write("WAVE", 8);
buffer.write("fmt ", 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(SR, 24);
buffer.writeUInt32LE(SR * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write("data", 36);
buffer.writeUInt32LE(total * 2, 40);

for (let i = 0; i < total; i++) {
  const v = Math.max(-1, Math.min(1, salida[i] * ganancia));
  buffer.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
}

const dir = path.resolve("public", "audio");
fs.mkdirSync(dir, { recursive: true });
const archivo = path.join(dir, `${estilo}.wav`);
fs.writeFileSync(archivo, buffer);
console.log(`[audio] ${archivo} (${(buffer.length / 1024 / 1024).toFixed(1)} MB)`);
