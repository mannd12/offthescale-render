import React from "react";
import { Sky, Tick, mixHex } from "../../lib/illustrated";
import { buildTimeline, VoLine } from "../../lib/timeline";
import { C, EndShot, Plaque, T, W, Shot, ez, makeShort, mix } from "../S41-dig-plate/vkit";
import { Geyser, Ground, Head, Qmark, SKY, Seismo, Stamp, fmt } from "../S74-tambora-sea/kit74";
import vo from "./vo.json";

/**
 * S75 - One earthquake made 160 quiet springs erupt as geysers (episodes/S75-hebgen-geysers). For L06, answered at 3:57.
 * Claims (sources.md, one USGS YVO article): 160 springs with no previous record erupted, at least 289 by the next day (L06
 * #31); August 1959, near Hebgen Lake, Montana, just outside the park (S75-A); at least 590 turned turbid (S75-B); scarps up
 * to ~18-20 ft = about 6 m (L06 #29); the lake sloshed, waves over the dam a few times, the dam held (S75-C); a new crack
 * became Seismic Geyser in about 2.5 years (S75-D). Withheld: the magnitude (7.3): a frozen trace and a "?".
 */
export const timeline = buildTimeline(vo as VoLine[]);

const SINTER = "#E6D2B0";
const POOL = "#2A8FC4";
const MUD = "#8C6A48";
const GROUND_Y = 1120;

const Pool: React.FC<{ x: number; y: number; r: number; murk?: number }> = ({ x, y, r, murk = 0 }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r * 1.25} ry={r * 0.34} fill="#CDB48E" stroke={C.ink} strokeWidth={6} />
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.24} fill={mixHex(POOL, MUD, murk)} />
    <ellipse cx={x - r * 0.3} cy={y - r * 0.06} rx={r * 0.35} ry={r * 0.06} fill="#FFFFFF" opacity={0.35 * (1 - murk)} />
  </g>
);
const Basin: React.FC = () => (
  <g>
    <Sky stops={SKY.day} x={0} y={0} w={W} h={1920} />
    <Ground y={GROUND_Y} color={SINTER} edge="#F3E9C8" />
  </g>
);
const XS = [170, 420, 660, 900];

/** a - hook: 160 springs erupted as geysers for the first time on record. */
const a1: Shot = ({ f, n }) => (
  <g>
    <Basin />
    {XS.map((x, i) => (
      <Geyser key={x} f={f} x={x} y={GROUND_Y + 40} h={520} on={ez(f, 6 + i * Math.round(n / 6), 14 + i * Math.round(n / 6))} seed={i + 1} w={56} />
    ))}
    <Head y={190} text="160 SPRINGS" max={120} />
    <Head y={350} text="BECAME GEYSERS" max={96} fg={C.cream} />
  </g>
);
const a2: Shot = ({ f }) => (
  <g>
    <Basin />
    {XS.map((x, i) => (
      <Geyser key={x} f={f} x={x} y={GROUND_Y + 40} h={560 + (i % 2) * 120} on={1} seed={i + 1} w={56} />
    ))}
    <Head y={190} text="FOR THE FIRST TIME" max={90} />
    <Plaque x={540} y={350} text="ON RECORD" size={64} bg={C.ink} fg={C.cream} />
  </g>
);

/** b - August 1959, near Hebgen Lake, Montana, just outside the park (date in sentence 2). */
const b1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <Seismo f={f} x={110} y={620} w={860} h={360} amp={(u) => 150 * Math.pow(u, 3) * ez(f, 0, Math.round(n * 0.4)) + 4} />
    <Stamp x={540} y={330} text="AUGUST 1959" size={84} k={ez(f, 0, Math.round(n * 0.25))} />
  </g>
);
const b2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.5));
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      <rect x={400} y={560} width={560} height={540} rx={80} fill="#3FBF8A" opacity={0.25} stroke={C.cream} strokeWidth={10} strokeDasharray="34 20" strokeDashoffset={-f * 2} />
      <T x={680} y={850} text="THE PARK" size={64} color={C.cream} />
      <g transform={`translate(270 760) scale(${0.6 + 0.4 * k})`}>
        <path d="M0 -70 L20 -22 L70 -22 L30 8 L44 58 L0 28 L-44 58 L-30 8 L-70 -22 L-20 -22 Z" fill={C.amber} stroke={C.ink} strokeWidth={6} />
      </g>
      <Plaque x={270} y={900} text="HEBGEN LAKE" size={44} bg={C.ink} fg={C.amber} opacity={k} />
      <Head y={190} text="JUST OUTSIDE" max={110} />
      <Plaque x={540} y={350} text="THE PARK, MONTANA" size={56} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** c - by the next day, at least 289 had erupted as geysers. */
const WIDE = [90, 230, 370, 510, 650, 790, 930];
const c1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.85));
  return (
    <g>
      <Basin />
      {WIDE.map((x, i) => (
        <Geyser key={x} f={f} x={x} y={GROUND_Y + 30 + (i % 2) * 30} h={340 + (i % 3) * 110} on={ez(f, i * 4, i * 4 + 10)} seed={i + 3} w={40} />
      ))}
      <Head y={190} text={`AT LEAST ${fmt(289 * k)}`} max={110} />
    </g>
  );
};
const c2: Shot = ({ f }) => (
  <g>
    <Basin />
    {WIDE.map((x, i) => (
      <Geyser key={x} f={f} x={x} y={GROUND_Y + 30 + (i % 2) * 30} h={340 + (i % 3) * 110} on={1} seed={i + 3} w={40} />
    ))}
    <Head y={190} text="AT LEAST 289" max={110} />
    <Plaque x={540} y={350} text="BY THE NEXT DAY" size={60} bg={C.ink} fg={C.cream} />
  </g>
);

/** d - at least 590 turned murky (turbid). */
const d1: Shot = ({ f, n }) => {
  const k = ez(f, 2, Math.round(n * 0.8));
  return (
    <g>
      <Basin />
      {[[270, 760, 190], [760, 820, 170], [420, 1010, 210], [860, 1060, 140]].map(([x, y, r], i) => (
        <Pool key={i} x={x} y={y} r={r} murk={ez(f, i * 5, Math.round(n * 0.6) + i * 5)} />
      ))}
      <Head y={190} text="TURNED MURKY" max={110} />
      <Plaque x={540} y={350} text={`AT LEAST ${fmt(590 * k)}`} size={62} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const d2: Shot = ({ f, n }) => {
  const k = Math.round(590 * ez(f, 0, Math.round(n * 0.8)));
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      {Array.from({ length: 600 }, (_, i) => (
        <circle key={i} cx={120 + (i % 24) * 36} cy={500 + Math.floor(i / 24) * 26} r={11} fill={i < k ? MUD : POOL} opacity={i < 590 ? 1 : 0.35} />
      ))}
      <Head y={190} text="590 SPRINGS" max={110} />
      <Plaque x={540} y={350} text="TURNED MURKY" size={62} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** e - the ground broke along faults, steps up to about 6 m (18-20 ft). */
const Step: React.FC<{ drop: number; f: number }> = ({ drop, f }) => (
  <g>
    <path d={`M-40 ${700} L520 ${700} L560 ${1400} L-40 1400 Z`} fill="#7A3418" stroke={C.ink} strokeWidth={8} />
    <path d={`M520 ${700 + drop} L1120 ${700 + drop} L1120 1400 L560 1400 Z`} fill="#B04A18" stroke={C.ink} strokeWidth={8} />
    <rect x={-40} y={686} width={560} height={16} fill="#3FBF8A" />
    <rect x={526} y={686 + drop} width={600} height={16} fill="#3FBF8A" />
    {[820, 960, 1100].map((y) => (
      <line key={y} x1={0} y1={y} x2={500} y2={y + 20} stroke="#4A140C" strokeWidth={6} opacity={0.6} />
    ))}
    {drop > 20 ? <circle cx={540 + Math.sin(f / 3) * 6} cy={700 + drop * 0.5} r={10} fill={C.cream} opacity={0.6} /> : null}
  </g>
);
const e1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Step drop={mix(0, 220, ez(f, 4, Math.round(n * 0.6)))} f={f} />
    <Head y={190} text="THE GROUND BROKE" max={96} />
  </g>
);
const e2: Shot = ({ f, n }) => {
  const d = ez(f, 0, Math.round(n * 0.5));
  return (
    <g>
      <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
      <Step drop={220} f={f} />
      <g transform="translate(760 0)">
        <rect x={0} y={700} width={44} height={220 * d} fill={C.cream} stroke={C.ink} strokeWidth={5} />
        {Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1={0} y1={700 + i * 36.7} x2={24} y2={700 + i * 36.7} stroke={C.ink} strokeWidth={4} opacity={d} />
        ))}
      </g>
      <Plaque x={880} y={600} text="ABOUT 6 m" size={52} bg={C.ink} fg={C.amber} opacity={d} />
      <Head y={190} text="STEPS UP TO 6 m" max={100} />
    </g>
  );
};

/** f - the lake sloshed; waves over the dam a few times; the dam held. */
const Lake: React.FC<{ f: number; tilt: number; over?: number }> = ({ f, tilt, over = 0 }) => {
  const a = Math.sin(f / 9) * tilt;
  return (
    <g>
      <path d="M-40 760 Q540 1240 1000 760 L1000 1400 L-40 1400 Z" fill="#7A3418" />
      <g>
        <clipPath id="s75lake">
          <path d="M40 760 Q540 1220 940 760 L940 700 L40 700 Z" />
        </clipPath>
        <g clipPath="url(#s75lake)">
          <rect x={-200} y={820} width={1400} height={600} fill={POOL} transform={`rotate(${a} 490 840)`} />
          <rect x={-200} y={820} width={1400} height={18} fill="#9BD6E8" transform={`rotate(${a} 490 840)`} />
        </g>
      </g>
      <rect x={940} y={700} width={60} height={200} fill="#9A9A94" stroke={C.ink} strokeWidth={6} />
      {over > 0 ? <path d={`M940 ${720 - 30 * over} q 40 -40 70 10 q 20 40 40 180`} stroke="#9BD6E8" strokeWidth={26 * over} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
};
const f1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.day} x={0} y={0} w={W} h={1920} />
    <Lake f={f} tilt={7} />
    <Head y={190} text="THE LAKE SLOSHED" max={96} />
  </g>
);
const f2: Shot = ({ f }) => {
  const over = Math.max(0, Math.sin(f / 9));
  return (
    <g>
      <Sky stops={SKY.day} x={0} y={0} w={W} h={1920} />
      <Lake f={f} tilt={7} over={over} />
      <Head y={190} text="OVER THE DAM" max={110} />
      <Plaque x={540} y={350} text="THE DAM HELD" size={62} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** g - a fresh crack became a new geyser in about 2.5 years: Seismic Geyser. */
const g1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.85));
  return (
    <g>
      <Basin />
      <path d={`M380 ${GROUND_Y + 10} l60 -14 l40 22 l60 -18 l50 16 l40 -10`} stroke={C.ink} strokeWidth={12} fill="none" strokeLinejoin="round" />
      {Array.from({ length: 5 }, (_, i) => {
        const u = ((f / 40 + i / 5) % 1 + 1) % 1;
        return <circle key={i} cx={500 + Math.sin(i * 2 + f / 20) * 30} cy={GROUND_Y - u * 300 * (0.3 + k)} r={24 + u * 40} fill="#FFFFFF" opacity={(1 - u) * 0.6} />;
      })}
      <rect x={140} y={560} width={800} height={40} rx={20} fill={C.ink} />
      <rect x={140} y={560} width={800 * k} height={40} rx={20} fill={C.amber} />
      <Head y={190} text="ONE NEW CRACK" max={110} />
      <Plaque x={540} y={470} text={`${(2.5 * k).toFixed(1)} YEARS`} size={58} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const g2: Shot = ({ f, n }) => (
  <g>
    <Basin />
    <Geyser f={f} x={540} y={GROUND_Y + 30} h={600} on={ez(f, 0, Math.round(n * 0.3))} seed={9} w={70} />
    <Head y={190} text="SEISMIC GEYSER" max={100} />
    <Plaque x={540} y={350} text="IN ABOUT 2.5 YEARS" size={52} bg={C.ink} fg={C.cream} />
  </g>
);

/** h - how big was the earthquake that woke them all up? (withheld: 7.3) */
const h1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <Seismo f={0} x={110} y={520} w={860} h={360} amp={(u) => 150 * Math.pow(u, 3) + 4} />
    <Qmark f={f} x={760} y={1180} size={380} />
    <Tick x={300} y={1240} pxPerM={170} frame={f} pose="think" expression="thinking" facing={1} />
    <Head y={190} text="HOW BIG WAS IT?" max={100} />
  </g>
);

const end: Shot = ({ f }) => (
  <EndShot f={f} stops={SKY.teal} q={["HOW BIG WAS", "THE QUAKE?"]}>
    <g opacity={0.55}>
      <Geyser f={f} x={930} y={1330} h={260} on={1} seed={4} w={40} />
    </g>
  </EndShot>
);

export const ShortS75 = makeShort(timeline, [[a1, a2], [b1, b2], [c1, c2], [d1, d2], [e1, e2], [f1, f2], [g1, g2], [h1], [end]]);
