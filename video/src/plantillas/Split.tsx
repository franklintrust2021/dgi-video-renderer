import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Fondo } from "../componentes/Fondo";
import {
  CtaPulsante,
  EntradaSuave,
  Grano,
  TituloPalabras,
} from "../componentes/TextoAnimado";
import { FUENTE, type VideoProps } from "../types";

/** Plantilla 3 — Split Dinámico. */
export const PlantillaSplit: React.FC<VideoProps> = ({ copy, paleta, fondo }) => {
  const { durationInFrames } = useVideoConfig();
  const TOP = 1088;

  return (
    <AbsoluteFill style={{ backgroundColor: paleta.fondo, fontFamily: FUENTE }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: TOP,
          overflow: "hidden",
        }}
      >
        <Fondo fondo={fondo} paleta={paleta} oscurecer={0.16} />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 220,
            background: `linear-gradient(180deg, transparent 0%, ${paleta.fondo}66 60%, ${paleta.fondo} 100%)`,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: TOP - 8,
          left: 0,
          right: 0,
          height: 8,
          background: paleta.acento,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: TOP,
          left: 0,
          right: 0,
          bottom: 0,
          background: paleta.fondo,
          padding: "64px 90px 118px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <EntradaSuave delay={0} desdeY={-18}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              color: paleta.acento,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ width: 48, height: 5, borderRadius: 999, background: paleta.acento }} />
            Ingresos adicionales
          </div>
        </EntradaSuave>

        <div style={{ marginTop: 24 }}>
          <TituloPalabras
            texto={copy.titulo}
            color={paleta.texto}
            acento={paleta.acento}
            size={78}
            ancho={900}
            inicio={10}
            alineacion="left"
          />
        </div>

        <EntradaSuave delay={42} desdeY={26} style={{ marginTop: 24 }}>
          <div
            style={{
              color: "#E8ECF4",
              fontSize: 34,
              lineHeight: 1.28,
              fontWeight: 500,
              maxWidth: 860,
            }}
          >
            {copy.beneficio}
          </div>
        </EntradaSuave>

        <div style={{ flex: 1 }} />

        <CtaPulsante
          texto={copy.cta}
          acento={paleta.acento}
          colorTexto={paleta.fondo}
          inicio={Math.round(durationInFrames * 0.62)}
          size={36}
        />
      </div>

      <Grano />
    </AbsoluteFill>
  );
};
