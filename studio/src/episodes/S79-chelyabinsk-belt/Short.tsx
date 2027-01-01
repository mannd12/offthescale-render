import React from "react";
import { Bloom, FAMILIES, Sky, Tick } from "../../lib/illustrated";
import { buildTimeline, VoLine } from "../../lib/timeline";
import { C, EndShot, Plaque, T, W, Shot, ez, makeShort, mix } from "../S41-dig-plate/vkit";
import { Belt, EarthDisc, Fireball, Head, Qmark, SKY, Satellite, Stamp } from "../S74-tambora-sea/kit74";
import vo from "./vo.json";

/**
 * S79 - A space rock blew up, and its dust went all the way around the planet (episodes/S79-chelyabinsk-belt). For L09,
 * answered at 2:07. Claims (sources.md, NASA EO 2013): dawn, 15 Feb 2013, over Chelyabinsk, Russia (S79-A); 18.6 km/s,
 * 23.3 km up (L09 #18); hundreds of tons of dust into the stratosphere (S79-A); ~3.5 h later a NASA-NOAA satellite found the
 * plume at 40 km, moving east at 300+ km/h (S79-B); round the northern hemisphere by 19 Feb (S79-C); a belt still circling
 * at least three months later (#19); "a new dust belt" (S79-A). Withheld: the size (18 m, a whale): an empty bar, "?".
 */
export const timeline = buildTimeline(vo as VoLine[]);

const DUST = "#C9B8A2";

/** a - hook: its dust went all the way around the planet. */
const a1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <EarthDisc x={540} y={820} r={300} f={f} />
    <Belt x={540} y={820} rx={410} ry={140} f={f} color={DUST} width={28} draw={ez(f, 2, Math.round(n * 0.8))} />
    <Head y={190} text="ITS DUST WENT" max={110} />
    <Head y={350} text="AROUND THE PLANET" max={90} fg={C.cream} />
  </g>
);
const a2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <EarthDisc x={540} y={820} r={300} f={f} />
    <Belt x={540} y={820} rx={410} ry={140} f={f} color={DUST} width={28} />
    <Head y={190} text="ALL THE WAY" max={120} />
    <Plaque x={540} y={350} text="AROUND THE PLANET" size={60} bg={C.ink} fg={C.cream} />
  </g>
);

/** b - shortly after dawn, 15 February 2013, over Russia (date in sentence 2). */
const Dawn: React.FC<{ f: number; k?: number }> = ({ f, k = 0.3 }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <rect x={-40} y={1080} width={1160} height={300} fill="#0F3540" />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={i} x={40 + i * 118} y={1080 - 60 - (i % 3) * 50} width={80} height={60 + (i % 3) * 50} fill="#0F3540" />
    ))}
    <Fireball x={mix(980, 620, k)} y={mix(300, 560, k)} r={26} angle={-36} len={520} f={f} />
  </g>
);
const b1: Shot = ({ f, n }) => (
  <g>
    <Dawn f={f} k={0.2 + 0.2 * ez(f, 0, n)} />
    <Stamp x={540} y={330} text="FEB 15, 2013" size={84} k={ez(f, 0, Math.round(n * 0.25))} />
  </g>
);
const b2: Shot = ({ f, n }) => (
  <g>
    <Dawn f={f} k={0.4 + 0.2 * ez(f, 0, n)} />
    <Head y={190} text="CHELYABINSK" max={120} />
    <Plaque x={540} y={350} text="RUSSIA, JUST AFTER DAWN" size={50} bg={C.ink} fg={C.cream} />
  </g>
);

/** c - more than 18 km a second; exploded 23 km up. */
const c1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      <Fireball x={mix(1100, 300, k)} y={mix(420, 900, k)} r={40} angle={-31} len={900} f={f} />
      <Head y={190} text={`${(18.6 * k).toFixed(1)} km/s`} max={120} />
      <Plaque x={540} y={350} text="KILOMETRES A SECOND" size={52} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const c2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.4));
  return (
    <g>
      <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
      <rect x={-40} y={1100} width={1160} height={300} fill="#0F3540" />
      <Bloom x={620} y={560} r={100 + 320 * k} color="#FFF4DE" strength={1 - 0.5 * k} />
      <line x1={160} y1={1100} x2={160} y2={560} stroke={C.cream} strokeWidth={10} />
      <line x1={120} y1={560} x2={200} y2={560} stroke={C.cream} strokeWidth={10} />
      <Plaque x={300} y={620} text="23 km" size={50} bg={C.ink} fg={C.amber} />
      <Head y={190} text="IT EXPLODED" max={120} />
      <Plaque x={540} y={350} text="23 km UP" size={70} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** d - hundreds of tons of dust into the stratosphere. */
const d1: Shot = ({ f, n }) => {
  const k = ez(f, 0, n);
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      <rect x={0} y={500} width={W} height={260} fill="#4F7A80" opacity={0.35} />
      <T x={540} y={650} text="STRATOSPHERE" size={44} color={C.cream} opacity={0.85} />
      {Array.from({ length: 16 }, (_, i) => {
        const u = ((k * 1.2 + i / 16) % 1 + 1) % 1;
        return <circle key={i} cx={200 + (i * 53) % 700 + Math.sin(f / 10 + i) * 20} cy={mix(1120, 560, u)} r={30 + u * 50} fill={DUST} opacity={0.5 + 0.3 * (1 - u)} />;
      })}
      <Head y={190} text="HUNDREDS OF TONS" max={96} />
      <Plaque x={540} y={350} text="OF DUST, UP HIGH" size={60} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** e - hours later a NASA and NOAA satellite found the plume 40 km up, heading east at 300+ km/h. */
const e1: Shot = ({ f, n }) => {
  const k = ez(f, 0, n);
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <path d="M-40 1180 Q540 1040 1120 1180 L1120 1400 L-40 1400 Z" fill="#11707A" />
      <Satellite x={mix(120, 960, k)} y={470} s={70} family={FAMILIES.void} f={f} rot={-10} />
      <line x1={mix(120, 960, k)} y1={510} x2={mix(120, 960, k)} y2={900} stroke={C.amber} strokeWidth={6} strokeDasharray="14 12" opacity={0.8} />
      <ellipse cx={540} cy={860} rx={240} ry={60} fill={DUST} opacity={0.75} />
      <Plaque x={540} y={980} text="40 km UP" size={54} bg={C.ink} fg={C.amber} />
      <Head y={190} text="HOURS LATER" max={120} />
      <Plaque x={540} y={350} text="A NASA-NOAA SATELLITE" size={52} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const e2: Shot = ({ f, n }) => {
  const k = ez(f, 0, n);
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <path d="M-40 1180 Q540 1040 1120 1180 L1120 1400 L-40 1400 Z" fill="#11707A" />
      <ellipse cx={mix(400, 700, k)} cy={820} rx={260} ry={60} fill={DUST} opacity={0.75} />
      <path d={`M${mix(560, 860, k)} 820 h 160 m -50 -44 l 50 44 l -50 44`} stroke={C.amber} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Head y={190} text="HEADING EAST" max={120} />
      <Plaque x={540} y={350} text="OVER 300 km AN HOUR" size={56} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** f - within four days, round the northern hemisphere and back to Chelyabinsk. */
const Polar: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  const r = 330;
  const start = (200 * Math.PI) / 180;
  const a = start + k * Math.PI * 2;
  const pts: string[] = [];
  const N = Math.max(2, Math.round(80 * k));
  for (let i = 0; i <= N; i++) {
    const b = start + (i / 80) * Math.PI * 2;
    const rr = r * (0.62 + 0.06 * Math.sin(b * 3 + 1));
    pts.push(`${(540 + Math.cos(b) * rr).toFixed(1)} ${(820 + Math.sin(b) * rr).toFixed(1)}`);
  }
  return (
    <g>
      <circle cx={540} cy={820} r={r} fill="#11707A" stroke={C.cream} strokeWidth={6} />
      <circle cx={540} cy={820} r={16} fill={C.cream} />
      <path d={`M${pts.join(" L")}`} stroke={DUST} strokeWidth={34} strokeLinecap="round" fill="none" opacity={0.9} />
      <circle cx={540 + Math.cos(start) * r * 0.62} cy={820 + Math.sin(start) * r * 0.62} r={22} fill={C.amber} stroke={C.ink} strokeWidth={6} />
      <circle cx={540 + Math.cos(a) * r * 0.64} cy={820 + Math.sin(a) * r * 0.64} r={12 + 3 * Math.sin(f / 3)} fill="#FFF4DE" />
    </g>
  );
};
const f1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.95)) * 0.7;
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <Polar f={f} k={k} />
      <Head y={190} text={`DAY ${1 + Math.min(2, Math.floor(k / 0.25))}`} max={120} />
      <Plaque x={540} y={350} text="ROUND THE NORTHERN HALF" size={48} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const f2: Shot = ({ f, n }) => {
  const k = 0.7 + 0.3 * ez(f, 0, Math.round(n * 0.7));
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <Polar f={f} k={k} />
      <Head y={190} text="AROUND IN 4 DAYS" max={100} />
      <Plaque x={540} y={350} text="BACK TO CHELYABINSK" size={54} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** g - at least three months later, a belt of its dust was still circling the planet. */
const g1: Shot = ({ f, n }) => {
  const m = 1 + Math.min(2, Math.floor(ez(f, 0, Math.round(n * 0.8)) * 3));
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <EarthDisc x={540} y={820} r={280} f={f} />
      <Belt x={540} y={820} rx={400} ry={130} f={f} color={DUST} width={40} />
      <Head y={190} text="STILL THERE" max={120} />
      <Plaque x={540} y={350} text={`${m} ${m === 1 ? "MONTH" : "MONTHS"} LATER`} size={62} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** h - how big was the rock that made a new dust belt? (withheld: about 18 m) */
const h1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <g opacity={0.6}>
      <EarthDisc x={760} y={800} r={200} f={f} />
      <Belt x={760} y={800} rx={290} ry={90} f={f} color={DUST} width={26} />
    </g>
    <rect x={140} y={1020} width={800} height={90} rx={45} fill="none" stroke={C.cream} strokeWidth={10} strokeDasharray="30 18" />
    <Qmark f={f} x={330} y={900} size={360} />
    <Tick x={170} y={1200} pxPerM={90} frame={f} pose="think" expression="thinking" facing={1} />
    <Head y={190} text="HOW BIG WAS IT?" max={100} />
    <Plaque x={540} y={350} text="A NEW DUST BELT" size={62} bg={C.ink} fg={C.cream} />
  </g>
);

const end: Shot = ({ f }) => (
  <EndShot f={f} stops={SKY.night} q={["HOW BIG WAS", "THE ROCK?"]}>
    <g opacity={0.5}>
      <EarthDisc x={940} y={1340} r={100} f={f} />
    </g>
  </EndShot>
);

export const ShortS79 = makeShort(timeline, [[a1, a2], [b1, b2], [c1, c2], [d1], [e1, e2], [f1, f2], [g1], [h1], [end]]);
