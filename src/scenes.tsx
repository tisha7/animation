import React from "react";
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import {theme} from "./theme";
import {at, cueFrame, even, scenes} from "./timing";
import {Card, Clip, Highlight, Icon, Logo, Pop, Words, useIn} from "./ui";
const C = theme.colors;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
/** সিনের ভেতরের লোকাল ফ্রেম */
const rel = (scene: number, global: number) => Math.max(0, global - scenes[scene].from);
const Box: React.FC<{top: number; children: React.ReactNode}> = ({top, children}) => (
  <div style={{position: "absolute", top, left: 70, right: 70, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24}}>{children}</div>
);

// ১. হুক — কাইনেটিক টাইপ + ধোঁয়া ওঠা কাপ
const Hook = () => {
  const f = useCurrentFrame();
  const story = rel(0, at(1, "প্রতিদিনের"));
  const not = rel(0, at(1, "শুধু"));
  return (
    <>
      <Box top={250}>
        <Words text="এক কাপ চা" at={3} size={160} color={C.hero} />
        <Words text="শুধু একটা পানীয় নয়" at={not} size={70} color={C.dim} />
      </Box>
      <Pop at={8} y={120} style={{position: "absolute", left: 190, top: 690, width: 700, height: 520}}>
        <svg width="700" height="520" viewBox="0 0 350 260" fill="none" strokeLinecap="round">
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${135 + i * 35} 90 c-22 -20 22 -34 0 -62`} stroke={C.text} strokeWidth="7" strokeDasharray="35 25" strokeDashoffset={f * 1.4 + i * 20} opacity={0.55} />
          ))}
          <path d="M80 110h190v35c0 50-40 85-95 85s-95-35-95-85z" fill={C.hero} />
          <path d="M270 125h12c34 0 34 58-22 62" stroke={C.hero} strokeWidth="14" />
          <ellipse cx="175" cy="110" rx="95" ry="12" fill={C.bgDeep} stroke={C.hero} strokeWidth="6" />
          <path d="M55 245c60 14 180 14 240 0" stroke={C.accent} strokeWidth="10" />
        </svg>
      </Pop>
      <Box top={1270}>
        <Words text="প্রতিদিনের ছোট্ট ছোট্ট" at={story} size={72} />
        <Highlight at={rel(0, at(1, "ভালো লাগার"))} size={86}>ভালো লাগার গল্প</Highlight>
      </Box>
    </>
  );
};

// ২. টাইমলাইন — দিনের তিন মুহূর্ত
const Moments = () => {
  const f = useCurrentFrame();
  const items = [
    {icon: "sun", label: "সকালের শুরুতে", at: rel(1, even(2, 0, 3))},
    {icon: "chat", label: "বিকেলের আড্ডায়", at: rel(1, even(2, 1, 3))},
    {icon: "home", label: "পরিবারের সঙ্গে", at: rel(1, even(2, 2, 3))},
  ];
  const line = interpolate(f, [items[0].at, items[2].at + 12], [0, 1], {...clamp, easing: theme.ease.inOut});
  return (
    <>
      <Box top={260}><Words text="চা মানেই সুন্দর মুহূর্ত" at={4} size={78} /></Box>
      <div style={{position: "absolute", left: 186, top: 620, width: 8, height: 720 * line, background: C.accent, borderRadius: 8}} />
      {items.map((it, i) => (
        <Pop key={it.icon} at={it.at} x={140} y={0} style={{position: "absolute", left: 90, right: 90, top: 520 + i * 360}}>
          <Card style={{display: "flex", alignItems: "center", gap: 50, padding: 40, height: 210, boxSizing: "border-box"}}>
            <div style={{width: 130, height: 130, borderRadius: 65, background: C.bg, display: "grid", placeItems: "center"}}><Icon name={it.icon} size={84} /></div>
            <div style={{fontSize: 64, fontWeight: 700}}>{it.label}</div>
          </Card>
        </Pop>
      ))}
    </>
  );
};

// ৩. ব্র্যান্ড রিভিল
const Brand = () => {
  const logo = rel(2, at(3, "টি ভিলা"));
  return (
    <>
      <Box top={270}>
        <Words text="সবসময়ই একটু" at={4} size={82} />
        <Highlight at={14} size={110}>বিশেষ</Highlight>
      </Box>
      <Box top={720}><Logo size={720} at={logo} /></Box>
      <Box top={1490}><Words text="নিয়ে এসেছে টি ভিলা" at={logo + 10} size={70} color={C.hero} /></Box>
    </>
  );
};

// ৪. সিলেটের বাগান — পূর্ণ ছবি
const Garden = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Img src={staticFile("img/leaf.jpg")} style={{position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: `${interpolate(f, [0, scenes[3].dur], [1.04, 1.16], {...clamp, easing: theme.ease.inOut})}`}} />
      <AbsoluteFill style={{background: `linear-gradient(${C.bgDeep} 8%, transparent 36%, transparent 55%, ${C.bgDeep} 88%)`}} />
      <Box top={240}>
        <Words text="সিলেটের চা বাগান থেকে" at={4} size={80} />
        <Words text="বাছাইকৃত সেরা" at={rel(3, at(4, "বাছাইকৃত"))} size={66} color={C.accent} />
      </Box>
      <Box top={1290}>
        <Pop at={rel(3, at(4, "প্রিমিয়াম"))} bounce>
          <Card style={{background: C.bg, border: `3px solid ${C.hero}`, padding: "30px 60px"}}>
            <div style={{fontSize: 50, fontWeight: 500}}>প্রিমিয়াম</div>
            <div style={{fontSize: 100, fontWeight: 700, color: C.hero, lineHeight: 1.3}}>Gold Clone Tea</div>
          </Card>
        </Pop>
      </Box>
    </>
  );
};

// ৫. দানা, রং, স্বাদ — ভিডিও + গ্লাস কার্ড
const Qualities = () => {
  const items = [
    {icon: "grain", title: "সুন্দর দানা", at: rel(4, even(5, 0, 3))},
    {icon: "drop", title: "মনোমুগ্ধকর রং", at: rel(4, even(5, 1, 3))},
    {icon: "cup", title: "পছন্দের স্বাদ", at: rel(4, even(5, 2, 3))},
  ];
  return (
    <>
      <Pop at={2} style={{position: "absolute", left: 80, top: 230}}><Clip name="pour" style={{width: 920, height: 780}} /></Pop>
      {items.map((it, i) => (
        <Pop key={it.icon} at={Math.max(6, it.at)} y={90} bounce style={{position: "absolute", left: 80 + i * 313, top: 1090, width: 294}}>
          <Card style={{height: 390, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30, textAlign: "center"}}>
            <Icon name={it.icon} size={120} />
            <div style={{fontSize: 48, fontWeight: 700, lineHeight: 1.4, padding: "0 20px"}}>{it.title}</div>
          </Card>
        </Pop>
      ))}
      <Box top={1540}><Words text="প্রতিটি কাপে" at={rel(4, at(5, "প্রতিটি"))} size={60} color={C.accent} /></Box>
    </>
  );
};

// ৬. শুধু প্যাকেট নয় → উপভোগ্য মুহূর্ত
const Promise_ = () => {
  const strike = useIn(rel(5, at(6, "কিনবেন")));
  return (
    <>
      <Box top={250}>
        <Pop at={4}>
          <Card style={{display: "flex", alignItems: "center", gap: 30, padding: "30px 50px", position: "relative"}}>
            <Icon name="bag" size={90} color={C.dim} />
            <div style={{fontSize: 62, fontWeight: 700, color: C.dim}}>শুধু এক প্যাকেট চা</div>
            <div style={{position: "absolute", left: 30, right: 30, top: "52%", height: 9, borderRadius: 9, background: C.hero, transformOrigin: "left", scale: `${strike} 1`}} />
          </Card>
        </Pop>
      </Box>
      <Pop at={8} y={140} style={{position: "absolute", left: 80, top: 510}}><Clip name="stir" style={{width: 920, height: 900}} /></Pop>
      <Box top={1450}>
        <Words text="চায়ের মুহূর্ত হোক" at={rel(5, at(6, "আপনার চায়ের"))} size={66} />
        <Highlight at={rel(5, cueFrame(7)) + 30} size={84}>আরও উপভোগ্য</Highlight>
      </Box>
    </>
  );
};

// ৭. কার জন্য — হাব অ্যান্ড স্পোক
const ForWhom = () => {
  const end = rel(6, cueFrame(9));
  const nodes = [
    {icon: "user", label: "নিজের জন্য", at: rel(6, even(8, 0, 3)), x: 90, y: 420},
    {icon: "home", label: "পরিবারের জন্য", at: rel(6, even(8, 1, 3)), x: 610, y: 420},
    {icon: "gift", label: "প্রিয়জনকে উপহার", at: rel(6, even(8, 2, 3)), x: 350, y: 1260},
  ];
  return (
    <>
      <Box top={230}><Words text="ভালোবাসা দিয়ে বেছে নিন" at={2} size={70} /></Box>
      <svg width="1080" height="1920" style={{position: "absolute"}}>
        {nodes.map((n) => <Spoke key={n.icon} at={n.at} x={n.x + 190} y={n.y + 150} />)}
      </svg>
      <div style={{position: "absolute", left: 300, top: 740}}><Logo size={480} at={8} /></div>
      {nodes.map((n) => (
        <Pop key={n.icon} at={n.at} bounce style={{position: "absolute", left: n.x, top: n.y, width: 380}}>
          <Card style={{background: C.bg, height: 290, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20}}>
            <Icon name={n.icon} size={110} />
            <div style={{fontSize: 44, fontWeight: 700}}>{n.label}</div>
          </Card>
        </Pop>
      ))}
      <Box top={1600}><Highlight at={end} size={62}>আপনার সুন্দর পছন্দ</Highlight></Box>
    </>
  );
};
const Spoke: React.FC<{at: number; x: number; y: number}> = ({at: a, x, y}) => {
  const p = useIn(a);
  return <line x1={540} y1={980} x2={540 + (x - 540) * p} y2={980 + (y - 980) * p} stroke={C.accent} strokeWidth={7} strokeDasharray="18 14" />;
};

// ৮. বারবার — ঘূর্ণায়মান লুপ
const Again = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Box top={250}>
        <Words text="একবার নিলে" at={3} size={90} />
        <Highlight at={rel(7, at(10, "বারবার"))} size={110}>বারবার</Highlight>
      </Box>
      <svg width="960" height="960" viewBox="0 0 960 960" style={{position: "absolute", left: 60, top: 570, rotate: `${f * 1.2}deg`}}>
        <circle cx="480" cy="480" r="440" fill="none" stroke={C.accent} strokeWidth="14" strokeLinecap="round" strokeDasharray="1180 202" />
        <path d="M890 440 L920 505 L955 440 Z" fill={C.accent} />
      </svg>
      <Pop at={5} style={{position: "absolute", left: 150, top: 660}}><Clip name="cup" rate={0.7} style={{width: 780, height: 780, borderRadius: 390}} /></Pop>
      <Box top={1590}><Words text="ভালোলাগা একবারে শেষ হয় না" at={rel(7, at(10, "ভালো চায়ের"))} size={58} /></Box>
    </>
  );
};

// ৯. সমাপ্তি + CTA
const Finale = () => {
  const f = useCurrentFrame();
  const cta = rel(8, cueFrame(12));
  return (
    <>
      <Box top={250}><Logo size={700} at={2} /></Box>
      <Box top={1020}>
        <Words text="আপনার প্রতিদিনের চায়ের গল্পে" at={rel(8, at(11, "আপনার"))} size={60} />
        <Words text="একটু বেশি ভালোলাগা" at={rel(8, at(11, "একটু"))} size={84} color={C.hero} />
      </Box>
      <Box top={1400}>
        <Pop at={cta} bounce>
          <div style={{background: C.hero, color: C.ink, borderRadius: 100, padding: "26px 90px", fontSize: 82, fontWeight: 700, scale: `${1 + Math.sin(Math.max(0, f - cta) / 5) * 0.025}`, boxShadow: `0 0 70px ${C.heroGlow}`}}>আজই অর্ডার করুন</div>
        </Pop>
      </Box>
    </>
  );
};
export const SCENES = [Hook, Moments, Brand, Garden, Qualities, Promise_, ForWhom, Again, Finale];
