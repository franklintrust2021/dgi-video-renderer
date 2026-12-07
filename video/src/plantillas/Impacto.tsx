import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Fondo } from "../componentes/Fondo";
import {
  BarraProgreso,
  CtaPulsante,
  EntradaSuave,
  Grano,
  TituloPalabras,
} from "../componentes/TextoAnimado";
import { FUENTE, type VideoProps } from "../types";

/** Plantilla 1 — Impacto / Cinético. */
export const PlantillaImpacto: React.FC<VideoProps> = ({ copy, paleta, fondo }) => {
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: paleta.fondo, fontFamily: FUENTE }}>
      <Fondo fondo={fondo} paleta={paleta} oscurecer={0.54} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 30%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.86) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 238,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <EntradaSuave delay={0} desdeY={-24}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              color: paleta.acento,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ width: 62, height: 5, borderRadius: 999, background: paleta.acento }} />
            Ingresos adicionales · Online
          </div>
        </EntradaSuave>
      </div>

      <div
        style={{
          position: "absolute",
          top: 330,
          left: 90,
          right: 90,
          height: 790,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <TituloPalabras
          texto={copy.titulo}
          color={paleta.texto}
          acento={paleta.acento}
          size={104}
          ancho={880}
          inicio={8}
        />
        <EntradaSuave delay={46} desdeY={34} style={{ marginTop: 54, maxWidth: 840 }}>
          <div
            style={{
              color: "#E8ECF4",
              fontSize: 46,
              lineHeight: 1.28,
              fontWeight: 600,
              textShadow: "0 6px 26px rgba(0,0,0,0.55)",
            }}
          >
            {copy.beneficio}
          </div>
        </EntradaSuave>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 296,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CtaPulsante
          texto={copy.cta}
          acento={paleta.acento}
          colorTexto={paleta.fondo}
          inicio={Math.round(durationInFrames * 0.62)}
          size={42}
        />
      </div>

      <div style={{ position: "absolute", bottom: 190, left: 100, right: 100 }}>
        <BarraProgreso color="#FFFFFF" acento={paleta.acento} />
      </div>

      <Grano />
    </AbsoluteFill>
  );
};
