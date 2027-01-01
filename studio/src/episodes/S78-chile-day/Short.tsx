import React from "react";
import { Sky, Tick } from "../../lib/illustrated";
import { buildTimeline, VoLine } from "../../lib/timeline";
import { C, EndShot, Plaque, T, W, Shot, ez, makeShort, mix } from "../S41-dig-plate/vkit";
import { EarthDisc, Head, Qmark, SKY, Seismo, Stamp } from "../S74-tambora-sea/kit74";
import vo from "./vo.json";

/**
 * S78 - NASA calculated this earthquake should have made every day shorter (episodes/S78-chile-day). For L06, answered at 5:33.
 * Claims (sources.md, S78-A = NASA/JPL release, 2 March 2010; S78-B = JPL 2011, same numbers): the quake should have shortened each day by about 1.26
 * microseconds; Chile, 27 Feb 2010; figure axis about 8 cm; Sumatra 2004, much bigger, 6.8 microseconds but about 7 cm;
 * mid-latitudes and a slightly steeper fault; preliminary, likely to change. Withheld: 8.8 and the ranking: a ladder, "?".
 */
export const timeline = buildTimeline(vo as VoLine[]);

/** A 24-hour day dial; the hand sweeps to `sweep` (0..1 of a turn). */
const DayDial: React.FC<{ x: number; y: number; r: number; sweep: number; gap?: number }> = ({ x, y, r, sweep, gap = 0 }) => {
  const a = -Math.PI / 2 + sweep * Math.PI * 2;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFF4DE" stroke={C.ink} strokeWidth={10} />
      {Array.from({ length: 24 }, (_, i) => {
        const b = (i / 24) * Math.PI * 2 - Math.PI / 2;
        const l = i % 6 === 0 ? 0.16 : 0.08;
        return <line key={i} x1={x + Math.cos(b) * r * 0.9} y1={y + Math.sin(b) * r * 0.9} x2={x + Math.cos(b) * r * (0.9 - l)} y2={y + Math.sin(b) * r * (0.9 - l)} stroke={C.ink} strokeWidth={i % 6 === 0 ? 8 : 4} />;
      })}
      {gap > 0 ? <path d={`M${x} ${y} L${x + Math.cos(-Math.PI / 2 - 0.12) * r * 0.86} ${y + Math.sin(-Math.PI / 2 - 0.12) * r * 0.86} A${r * 0.86} ${r * 0.86} 0 0 1 ${x} ${y - r * 0.86} Z`} fill={C.verm} opacity={0.75 * gap} /> : null}
      <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.78} y2={y + Math.sin(a) * r * 0.78} stroke={C.verm} strokeWidth={14} strokeLinecap="round" />
      <circle cx={x} cy={y} r={18} fill={C.ink} />
    </g>
  );
};

/** a - hook: NASA calculated this earthquake should have made every day a little shorter. */
const a1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <EarthDisc x={330} y={820} r={230} f={f} spin={6} />
    <DayDial x={800} y={820} r={200} sweep={ez(f, 0, n) * 0.97} />
    <Head y={190} text="EVERY DAY" max={130} />
    <Head y={350} text="A LITTLE SHORTER" max={96} fg={C.cream} />
  </g>
);
const a2: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <DayDial x={540} y={800} r={340} sweep={0.98} gap={ez(f, 0, Math.round(n * 0.5))} />
    <Head y={190} text="A LITTLE SHORTER" max={96} />
    <Plaque x={540} y={1130} text="BY NASA'S CALCULATION" size={46} bg={C.ink} fg={C.cream} />
  </g>
);

/** b - Chile, 27 February 2010 (date in sentence 2). */
const b1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
    <Seismo f={f} x={110} y={600} w={860} h={360} amp={(u) => 150 * Math.pow(u, 2.5) * ez(f, 0, Math.round(n * 0.4)) + 4} />
    <Stamp x={540} y={330} text="FEB 27, 2010" size={84} k={ez(f, 0, Math.round(n * 0.25))} />
  </g>
);
const b2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
    <Seismo f={f} x={110} y={600} w={860} h={360} amp={(u) => 150 * Math.pow(u, 2.5) + 4} />
    <Head y={190} text="CHILE" max={140} />
    <Plaque x={540} y={350} text="FEBRUARY 27, 2010" size={58} bg={C.ink} fg={C.cream} />
  </g>
);

/** c - each day lost about 1.26 millionths of a second. */
const c1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      <rect x={90} y={700} width={900} height={120} rx={24} fill="#FFF4DE" stroke={C.ink} strokeWidth={8} />
      <T x={540} y={660} text="ONE SECOND" size={56} color={C.cream} />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={90 + i * 90} y1={700} x2={90 + i * 90} y2={i % 5 === 0 ? 800 : 750} stroke={C.ink} strokeWidth={5} />
      ))}
      <rect x={mix(90, 960, k)} y={690} width={mix(900, 8, k)} height={140} fill={C.verm} opacity={0.35 + 0.5 * k} />
      <Head y={190} text="1.26 MILLIONTHS" max={100} />
      <Plaque x={540} y={350} text="OF A SECOND" size={64} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const c2: Shot = () => (
  <g>
    <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
    <Plaque x={540} y={760} text="0.00000126 s" size={110} bg={C.ink} fg={C.amber} />
    <T x={540} y={960} text="LOST FROM EACH DAY" size={56} color={C.cream} />
    <Head y={190} text="BY THAT CALCULATION" max={90} fg={C.cream} />
  </g>
);

/** d - the axis Earth's mass balances around moved about 8 cm. */
const d1: Shot = ({ f, n }) => {
  const k = ez(f, 4, Math.round(n * 0.7));
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <EarthDisc x={540} y={820} r={300} f={f} />
      <line x1={540} y1={440} x2={540} y2={1200} stroke={C.cream} strokeWidth={8} strokeDasharray="26 16" opacity={1 - k * 0.6} />
      <line x1={540 + 40 * k} y1={440} x2={540 + 40 * k} y2={1200} stroke={C.amber} strokeWidth={12} strokeDasharray="26 16" />
      <Head y={190} text="THE AXIS MOVED" max={110} />
      <Plaque x={540} y={350} text="THE ONE ITS MASS BALANCES ON" size={42} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const d2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.6));
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <rect x={90} y={700} width={900} height={160} rx={20} fill="#FFCF73" stroke={C.ink} strokeWidth={8} />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1={120 + i * 84} y1={700} x2={120 + i * 84} y2={760} stroke={C.ink} strokeWidth={6} />
          <T x={120 + i * 84} y={830} text={String(i)} size={40} color={C.ink} halo="#FFCF73" />
        </g>
      ))}
      <rect x={120} y={660} width={8 * 84 * k} height={24} rx={12} fill={C.verm} />
      <Head y={190} text="ABOUT 8 cm" max={130} />
      <Plaque x={540} y={350} text="CENTIMETRES" size={54} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** e - Sumatra 2004, much bigger: shortened the day more, moved the axis less (about 7 cm). */
const e1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
    <T x={110} y={500} text="SUMATRA 2004" size={50} color={C.cream} align="start" />
    <Seismo f={f} x={110} y={530} w={860} h={250} amp={(u) => 110 * Math.pow(u, 1.5) + 4} />
    <T x={110} y={880} text="CHILE 2010" size={50} color={C.cream} align="start" />
    <Seismo f={f} x={110} y={910} w={860} h={250} amp={(u) => 60 * Math.pow(u, 1.5) + 4} />
    <Head y={190} text="SUMATRA 2004" max={110} />
    <Plaque x={540} y={350} text="MUCH BIGGER" size={62} bg={C.ink} fg={C.cream} />
  </g>
);
const Pair: React.FC<{ y: number; label: string; a: number; b: number; ta: string; tb: string; k: number; ls?: number }> = ({ y, label, a, b, ta, tb, k, ls = 52 }) => (
  <g>
    <T x={90} y={y - 30} text={label} size={ls} color={C.cream} align="start" />
    <rect x={90} y={y} width={880 * a * k} height={70} rx={20} fill="#9BD6E8" />
    <T x={110} y={y + 52} text={`SUMATRA ${ta}`} size={40} color={C.ink} halo="#9BD6E8" align="start" opacity={k} />
    <rect x={90} y={y + 90} width={880 * b * k} height={70} rx={20} fill={C.amber} />
    {b < 0.45 ? (
      // a short bar cannot hold its label: put it just past the bar end, in cream
      <T x={90 + 880 * b * k + 24} y={y + 142} text={`CHILE ${tb}`} size={40} color={C.cream} align="start" opacity={k} />
    ) : (
      <T x={110} y={y + 142} text={`CHILE ${tb}`} size={40} color={C.ink} halo={C.amber} align="start" opacity={k} />
    )}
  </g>
);
const e2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.5));
  return (
    <g>
      <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
      <Pair y={560} label="DAY SHORTER, MILLIONTHS OF A SECOND" ls={36} a={1} b={1.26 / 6.8} ta="6.8" tb="1.26" k={k} />
      <Pair y={880} label="AXIS MOVED" a={7 / 8} b={1} ta="ABOUT 7 cm" tb="ABOUT 8 cm" k={k} />
      <Head y={190} text="BIGGER QUAKE" max={110} />
      <Plaque x={540} y={350} text="SMALLER SHIFT" size={66} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** f - Chile is farther from the equator, and its fault dips a little more steeply. */
const Pin: React.FC<{ x: number; y: number; label: string; color: string; lx: number }> = ({ x, y, label, color, lx }) => (
  <g>
    <circle cx={x} cy={y} r={24} fill={color} stroke={C.ink} strokeWidth={6} />
    <Plaque x={lx} y={y} text={label} size={40} bg={C.ink} fg={color} />
  </g>
);
const f1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.5));
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <circle cx={540} cy={820} r={330} fill="#11707A" stroke={C.cream} strokeWidth={6} />
      <line x1={210} y1={820} x2={870} y2={820} stroke={C.cream} strokeWidth={8} strokeDasharray="22 14" />
      <T x={540} y={800} text="EQUATOR" size={38} color={C.cream} />
      <Pin x={660} y={850} label="SUMATRA" color="#9BD6E8" lx={870} />
      <g opacity={k}>
        <Pin x={420} y={1030} label="CHILE" color={C.amber} lx={240} />
      </g>
      <Head y={190} text="FARTHER FROM" max={110} />
      <Plaque x={540} y={350} text="THE EQUATOR" size={66} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const Fault: React.FC<{ x: number; dip: number; label: string; color: string; f: number }> = ({ x, dip, label, color, f }) => {
  const r = (dip * Math.PI) / 180;
  const L = 420;
  const bob = Math.sin(f / 6) * 14;
  return (
    <g>
      <rect x={x - 200} y={620} width={400} height={480} rx={20} fill="#7A3418" stroke={C.ink} strokeWidth={6} />
      <line x1={x - 120} y1={640} x2={x - 120 + Math.cos(r) * L} y2={640 + Math.sin(r) * L} stroke={color} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${x + 120} ${760 + bob} v -90 m -30 30 l 30 -30 l 30 30 M${x + 120} ${900 - bob} v 90 m -30 -30 l 30 30 l 30 -30`} stroke={C.cream} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <T x={x} y={1170} text={label} size={46} color={color} />
    </g>
  );
};
const f2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Fault x={290} dip={28} label="SUMATRA" color="#9BD6E8" f={0} />
    <Fault x={790} dip={38} label="CHILE" color={C.amber} f={f} />
    <Head y={190} text="A STEEPER FAULT" max={100} />
    <Plaque x={540} y={350} text="MOVES MASS UP AND DOWN BETTER" size={44} bg={C.ink} fg={C.cream} />
  </g>
);

/** g - early model predictions, expected to change (the honesty beat). */
const g1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
    <g transform={`rotate(${-3 + Math.sin(f / 20)} 540 820)`}>
      <rect x={250} y={520} width={580} height={620} rx={30} fill="#FFF4DE" stroke={C.ink} strokeWidth={8} />
      <rect x={440} y={490} width={200} height={60} rx={16} fill={C.ink} />
      <T x={540} y={640} text="MODEL" size={64} color={C.ink} halo="#FFF4DE" />
      {["CHILE: 1.26", "CHILE: 8 cm", "SUMATRA: 6.8", "SUMATRA: 7 cm"].map((t, i) => (
        <T key={t} x={540} y={760 + i * 90} text={t} size={46} color={C.deep} halo="#FFF4DE" />
      ))}
    </g>
    <g transform="translate(540 1110) rotate(-8)">
      <rect x={-230} y={-44} width={460} height={88} rx={44} fill={C.verm} />
      <T x={0} y={18} text="PRELIMINARY" size={50} color={C.cream} halo={C.verm} />
    </g>
    <Head y={190} text="EARLY PREDICTIONS" max={96} />
    <Plaque x={540} y={350} text="EXPECTED TO CHANGE" size={56} bg={C.ink} fg={C.cream} />
  </g>
);

/** h - how big was Chile's earthquake, and how does it rank? (withheld: 8.8, tied sixth) */
const h1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <rect x={250} y={470} width={24} height={720} rx={12} fill={C.cream} />
    <rect x={560} y={470} width={24} height={720} rx={12} fill={C.cream} />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={i} x={262} y={1150 - i * 80} width={310} height={18} rx={9} fill={C.cream} opacity={0.85} />
    ))}
    <Qmark f={f} x={820} y={900} size={380} />
    <Tick x={150} y={1200} pxPerM={150} frame={f} pose="think" expression="thinking" facing={1} />
    <Head y={190} text="HOW BIG WAS IT?" max={100} />
    <Plaque x={540} y={350} text="AND HOW DOES IT RANK?" size={52} bg={C.ink} fg={C.cream} />
  </g>
);

const end: Shot = ({ f }) => (
  <EndShot f={f} stops={SKY.night} q={["HOW BIG WAS", "CHILE'S QUAKE?"]} size={70}>
    <g opacity={0.5}>
      <EarthDisc x={940} y={1340} r={110} f={f} />
    </g>
  </EndShot>
);

export const ShortS78 = makeShort(timeline, [[a1, a2], [b1, b2], [c1, c2], [d1, d2], [e1, e2], [f1, f2], [g1], [h1], [end]]);
