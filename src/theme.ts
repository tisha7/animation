import {Easing} from "remotion";
export const theme = {
  colors: {
    bg: "#0F2A1D", bgDeep: "#081A11", surface: "rgba(255,246,229,0.08)", line: "rgba(255,246,229,0.18)",
    hero: "#E8B23A", accent: "#8CC63F", text: "#FFF6E5", dim: "rgba(255,246,229,0.72)",
    heroGlow: "rgba(232,178,58,0.35)", accentGlow: "rgba(140,198,63,0.22)", shadow: "rgba(0,0,0,0.45)",
    ink: "#0F2A1D",
  },
  font: "'HindSiliguri', sans-serif",
  radius: 40,
  ease: {out: Easing.bezier(0.16, 1, 0.3, 1), inOut: Easing.bezier(0.65, 0, 0.35, 1), in: Easing.bezier(0.7, 0, 0.84, 0)},
  spring: {smooth: {damping: 20, stiffness: 100, mass: 0.9}, snappy: {damping: 15, stiffness: 160, mass: 0.6}, bouncy: {damping: 11, stiffness: 170, mass: 0.7}},
} as const;
