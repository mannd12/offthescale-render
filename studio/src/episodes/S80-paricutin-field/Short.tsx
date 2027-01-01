import React from "react";
import { Sky, Tick } from "../../lib/illustrated";
import { buildTimeline, VoLine } from "../../lib/timeline";
import { C, EndShot, Plaque, T, W, Shot, ez, makeShort, mix } from "../S41-dig-plate/vkit";
import { Ash, Corn, Ground, Head, Qmark, SKY, Stamp, Volcano } from "../S74-tambora-sea/kit74";
import vo from "./vo.json";

/**
 * S80 - This volcano grew out of a cornfield and erupted for nine years (episodes/S80-paricutin-field). For L07, answered at
 * 7:31. Claims (sources.md, USGS): emerged in a cornfield in 1943, erupted nine years (S80-A); the first chance in modern
 * history to study a volcano's birth (S80-B); 1.3 km³ of ash and rock, would seem to qualify as VEI 5 (L07 #9); a similar
 * amount of lava, not counted (S80-C). Withheld: VEI 4 and the reason: a hidden rung under a "?".
 */
export const timeline = buildTimeline(vo as VoLine[]);

const GY = 1120;
const ASHC = "#8C7B6B";
const LAVA = "#E4572E";

const Field: React.FC<{ f: number; cone: number; puff?: number }> = ({ f, cone, puff = 0 }) => (
  <g>
    <Sky stops={SKY.day} x={0} y={0} w={W} h={1920} />
    <Ground y={GY} color="#7A3418" edge="#B04A18" />
    {cone > 0 ? <Ash x={540} y={GY - cone} h={120 + 380 * puff} f={f} t={0.4 + 0.6 * puff} r0={24 + 30 * puff} lean={0.2} /> : null}
    {cone > 0 ? <Volcano x={540} y={GY} w={cone * 2.6} h={cone} glow={0.6} f={f} body="#4A3A30" shade="#2B201A" rim="#6B5E52" /> : null}
    <Corn f={f} y={GY} n={16} h={170} />
  </g>
);

/** a - hook: it grew out of a cornfield and kept erupting for nine years. */
const a1: Shot = ({ f, n }) => {
  const k = ez(f, 6, n);
  return (
    <g>
      <Field f={f} cone={mix(0, 160, k)} puff={k * 0.5} />
      <Head y={190} text="IT GREW OUT OF" max={110} />
      <Head y={350} text="A CORNFIELD" max={110} fg={C.cream} />
    </g>
  );
};
const a2: Shot = ({ f, n }) => (
  <g>
    <Field f={f} cone={mix(160, 300, ez(f, 0, n))} puff={1} />
    <Head y={190} text="THEN IT KEPT GOING" max={90} />
    <Plaque x={540} y={350} text="FOR NINE YEARS" size={66} bg={C.ink} fg={C.cream} />
  </g>
);

/** b - Parícutin, Mexico, 1943 (date in sentence 2). */
const b1: Shot = ({ f, n }) => (
  <g>
    <Field f={f} cone={320} puff={1} />
    <Stamp x={540} y={330} text="1943" size={110} k={ez(f, 0, Math.round(n * 0.25))} />
  </g>
);
const b2: Shot = ({ f }) => (
  <g>
    <Field f={f} cone={330} puff={1} />
    <Head y={190} text="PARÍCUTIN" max={120} />
    <Plaque x={540} y={350} text="MEXICO" size={66} bg={C.ink} fg={C.cream} />
  </g>
);

/** c - the first time in modern history scientists could study a volcano's birth. */
const c1: Shot = ({ f }) => (
  <g>
    <Field f={f} cone={340} puff={1} />
    <g transform="translate(820 1010) rotate(-8)">
      <rect x={-70} y={-90} width={140} height={180} rx={14} fill="#FFF4DE" stroke={C.ink} strokeWidth={6} />
      {[-50, -20, 10, 40].map((y) => (
        <rect key={y} x={-48} y={y} width={96} height={10} rx={5} fill="#9BD6E8" />
      ))}
    </g>
    <Tick x={930} y={GY} pxPerM={150} frame={f} pose="point" expression="happy" facing={-1} />
    <Head y={190} text="A VOLCANO'S BIRTH" max={96} />
    <Plaque x={540} y={350} text="FIRST TIME IN MODERN HISTORY" size={42} bg={C.ink} fg={C.cream} />
  </g>
);

/** d - about 1.3 km³ of ash and rock (over the nine years). */
const Stack: React.FC<{ x: number; k: number; color: string; n?: number }> = ({ x, k, color, n = 12 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      return i < Math.round(n * k) ? <rect key={i} x={x - 165 + col * 110} y={1020 - row * 110} width={100} height={100} rx={14} fill={color} stroke={C.ink} strokeWidth={6} /> : null;
    })}
  </g>
);
const d1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  return (
    <g>
      <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
      <Ground y={GY} color="#4A140C" edge="#7A3418" />
      <Stack x={540} k={k} color={ASHC} />
      <Head y={190} text={`${(1.3 * k).toFixed(1)} km³`} max={130} />
      <Plaque x={540} y={350} text="OF ASH AND ROCK" size={62} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const d2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  return (
    <g>
      <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
      <Ground y={GY} color="#4A140C" edge="#7A3418" />
      <Stack x={540} k={1} color={ASHC} />
      <rect x={140} y={500} width={800} height={36} rx={18} fill={C.ink} />
      <rect x={140} y={500} width={800 * k} height={36} rx={18} fill={C.amber} />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={140 + (i * 800) / 9 - 3} y={490} width={6} height={56} fill={C.cream} opacity={0.7} />
      ))}
      <Head y={190} text="1.3 km³" max={130} />
      <Plaque x={540} y={350} text={`OVER ${Math.max(1, Math.round(9 * k))} ${Math.round(9 * k) === 1 ? "YEAR" : "YEARS"}`} size={62} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** e - a similar amount of lava too; the scale doesn't count lava. */
const e1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Ground y={GY} color="#4A140C" edge="#7A3418" />
    <Stack x={300} k={1} color={ASHC} />
    <Stack x={780} k={ez(f, 0, Math.round(n * 0.7))} color={LAVA} />
    <T x={300} y={650} text="ASH + ROCK" size={44} color={C.cream} />
    <T x={780} y={650} text="LAVA" size={44} color={C.cream} />
    <Head y={190} text="ABOUT AS MUCH" max={110} />
    <Plaque x={540} y={350} text="LAVA, TOO" size={66} bg={C.ink} fg={C.cream} />
  </g>
);
const e2: Shot = ({ f, n }) => {
  const k = ez(f, 2, Math.round(n * 0.3));
  return (
    <g>
      <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
      <Ground y={GY} color="#4A140C" edge="#7A3418" />
      <Stack x={300} k={1} color={ASHC} />
      <g opacity={1 - 0.5 * k}>
        <Stack x={780} k={1} color={LAVA} />
      </g>
      <g transform={`translate(780 860) rotate(-14) scale(${1 + 0.5 * (1 - k)})`} opacity={k}>
        <rect x={-230} y={-60} width={460} height={120} rx={20} fill="none" stroke={C.verm} strokeWidth={14} />
        <T x={0} y={24} text="NOT COUNTED" size={60} color={C.verm} halo={C.cream} />
      </g>
      <Head y={190} text="LAVA ISN'T COUNTED" max={90} />
    </g>
  );
};

/** f, g - on volume alone, a five; but Parícutin isn't rated a five. */
const Ladder: React.FC<{ mark?: number; lit?: number; crossed?: number }> = ({ mark, lit = 0, crossed = 0 }) => (
  <g>
    <rect x={330} y={420} width={24} height={780} rx={12} fill={C.cream} />
    <rect x={640} y={420} width={24} height={780} rx={12} fill={C.cream} />
    {Array.from({ length: 9 }, (_, i) => {
      const y = 1150 - i * 85;
      const on = i === 5 ? lit : 0;
      return (
        <g key={i}>
          <rect x={342} y={y} width={310} height={20} rx={10} fill={on > 0 ? C.amber : C.cream} opacity={0.85} />
          <T x={280} y={y + 22} text={String(i)} size={44} color={on > 0 ? C.amber : C.cream} />
        </g>
      );
    })}
    {mark !== undefined ? <rect x={700} y={1170 - mark * 85 * 5} width={120} height={mark * 85 * 5} rx={16} fill={ASHC} stroke={C.ink} strokeWidth={6} /> : null}
    {crossed > 0 ? (
      <g stroke={C.verm} strokeWidth={20} strokeLinecap="round" opacity={crossed}>
        <line x1={420} y1={1150 - 5 * 85 - 50} x2={580} y2={1150 - 5 * 85 + 70} />
        <line x1={580} y1={1150 - 5 * 85 - 50} x2={420} y2={1150 - 5 * 85 + 70} />
      </g>
    ) : null}
  </g>
);
const f1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <Ladder mark={k} lit={k > 0.95 ? 1 : 0} />
      <Head y={190} text="ON VOLUME ALONE" max={100} />
      <Plaque x={540} y={350} text="ENOUGH FOR A FIVE?" size={58} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const g1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <Ladder mark={1} lit={1} crossed={ez(f, 2, Math.round(n * 0.4))} />
    <Head y={190} text="NOT A FIVE" max={130} />
  </g>
);

/** h - so what did it get, and why? (withheld: four; slow, over nine years) */
const h1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <g opacity={0.55}>
      <Ladder />
    </g>
    <Qmark f={f} x={800} y={1000} size={420} />
    <Head y={190} text="SO WHAT DID IT GET?" max={96} />
    <Plaque x={540} y={350} text="AND WHY?" size={70} bg={C.ink} fg={C.cream} />
  </g>
);

const end: Shot = ({ f }) => (
  <EndShot f={f} stops={SKY.dusk} q={["SO WHAT", "DID IT GET?"]}>
    <g opacity={0.5}>
      <Volcano x={930} y={1340} w={300} h={120} glow={0.6} f={f} body="#4A3A30" shade="#2B201A" rim="#6B5E52" />
    </g>
  </EndShot>
);

export const ShortS80 = makeShort(timeline, [[a1, a2], [b1, b2], [c1], [d1, d2], [e1, e2], [f1], [g1], [h1], [end]]);
