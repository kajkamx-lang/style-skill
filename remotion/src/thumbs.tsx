import React from 'react';
import { AbsoluteFill, interpolate, random } from 'remotion';

/**
 * THUMBNAILS — style exploration, 100% code (SVG), no AI images.
 * Direction from user:
 *  - Environment: 2.5D semi-realism — 4+ parallax depth layers, atmospheric
 *    perspective (far layers lighter/hazier), horizon glow, rich gradients.
 *  - Characters: toon shading (base + hard-edged shadow band + highlight),
 *    strong expressions, clear gesture/posture, movement (running etc.).
 */
const W = 1920, H = 1080;

/* ================= ENVIRONMENT (2.5D layered depth) ================= */

const Sky: React.FC<{ id: string }> = ({ id }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0C0E2E" />
        <stop offset="45%" stopColor="#2C1B54" />
        <stop offset="75%" stopColor="#6B3A78" />
        <stop offset="100%" stopColor="#D4788E" />
      </linearGradient>
      <radialGradient id={`${id}-moon`}>
        <stop offset="0%" stopColor="#FFE9B0" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#FFE9B0" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-ray`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#FFD98A" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width={W} height={H} fill={`url(#${id})`} />
  </>
);

const Stars: React.FC<{ seed: number; n?: number }> = ({ seed, n = 90 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = random(`sx${seed}${i}`) * W;
      const y = random(`sy${seed}${i}`) * 560;
      const r = random(`sr${seed}${i}`) * 2.2 + 0.6;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(i * 1.7));
      return <circle key={i} cx={x} cy={y} r={r} fill="#FFF6DC" opacity={0.3 + tw * 0.55} />;
    })}
  </>
);

const Moon: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <>
    <circle cx={x} cy={y} r={r * 2.6} fill={`url(#moonGlow)`} />
    <circle cx={x} cy={y} r={r} fill="#FFE9B0" />
    <circle cx={x + r * 0.42} cy={y - r * 0.3} r={r * 0.92} fill="#1A1240" opacity="0.92" />
    <defs>
      <radialGradient id="moonGlow">
        <stop offset="0%" stopColor="#FFE9B0" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#FFE9B0" stopOpacity="0" />
      </radialGradient>
    </defs>
  </>
);

// 4 depth layers: far (hazy light) → near (dark) + fg silhouette
const DuneLayers: React.FC<{ baseY: number }> = ({ baseY }) => (
  <>
    {/* far mountains — lightest, atmospheric haze (low contrast) */}
    <path
      d={`M0 ${baseY - 130} Q300 ${baseY - 260} 620 ${baseY - 170} Q900 ${baseY - 280} 1240 ${baseY - 180} Q1560 ${baseY - 270} ${W} ${baseY - 150} L${W} ${H} L0 ${H} Z`}
      fill="#7A5595"
    />
    <path
      d={`M0 ${baseY - 130} Q300 ${baseY - 260} 620 ${baseY - 170} Q900 ${baseY - 280} 1240 ${baseY - 180} Q1560 ${baseY - 270} ${W} ${baseY - 150} L${W} ${baseY - 40} L0 ${baseY - 40} Z`}
      fill="#D4788E"
      opacity="0.18"
    />
    {/* mid dunes */}
    <path
      d={`M0 ${baseY + 10} Q420 ${baseY - 110} 860 ${baseY - 20} Q1300 ${baseY + 70} ${W} ${baseY - 40} L${W} ${H} L0 ${H} Z`}
      fill="#4A2F70"
    />
    {/* near dunes — darker, crisper */}
    <path
      d={`M0 ${baseY + 90} Q500 ${baseY - 10} 1000 ${baseY + 70} Q1500 ${baseY + 140} ${W} ${baseY + 60} L${W} ${H} L0 ${H} Z`}
      fill="#2B1B52"
    />
    {/* foreground silhouette — darkest value band (10-40% lightness) */}
    <path
      d={`M0 ${H} L0 ${H - 130} Q240 ${H - 190} 480 ${H - 140} Q700 ${H - 100} 960 ${H - 150} Q1300 ${H - 200} ${W} ${H - 120} L${W} ${H} Z`}
      fill="#0E0A26"
    />
    {/* fg props: rocks + palm silhouettes */}
    <ellipse cx="170" cy={H - 130} rx="70" ry="34" fill="#0E0A26" />
    <ellipse cx="1640" cy={H - 118} rx="90" ry="40" fill="#0E0A26" />
    <g fill="#0E0A26">
      <rect x="316" y={H - 300} width="16" height="170" rx="8" />
      <path d={`M324 ${H - 296} Q270 ${H - 330} 250 ${H - 300} Q290 ${H - 310} 324 ${H - 286} Z`} />
      <path d={`M324 ${H - 296} Q378 ${H - 330} 398 ${H - 300} Q358 ${H - 310} 324 ${H - 286} Z`} />
      <path d={`M324 ${H - 300} Q310 ${H - 356} 336 ${H - 372} Q326 ${H - 336} 332 ${H - 300} Z`} />
    </g>
  </>
);

/* ================= TOON-SHADED CHARACTERS ================= */

type Expr = 'happy' | 'awed' | 'shock' | 'grin' | 'yell' | 'calm';

// Aladdin — toon shading: base + hard shadow band (cool) + highlight (warm)
export const ToonAladdin: React.FC<{
  x: number; y: number; s: number; expr?: Expr; pose?: 'stand' | 'kneel' | 'run' | 'point';
}> = ({ x, y, s, expr = 'happy', pose = 'stand' }) => {
  const E = (px: number, py: number, rx: number, ry: number, c: string, o = 1) => (
    <ellipse cx={px} cy={py} rx={rx} ry={ry} fill={c} opacity={o} />
  );
  const eyes = (cx: number, cy: number) => {
    if (expr === 'shock') return (
      <>
        {E(cx - 26, cy, 17, 19, '#FFF')}{E(cx + 26, cy, 17, 19, '#FFF')}
        {E(cx - 26, cy + 2, 8, 9, '#171717')}{E(cx + 26, cy + 2, 8, 9, '#171717')}
        {E(cx - 30, cy - 5, 5, 5, '#FFF', 0.9)}{E(cx + 22, cy - 5, 5, 5, '#FFF', 0.9)}
      </>
    );
    if (expr === 'awed') return (
      <>
        {E(cx - 26, cy, 16, 18, '#FFF')}{E(cx + 26, cy, 16, 18, '#FFF')}
        {E(cx - 24, cy - 3, 9, 10, '#2C6FB8')}{E(cx + 28, cy - 3, 9, 10, '#2C6FB8')}
        {E(cx - 27, cy - 6, 4, 4, '#FFF')}{E(cx + 25, cy - 6, 4, 4, '#FFF')}
      </>
    );
    return (
      <>
        {E(cx - 26, cy, 15, 16, '#FFF')}{E(cx + 26, cy, 15, 16, '#FFF')}
        {E(cx - 24, cy + 1, 7, 8, '#171717')}{E(cx + 28, cy + 1, 7, 8, '#171717')}
      </>
    );
  };
  const mouth = (cx: number, cy: number) => {
    if (expr === 'shock') return E(cx, cy + 6, 16, 20, '#4A1F28');
    if (expr === 'awed') return E(cx, cy + 8, 22, 16, '#4A1F28');
    if (expr === 'yell') return (
      <>
        <path d={`M${cx - 30} ${cy} Q${cx} ${cy + 40} ${cx + 30} ${cy} Q${cx} ${cy + 12} ${cx - 30} ${cy} Z`} fill="#4A1F28" />
        <path d={`M${cx - 18} ${cy + 2} Q${cx} ${cy + 8} ${cx + 18} ${cy + 2}`} stroke="#FFF" strokeWidth="7" fill="none" />
      </>
    );
    if (expr === 'grin' || expr === 'happy') return (
      <path d={`M${cx - 26} ${cy} Q${cx} ${cy + 30} ${cx + 26} ${cy} Q${cx} ${cy + 10} ${cx - 26} ${cy} Z`} fill="#4A1F28" stroke="#2B1016" strokeWidth="4" />
    );
    return <path d={`M${cx - 22} ${cy + 6} Q${cx} ${cy + 16} ${cx + 22} ${cy + 6}`} stroke="#2B1016" strokeWidth="6" fill="none" strokeLinecap="round" />;
  };
  const brows = (cx: number, cy: number) => {
    const lift = expr === 'shock' || expr === 'awed' ? -14 : 0;
    return (
      <>
        <path d={`M${cx - 44} ${cy + lift} Q${cx - 26} ${cy - 12 + lift} ${cx - 8} ${cy - 4 + lift}`} stroke="#171717" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d={`M${cx + 8} ${cy - 4 + lift} Q${cx + 26} ${cy - 12 + lift} ${cx + 44} ${cy + lift}`} stroke="#171717" strokeWidth="8" fill="none" strokeLinecap="round" />
      </>
    );
  };

  // poses: legs
  const legs = () => {
    if (pose === 'run')
      return (
        <>
          <path d="M-10 250 L-70 355 L-40 372" stroke="#F2E4C9" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 250 L74 330 L118 348" stroke="#F2E4C9" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-44" cy="374" rx="26" ry="13" fill="#8A5A34" />
          <ellipse cx="124" cy="350" rx="26" ry="13" fill="#8A5A34" />
        </>
      );
    if (pose === 'kneel')
      return (
        <>
          <path d="M-6 250 L-52 340 L-16 356" stroke="#F2E4C9" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 250 L58 330 L96 344" stroke="#F2E4C9" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-14" cy="358" rx="26" ry="13" fill="#8A5A34" />
          <ellipse cx="102" cy="346" rx="26" ry="13" fill="#8A5A34" />
        </>
      );
    return (
      <>
        <path d="M-16 250 L-20 372" stroke="#F2E4C9" strokeWidth="36" fill="none" strokeLinecap="round" />
        <path d="M18 250 L22 372" stroke="#F2E4C9" strokeWidth="36" fill="none" strokeLinecap="round" />
        <ellipse cx="-24" cy="378" rx="28" ry="13" fill="#8A5A34" />
        <ellipse cx="26" cy="378" rx="28" ry="13" fill="#8A5A34" />
      </>
    );
  };
  const arms = () => {
    if (pose === 'run')
      return (
        <>
          <path d="M-40 120 L-96 168 L-70 214" stroke="#E8B98D" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M42 120 L100 96 L128 138" stroke="#E8B98D" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    if (pose === 'kneel')
      return (
        <>
          <path d="M-42 122 L-70 190 L-38 236" stroke="#E8B98D" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 122 L74 186 L44 232" stroke="#E8B98D" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    if (pose === 'point')
      return (
        <>
          <path d="M-42 122 L-76 186 L-44 230" stroke="#E8B98D" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 120 L110 74 L156 40" stroke="#E8B98D" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="160" cy="36" r="17" fill="#E8B98D" />
        </>
      );
    return (
      <>
        <path d="M-42 122 L-72 196 L-52 248" stroke="#E8B98D" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 122 L74 196 L54 248" stroke="#E8B98D" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  };

  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {legs()}
      {/* torso: vest with toon shadow */}
      <path d="M-52 96 Q0 74 52 96 L62 244 Q0 268 -62 244 Z" fill="#7A4BC4" stroke="#171035" strokeWidth="7" />
      <path d="M14 88 L44 92 L54 246 L18 256 Z" fill="#5A33A0" />          {/* hard shadow band */}
      <path d="M-40 96 Q-26 84 -10 82 L-14 250 L-34 248 Z" fill="#9A6BE0" /> {/* highlight band */}
      <path d="M-12 88 L12 88 L14 176 L-14 176 Z" fill="#F2E4C9" />        {/* sash */}
      {arms()}
      {/* head: fixed shape + toon shading */}
      <g>
        <ellipse cx="0" cy="10" rx="74" ry="80" fill="#E8B98D" stroke="#171035" strokeWidth="7" />
        <path d="M22 -66 Q74 -30 72 24 Q78 66 34 84 Q60 40 52 -8 Q46 -48 22 -66 Z" fill="#D89A6A" />   {/* shadow side */}
        <path d="M-58 -44 Q-70 -6 -62 30 Q-66 8 -58 -18 Z" fill="#F8DCB8" />                          {/* rim highlight */}
        <path d="M-74 -14 Q-72 -96 0 -100 Q72 -96 74 -14 Q58 -58 0 -62 Q-58 -58 -74 -14 Z" fill="#171717" />
        <ellipse cx="-76" cy="16" rx="13" ry="20" fill="#E8B98D" stroke="#171035" strokeWidth="6" />
        <ellipse cx="76" cy="16" rx="13" ry="20" fill="#E8B98D" stroke="#171035" strokeWidth="6" />
        {eyes(0, 8)}
        {brows(0, -22)}
        <path d="M2 22 Q12 42 0 48" stroke="#C99866" strokeWidth="6" fill="none" strokeLinecap="round" />
        {mouth(0, 52)}
      </g>
    </g>
  );
};

// Genie — toon shaded, expressive
export const ToonGenie: React.FC<{
  x: number; y: number; s: number; expr?: Expr; pose?: 'stand' | 'rise' | 'wide';
}> = ({ x, y, s, expr = 'grin', pose = 'rise' }) => {
  const E = (px: number, py: number, rx: number, ry: number, c: string, o = 1) => (
    <ellipse cx={px} cy={py} rx={rx} ry={ry} fill={c} opacity={o} />
  );
  const arms = pose === 'wide' || pose === 'rise'
    ? (
      <>
        <path d="M-96 60 L-190 -30 L-236 -96" stroke="#5AB0F0" strokeWidth="52" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M96 60 L190 -30 L236 -96" stroke="#5AB0F0" strokeWidth="52" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-244" cy="-106" r="34" fill="#5AB0F0" stroke="#171035" strokeWidth="7" />
        <circle cx="244" cy="-106" r="34" fill="#5AB0F0" stroke="#171035" strokeWidth="7" />
        <path d="M-262 -128 L-280 -160 M-244 -134 L-250 -172 M-226 -130 L-214 -166" stroke="#5AB0F0" strokeWidth="16" strokeLinecap="round" />
        <path d="M262 -128 L280 -160 M244 -134 L250 -172 M226 -130 L214 -166" stroke="#5AB0F0" strokeWidth="16" strokeLinecap="round" />
      </>
    )
    : (
      <>
        <path d="M-96 64 L-150 170 L-110 240" stroke="#5AB0F0" strokeWidth="52" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M96 64 L150 170 L110 240" stroke="#5AB0F0" strokeWidth="52" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  const mouth = expr === 'yell' || expr === 'shock'
    ? (
      <>
        <ellipse cx="0" cy="58" rx="34" ry="44" fill="#173A57" stroke="#0E2438" strokeWidth="7" />
        <path d="M-22 40 Q0 50 22 40" stroke="#FFF" strokeWidth="9" fill="none" />
      </>
    )
    : (
      <path d="M-52 44 Q0 96 52 44 Q0 64 -52 44 Z" fill="#173A57" stroke="#0E2438" strokeWidth="7" />
    );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* tail */}
      <path d="M-70 190 Q-30 300 90 260 Q170 300 210 250 Q150 340 20 330 Q-110 310 -70 190 Z" fill="#5AB0F0" stroke="#171035" strokeWidth="8" />
      {/* body with toon bands */}
      <path d="M-120 -30 Q0 -110 120 -30 Q170 110 0 170 Q-170 110 -120 -30 Z" fill="#5AB0F0" stroke="#171035" strokeWidth="8" />
      <path d="M40 -74 Q130 -30 150 40 Q165 110 60 160 Q110 80 90 10 Q70 -50 40 -74 Z" fill="#2E7BC4" />
      <path d="M-104 -44 Q-140 30 -110 110 Q-140 30 -96 -36 Z" fill="#A8D8FF" />
      <ellipse cx="-10" cy="80" rx="86" ry="62" fill="#8ECBF8" />
      {arms}
      {/* gold cuffs */}
      <circle cx="-150" cy="170" r="30" fill="#F5D76E" stroke="#171035" strokeWidth="7" />
      <circle cx="150" cy="170" r="30" fill="#F5D76E" stroke="#171035" strokeWidth="7" />
      {/* head */}
      <g>
        <ellipse cx="0" cy="-160" rx="86" ry="92" fill="#5AB0F0" stroke="#171035" strokeWidth="8" />
        <path d="M26 -244 Q86 -206 84 -146 Q92 -86 42 -66 Q70 -128 58 -176 Q50 -222 26 -244 Z" fill="#2E7BC4" />
        <ellipse cx="-88" cy="-152" rx="14" ry="24" fill="#5AB0F0" stroke="#171035" strokeWidth="7" />
        <ellipse cx="88" cy="-152" rx="14" ry="24" fill="#5AB0F0" stroke="#171035" strokeWidth="7" />
        {/* topknot */}
        <ellipse cx="6" cy="-268" rx="20" ry="17" fill="#171717" stroke="#171035" strokeWidth="6" />
        <path d="M6 -252 Q2 -236 10 -228" stroke="#171717" strokeWidth="14" fill="none" strokeLinecap="round" />
        {/* eyes */}
        {expr === 'shock' || expr === 'yell' ? (
          <>
            {E(-32, -172, 20, 24, '#FFF')}{E(32, -172, 20, 24, '#FFF')}
            {E(-32, -168, 9, 11, '#171717')}{E(32, -168, 9, 11, '#171717')}
          </>
        ) : (
          <>
            {E(-32, -172, 19, 22, '#FFF')}{E(32, -172, 19, 22, '#FFF')}
            {E(-29, -170, 9, 10, '#171717')}{E(35, -170, 9, 10, '#171717')}
            {E(-32, -174, 4, 4, '#FFF')}{E(32, -174, 4, 4, '#FFF')}
          </>
        )}
        <path d="M-58 -206 Q-34 -222 -10 -212" stroke="#171717" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M10 -212 Q34 -222 58 -206" stroke="#171717" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M4 -186 Q16 -164 2 -156" stroke="#2E7BC4" strokeWidth="8" fill="none" strokeLinecap="round" />
        <g transform="translate(0,-102)">{mouth}</g>
        {/* goatee */}
        <path d="M-20 -74 Q0 -44 20 -74 Q0 -62 -20 -74 Z" fill="#171717" />
      </g>
    </g>
  );
};

const Lamp: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx="0" cy="30" rx="96" ry="52" fill="#C99A3E" stroke="#171035" strokeWidth="8" />
    <ellipse cx="-6" cy="20" rx="74" ry="38" fill="#F5D76E" />
    <path d="M86 16 Q150 -8 162 -52 Q140 -30 96 0 Z" fill="#F5D76E" stroke="#171035" strokeWidth="8" />
    <rect x="-18" y="-24" width="36" height="28" rx="10" fill="#C99A3E" stroke="#171035" strokeWidth="7" />
    <ellipse cx="0" cy="74" rx="104" ry="16" fill="#0E0A26" opacity="0.55" />
  </g>
);

const Sparkles: React.FC<{ cx: number; cy: number; n: number; r0: number; seed: number }> = ({ cx, cy, n, r0, seed }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + seed;
      const rr = r0 + random(`sp${seed}${i}`) * 90;
      const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr * 0.7;
      const sz = 8 + random(`ss${seed}${i}`) * 12;
      return (
        <path
          key={i}
          d={`M${px} ${py - sz} L${px + sz * 0.3} ${py - sz * 0.3} L${px + sz} ${py} L${px + sz * 0.3} ${py + sz * 0.3} L${px} ${py + sz} L${px - sz * 0.3} ${py + sz * 0.3} L${px - sz} ${py} L${px - sz * 0.3} ${py - sz * 0.3} Z`}
          fill="#FFE9A8"
          opacity={0.5 + 0.5 * Math.abs(Math.sin(i * 2.3 + seed))}
        />
      );
    })}
  </>
);

/* ================= 5 THUMBNAIL VARIANTS ================= */

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: '#0C0E2E' }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg>
  </AbsoluteFill>
);

// T1 — Lamp discovery: kneeling boy, warm glow vs cool night, rays, framing cave
const Thumb1: React.FC = () => (
  <Frame>
    <Sky id="t1sky" />
    <Stars seed={1} n={80} />
    <Moon x={1560} y={200} r={78} />
    <DuneLayers baseY={760} />
    {/* cave frame silhouette top */}
    <path d={`M0 0 L${W} 0 L${W} 120 Q1500 260 1200 180 Q850 90 520 210 Q240 300 0 160 Z`} fill="#0A0720" />
    {/* lamp glow rays */}
    <g>
      <path d="M1300 660 L1150 300 L1470 300 Z" fill="url(#t1ray)" />
      <defs>
        <linearGradient id="t1ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFD98A" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="t1glow">
          <stop offset="0%" stopColor="#FFC873" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFC873" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="1300" cy="660" r="260" fill="url(#t1glow)" />
    </g>
    <Lamp x={1300} y={640} s={1.15} />
    <Sparkles cx={1300} cy={560} n={7} r0={140} seed={1.2} />
    <ToonAladdin x={760} y={430} s={1.15} expr="awed" pose="kneel" />
    {/* fg grass silhouettes */}
    <g stroke="#0A0720" strokeWidth="10" strokeLinecap="round" fill="none">
      <path d="M120 1080 Q130 1010 100 970" /><path d="M160 1080 Q180 1020 220 990" />
      <path d="M1780 1080 Q1770 1000 1800 960" /><path d="M1830 1080 Q1850 1020 1890 990" />
    </g>
  </Frame>
);

// T2 — Genie rises: big genie wide arms, shock boy, smoke swirls
const Thumb2: React.FC = () => (
  <Frame>
    <Sky id="t2sky" />
    <Stars seed={2} n={80} />
    <Moon x={340} y={190} r={70} />
    <DuneLayers baseY={790} />
    {/* smoke swirls */}
    <g fill="none" strokeLinecap="round">
      <path d="M1180 760 Q1080 640 1180 540 Q1280 450 1190 350" stroke="#8ECBF8" strokeWidth="46" opacity="0.5" />
      <path d="M1300 780 Q1420 660 1320 540 Q1230 440 1330 330" stroke="#A8D8FF" strokeWidth="38" opacity="0.45" />
      <path d="M1120 740 Q1010 620 1110 500" stroke="#5AB0F0" strokeWidth="30" opacity="0.4" />
    </g>
    <Sparkles cx={1230} cy={430} n={10} r0={240} seed={2.4} />
    <ToonGenie x={1230} y={470} s={1.15} expr="yell" pose="wide" />
    <ToonAladdin x={520} y={470} s={0.95} expr="shock" pose="stand" />
    {/* shock shards near boy */}
    <g fill="#0E0A26">
      <path d="M400 330 L430 380 L380 370 Z" /><path d="M660 320 L690 372 L640 366 Z" />
      <path d="M420 640 L455 676 L408 678 Z" />
    </g>
  </Frame>
);

// T3 — Carpet flight: duo on carpet, speed lines, depth below, big moon
const Thumb3: React.FC = () => (
  <Frame>
    <Sky id="t3sky" />
    <Stars seed={3} n={110} />
    <Moon x={1500} y={250} r={110} />
    {/* far clouds */}
    <g fill="#6B4A8E" opacity="0.7">
      <ellipse cx="300" cy="560" rx="170" ry="44" /><ellipse cx="420" cy="540" rx="110" ry="36" />
      <ellipse cx="1650" cy="640" rx="190" ry="48" />
    </g>
    {/* depth layers far below */}
    <path d={`M0 860 Q400 780 820 840 Q1300 910 ${W} 830 L${W} ${H} L0 ${H} Z`} fill="#4A2F70" />
    <path d={`M0 960 Q520 880 1040 950 Q1520 1010 ${W} 950 L${W} ${H} L0 ${H} Z`} fill="#2B1B52" />
    <path d={`M0 ${H} L0 ${H - 60} Q600 ${H - 130} 1200 ${H - 70} Q1600 ${H - 30} ${W} ${H - 80} L${W} ${H} Z`} fill="#0E0A26" />
    {/* speed lines */}
    <g stroke="#FFF" strokeWidth="7" strokeLinecap="round" opacity="0.5">
      <path d="M180 420 L420 420" /><path d="M120 520 L360 520" /><path d="M220 620 L430 620" />
      <path d="M1480 360 L1720 360" /><path d="M1540 470 L1780 470" />
    </g>
    {/* carpet group */}
    <g transform="translate(960,540) rotate(-6)">
      <g transform="scale(1.25)">
        <path d="M-240 -66 L240 -66 L268 0 L240 66 L-240 66 L-268 0 Z" fill="#C94F58" stroke="#171035" strokeWidth="9" />
        <path d="M-240 -66 L240 -66 L268 0 L240 66 L-240 66 L-268 0 Z" fill="none" stroke="#F5D76E" strokeWidth="10" />
        <path d="M-200 -42 L200 -42 L224 0 L200 42 L-200 42 L-224 0 Z" fill="none" stroke="#F5D76E" strokeWidth="5" opacity="0.85" />
        {[-150, -75, 0, 75, 150].map((cx) => (
          <path key={cx} d={`M${cx} -20 L${cx + 17} 0 L${cx} 20 L${cx - 17} 0 Z`} fill="#F5D76E" />
        ))}
      </g>
      <ToonAladdin x={-200} y={-266} s={0.62} expr="happy" pose="stand" />
      <ToonGenie x={70} y={-330} s={0.5} expr="grin" pose="wide" />
    </g>
    <Sparkles cx={960} cy={520} n={6} r0={330} seed={3.3} />
  </Frame>
);

// T4 — Running: boy sprinting, dust puffs, low camera, motion shards
const Thumb4: React.FC = () => (
  <Frame>
    <Sky id="t4sky" />
    <Stars seed={4} n={70} />
    <Moon x={1660} y={230} r={64} />
    <DuneLayers baseY={820} />
    {/* dust puffs behind runner */}
    <g fill="#C9B8E8" opacity="0.75">
      <circle cx="470" cy="960" r="46" /><circle cx="390" cy="990" r="60" />
      <circle cx="300" cy="1010" r="44" /><circle cx="540" cy="1000" r="38" />
    </g>
    {/* motion shards */}
    <g stroke="#FFE9A8" strokeWidth="10" strokeLinecap="round" opacity="0.9">
      <path d="M620 700 L760 700" /><path d="M580 780 L700 780" /><path d="M660 620 L780 620" />
    </g>
    <ToonAladdin x={900} y={560} s={1.35} expr="yell" pose="run" />
    {/* light from lamp ahead */}
    <circle cx="1560" cy="880" r="170" fill="url(#t4glow)" />
    <defs>
      <radialGradient id="t4glow">
        <stop offset="0%" stopColor="#FFC873" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#FFC873" stopOpacity="0" />
      </radialGradient>
    </defs>
    <Lamp x={1560} y={870} s={0.9} />
    {/* fg rocks */}
    <ellipse cx="140" cy={H - 40} rx="220" ry="110" fill="#0A0720" />
    <ellipse cx="1820" cy={H - 20} rx="200" ry="120" fill="#0A0720" />
  </Frame>
);

// T5 — Expression close-up: boy awed + genie grin, toon bands visible, rim light
const Thumb5: React.FC = () => (
  <Frame>
    <Sky id="t5sky" />
    <Stars seed={5} n={60} />
    <Moon x={1720} y={180} r={90} />
    {/* soft far dunes only — focus on faces */}
    <path d={`M0 880 Q480 800 980 860 Q1440 920 ${W} 850 L${W} ${H} L0 ${H} Z`} fill="#4A2F70" opacity="0.9" />
    <path d={`M0 ${H} L0 ${H - 90} Q600 ${H - 160} 1200 ${H - 100} Q1650 ${H - 60} ${W} ${H - 120} L${W} ${H} Z`} fill="#0E0A26" />
    {/* rim light glow behind duo */}
    <circle cx="960" cy="520" r="430" fill="url(#t5halo)" />
    <defs>
      <radialGradient id="t5halo">
        <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#FFD98A" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ToonAladdin x={620} y={360} s={1.55} expr="awed" pose="stand" />
    <ToonGenie x={1310} y={470} s={1.05} expr="grin" pose="stand" />
    <Sparkles cx={960} cy={420} n={8} r0={380} seed={5.1} />
  </Frame>
);

const THUMBS = [Thumb1, Thumb2, Thumb3, Thumb4, Thumb5];

export const Thumbs: React.FC<{ variant?: number }> = ({ variant = 1 }) => {
  const Comp = THUMBS[Math.max(1, Math.min(5, variant)) - 1];
  return <Comp />;
};
