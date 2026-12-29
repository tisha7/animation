import React from "react";
import {Audio, Sequence, getRemotionEnvironment, getStaticFiles, staticFile} from "remotion";
import {at, cueFrame, even, scenes} from "./timing";

export const PREVIEW_VOICEOVER = true; // Studio-তে ভয়েসওভার
export const RENDER_VOICEOVER = false; // রেন্ডারে ভয়েসওভার রাখতে true করুন
export const PreviewAudio: React.FC = () => {
  const on = getRemotionEnvironment().isRendering ? RENDER_VOICEOVER : PREVIEW_VOICEOVER;
  if (!on || !getStaticFiles().some((f) => f.name === "voiceover.mp3")) return null;
  return <Audio src={staticFile("voiceover.mp3")} />;
};

type E = [frame: number, name: string, volume: number];
const events: E[] = [
  [3, "thud", 0.3], [at(1, "ভালো লাগার"), "whoosh", 0.22],
  ...scenes.slice(1).map((s): E => [s.from, "swipe", 0.22]),
  [even(2, 0, 3), "pop", 0.28], [even(2, 1, 3), "pop", 0.25], [even(2, 2, 3), "pop", 0.28],
  [at(3, "টি ভিলা"), "chime", 0.3], [at(4, "প্রিমিয়াম"), "pop", 0.3],
  [even(5, 0, 3), "pop", 0.26], [even(5, 1, 3), "pop", 0.24], [even(5, 2, 3), "pop", 0.26],
  [at(6, "কিনবেন"), "click", 0.3], [cueFrame(7) + 30, "click", 0.27],
  [even(8, 0, 3), "pop", 0.27], [even(8, 1, 3), "pop", 0.25], [even(8, 2, 3), "pop", 0.28], [cueFrame(9), "click", 0.28],
  [at(10, "বারবার"), "click", 0.3], [cueFrame(11) + 4, "chime", 0.27], [cueFrame(12), "click", 0.33],
];
export const Sfx: React.FC = () => (
  <>
    {events.map(([f, n, v], i) => (
      <Sequence key={i} from={Math.max(0, f)} durationInFrames={30}>
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} playbackRate={i % 2 ? 1.04 : 0.97} />
      </Sequence>
    ))}
  </>
);
