import {SRT} from "./srt";
const sec = (s: string) => { const [h, m, r] = s.split(":"); return +h * 3600 + +m * 60 + +r.replace(",", "."); };
export const cues = SRT.trim().split(/\n\s*\n/).map((b) => {
  const [, time, ...text] = b.split("\n");
  const [start, end] = time.split(" --> ").map(sec);
  return {start, end, text: text.join(" ")};
});
export const FPS = 30;
export const LEAD = 5; // ভিজ্যুয়াল কথার ৫ ফ্রেম আগে ঢোকে
export const TAIL_SEC = 1; // শেষ CTA ধরে রাখার সময়
export const DURATION = Math.ceil((cues[cues.length - 1].end + TAIL_SEC) * FPS);
/** cue n (১ থেকে) শুরুর ফ্রেম */
export const cueFrame = (n: number) => Math.max(0, Math.round(cues[n - 1].start * FPS) - LEAD);
/** cue-র ভেতরে কোনো শব্দ কখন বলা হয় (অক্ষর-অবস্থান থেকে আনুপাতিক হিসাব) */
export const at = (n: number, phrase: string) => {
  const c = cues[n - 1];
  const i = c.text.normalize("NFC").indexOf(phrase.normalize("NFC"));
  if (i < 0) throw new Error(`cue ${n}: ${phrase}`);
  return Math.max(0, Math.round((c.start + (c.end - c.start) * (i / c.text.length)) * FPS) - LEAD);
};
// প্রতিটি সিন কোন cue থেকে শুরু
export const SCENE_CUES = [1, 2, 3, 4, 5, 6, 8, 10, 11];
export const scenes = SCENE_CUES.map((c, i) => {
  const from = i === 0 ? 0 : cueFrame(c);
  const to = i === SCENE_CUES.length - 1 ? DURATION : cueFrame(SCENE_CUES[i + 1]);
  return {from, dur: to - from};
});
/** একই cue-তে একাধিক আইটেম: cue-র সময়ে সমান ব্যবধান */
export const even = (n: number, i: number, count: number) => {
  const c = cues[n - 1];
  return Math.max(0, Math.round((c.start + ((c.end - c.start) * i) / count) * FPS) - LEAD);
};
