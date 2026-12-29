import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {theme} from "./theme";
const C = theme.colors;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

export const useIn = (at: number, config: keyof typeof theme.spring = "smooth") => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - at, fps, config: theme.spring[config]});
};
export const Pop: React.FC<{at: number; y?: number; x?: number; style?: React.CSSProperties; children: React.ReactNode; bounce?: boolean}> = ({at, y = 60, x = 0, style, children, bounce}) => {
  const p = useIn(at, bounce ? "bouncy" : "smooth");
  return <div style={{...style, opacity: Math.min(1, Math.max(0, p * 1.4)), translate: `${(1 - p) * x}px ${(1 - p) * y}px`, scale: `${0.88 + 0.12 * p}`}}>{children}</div>;
};
/** শব্দ ধরে রিভিল — বাংলা কখনো অক্ষরে ভাঙে না */
export const Words: React.FC<{text: string; at: number; size: number; color?: string; weight?: number; gap?: number}> = ({text, at, size, color = C.text, weight = 700, gap = 4}) => (
  <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: size * 0.26, fontSize: size, fontWeight: weight, color, lineHeight: 1.35, letterSpacing: 0}}>
    {text.split(" ").map((w, i) => <Pop key={i} at={at + i * gap} y={size * 0.5}>{w}</Pop>)}
  </div>
);
export const Highlight: React.FC<{at: number; children: React.ReactNode; size: number}> = ({at, children, size}) => {
  const p = useIn(at + 6);
  return (
    <Pop at={at} style={{position: "relative", display: "inline-block", padding: `4px ${size * 0.35}px`}}>
      <div style={{position: "absolute", inset: 0, background: C.hero, borderRadius: theme.radius / 2, transformOrigin: "left", scale: `${p} 1`}} />
      <span style={{position: "relative", fontSize: size, fontWeight: 700, lineHeight: 1.4, color: p > 0.5 ? C.ink : C.text}}>{children}</span>
    </Pop>
  );
};
export const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div style={{background: C.surface, border: `2px solid ${C.line}`, borderRadius: theme.radius, boxShadow: `0 24px 60px ${C.shadow}`, ...style}}>{children}</div>
);
export const Logo: React.FC<{size: number; at: number}> = ({size, at}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={at} bounce style={{width: size, height: size}}>
      <Img src={staticFile("img/logo.png")} style={{width: "100%", height: "100%", objectFit: "contain", translate: `0 ${Math.sin(frame / 22) * 7}px`, filter: `drop-shadow(0 0 60px ${C.heroGlow})`}} />
    </Pop>
  );
};
export const Clip: React.FC<{name: string; rate?: number; style?: React.CSSProperties}> = ({name, rate = 1, style}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{overflow: "hidden", border: `5px solid ${C.hero}`, boxShadow: `0 30px 80px ${C.shadow}`, borderRadius: theme.radius, ...style}}>
      <OffthreadVideo muted playbackRate={rate} src={staticFile(`clips/${name}.mp4`)} style={{width: "100%", height: "100%", objectFit: "cover", scale: `${interpolate(frame, [0, 300], [1.02, 1.14], {...clamp, easing: theme.ease.inOut})}`}} />
    </div>
  );
};
const ICONS: Record<string, React.ReactNode> = {
  sun: <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
  chat: <><path d="M3 5h12v8H8l-4 3v-3H3z" /><path d="M17 9h4v8h-1v3l-4-3h-5v-1" /></>,
  home: <path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6" />,
  grain: <><circle cx="8" cy="9" r="3" /><circle cx="16" cy="8" r="2.5" /><circle cx="14" cy="16" r="3.2" /><circle cx="7" cy="17" r="2" /></>,
  drop: <path d="M12 3c4 5 7 8 7 12a7 7 0 01-14 0c0-4 3-7 7-12z" />,
  cup: <path d="M4 9h13v5a6 6 0 01-6 6h-1a6 6 0 01-6-6zM17 11h1a3 3 0 010 6h-2M8 2c-2 2 2 3 0 5M13 2c-2 2 2 3 0 5" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-5 4-7 8-7s8 2 8 7" /></>,
  gift: <path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C8 9 6 3 12 9c6-6 4 0 0 0" />,
  bag: <path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 016 0v2" />,
};
export const Icon: React.FC<{name: string; size: number; color?: string}> = ({name, size, color = C.hero}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>
);
const Leaf: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{position: "absolute", left: x, top: y + Math.sin((frame + x) / 40) * 20, rotate: `${r + Math.sin((frame + y) / 55) * 8}deg`, opacity: 0.16}}>
      <path d="M5 95C5 40 40 5 95 5C95 60 60 95 5 95Z" fill={C.accent} /><path d="M8 92L75 25" stroke={C.bg} strokeWidth="3" />
    </svg>
  );
};
export const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(900px circle at ${50 + Math.sin(f / 90) * 30}% 22%, ${C.accentGlow}, transparent), radial-gradient(900px circle at ${40 + Math.cos(f / 110) * 30}% 85%, ${C.heroGlow}, transparent), linear-gradient(${C.bg}, ${C.bgDeep})`}}>
      <Leaf x={-60} y={130} s={280} r={20} /><Leaf x={860} y={420} s={200} r={-70} /><Leaf x={-40} y={1450} s={220} r={80} /><Leaf x={820} y={1660} s={300} r={-10} />
    </AbsoluteFill>
  );
};
export const Grade: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      <AbsoluteFill style={{boxShadow: `inset 0 0 260px ${C.shadow}`}} />
      <svg width="100%" height="100%" style={{opacity: 0.06, mixBlendMode: "overlay"}}>
        <filter id="g"><feTurbulence baseFrequency="0.8" numOctaves="2" seed={f % 8} /></filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};
