import React from "react";
import { Composition } from "remotion";
import { VideoDGI } from "./VideoDGI";
import { PROPS_POR_DEFECTO, type VideoProps } from "./types";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition<any, VideoProps>
      id="VideoDGI"
      component={VideoDGI}
      durationInFrames={330}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={PROPS_POR_DEFECTO}
      calculateMetadata={({ props }) => {
        const segundos = Number(props.duracionSegundos || 11);
        return {
          durationInFrames: Math.max(300, Math.min(360, Math.round(segundos * 30))),
        };
      }}
    />
  );
};
