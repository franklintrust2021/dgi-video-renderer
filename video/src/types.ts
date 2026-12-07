export type PlantillaVideo = "impacto" | "tarjeta" | "split";
export type AudioVideo = "none" | "chill" | "energia" | "corporativo";

export interface PaletaVideo {
  id: string;
  fondo: string;
  acento: string;
  texto: string;
  tarjeta: string;
  degradado: [string, string, string];
}

export interface FondoPayload {
  tipo: "video" | "archivo" | "degradado";
  url?: string;
  archivo?: string;
  colores?: string[];
  /** Duración del clip original en segundos (para ajustar playbackRate). */
  duracion?: number;
}

export interface CopyVideo {
  titulo: string;
  beneficio: string;
  cta: string;
  copyPublicacion?: string;
}

export interface VideoProps {
  /** Permite que Remotion trate las props como un Record serializable. */
  [key: string]: unknown;
  jobId: string;
  plantilla: PlantillaVideo;
  audio: AudioVideo;
  duracionSegundos: number;
  fps: number;
  ancho: number;
  alto: number;
  copy: CopyVideo;
  paleta: PaletaVideo;
  fondo: FondoPayload;
}

export const FUENTE = 'Inter, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const PROPS_POR_DEFECTO: VideoProps = {
  jobId: "demo",
  plantilla: "impacto",
  audio: "none",
  duracionSegundos: 11,
  fps: 30,
  ancho: 1080,
  alto: 1920,
  copy: {
    titulo: "TU TELÉFONO PUEDE GENERAR INGRESOS",
    beneficio: "Aprende a crear una entrada extra desde casa, a tu ritmo.",
    cta: "Quiero saber más",
    copyPublicacion: "",
  },
  paleta: {
    id: "midnight-gold",
    fondo: "#0B1220",
    acento: "#F5C451",
    texto: "#FFFFFF",
    tarjeta: "rgba(7,11,22,0.74)",
    degradado: ["#0B1220", "#1E3A8A", "#0EA5E9"],
  },
  fondo: {
    tipo: "degradado",
    colores: ["#0B1220", "#1E3A8A", "#0EA5E9"],
  },
};
