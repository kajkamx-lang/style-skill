import React from 'react';
import { AbsoluteFill, interpolate, random, spring, useVideoConfig } from 'remotion';
import { Aladdin, Carpet, Genie, talkMouth } from './characters';

const W = 1920;
const H = 1080;

/* ---------- shared world pieces (all code-drawn, zero AI images) ---------- */

const Stars: React.FC<{ n?: number; f: number }> = ({ n = 70, f }) => (
  <svg width={W} height={H} style={{ position: 'absolute' }}>
    {Array.from({ length: n }, (_, i) => {
      const x = random(`sx${i}`) * W;
      const y = random(`sy${i}`) * 640;
      const r = random(`sr${i}`) * 2 + 0.6;
      const tw = 0.5 + 0.5 * Math.sin(f / (9 + random(`st${i}`) * 14) + i);
      return <circle key={i} cx={x} cy={y} r={r} fill="#FFF7DD" opacity={0.25 + tw * 0.6} />;
    })}
  </svg>
);

const Sky: React.FC<{ from: string; to: string }> = ({ from, to }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${from} 0%, ${to} 100%)` }} />
);

const Dune: React.FC<{ y?: number }> = ({ y = 860 }) => (
  <svg width={W} height={H} style={{ position: 'absolute' }}>
    <path d={`M0 ${y + 60} Q480 ${y - 60} 960 ${y} Q1440 ${y + 70} ${W} ${y - 30} L${W} ${H} L0 ${H} Z`} fill="#C9A24B" />
    <path d={`M0 ${y + 130} Q600 ${y + 40} 1200 ${y + 110} Q1600 ${y + 150} ${W} ${y + 90} L${W} ${H} L0 ${H} Z`} fill="#A8842F" />
  </svg>
);

const Lamp: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0.6 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx="0" cy="-10" r="150" fill="url(#lampGlow)" opacity={glow} />
    <defs>
      <radialGradient id="lampGlow">
        <stop offset="0%" stopColor="#F5D76E" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#F5D76E" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="0" cy="30" rx="78" ry="42" fill="#F5D76E" />
    <ellipse cx="0" cy="22" rx="60" ry="30" fill="#E8C766" />
    <path d="M70 20 Q120 0 130 -28 Q112 -14 78 4 Z" fill="#F5D76E" />
    <rect x="-14" y="-16" width="28" height="22" rx="8" fill="#C9A24B" />
    <ellipse cx="0" cy="66" rx="86" ry="14" fill="#8A6A20" opacity="0.5" />
  </g>
);

const Cloud: React.FC<{ x: number; y: number; s: number; o?: number }> = ({ x, y, s, o = 0.9 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx="0" cy="0" rx="120" ry="46" fill="#DCEBF7" />
    <ellipse cx="-70" cy="14" rx="80" ry="34" fill="#DCEBF7" />
    <ellipse cx="80" cy="16" rx="90" ry="36" fill="#DCEBF7" />
    <ellipse cx="10" cy="-30" rx="70" ry="36" fill="#EEF6FC" />
  </g>
);

/* ---------- SCENE 1: 0–112f — lamp on dune, Aladdin asks ---------- */
export const Scene1: React.FC<{ f: number }> = ({ f }) => {
  const push = interpolate(f, [0, 112], [1, 1.07]);
  const glow = 0.55 + 0.25 * Math.sin(f / 6);
  return (
    <AbsoluteFill>
      <Sky from="#14152A" to="#2A2238" />
      <Stars f={f} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Dune />
        <svg width={W} height={H} style={{ position: 'absolute' }}>
          <Lamp x={1330} y={845} s={1.1} glow={glow} />
          <Aladdin x={430} y={420} scale={0.95} mouth={talkMouth(f)} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2: 112–237f — Genie bursts out ---------- */
export const Scene2: React.FC<{ f: number }> = ({ f }) => {
  const pop = spring({ frame: f - 8, fps: 24, config: { damping: 11, mass: 0.7 } });
  const gs = interpolate(pop, [0, 1], [0.15, 1.15]);
  const talking = f < 118;
  return (
    <AbsoluteFill>
      <Sky from="#14152A" to="#2A2238" />
      <Stars f={f} />
      <Dune />
      <svg width={W} height={H} style={{ position: 'absolute' }}>
        {/* magic smoke rings while Genie materializes */}
        {f < 46 &&
          Array.from({ length: 6 }, (_, i) => {
            const p = interpolate(f, [i * 5, i * 5 + 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <circle
                key={i}
                cx={1340}
                cy={520}
                r={40 + p * (240 + i * 60)}
                fill="none"
                stroke="#7FE8D8"
                strokeWidth={14 - i * 1.5}
                opacity={(1 - p) * 0.8}
              />
            );
          })}
        <Aladdin x={370} y={445} scale={0.55} mouth={f < 118 ? 'closed' : 'grin'} />
        <Genie x={1060} y={140} scale={gs} mouth={talking ? talkMouth(f) : 'grin'} />
        {/* sparkles */}
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2 + f / 24;
          const rr = 300 + 60 * Math.sin(f / 8 + i);
          const op = Math.max(0, Math.sin(f / 6 + i * 1.3)) * (f < 60 ? 1 : 0.4);
          return (
            <path
              key={i}
              d={`M${1340 + Math.cos(a) * rr} ${430 + Math.sin(a) * rr * 0.7} l7 14 l14 7 l-14 7 l-7 14 l-7 -14 l-14 -7 l14 -7 Z`}
              fill="#F5D76E"
              opacity={op}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 3: 237–348f — Aladdin close-up wish ---------- */
export const Scene3: React.FC<{ f: number }> = ({ f }) => {
  const bounce = Math.sin(f / 7) * 8;
  const push = interpolate(f, [0, 111], [1, 1.05]);
  return (
    <AbsoluteFill>
      <Sky from="#1B1C2F" to="#33284A" />
      <Stars f={f} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <svg width={W} height={H} style={{ position: 'absolute' }}>
          {/* close-up: face occupies frame, SAME face component */}
          <Aladdin x={505} y={-10 + bounce} scale={1.9} mouth={talkMouth(f)} />
          {/* excitement sparkles around head */}
          {Array.from({ length: 7 }, (_, i) => {
            const op = Math.max(0, Math.sin(f / 5 + i * 1.7));
            const px = [560, 900, 1180, 640, 1100, 860, 1300][i];
            const py = [160, 120, 260, 520, 560, 80, 420][i];
            return (
              <path
                key={i}
                d={`M${px} ${py} l6 12 l12 6 l-12 6 l-6 12 l-6 -12 l-12 -6 l12 -6 Z`}
                fill="#F5D76E"
                opacity={op * 0.9}
              />
            );
          })}
        </svg>
      </AbsoluteFill>
      <Dune y={980} />
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4: 348–488f — wish granted, carpet appears ---------- */
export const Scene4: React.FC<{ f: number }> = ({ f }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f - 45, fps, config: { damping: 12, mass: 0.8 } });
  const cs = interpolate(pop, [0, 1], [0, 1]);
  const crot = interpolate(pop, [0, 1], [-28, -4]);
  const burst = interpolate(f, [30, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const burstOp = interpolate(f, [30, 38, 70], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill>
      <Sky from="#14152A" to="#2A2238" />
      <Stars f={f} />
      <Dune />
      <svg width={W} height={H} style={{ position: 'absolute' }}>
        <Aladdin x={330} y={450} scale={0.55} mouth="grin" />
        <Genie x={1180} y={130} scale={1.1} mouth={talkMouth(f)} />
        {/* snap burst */}
        {f >= 30 && (
          <g opacity={burstOp}>
            <circle cx={820} cy={520} r={burst * 460} fill="none" stroke="#F5D76E" strokeWidth={16 * (1 - burst) + 4} />
            <circle cx={820} cy={520} r={burst * 300} fill="none" stroke="#7FE8D8" strokeWidth={10 * (1 - burst) + 3} />
            {Array.from({ length: 14 }, (_, i) => {
              const a = (i / 14) * Math.PI * 2;
              const l0 = 90 + burst * 60;
              const l1 = l0 + burst * 240;
              return (
                <line
                  key={i}
                  x1={820 + Math.cos(a) * l0}
                  y1={520 + Math.sin(a) * l0}
                  x2={820 + Math.cos(a) * l1}
                  y2={520 + Math.sin(a) * l1}
                  stroke="#F5D76E"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}
        {/* carpet unrolls into place */}
        {f >= 45 && <Carpet x={760} y={640} scale={cs} rot={crot} />}
        {f >= 60 &&
          Array.from({ length: 8 }, (_, i) => {
            const op = Math.max(0, Math.sin(f / 6 + i));
            const a = i * 0.9 + f / 30;
            return (
              <circle
                key={i}
                cx={760 + Math.cos(a) * (330 + (i % 3) * 40)}
                cy={640 + Math.sin(a) * 150}
                r={6 + (i % 3) * 3}
                fill="#F5D76E"
                opacity={op}
              />
            );
          })}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 5: 488–588f — both hop on, lift-off ---------- */
export const Scene5: React.FC<{ f: number }> = ({ f }) => {
  const cy = interpolate(f, [0, 100], [780, 420]);
  const tilt = interpolate(f, [0, 30], [-6, 0], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill>
      <Sky from="#14152A" to="#2A2238" />
      <Stars f={f} />
      <Dune y={880} />
      <svg width={W} height={H} style={{ position: 'absolute' }}>
        {/* sand scattering from lift-off */}
        {f > 8 &&
          Array.from({ length: 16 }, (_, i) => {
            const p = Math.min(1, (f - 8) / 60);
            const dir = random(`sd${i}`) > 0.5 ? 1 : -1;
            const sx = 760 + (random(`sx${i}`) - 0.5) * 500;
            return (
              <circle
                key={i}
                cx={sx + dir * p * (120 + random(`sv${i}`) * 220)}
                cy={900 - p * (60 + random(`sh${i}`) * 260)}
                r={4 + random(`sr${i}`) * 6}
                fill="#E8C766"
                opacity={1 - p}
              />
            );
          })}
        <g transform={`translate(0,${cy - 780})`}>
          <Carpet x={960} y={780} scale={1} rot={tilt} />
          <Aladdin x={800} y={462} scale={0.55} mouth="grin" rot={tilt} />
          <Genie x={1060} y={420} scale={0.6} mouth="grin" rot={tilt} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 6: 588–720f — flying finale through clouds ---------- */
export const Scene6: React.FC<{ f: number }> = ({ f }) => {
  const cx = interpolate(f, [0, 132], [420, 1420]);
  const cy = interpolate(f, [0, 132], [840, 300]) + Math.sin(f / 11) * 22;
  const rot = Math.sin(f / 11) * 5;
  const layer = (speed: number, y: number, s: number, o: number, key: string) => (
    <g key={key}>
      {Array.from({ length: 4 }, (_, i) => {
        const span = W + 700;
        const x = (((i * 560 - f * speed) % span) + span) % span - 350;
        return <Cloud key={i} x={x} y={y + random(`${key}y${i}`) * 70} s={s} o={o} />;
      })}
    </g>
  );
  return (
    <AbsoluteFill>
      <Sky from="#101226" to="#2A2238" />
      <Stars f={f} n={90} />
      {/* crescent moon */}
      <svg width={W} height={H} style={{ position: 'absolute' }}>
        <g>
          <circle cx={1580} cy={190} r={110} fill="#F5D76E" />
          <circle cx={1625} cy={165} r={102} fill="#101226" />
        </g>
        {/* far clouds */}
        {layer(1.1, 300, 0.7, 0.55, 'far')}
        {/* flying duo */}
        <g transform={`translate(${cx},${cy}) rotate(${rot})`}>
          <Carpet x={0} y={0} scale={0.78} rot={0} />
          <Aladdin x={-235} y={-315} scale={0.5} mouth={f < 129 ? talkMouth(f) : 'grin'} />
          <Genie x={10} y={-365} scale={0.55} mouth={f < 129 ? talkMouth(f + 3) : 'grin'} />
        </g>
        {/* near clouds */}
        {layer(2.6, 720, 1.25, 0.95, 'near')}
        {layer(1.8, 520, 0.95, 0.75, 'mid')}
      </svg>
    </AbsoluteFill>
  );
};

export const SCENES: { start: number; end: number; Comp: React.FC<{ f: number }> }[] = [
  { start: 0, end: 112, Comp: Scene1 },
  { start: 112, end: 237, Comp: Scene2 },
  { start: 237, end: 348, Comp: Scene3 },
  { start: 348, end: 488, Comp: Scene4 },
  { start: 488, end: 588, Comp: Scene5 },
  { start: 588, end: 720, Comp: Scene6 },
];
