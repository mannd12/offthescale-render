import React from "react";
import { FAMILIES, Sky, Tick } from "../../lib/illustrated";
import { buildTimeline, VoLine } from "../../lib/timeline";
import { C, EndShot, Plaque, T, W, Shot, ez, makeShort, mix } from "../S41-dig-plate/vkit";
import { Ash, AshFall, Belt, EarthDisc, Head, Qmark, SKY, Satellite, Sea, Stamp, Swirl, Thermo, Volcano, fmt } from "../S74-tambora-sea/kit74";
import vo from "./vo.json";

/**
 * S77 - This volcano erupted while a typhoon was passing (episodes/S77-pinatubo-typhoon). For L07, answered at 4:12 (VEI 6).
 * Claims (sources.md, USGS FS 113-97): a coincident typhoon blew the lower ash in all directions (L07 #33); Pinatubo, Philippines,
 * 15 June 1991 (S77-A); ash cloud 35 km, tracked several times around the globe (#31, S77-B); fine ash to the Indian Ocean
 * (S77-B); nearly 20 million tons of SO2 into the stratosphere, about 0.5 °C cooler 1991-1993 (#32); summit collapsed, caldera
 * 2.5 km (S77-C, #31); second-largest eruption of the century (S77-A). Withheld: level six and the volume: a ladder and a "?".
 */
export const timeline = buildTimeline(vo as VoLine[]);

const BASE = 1120;
const GAS = "#F2D04A";

/** a - hook: erupted while a typhoon was passing; the winds blew the lower ash in every direction. */
const a1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
    <Ash x={540} y={BASE - 330} h={520} f={f} t={0.6 + 0.4 * ez(f, 0, n)} r0={60} lean={0.05} dark />
    <Swirl x={540} y={600} r={520} f={f} speed={1.6} opacity={0.45} />
    <Volcano x={540} y={BASE} w={700} h={330} glow={1} f={f} body="#3A5A3A" shade="#1D4552" rim="#4F7A80" />
    <rect x={-40} y={BASE} width={1160} height={200} fill="#1D4552" />
    <Head y={190} text="IT ERUPTED" max={120} />
    <Head y={350} text="DURING A TYPHOON" max={90} fg={C.cream} />
  </g>
);
const a2: Shot = ({ f, n }) => {
  const k = ez(f, 0, n);
  return (
    <g>
      <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
      <circle cx={540} cy={760} r={mix(120, 380, k)} fill="#8C7B6B" opacity={0.75} />
      <circle cx={540} cy={760} r={mix(70, 250, k)} fill="#5C4F46" opacity={0.8} />
      <Swirl x={540} y={760} r={460} f={f} speed={2} opacity={0.6} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const r = mix(220, 420, k);
        return <path key={i} d={`M${540 + Math.cos(a) * r} ${760 + Math.sin(a) * r} l ${Math.cos(a) * 60} ${Math.sin(a) * 60}`} stroke={C.amber} strokeWidth={16} strokeLinecap="round" />;
      })}
      <Head y={190} text="LOW ASH IN EVERY" max={110} />
      <Plaque x={540} y={350} text="DIRECTION" size={70} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** b - Pinatubo, Philippines, 15 June 1991 (date in sentence 2). */
const Peak: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Ash x={540} y={BASE - 330} h={420} f={f} r0={50} lean={-0.2} />
    <Volcano x={540} y={BASE} w={760} h={330} glow={1} f={f} body="#3A5A3A" shade="#1D4552" rim="#4F7A80" />
    <rect x={-40} y={BASE} width={1160} height={200} fill="#2A4A3A" />
  </g>
);
const b1: Shot = ({ f, n }) => (
  <g>
    <Peak f={f} />
    <Stamp x={540} y={330} text="JUNE 15, 1991" size={80} k={ez(f, 0, Math.round(n * 0.25))} />
  </g>
);
const b2: Shot = ({ f }) => (
  <g>
    <Peak f={f} />
    <Head y={190} text="PINATUBO" max={130} />
    <Plaque x={540} y={350} text="THE PHILIPPINES" size={58} bg={C.ink} fg={C.cream} />
  </g>
);

/** c - the cloud rose 35 km; satellites tracked it several times around the globe. */
const c1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  const top = mix(BASE - 330, 480, k);
  return (
    <g>
      <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
      <Ash x={600} y={BASE - 250} h={(BASE - 250 - top) + 20} f={f} t={k} r0={46} lean={0.05} />
      <Volcano x={600} y={BASE} w={560} h={250} glow={1} f={f} body="#3A5A3A" shade="#1D4552" rim="#4F7A80" />
      <line x1={170} y1={BASE} x2={170} y2={top} stroke={C.cream} strokeWidth={12} />
      <line x1={130} y1={top} x2={210} y2={top} stroke={C.cream} strokeWidth={12} />
      <Plaque x={300} y={top - 60} text={`${fmt(35 * k)} km`} size={56} bg={C.ink} fg={C.amber} />
      <Head y={190} text="35 km HIGH" max={120} />
    </g>
  );
};
const c2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <EarthDisc x={540} y={800} r={300} f={f} />
    <Belt x={540} y={800} rx={400} ry={130} f={f} color="#C9B8A2" width={22} tilt={-14} />
    <Satellite x={860} y={470} s={60} family={FAMILIES.void} f={f} rot={-20} />
    <Head y={190} text="TRACKED AROUND" max={110} />
    <Plaque x={540} y={350} text="THE GLOBE, SEVERAL TIMES" size={48} bg={C.ink} fg={C.cream} />
  </g>
);

/** d - fine ash fell as far away as the Indian Ocean. */
const d1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.ash} x={0} y={0} w={W} h={1920} />
    <AshFall f={f} x0={0} x1={1080} y0={420} y1={1000} n={70} speed={3} color="#E6D2B0" />
    <Sea f={f} y={1000} />
    <Plaque x={540} y={1090} text="INDIAN OCEAN" size={48} bg={C.ink} fg={C.amber} />
    <Head y={190} text="AS FAR AS THE" max={110} fg={C.cream} />
    <Head y={350} text="INDIAN OCEAN" max={110} />
  </g>
);

/** e - nearly 20 million tons of sulfur dioxide into the stratosphere. */
const Strat: React.FC<{ label?: number }> = ({ label = 0.8 }) => (
  <g>
    <rect x={0} y={440} width={W} height={280} fill="#4F7A80" opacity={0.35} />
    <T x={540} y={600} text="STRATOSPHERE" size={44} color={C.cream} opacity={label} />
  </g>
);
const e1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.85));
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      {/* the label fades as the blocks rise into the band, so they never sit on top of it */}
      <Strat label={0.8 * Math.max(0, 1 - 2.5 * k)} />
      {Array.from({ length: 20 }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const show = i < Math.round(20 * k);
        return show ? <rect key={i} x={250 + col * 120} y={1060 - row * 110 - (k * 300)} width={100} height={90} rx={16} fill={GAS} stroke={C.ink} strokeWidth={5} /> : null;
      })}
      <Head y={190} text={`NEARLY ${fmt(20 * k)} MILLION TONS`} max={84} />
    </g>
  );
};
const e2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
    <Strat />
    <rect x={0} y={470} width={W} height={220} fill={GAS} opacity={0.35 + 0.05 * Math.sin(f / 8)} />
    <Head y={190} text="OF SULFUR DIOXIDE" max={90} />
    <Plaque x={540} y={880} text="NEARLY 20 MILLION TONS" size={52} bg={C.ink} fg={C.amber} />
  </g>
);

/** f - the gas spread round the world; for about two years, about half a degree cooler. */
const f1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <EarthDisc x={540} y={820} r={320} f={f} />
    <circle cx={540} cy={820} r={350} fill="none" stroke={GAS} strokeWidth={40} opacity={0.6} pathLength={1} strokeDasharray={`${ez(f, 0, Math.round(n * 0.8))} 1`} transform="rotate(-90 540 820)" />
    <Head y={190} text="AROUND THE WORLD" max={96} />
  </g>
);
const f2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  return (
    <g>
      <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
      <Thermo x={300} y={1040} h={520} level={mix(0.7, 0.55, k)} />
      <rect x={470} y={700} width={500} height={30} rx={15} fill={C.ink} />
      <rect x={470} y={700} width={500 * k} height={30} rx={15} fill={C.amber} />
      <T x={480} y={800} text="1991" size={48} color={C.cream} align="start" />
      <T x={960} y={800} text="1993" size={48} color={C.cream} align="end" />
      <Plaque x={720} y={600} text="ABOUT 0.5 °C" size={60} bg={C.ink} fg={C.amber} />
      <Head y={190} text="THE PLANET COOLED" max={96} />
      <Plaque x={540} y={350} text="FOR ABOUT TWO YEARS" size={54} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** g - so much magma came out that the summit collapsed: 2.5 km across. */
const g1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  return (
    <g>
      <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
      <rect x={-40} y={BASE} width={1160} height={200} fill="#4A140C" />
      <ellipse cx={540} cy={BASE + 90} rx={mix(300, 80, k)} ry={mix(70, 20, k)} fill="#E4572E" stroke={C.ink} strokeWidth={6} />
      <Volcano x={540} y={BASE} w={860} h={520} cut={k} glow={k} f={f} body="#3A5A3A" shade="#1D4552" rim="#4F7A80" />
      <Head y={190} text="THE SUMMIT" max={120} />
      <Plaque x={540} y={350} text="COLLAPSED" size={70} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const g2: Shot = ({ f, n }) => {
  const d = ez(f, 0, Math.round(n * 0.5));
  const topY = BASE - 520 * (1 - 0.32);
  return (
    <g>
      <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
      <rect x={-40} y={BASE} width={1160} height={200} fill="#4A140C" />
      <Volcano x={540} y={BASE} w={860} h={520} cut={1} glow={0.6} f={f} body="#3A5A3A" shade="#1D4552" rim="#4F7A80" />
      <line x1={540 - 215 * d} y1={topY - 40} x2={540 + 215 * d} y2={topY - 40} stroke={C.amber} strokeWidth={12} strokeLinecap="round" />
      <Head y={190} text="2.5 km ACROSS" max={110} />
    </g>
  );
};

/** h - only the second-largest of its century: where on the official scale? (withheld: level six) */
const Podium: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={190} y={860} width={280} height={300} rx={14} fill={C.amber} stroke={C.ink} strokeWidth={8} />
    <T x={330} y={1060} text="2" size={150} color={C.ink} halo={C.amber} />
    <rect x={470} y={700} width={280} height={460} rx={14} fill="#1D4552" stroke={C.ink} strokeWidth={8} />
    <Qmark f={f} x={610} y={1020} size={260} />
    <Tick x={880} y={1160} pxPerM={160} frame={f} pose="shrug" expression="surprised" facing={-1} />
  </g>
);
const h1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <Podium f={f} />
    <Head y={190} text="ONLY SECOND" max={120} />
    <Plaque x={540} y={350} text="OF ITS CENTURY" size={62} bg={C.ink} fg={C.cream} />
  </g>
);
const h2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <rect x={250} y={470} width={24} height={720} rx={12} fill={C.cream} />
    <rect x={560} y={470} width={24} height={720} rx={12} fill={C.cream} />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={i} x={262} y={1150 - i * 80} width={310} height={18} rx={9} fill={C.cream} opacity={0.85} />
    ))}
    <Qmark f={f} x={820} y={1000} size={440} />
    <Head y={190} text="WHERE DOES IT SIT?" max={96} />
    <Plaque x={540} y={350} text="ON THE OFFICIAL SCALE" size={48} bg={C.ink} fg={C.cream} />
  </g>
);

const end: Shot = ({ f }) => (
  <EndShot f={f} stops={SKY.storm} q={["WHERE DOES", "IT SIT?"]}>
    <Swirl x={930} y={1320} r={150} f={f} opacity={0.5} />
  </EndShot>
);

export const ShortS77 = makeShort(timeline, [[a1, a2], [b1, b2], [c1, c2], [d1], [e1, e2], [f1, f2], [g1, g2], [h1, h2], [end]]);
