// Small drawing helpers shared by the Jan 2027 hazard-event Shorts S74-S80 (episodes/S74..S80). Each Short's shots are
// its own drawings; this file only holds the repeated pieces: a volcano cone, an ash column, the sea, a seismograph strip,
// a geyser jet, standing and fallen pines, a fireball, a storm swirl, a thermometer, a cornfield, a spinning globe with a
// ring, a date stamp. All are plain shapes in code: no maps, no photos, no people. Tick is the only figure (lib kit).
import React from "react";
import { Conifer, Plume, Stars, rnd, seaSurface } from "../../lib/illustrated";
import { C, Plaque, T, W, H } from "../S41-dig-plate/vkit";

export { EarthDisc } from "../L18-moon-low-orbit/planets18";
export { Satellite } from "../L13-loudest-sound/props";
export { Qmark } from "../S46-peak-seafloor/kit46";

/** Sky stops used by the batch (top to bottom). */
export const SKY = {
  ember: ["#2B0C08", "#6A2210", "#B04A18"],
  dusk: ["#0F3B4F", "#1E6678", "#E3813F", "#F6B45A"],
  ash: ["#3A3430", "#6B5E52", "#A8917A"],
  day: ["#4FB5DE", "#8FD2E6", "#F3E9C8"],
  storm: ["#0B2530", "#1D4552", "#4F7A80"],
  night: ["#07161E", "#0E2A36", "#153D4A"],
  teal: ["#0A3C4C", "#11707A", "#1FA69A"],
  taiga: ["#0F3B4F", "#2A6E72", "#C9B27A"],
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Starfield across the whole frame. */
export const Space: React.FC<{ f: number; seed?: number }> = ({ f, seed = 3 }) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#041018" />
    <Stars frame={f} n={90} x={0} y={0} w={W} h={H} color="#FFF4DE" seed={seed} size={1.8} />
  </g>
);

/**
 * A volcano cone, base centre (x, y), width w, height h. `cut` 0..1 removes the top (0 = a full peak, 1 = a wide, deep
 * caldera); `glow` 0..1 lights the crater. Lit on the left, shaded on the right.
 */
export const Volcano: React.FC<{ x: number; y: number; w: number; h: number; cut?: number; glow?: number; body?: string; shade?: string; rim?: string; f?: number }> = ({
  x,
  y,
  w,
  h,
  cut = 0,
  glow = 0,
  body = "#7A3418",
  shade = "#4A140C",
  rim = "#B04A18",
  f = 0,
}) => {
  const topH = h * (1 - 0.32 * cut);
  const half = w * (0.05 + 0.2 * cut);
  const dip = 16 + h * 0.22 * cut;
  const L = `M${x - w / 2} ${y} C${x - w * 0.26} ${y - h * 0.18} ${x - half - w * 0.06} ${y - topH * 0.82} ${x - half} ${y - topH}`;
  const crater = `Q${x} ${y - topH + dip * 2} ${x + half} ${y - topH}`;
  const R = `C${x + half + w * 0.06} ${y - topH * 0.82} ${x + w * 0.26} ${y - h * 0.18} ${x + w / 2} ${y} Z`;
  const pulse = 0.75 + 0.25 * Math.sin(f / 6);
  return (
    <g>
      <path d={`${L} ${crater} ${R}`} fill={body} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${x} ${y - topH + dip} Q${x + half * 0.4} ${y - topH * 0.5} ${x + w * 0.1} ${y} L${x + w / 2} ${y} C${x + w * 0.26} ${y - h * 0.18} ${x + half + w * 0.06} ${y - topH * 0.82} ${x + half} ${y - topH} Z`} fill={shade} opacity={0.75} />
      {[0.3, 0.55].map((k, i) => (
        <path key={i} d={`M${x - w * (0.5 - k * 0.3)} ${y - h * k * 0.9} q ${w * 0.05} ${h * 0.04} ${w * 0.09} ${h * 0.02}`} stroke={rim} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
      ))}
      {glow > 0 ? (
        <g opacity={glow}>
          <ellipse cx={x} cy={y - topH + dip * 0.6} rx={half * 1.1 + 18} ry={dip * 0.6 + 10} fill="#FFC83D" opacity={0.35 * pulse} />
          <path d={`M${x - half * 0.8} ${y - topH + 4} Q${x} ${y - topH + dip * 1.6} ${x + half * 0.8} ${y - topH + 4}`} stroke="#FFE066" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

/** An ash column rising from (x, y) to height h (`t` 0..1 grows it). Grey-brown lobes, lit from the left. */
export const Ash: React.FC<{ x: number; y: number; h: number; f: number; t?: number; r0?: number; lean?: number; seed?: number; dark?: boolean; opacity?: number }> = ({ x, y, h, f, t = 1, r0 = 40, lean = 0.1, seed = 1, dark = false, opacity = 1 }) => (
  <Plume x={x} y={y} h={h} r0={r0} t={t} lean={lean} seed={seed} frame={f} levels={8} fill={dark ? "#5C4F46" : "#8C7B6B"} shade={dark ? "#3A3029" : "#5C4F46"} lit={dark ? "#8C7B6B" : "#C9B8A2"} light={200} opacity={opacity} />
);

/** Falling ash specks over a box. */
export const AshFall: React.FC<{ f: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; seed?: number; color?: string; speed?: number }> = ({ f, n = 60, x0 = 0, x1 = W, y0 = 0, y1 = H, seed = 7, color = "#C9B8A2", speed = 3 }) => (
  <g fill={color}>
    {Array.from({ length: n }, (_, i) => {
      const span = y1 - y0;
      const yy = y0 + ((((rnd(seed * 11 + i) * span + f * speed * (0.6 + rnd(i * 3 + seed))) % span) + span) % span);
      const xx = x0 + rnd(seed * 17 + i) * (x1 - x0) + Math.sin(f / 20 + i) * 10;
      return <circle key={i} cx={xx} cy={yy} r={3 + rnd(i + seed * 5) * 5} opacity={0.35 + rnd(i * 7) * 0.5} />;
    })}
  </g>
);

/** The sea from the side: a wavy surface at y, filled down to `bottom`. */
export const Sea: React.FC<{ f: number; y: number; bottom?: number; color?: string; top?: string; amp?: number }> = ({ f, y, bottom = H, color = "#11707A", top = "#66BEAD", amp = 10 }) => (
  <g>
    <path d={seaSurface(f, -40, W + 40, y, amp, 260, 1.6, bottom)} fill={color} />
    <path d={seaSurface(f + 40, -40, W + 40, y + 26, amp * 0.6, 200, -1.2, bottom)} fill={top} opacity={0.25} />
  </g>
);

/**
 * A seismograph strip: paper band at (x, y) w x h, with a trace scrolling left. `amp(u)` gives the swing (px) at
 * u = 0..1 across the strip (right edge = now), so a burst can grow in from the right.
 */
export const Seismo: React.FC<{ f: number; x: number; y: number; w: number; h: number; amp: (u: number) => number; color?: string; paper?: string }> = ({ f, x, y, w, h, amp, color = C.verm, paper = "#FFF4DE" }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const u = i / 120;
    const xx = x + u * w;
    const a = amp(u);
    const yy = y + h / 2 + Math.sin(i * 1.7 + f * 0.9) * a * (0.6 + 0.4 * Math.sin(i * 0.37 + f / 5));
    pts.push(`${xx.toFixed(1)} ${yy.toFixed(1)}`);
  }
  return (
    <g>
      <rect x={x - 12} y={y} width={w + 24} height={h} rx={18} fill={paper} stroke={C.ink} strokeWidth={8} />
      {[0.25, 0.5, 0.75].map((k) => (
        <line key={k} x1={x} y1={y + h * k} x2={x + w} y2={y + h * k} stroke="#E6D2B0" strokeWidth={3} />
      ))}
      <path d={`M${pts.join(" L")}`} stroke={color} strokeWidth={7} fill="none" strokeLinejoin="round" />
    </g>
  );
};

/** A geyser: a mound at (x, y) and a water column of height h (`on` 0..1), droplets rising and falling back. */
export const Geyser: React.FC<{ f: number; x: number; y: number; h: number; on?: number; seed?: number; w?: number }> = ({ f, x, y, h, on = 1, seed = 1, w = 60 }) => {
  const hh = h * on * (0.9 + 0.1 * Math.sin(f / 5 + seed));
  return (
    <g>
      {on > 0 ? (
        <g>
          <path d={`M${x - w * 0.5} ${y} Q${x - w * 0.3} ${y - hh * 0.6} ${x - w * 0.15} ${y - hh} L${x + w * 0.15} ${y - hh} Q${x + w * 0.3} ${y - hh * 0.6} ${x + w * 0.5} ${y} Z`} fill="#E6F8FF" opacity={0.85} />
          <path d={`M${x - w * 0.15} ${y} L${x - w * 0.05} ${y - hh * 0.95} L${x + w * 0.05} ${y - hh * 0.95} L${x + w * 0.15} ${y} Z`} fill="#FFFFFF" />
          {Array.from({ length: 14 }, (_, i) => {
            const ph = ((f * 0.03 + rnd(seed * 7 + i)) % 1 + 1) % 1;
            const dx = (rnd(seed * 3 + i) - 0.5) * w * 3.2 * ph;
            const dy = -hh * (1 - Math.pow(2 * ph - 1, 2)) * 0.35 - hh * 0.7 * (1 - ph);
            return <circle key={i} cx={x + dx} cy={y + dy} r={6 + rnd(i) * 8} fill="#E6F8FF" opacity={0.8 * on} />;
          })}
          <ellipse cx={x} cy={y - hh} rx={w * 0.9} ry={w * 0.5} fill="#FFFFFF" opacity={0.6} />
        </g>
      ) : null}
      <ellipse cx={x} cy={y + 6} rx={w * 1.6} ry={w * 0.35} fill="#E6D2B0" stroke={C.ink} strokeWidth={6} />
      <ellipse cx={x} cy={y + 2} rx={w * 0.6} ry={w * 0.14} fill={on > 0 ? "#9BD6E8" : "#2A8FC4"} />
    </g>
  );
};

/** A pine standing (fall = 0) or knocked flat away from the blast (fall = 1, toppling toward `dir`). */
export const Pine: React.FC<{ x: number; y: number; h: number; fall?: number; dir?: 1 | -1; bare?: boolean; lit?: string; dark?: string }> = ({ x, y, h, fall = 0, dir = 1, bare = false, lit = "#3FBF8A", dark = "#11707A" }) =>
  bare ? (
    <g transform={`rotate(${dir * 88 * fall} ${x} ${y})`}>
      <rect x={x - h * 0.025} y={y - h} width={h * 0.05} height={h} fill="#7A3418" />
      {[0.35, 0.55, 0.75].map((k, i) => (
        <line key={i} x1={x} y1={y - h * k} x2={x + (i % 2 ? 1 : -1) * h * 0.1} y2={y - h * k - h * 0.06} stroke="#7A3418" strokeWidth={h * 0.02} strokeLinecap="round" />
      ))}
    </g>
  ) : (
    <g transform={`rotate(${dir * 88 * fall} ${x} ${y})`}>
      <Conifer x={x} y={y} h={h} litColor={lit} shadeColor={dark} tiers={3} />
    </g>
  );

/** A fireball: glowing head at (x, y) with a tail pointing along `angle` (degrees, the direction it came from). */
export const Fireball: React.FC<{ x: number; y: number; r: number; angle?: number; len?: number; f?: number }> = ({ x, y, r, angle = -35, len = 700, f = 0 }) => {
  const a = (angle * Math.PI) / 180;
  const tx = x + Math.cos(a) * len;
  const ty = y + Math.sin(a) * len;
  const nx = -Math.sin(a);
  const ny = Math.cos(a);
  const fl = 1 + 0.08 * Math.sin(f / 2);
  return (
    <g>
      <path d={`M${x + nx * r} ${y + ny * r} L${tx} ${ty} L${x - nx * r} ${y - ny * r} Z`} fill="#FFC83D" opacity={0.55} />
      <path d={`M${x + nx * r * 0.5} ${y + ny * r * 0.5} L${x + Math.cos(a) * len * 0.6} ${y + Math.sin(a) * len * 0.6} L${x - nx * r * 0.5} ${y - ny * r * 0.5} Z`} fill="#FFF4DE" opacity={0.8} />
      <circle cx={x} cy={y} r={r * 2.2 * fl} fill="#FFC83D" opacity={0.3} />
      <circle cx={x} cy={y} r={r * fl} fill="#FFF4DE" />
    </g>
  );
};

/** A storm seen from above: spiral arms turning round an eye. */
export const Swirl: React.FC<{ x: number; y: number; r: number; f: number; speed?: number; color?: string; opacity?: number }> = ({ x, y, r, f, speed = 1.2, color = "#E6F8FF", opacity = 0.85 }) => (
  <g transform={`rotate(${-f * speed} ${x} ${y})`} opacity={opacity}>
    {Array.from({ length: 4 }, (_, k) => {
      const pts: string[] = [];
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const ang = k * (Math.PI / 2) + u * Math.PI * 1.6;
        const rr = r * (0.16 + 0.84 * u);
        pts.push(`${(x + Math.cos(ang) * rr).toFixed(1)} ${(y + Math.sin(ang) * rr).toFixed(1)}`);
      }
      return <path key={k} d={`M${pts.join(" L")}`} stroke={color} strokeWidth={r * 0.16} strokeLinecap="round" fill="none" opacity={0.8} />;
    })}
    <circle cx={x} cy={y} r={r * 0.12} fill="#0B2530" stroke={color} strokeWidth={r * 0.05} />
  </g>
);

/** A thermometer: bulb at the bottom (x, y), tube of height h, `level` 0..1 filled. */
export const Thermo: React.FC<{ x: number; y: number; h: number; level: number; color?: string }> = ({ x, y, h, level, color = "#2A8FC4" }) => (
  <g>
    <rect x={x - 34} y={y - h} width={68} height={h} rx={34} fill="#FFF4DE" stroke={C.ink} strokeWidth={8} />
    <rect x={x - 16} y={y - 20 - (h - 50) * clamp(level)} width={32} height={(h - 50) * clamp(level) + 20} rx={16} fill={color} />
    <circle cx={x} cy={y + 20} r={56} fill={color} stroke={C.ink} strokeWidth={8} />
    {[0.2, 0.4, 0.6, 0.8].map((k) => (
      <line key={k} x1={x + 34} y1={y - h * k} x2={x + 64} y2={y - h * k} stroke={C.cream} strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

/** Rows of corn stalks along the ground line y, swaying. */
export const Corn: React.FC<{ f: number; y: number; n?: number; h?: number; x0?: number; x1?: number; seed?: number; color?: string }> = ({ f, y, n = 14, h = 170, x0 = -20, x1 = W + 20, seed = 2, color = "#3FBF8A" }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((i + 0.5) / n) * (x1 - x0) + (rnd(seed + i) - 0.5) * 20;
      const hh = h * (0.8 + rnd(seed * 3 + i) * 0.4);
      const sw = Math.sin(f / 14 + i) * 4;
      return (
        <g key={i} transform={`rotate(${sw} ${x} ${y})`}>
          <line x1={x} y1={y} x2={x} y2={y - hh} stroke={color} strokeWidth={9} strokeLinecap="round" />
          <path d={`M${x} ${y - hh * 0.45} q ${-hh * 0.25} ${-hh * 0.05} ${-hh * 0.32} ${hh * 0.1}`} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={`M${x} ${y - hh * 0.65} q ${hh * 0.25} ${-hh * 0.05} ${hh * 0.32} ${hh * 0.1}`} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" />
          <ellipse cx={x + 6} cy={y - hh * 0.55} rx={9} ry={24} fill="#FFCF73" />
        </g>
      );
    })}
  </g>
);

/** Ground from y down, in one colour with a lighter top edge. */
export const Ground: React.FC<{ y: number; color?: string; edge?: string }> = ({ y, color = "#4A140C", edge = "#7A3418" }) => (
  <g>
    <rect x={-40} y={y} width={W + 80} height={H - y + 40} fill={color} />
    <rect x={-40} y={y} width={W + 80} height={14} fill={edge} />
  </g>
);

/** A dashed ring (orbit / belt) around (x, y), rx x ry, dashes sliding round. */
export const Belt: React.FC<{ x: number; y: number; rx: number; ry: number; f: number; color?: string; width?: number; draw?: number; tilt?: number; opacity?: number }> = ({ x, y, rx, ry, f, color = "#C9B8A2", width = 16, draw = 1, tilt = -12, opacity = 0.9 }) => {
  const Lp = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={rx}
      ry={ry}
      transform={`rotate(${tilt} ${x} ${y})`}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={draw >= 1 ? "4 26" : `${Lp * draw} ${Lp}`}
      strokeDashoffset={draw >= 1 ? -f * 3 : 0}
      opacity={opacity}
    />
  );
};

/** A date stamp: a tilted outlined card with the text. */
export const Stamp: React.FC<{ x: number; y: number; text: string; size?: number; color?: string; rot?: number; k?: number }> = ({ x, y, text, size = 64, color = C.amber, rot = -6, k = 1 }) => {
  const w = text.length * size * 0.62 + size;
  const s = 1 + 0.6 * (1 - k);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={k}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.7} rx={18} fill={C.ink} stroke={color} strokeWidth={8} />
      <T x={0} y={size * 0.34} text={text} size={size} color={color} halo={C.ink} />
    </g>
  );
};

/** A headline plaque that shrinks its type to fit the frame (<= ~960 px wide), so long words never run off the edge. */
export const Head: React.FC<{ y: number; text: string; max?: number; fg?: string; bg?: string; x?: number; k?: number }> = ({ y, text, max = 100, fg = C.amber, bg = C.ink, x = 540, k = 1 }) => {
  // capped at 104 so a top line at y 190 and a second plaque at y 350 never touch (plaque height = 1.5 x size)
  const size = Math.min(max, 104, 940 / (0.6 * text.length + 0.9));
  return <Plaque x={x} y={y} text={text} size={size} fg={fg} bg={bg} opacity={k} scale={0.9 + 0.1 * k} />;
};

/** 512345.6 -> "512,346" */
export const fmt = (v: number) => Math.round(v).toLocaleString("en-US");
