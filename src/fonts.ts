import {continueRender, delayRender, staticFile} from "remotion";
const sets = [
  ["bengali", "U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC"],
  ["latin", "U+0000-00FF,U+2000-206F,U+2122"],
];
const handle = delayRender("fonts");
Promise.all(
  ["500", "700"].flatMap((w) => sets.map(([s, range]) => {
    const f = new FontFace("HindSiliguri", `url(${staticFile(`fonts/hind-siliguri-${s}-${w}-normal.woff2`)})`, {weight: w, unicodeRange: range});
    (document.fonts as any).add(f);
    return f.load();
  })),
).then(() => continueRender(handle));
