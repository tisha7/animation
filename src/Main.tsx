import React from "react";
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from "remotion";
import "./fonts";
import {theme} from "./theme";
import {scenes} from "./timing";
import {SCENES} from "./scenes";
import {Background, Grade} from "./ui";
import {PreviewAudio, Sfx} from "./audio";

const OVERLAP = 9;
const Stage: React.FC<{dur: number; first: boolean; last: boolean; children: React.ReactNode}> = ({dur, first, last, children}) => {
  const f = useCurrentFrame();
  const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
  const i = first ? 1 : interpolate(f, [0, OVERLAP], [0, 1], {...clamp, easing: theme.ease.out});
  const o = last ? 0 : interpolate(f, [dur, dur + OVERLAP], [0, 1], {...clamp, easing: theme.ease.in});
  return <AbsoluteFill style={{opacity: i * (1 - o), translate: `0 ${(1 - i) * 90 - o * 70}px`, scale: `${1 - o * 0.04}`}}>{children}</AbsoluteFill>;
};
export const Main: React.FC = () => (
  <AbsoluteFill style={{fontFamily: theme.font, color: theme.colors.text}}>
    <Background />
    {scenes.map((s, i) => {
      const Scene = SCENES[i];
      const last = i === scenes.length - 1;
      return (
        <Sequence key={i} from={s.from} durationInFrames={s.dur + (last ? 0 : OVERLAP)}>
          <Stage dur={s.dur} first={i === 0} last={last}><Scene /></Stage>
        </Sequence>
      );
    })}
    <Grade />
    <Sfx />
    <PreviewAudio />
  </AbsoluteFill>
);
