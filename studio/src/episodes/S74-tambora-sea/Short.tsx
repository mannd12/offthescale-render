import React from "react";
import { Sky, Tick } from "../../lib/illustrated";
import { buildTimeline, VoLine } from "../../lib/timeline";
import { C, EndShot, Glow, Plaque, T, W, Shot, ez, makeShort, mix } from "../S41-dig-plate/vkit";
import { Magnifier, SunIcon } from "../L19-into-jupiter/icons19";
import { Ash, AshFall, Head, Qmark, SKY, Sea, Stamp, Thermo, Volcano, fmt } from "./kit74";
import vo from "./vo.json";

/**
 * S74 - The eruption that almost vanished from the rock record (episodes/S74-tambora-sea). For L07, answered at 5:14 (VEI 7).
 * Claims (sources.md): one of the largest in 10,000 years and most ash fell far away, over sea and islands (S74-A); Tambora, Indonesia,
 * April 1815 (#39, #40); peak lost, caldera 6 km wide and over 1 km deep (#40); sunlight dimmed, 1816 the year without a
 * summer (#41); ash over more than 500,000 km² of the Java Sea and islands (S74-A); known only from 1815 reports, can almost
 * vanish from the rock record (S74-B, #43). Withheld: level seven, 150+ km³, "largest": a blank ladder and a "?".
 */
export const timeline = buildTimeline(vo as VoLine[]);

const SEA_Y = 1080;

/** Small islands on the sea line (no real coastline). */
const Islands: React.FC<{ y: number; xs: number[] }> = ({ y, xs }) => (
  <g>
    {xs.map((x, i) => (
      <path key={i} d={`M${x - 70 - i * 6} ${y + 6} Q${x} ${y - 46 - (i % 2) * 20} ${x + 70 + i * 6} ${y + 6} Z`} fill="#3FBF8A" stroke={C.ink} strokeWidth={6} />
    ))}
  </g>
);

/** a - hook: one of the biggest in 10,000 years, most of its ash fell far away, over the sea and its islands. First frame shows the claim in words. */
const a1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.ember} x={0} y={0} w={W} h={1920} />
    <Ash x={420} y={760} h={560} f={f} t={0.55 + 0.45 * ez(f, 0, n)} r0={60} lean={0.5} />
    <Volcano x={420} y={SEA_Y} w={620} h={330} glow={1} f={f} />
    <Sea f={f} y={SEA_Y} />
    <Head y={190} text="MOST OF ITS ASH" max={96} />
    <Head y={340} text="FELL FAR AWAY" max={84} fg={C.cream} />
  </g>
);
const a2: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.ash} x={0} y={0} w={W} h={1920} />
    <Ash x={200} y={880} h={420} f={f} r0={70} lean={2.2} seed={4} />
    <AshFall f={f} x0={300} x1={1080} y0={520} y1={SEA_Y} n={70} speed={5} />
    <Volcano x={150} y={SEA_Y} w={440} h={240} glow={0.6} f={f} cut={0.2} />
    <Sea f={f} y={SEA_Y} />
    {Array.from({ length: 6 }, (_, i) => {
      const x = 420 + i * 110;
      const u = ((f / Math.max(1, n)) * 2 + i * 0.17) % 1;
      return <ellipse key={i} cx={x} cy={SEA_Y + 20} rx={30 + 60 * u} ry={8 + 14 * u} fill="none" stroke="#E6F8FF" strokeWidth={5} opacity={1 - u} />;
    })}
    <Head y={190} text="OVER SEA AND ISLANDS" max={110} />
  </g>
);

/** b - Tambora, Indonesia, April 1815 (date in sentence 2). */
const b1: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Sea f={f} y={1000} />
    <path d="M120 1010 Q300 900 470 860 Q540 845 610 860 Q780 900 960 1010 Z" fill="#3FBF8A" stroke={C.ink} strokeWidth={7} />
    <Volcano x={540} y={900} w={420} h={330} f={f} />
    <Stamp x={540} y={330} text="APRIL 1815" size={90} k={ez(f, 0, Math.round(n * 0.25))} />
  </g>
);
const b2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <Sea f={f} y={1000} />
    <path d="M120 1010 Q300 900 470 860 Q540 845 610 860 Q780 900 960 1010 Z" fill="#3FBF8A" stroke={C.ink} strokeWidth={7} />
    <Volcano x={540} y={900} w={420} h={330} f={f} glow={0.5} />
    <Head y={190} text="TAMBORA" max={130} />
    <Plaque x={540} y={350} text="INDONESIA" size={56} bg={C.ink} fg={C.cream} />
  </g>
);

/** c - it lost its peak: a caldera 6 km wide, over 1 km deep. */
const c1: Shot = ({ f, n }) => {
  const k = ez(f, 2, Math.round(n * 0.75));
  return (
    <g>
      <Sky stops={SKY.ember} x={0} y={0} w={W} h={1920} />
      <Volcano x={540} y={1060} w={900} h={600} cut={k} glow={k} f={f} />
      <Ash x={540} y={1060 - 600 * (1 - 0.32 * k)} h={420} f={f} t={k} r0={50} lean={0.3} opacity={0.8} />
      <Head y={190} text="IT LOST ITS PEAK" max={96} />
    </g>
  );
};
const c2: Shot = ({ f, n }) => {
  const d = ez(f, 0, Math.round(n * 0.5));
  const topY = 1060 - 600 * (1 - 0.32);
  return (
    <g>
      <Sky stops={SKY.ember} x={0} y={0} w={W} h={1920} />
      <Volcano x={540} y={1060} w={900} h={600} cut={1} glow={1} f={f} />
      <g stroke={C.amber} strokeWidth={12} strokeLinecap="round">
        <line x1={540 - 225 * d} y1={topY - 40} x2={540 + 225 * d} y2={topY - 40} />
        <line x1={540} y1={topY - 10} x2={540} y2={topY - 10 + 150 * d} />
      </g>
      <Head y={190} text="6 km WIDE" max={120} />
      <Plaque x={540} y={350} text="OVER 1 km DEEP" size={62} bg={C.ink} fg={C.cream} opacity={d} />
    </g>
  );
};

/** d - the sunlight dimmed; 1816, the year without a summer. */
const d1: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.8));
  return (
    <g>
      <Sky stops={SKY.day} x={0} y={0} w={W} h={1920} />
      <SunIcon x={540} y={700} size={mix(300, 240, k)} f={f} />
      <rect x={0} y={0} width={W} height={1920} fill="#5C4F46" opacity={0.75 * k} />
      <AshFall f={f} n={80} y0={300} y1={1200} speed={2} color="#C9B8A2" />
      <Head y={190} text="DIMMED SUNLIGHT" max={100} />
    </g>
  );
};
const d2: Shot = ({ f, n }) => (
  <g>
    <Sky stops={SKY.storm} x={0} y={0} w={W} h={1920} />
    <rect x={200} y={480} width={440} height={520} rx={36} fill="#FFF4DE" stroke={C.ink} strokeWidth={8} />
    <rect x={200} y={480} width={440} height={130} rx={36} fill={C.verm} />
    <T x={420} y={575} text="1816" size={90} color={C.cream} halo={C.verm} />
    <T x={420} y={760} text="NO" size={120} color={C.ink} halo="#FFF4DE" />
    <T x={420} y={900} text="SUMMER" size={96} color={C.ink} halo="#FFF4DE" />
    <Thermo x={830} y={960} h={440} level={mix(0.75, 0.3, ez(f, 0, Math.round(n * 0.8)))} />
    <Head y={190} text="THE YEAR WITHOUT" max={96} fg={C.cream} />
    <Head y={340} text="A SUMMER" max={96} />
  </g>
);

/** e - most of it came down over the Java Sea and islands: more than 500,000 km². */
const e1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.ash} x={0} y={0} w={W} h={1920} />
    <Ash x={120} y={860} h={360} f={f} r0={80} lean={2.6} seed={6} dark />
    <AshFall f={f} x0={0} x1={1080} y0={540} y1={1050} n={90} speed={4} />
    <Sea f={f} y={1050} />
    <Islands y={1050} xs={[300, 620, 900]} />
    <Head y={190} text="THE JAVA SEA" max={110} />
    <Plaque x={540} y={350} text="AND NEARBY ISLANDS" size={52} bg={C.ink} fg={C.cream} />
  </g>
);
const e2: Shot = ({ f, n }) => {
  const k = ez(f, 0, Math.round(n * 0.7));
  return (
    <g>
      <Sky stops={SKY.ash} x={0} y={0} w={W} h={1920} />
      <rect x={90} y={560} width={900} height={440} rx={30} fill="#11707A" stroke={C.ink} strokeWidth={8} />
      <rect x={90} y={560} width={900 * k} height={440} rx={30} fill="#8C7B6B" opacity={0.85} />
      <AshFall f={f} x0={90} x1={90 + 900 * k} y0={560} y1={1000} n={50} speed={3} color="#E6D2B0" />
      <Head y={190} text={`OVER ${fmt(500000 * k)} km²`} max={88} />
      <Plaque x={540} y={350} text="COVERED IN ASH" size={56} bg={C.ink} fg={C.cream} />
    </g>
  );
};

/** f - known only from 1815 reports; it can almost vanish from the rock record. */
const f1: Shot = ({ f, n }) => {
  const k = ez(f, 0, n);
  return (
    <g>
      <Sky stops={SKY.teal} x={0} y={0} w={W} h={1920} />
      <Sea f={f} y={420} color="#0A3C4C" top="#1FA69A" />
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={90 + ((i * 137) % 900)} cy={460 + ((i * 53) % 200) + k * 500} r={7} fill="#C9B8A2" opacity={(1 - k) * 0.9} />
      ))}
      <g transform={`rotate(-4 540 900)`}>
        <rect x={300} y={760} width={480} height={300} rx={20} fill="#FFF4DE" stroke={C.ink} strokeWidth={8} />
        {[820, 870, 920, 970].map((y) => (
          <rect key={y} x={350} y={y} width={380} height={14} rx={7} fill="#E6D2B0" />
        ))}
      </g>
      <Head y={190} text="KNOWN ONLY FROM" max={96} fg={C.cream} />
      <Head y={340} text="1815 REPORTS" max={96} />
    </g>
  );
};
const f2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.dusk} x={0} y={0} w={W} h={1920} />
    <rect x={380} y={450} width={320} height={740} rx={40} fill="#7A3418" stroke={C.ink} strokeWidth={8} />
    {[520, 640, 760, 900, 1040, 1120].map((y, i) => (
      <rect key={y} x={380} y={y} width={320} height={i === 3 ? 10 : 46} fill={i === 3 ? "#E6D2B0" : i % 2 ? "#B04A18" : "#4A140C"} />
    ))}
    <Magnifier x={560 + Math.sin(f / 10) * 14} y={905} size={300} rotate={-20} />
    <Tick x={230} y={1240} pxPerM={170} frame={f} pose="think" expression="surprised" facing={1} />
    <Glow x={540} y={905} r={120} color={C.gold} f={f} strength={0.35} />
    <Head y={190} text="IT CAN ALMOST" max={100} fg={C.cream} />
    <Head y={340} text="VANISH" max={120} />
  </g>
);

/** g - how big, on the official scale? And how many like it have we missed? (withheld: the level and the volume) */
const Ladder: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={250} y={470} width={24} height={720} rx={12} fill={C.cream} />
    <rect x={560} y={470} width={24} height={720} rx={12} fill={C.cream} />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={i} x={262} y={1150 - i * 80} width={310} height={18} rx={9} fill={C.cream} opacity={0.85} />
    ))}
    <Qmark f={f} x={820} y={1000} size={440} />
  </g>
);
const g1: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <Ladder f={f} />
    <Head y={190} text="HOW BIG WAS IT?" max={100} />
    <Plaque x={540} y={350} text="ON THE OFFICIAL SCALE" size={48} bg={C.ink} fg={C.cream} />
  </g>
);
const g2: Shot = ({ f }) => (
  <g>
    <Sky stops={SKY.night} x={0} y={0} w={W} h={1920} />
    <Sea f={f} y={980} color="#0A3C4C" top="#1FA69A" />
    {[230, 540, 850].map((x, i) => (
      <g key={x} opacity={0.55}>
        <Volcano x={x} y={980} w={260} h={170} cut={0.6} f={f} />
        <Qmark f={f + i * 7} x={x} y={760} size={200} />
      </g>
    ))}
    <Head y={190} text="HOW MANY" max={120} />
    <Plaque x={540} y={350} text="HAVE WE MISSED?" size={66} bg={C.ink} fg={C.cream} />
  </g>
);

const end: Shot = ({ f }) => (
  <EndShot f={f} stops={SKY.ember} q={["HOW BIG WAS", "TAMBORA?"]}>
    <g opacity={0.5}>
      <Volcano x={900} y={1320} w={360} h={220} cut={1} glow={1} f={f} />
    </g>
  </EndShot>
);

export const ShortS74 = makeShort(timeline, [[a1, a2], [b1, b2], [c1, c2], [d1, d2], [e1, e2], [f1, f2], [g1, g2], [end]]);
