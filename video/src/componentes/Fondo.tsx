import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { FondoPayload, PaletaVideo } from "../types";

/**
 * Fondo del video. Si el workflow descargó un clip de Pixabay usa el MP4
 * local; si no, cae a un degradado animado generado en el propio render.
 */
export const Fondo: React.FC<{
  fondo: FondoPayload;
  paleta: PaletaVideo;
  oscurecer?: number;
  desenfoque?: number;
  zoom?: boolean;
}> = ({ fondo, paleta, oscurecer = 0.35, desenfoque = 0, zoom = true }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const progreso = frame / Math.max(1, durationInFrames);
  const escala = zoom ? 1.04 + progreso * 0.09 : 1;
  const duracionComposicion = durationInFrames / Math.max(1, fps);
  const duracionClip = Number(fondo.duracion || 0);
  // Si el clip dura menos que el video, se reproduce más lento para no congelar.
  const playbackRate =
    duracionClip > 0
      ? Math.min(1, Math.max(0.6, duracionClip / Math.max(1, duracionComposicion)))
      : 1;

  if (fondo.tipo === "archivo" && fondo.archivo) {
    return (
      <AbsoluteFill style={{ backgroundColor: paleta.fondo, overflow: "hidden" }}>
        <OffthreadVideo
          src={staticFile(fondo.archivo)}
          muted
          playbackRate={playbackRate}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: desenfoque ? `blur(${desenfoque}px)` : undefined,
            transform: `scale(${escala})`,
          }}
        />
        <AbsoluteFill style={{ background: `rgba(0,0,0,${oscurecer})` }} />
      </AbsoluteFill>
    );
  }

  const colores =
    fondo.colores && fondo.colores.length >= 2
      ? fondo.colores
      : paleta.degradado;
  const c1 = colores[0] || paleta.fondo;
  const c2 = colores[1] || paleta.fondo;
  const c3 = colores[2] || paleta.acento;
  const x1 = 20 + Math.sin(frame / 42) * 10;
  const y1 = 30 + Math.cos(frame / 51) * 8;
  const x2 = 80 - Math.sin(frame / 57) * 12;
  const y2 = 70 + Math.cos(frame / 47) * 10;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: `linear-gradient(135deg, ${c1} 0%, ${c2} 55%, ${c3} 100%)`,
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x1}% ${y1}%, ${paleta.acento}66 0%, transparent 46%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x2}% ${y2}%, #ffffff26 0%, transparent 42%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 46px)",
        }}
      />
      <AbsoluteFill style={{ background: `rgba(0,0,0,${oscurecer})` }} />
    </AbsoluteFill>
  );
};
