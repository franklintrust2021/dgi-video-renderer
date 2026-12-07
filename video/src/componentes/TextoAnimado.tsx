import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FUENTE } from "../types";

const RESALTAR = /ingres|dinero|online|hoy|extra|gratis|telefono|teléfono|libertad|empieza/i;

/** Titular animado palabra por palabra, con palabras clave en color de acento. */
export const TituloPalabras: React.FC<{
  texto: string;
  color: string;
  acento: string;
  size?: number;
  inicio?: number;
  ancho?: number;
  alineacion?: "center" | "left";
  peso?: number;
}> = ({
  texto,
  color,
  acento,
  size = 100,
  inicio = 6,
  ancho = 880,
  alineacion = "center",
  peso = 900,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palabras = String(texto || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 14);

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: alineacion === "center" ? "center" : "flex-start",
        alignItems: "baseline",
        gap: "0 0.26em",
        width: ancho,
        fontFamily: FUENTE,
        fontSize: size,
        fontWeight: peso,
        lineHeight: 1.02,
        letterSpacing: "-0.02em",
        textAlign: alineacion,
        textTransform: "uppercase",
      }}
    >
      {palabras.map((palabra, i) => {
        const local = frame - (inicio + i * 3);
        const entrada = spring({
          frame: Math.max(0, local),
          fps,
          config: { damping: 18, stiffness: 150, mass: 0.6 },
          durationInFrames: 16,
        });
        const opacidad = interpolate(local, [0, 7], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const y = interpolate(entrada, [0, 1], [54, 0]);
        // Solo se resaltan palabras de beneficio, no todo el titular en mayúsculas.
        const resaltar = RESALTAR.test(palabra);

        return (
          <span
            key={`${palabra}-${i}`}
            style={{
              display: "inline-block",
              opacity: opacidad,
              transform: `translateY(${y}px) scale(${0.94 + entrada * 0.06})`,
              color: resaltar ? acento : color,
              textShadow: "0 8px 34px rgba(0,0,0,0.5)",
            }}
          >
            {palabra}
          </span>
        );
      })}
    </div>
  );
};

/** Bloque que entra con un spring suave (tarjeta, beneficio, etc.). */
export const EntradaSuave: React.FC<{
  children: React.ReactNode;
  delay?: number;
  desdeY?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, desdeY = 46, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - delay;
  const entrada = spring({
    frame: Math.max(0, local),
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.8 },
    durationInFrames: 24,
  });
  const opacidad = interpolate(local, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        ...style,
        opacity: opacidad,
        transform: `translateY(${interpolate(entrada, [0, 1], [desdeY, 0])}px)`,
      }}
    >
      {children}
    </div>
  );
};

/** Botón CTA con pulso continuo al final del video. */
export const CtaPulsante: React.FC<{
  texto: string;
  acento: string;
  colorTexto: string;
  inicio: number;
  size?: number;
}> = ({ texto, acento, colorTexto, inicio, size = 40 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - inicio);
  const entrada = spring({
    frame: local,
    fps,
    config: { damping: 12, stiffness: 130, mass: 0.7 },
    durationInFrames: 22,
  });
  const opacidad = interpolate(frame - inicio, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulso = 1 + Math.sin(local / 6.5) * 0.035;

  return (
    <div
      style={{
        opacity: opacidad,
        transform: `scale(${(0.82 + entrada * 0.18) * pulso})`,
        display: "inline-flex",
      }}
    >
      <div
        style={{
          background: acento,
          color: colorTexto,
          padding: `${Math.round(size * 0.62)}px ${Math.round(size * 1.35)}px`,
          borderRadius: 999,
          fontFamily: FUENTE,
          fontSize: size,
          fontWeight: 900,
          letterSpacing: "0.01em",
          boxShadow: `0 20px 70px ${acento}77`,
          whiteSpace: "nowrap",
        }}
      >
        {texto}
      </div>
    </div>
  );
};

/** Barra de progreso inferior (estilo stories). */
export const BarraProgreso: React.FC<{
  color: string;
  acento: string;
  inicio?: number;
  ancho?: number;
}> = ({ color, acento, inicio = 0, ancho = 880 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progreso = interpolate(
    frame,
    [inicio, Math.max(inicio + 1, durationInFrames - 8)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        width: ancho,
        height: 8,
        borderRadius: 999,
        background: `${color}33`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${progreso * 100}%`,
          height: "100%",
          borderRadius: 999,
          background: acento,
        }}
      />
    </div>
  );
};

/** Textura sutil para que el video no se vea plano. */
export const Grano: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      opacity: 0.16,
      background:
        "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 4px)",
      mixBlendMode: "overlay",
    }}
  />
);
