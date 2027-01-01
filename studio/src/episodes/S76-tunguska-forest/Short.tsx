import React from "react";
import { Bloom, Sky, Tick, rnd } from "../../lib/illustrated";
import { buildTimeline, VoLine } from "../../lib/timeline";
import { C, EndShot, Plaque, W, Shot, ez, makeShort, mix } from "../S41-dig-plate/vkit";
import { Magnifier } from "../L19-into-jupiter/icons19";
import { Fireball, Ground, Head, Pine, Qmark, SKY, Seismo, Stamp, fmt } from "../S74-tambora-sea/kit74";
import vo from "./vo.json";

/**
 * S76 - An explosion in the sky knocked over millions of trees (episodes/S76-tunguska-forest). For L09, answered at 2:38.
 * Claims (sources.md, one NASA page): an aerial explosion, millions of trees knocked over (L09 #22, S76-A); 30 June 1908,
 * Tunguska (#21); the 1921 expedition could not reach it, 1927 did, 19 years on (S76-B, #23); trees near the centre stood,
 * branches broken, bark stripped (S76-C); a butterfly-shaped 830 sq mi (#22); maybe about 6 miles up, most likely vaporised
 * (#21); seismic instruments hundreds of miles away (S76-A); remnants not conclusively tied to the blast (S76-A).
 * Withheld: the size (40 m; 50-80 m): an empty bar and a "?".
 */
export const timeline = buildTimeline(vo as VoLine[]);

const GY = 1120;
const TAIGA = "#2A4A3A";
/** the forest row: x positions, centre trees stand (bare), the rest fall away from x = 540 */
const ROW = Array.from({ length: 13 }, (_, i) => 30 + i * 85);

const Forest: React.FC<{ fall: number; bare?: number }> = ({ fall, bare = 0 }) => (
  <g>
    {ROW.map((x, i) => {
      const centre = Math.abs(x - 540) < 100;
      const dir = x < 540 ? -1 : 1;
      return <Pine key={i} x={x} y={GY} h={260 + rnd(i * 3) * 80} fall={centre ? 0 : fall} dir={dir} bare={centre ? bare > 0.5 : fall > 0.5} />;
    })}
  </g>
);

/** a - hook: an explosion in the sky knocked over millions of trees. */
const a1: Shot = ({ f, n }) => {
  const k = ez(f, 4, Math.round(n * 0.5));
  return (
    <g>
      <Sky stops={SKY.taiga} x={0} y={0} w={W} h={1920} />
      <Bloom x={540} y={520} r={80 + 380 * k} color="#FFF4DE" strength={0.9 * k} />
      <Ground y={GY} color={TAIGA} edge="#3FBF8A" />
      <Forest fall={0} />
      <Head y={190} text="AN EXPLOSION" max={120} />
      <Head y={350} text="IN THE SKY" max={96} fg={C.cream} />
    </g>
  );
};
const a2: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.ember} x={0} y={0} w={W} h={1920} />
    <Bloom x={540} y={520} r={420} color="#FFC83D" strength={0.6 * (1 - ez(f, 0, n))} />
    <Ground y={GY} color={TAIGA} edge="#3FBF8A" />
    <Forest fall={ez(f, 0, Math.round(n * 0.45))} bare={1} />
    <Head y={190} text="FLATTENED" max={120} />
    <Plaque x={540} y={350} text="MILLIONS OF TREES" size={58} bg={C.ink} fg={C.cream} />
  </g>
);

/** b - 30 June 1908, a place called Tunguska (date in sentence 2). */
const Taiga: React.FC = () => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <Ground y={GY} color="#0E2A36" edge="#153D4A" />
    {Array.from({ length: 16 }, (_, i) => (
      <Pine key={i} x={20 + i * 70} y={GY + (i % 3) * 12} h={150 + rnd(i * 5) * 90} lit="#1E6678" dark="#0F3B4F" />
    ))}
  </g>
);
const b1: Shot = ({ f, n }) => (
  <g>
    <Taiga />
    <Stamp x={540} y={420} text="JUNE 30, 1908" size={80} k={ez(f, 0, Math.round(n * 0.25))} />
  </g>
);
const b2: Shot = () => (
  <g>
    <Taiga />
    <Head y={190} text="TUNGUSKA" max={130} />
    <Plaque x={540} y={350} text="SIBERIA" size={60} bg={C.ink} fg={C.cream} />
  </g>
);

/** c - 1921 couldn't reach it; 1927 did, 19 years later. */
const Trail: React.FC<{ to: number; draw: number; color: string }> = ({ to, draw, color }) => (
  <path d={`M90 1060 C300 980 420 860 ${to} 700`} stroke={color} strokeWidth={14} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${draw} 1`} />
);
const Wall: React.FC = () => (
  <g>
    {Array.from({ length: 6 }, (_, i) => (
      <Pine key={i} x={560 + (i % 3) * 60} y={820 + Math.floor(i / 3) * 110} h={200} lit="#1E6678" dark="#0F3B4F" />
    ))}
  </g>
);
const c1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.6));
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <Trail to={520} draw={k} color={C.cream} />
      <Wall />
      {k > 0.95 ? (
        <g stroke={C.verm} strokeWidth={22} strokeLinecap="round">
          <line x1={470} y1={650} x2={570} y2={750} />
          <line x1={570} y1={650} x2={470} y2={750} />
        </g>
      ) : null}
      <Head y={190} text="1921" max={130} />
      <Plaque x={540} y={350} text="COULDN'T REACH IT" size={58} bg={C.ink} fg={C.cream} />
    </g>
  );
};
const c2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.6));
  return (
    <g>
      <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
      <path d="M90 1060 C300 980 600 860 960 640" stroke={C.amber} strokeWidth={14} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${k} 1`} />
      <circle cx={960} cy={640} r={26} fill={C.amber} opacity={k > 0.95 ? 1 : 0} />
      <Head y={190} text="1927" max={130} />
      <Plaque x={540} y={350} text={`${Math.round(19 * k)} YEARS LATER`} size={62} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** d - near the centre, trees still standing, branches broken, bark stripped. */
const d1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Ground y={GY} color={TAIGA} edge="#3FBF8A" />
    {[300, 460, 620, 780].map((x, i) => (
      <Pine key={x} x={x} y={GY} h={560 + (i % 2) * 80} bare />
    ))}
    <Head y={190} text="THE CENTRE STOOD" max={96} />
  </g>
);
const d2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Ground y={GY} color={TAIGA} edge="#3FBF8A" />
    <Forest fall={1} bare={1} />
    <Head y={190} text="BARK STRIPPED" max={110} />
    <Plaque x={540} y={350} text="BRANCHES BROKEN" size={60} bg={C.ink} fg={C.cream} />
  </g>
);

/** e - from above: fallen trunks filling a butterfly-shaped patch of 830 square miles. */
const WING = "M540 760 C420 560 140 520 130 720 C120 900 300 1000 540 860 C780 1000 960 900 950 720 C940 520 660 560 540 760 Z";
const Butterfly: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <clipPath id="s76wing">
      <path d={WING} />
    </clipPath>
    <path d={WING} fill="#3A5A3A" stroke={C.cream} strokeWidth={6} strokeDasharray="18 12" opacity={0.9} />
    <g clipPath="url(#s76wing)">
      {Array.from({ length: 110 }, (_, i) => {
        const a = rnd(i * 7) * Math.PI * 2;
        const r = 40 + rnd(i * 11) * 460;
        if (r / 500 > k) return null;
        const x = 540 + Math.cos(a) * r;
        const y = 760 + Math.sin(a) * r * 0.62;
        return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * 46} y2={y + Math.sin(a) * 46 * 0.62} stroke="#7A3418" strokeWidth={9} strokeLinecap="round" />;
      })}
    </g>
    <circle cx={540} cy={760} r={14} fill={C.amber} />
  </g>
);
const e1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.9));
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      <Butterfly k={k} />
      <Head y={190} text="BUTTERFLY-SHAPED" max={96} />
    </g>
  );
};
const e2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.7));
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      <Butterfly k={1} />
      <Head y={190} text={`${fmt(830 * k)} SQUARE MILES`} max={90} />
      <Plaque x={540} y={350} text="OF FALLEN TREES" size={60} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** f - it may have exploded about six miles up, and most likely vaporised. */
const f1: Shot = ({ f, n }) => {
  const k = ez(f, 0, n);
  return (
    <g>
      <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
      <Ground y={GY} color="#0E2A36" edge="#153D4A" />
      <Fireball x={mix(1000, 560, k)} y={mix(160, 560, k)} r={34} angle={-42} len={600} f={f} />
      <Head y={190} text="IT CAME IN" max={120} />
    </g>
  );
};
const f2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.4));
  return (
    <g>
      <Sky stops={SKY.ember} x={0} y={0} w={W} h={1920} />
      <Bloom x={560} y={560} r={120 + 300 * k} color="#FFF4DE" strength={1 - 0.6 * k} />
      <Ground y={GY} color={TAIGA} edge="#3FBF8A" />
      <Forest fall={1} bare={1} />
      <line x1={120} y1={GY} x2={120} y2={560} stroke={C.cream} strokeWidth={10} />
      <line x1={90} y1={560} x2={150} y2={560} stroke={C.cream} strokeWidth={10} />
      <Plaque x={310} y={620} text="ABOUT 6 MILES UP" size={40} bg={C.ink} fg={C.amber} />
      <Head y={190} text="MOST LIKELY" max={120} />
      <Plaque x={540} y={350} text="VAPORISED" size={70} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** g - seismic instruments hundreds of miles away recorded the shock. */
const g1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <Seismo f={f} x={110} y={560} w={860} h={320} amp={(u) => (u > 0.55 ? 110 * ez(f, Math.round(n * 0.3), Math.round(n * 0.5)) * Math.sin((u - 0.55) * 7) : 3)} />
    <g stroke={C.cream} strokeWidth={10} strokeLinecap="round">
      <line x1={140} y1={1000} x2={940} y2={1000} strokeDasharray="30 20" />
      <path d="M900 970 L940 1000 L900 1030" fill="none" />
    </g>
    <Head y={190} text="HUNDREDS OF MILES" max={96} />
    <Plaque x={540} y={350} text="INSTRUMENTS RECORDED IT" size={54} bg={C.ink} fg={C.cream} />
  </g>
);

/** h - if no piece of it has ever been proven to come from the blast, how big was it? (withheld: the size) */
const h1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Ground y={GY} color={TAIGA} edge="#3FBF8A" />
    <Pine x={760} y={GY} h={260} fall={1} dir={1} bare />
    <Magnifier x={640 + Math.sin(f / 9) * 30} y={1060} size={220} rotate={-20} />
    <Tick x={300} y={GY} pxPerM={170} frame={f} pose="think" expression="thinking" facing={1} />
    <rect x={160} y={520} width={760} height={90} rx={45} fill="none" stroke={C.cream} strokeWidth={10} strokeDasharray="30 18" />
    <Qmark f={f} x={540} y={800} size={300} />
    <Head y={190} text="HOW BIG WAS IT?" max={100} />
    <Plaque x={540} y={350} text="NO PIECE PROVEN" size={52} bg={C.ink} fg={C.cream} />
  </g>
);

const end: Shot = ({ f }) => (
  <EndShot f={f} stops={SKY.taiga} q={["HOW BIG WAS", "TUNGUSKA?"]}>
    <g opacity={0.5}>
      <Pine x={930} y={1330} h={200} fall={1} dir={1} bare />
    </g>
  </EndShot>
);

export const ShortS76 = makeShort(timeline, [[a1, a2], [b1, b2], [c1, c2], [d1, d2], [e1, e2], [f1, f2], [g1], [h1], [end]]);
