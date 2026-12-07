import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { PlantillaImpacto } from "./plantillas/Impacto";
import { PlantillaTarjeta } from "./plantillas/Tarjeta";
import { PlantillaSplit } from "./plantillas/Split";
import type { VideoProps } from "./types";

/**
 * Composición única: el payload elige la plantilla. Si hay música, el workflow
 * genera un WAV instrumental sintetizado (libre de derechos) antes del render.
 */
export const VideoDGI: React.FC<VideoProps> = (props) => {
  const audioSrc =
    props.audio && props.audio !== "none" ? staticFile(`audio/${props.audio}.wav`) : null;

  return (
    <AbsoluteFill style={{ backgroundColor: props.paleta.fondo }}>
      {audioSrc ? <Audio src={audioSrc} volume={0.32} /> : null}

      {props.plantilla === "tarjeta" ? (
        <PlantillaTarjeta {...props} />
      ) : props.plantilla === "split" ? (
        <PlantillaSplit {...props} />
      ) : (
        <PlantillaImpacto {...props} />
      )}
    </AbsoluteFill>
  );
};
