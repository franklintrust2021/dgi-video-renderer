import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Fondo } from "../componentes/Fondo";
import {
  BarraProgreso,
  CtaPulsante,
  Grano,
  TituloPalabras,
} from "../componentes/TextoAnimado";
import { FUENTE, type VideoProps } from "../types";

/** Plantilla 2 — Tarjeta Moderna. */
export const PlantillaTarjeta: React.FC<VideoProps> = ({ copy, paleta, fondo }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const entrada = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 95, mass: 0.9 },
    durationInFrames: 32,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: paleta.fondo, fontFamily: FUENTE }}>
      <Fondo fondo={fondo} paleta={paleta} oscurecer={0.42} desenfoque={18} />
      <Grano />

      <div
        style={{
          position: "absolute",
          top: 330,
          left: 108,
          right: 108,
          height: 1180,
          borderRadius: 58,
          padding: "62px 64px 56px",
          background: paleta.tarjeta,
          border: "2px solid rgba(255,255,255,0.22)",
          boxShadow: "0 44px 140px rgba(0,0,0,0.5)",
          display: "flex",
          flexDirection: "column",
          opacity: entrada,
          transform: `translateY(${interpolate(entrada, [0, 1], [90, 0])}px) scale(${0.92 + entrada * 0.08})`,
          backdropFilter: "blur(14px)",
        }}
      >
        <div
          style={{
            width: 120,
            height: 8,
            borderRadius: 999,
            background: paleta.acento,
            marginBottom: 34,
          }}
        />

        <div
          style={{
            color: paleta.acento,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          Ingresos adicionales · Online
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 16,
          }}
        >
          <TituloPalabras
            texto={copy.titulo}
            color={paleta.texto}
            acento={paleta.acento}
            size={78}
            ancho={690}
            inicio={12}
            peso={900}
          />
          <div
            style={{
              width: 82,
              height: 4,
              borderRadius: 999,
              background: paleta.acento,
              opacity: 0.85,
              margin: "34px 0",
            }}
          />
          <div
            style={{
              color: "#E8ECF4",
              fontSize: 38,
              lineHeight: 1.3,
              fontWeight: 500,
              textAlign: "center",
              maxWidth: 700,
            }}
          >
            {copy.beneficio}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginBottom: 34 }}>
          <CtaPulsante
            texto={copy.cta}
            acento={paleta.acento}
            colorTexto={paleta.fondo}
            inicio={Math.round(durationInFrames * 0.62)}
            size={34}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <BarraProgreso color="#FFFFFF" acento={paleta.acento} ancho={700} inicio={6} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
