import React from 'react';

/**
 * CHARACTER CONSISTENCY CONTRACT:
 * Face geometry (head shape, eyes, brows, nose, hair) is defined ONCE here and
 * never varies between scenes — only the mouth changes while talking.
 * 100% code-drawn SVG. No AI-generated images.
 */
export type Mouth = 'closed' | 'open' | 'grin';

// Talk helper: alternate open/closed while a line is playing
export const talkMouth = (f: number): Mouth => (f % 8 < 4 ? 'open' : 'closed');

type Props = { mouth?: Mouth; scale?: number; x?: number; y?: number; rot?: number };

export const Aladdin: React.FC<Props> = ({ mouth = 'closed', scale = 1, x = 0, y = 0, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
    {/* legs / pants */}
    <path d="M155 430 Q150 500 160 520 L200 520 L200 460 L200 520 L240 520 Q250 500 245 430 Z" fill="#F2E4C9" />
    {/* body: purple vest */}
    <path d="M150 340 Q200 312 250 340 L262 445 Q200 470 138 445 Z" fill="#6B3FA0" />
    <path d="M192 330 L208 330 L210 400 L190 400 Z" fill="#F2E4C9" />
    {/* arms — fixed pose */}
    <path d="M155 352 Q118 398 132 442" stroke="#E8B98D" strokeWidth="26" fill="none" strokeLinecap="round" />
    <path d="M245 352 Q282 398 268 442" stroke="#E8B98D" strokeWidth="26" fill="none" strokeLinecap="round" />
    {/* ===== FIXED FACE — same in every scene ===== */}
    <ellipse cx="200" cy="230" rx="72" ry="78" fill="#E8B98D" />
    <ellipse cx="130" cy="238" rx="12" ry="18" fill="#E8B98D" />
    <ellipse cx="270" cy="238" rx="12" ry="18" fill="#E8B98D" />
    {/* hair */}
    <path d="M126 218 Q122 138 200 136 Q278 138 274 218 Q262 176 200 172 Q138 176 126 218 Z" fill="#171717" />
    {/* eyes */}
    <ellipse cx="175" cy="232" rx="14" ry="16" fill="#FFFFFF" />
    <ellipse cx="225" cy="232" rx="14" ry="16" fill="#FFFFFF" />
    <circle cx="177" cy="234" r="7" fill="#171717" />
    <circle cx="227" cy="234" r="7" fill="#171717" />
    {/* brows */}
    <path d="M160 210 Q175 201 190 209" stroke="#171717" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M210 209 Q225 201 240 210" stroke="#171717" strokeWidth="6" fill="none" strokeLinecap="round" />
    {/* nose */}
    <path d="M200 244 Q207 262 196 266" stroke="#C99866" strokeWidth="5" fill="none" strokeLinecap="round" />
    {/* mouth — only part that ever changes */}
    {mouth === 'closed' && (
      <path d="M183 286 Q200 296 217 286" stroke="#8A4B3A" strokeWidth="6" fill="none" strokeLinecap="round" />
    )}
    {mouth === 'open' && <ellipse cx="200" cy="289" rx="17" ry="13" fill="#5E2B2B" />}
    {mouth === 'grin' && (
      <path d="M172 282 Q200 310 228 282 Q200 292 172 282 Z" fill="#5E2B2B" stroke="#8A4B3A" strokeWidth="4" />
    )}
  </g>
);

export const Genie: React.FC<Props> = ({ mouth = 'grin', scale = 1, x = 0, y = 0, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
    {/* tail */}
    <path d="M150 470 Q200 540 260 480 Q300 520 340 500 Q300 560 200 560 Q110 555 150 470 Z" fill="#4A9FE0" />
    {/* body */}
    <path d="M120 355 Q200 296 280 355 Q332 460 200 500 Q68 460 120 355 Z" fill="#4A9FE0" />
    <ellipse cx="200" cy="430" rx="72" ry="54" fill="#6FB4EC" />
    {/* arms */}
    <path d="M132 375 Q66 425 92 492" stroke="#4A9FE0" strokeWidth="36" fill="none" strokeLinecap="round" />
    <path d="M268 375 Q334 425 308 492" stroke="#4A9FE0" strokeWidth="36" fill="none" strokeLinecap="round" />
    <circle cx="94" cy="492" r="21" fill="#F5D76E" />
    <circle cx="306" cy="492" r="21" fill="#F5D76E" />
    {/* ===== FIXED FACE — same in every scene ===== */}
    <ellipse cx="200" cy="222" rx="78" ry="84" fill="#4A9FE0" />
    <ellipse cx="122" cy="228" rx="13" ry="20" fill="#4A9FE0" />
    <ellipse cx="278" cy="228" rx="13" ry="20" fill="#4A9FE0" />
    {/* topknot */}
    <ellipse cx="204" cy="132" rx="15" ry="13" fill="#171717" />
    <path d="M204 145 Q200 158 208 162" stroke="#171717" strokeWidth="10" fill="none" strokeLinecap="round" />
    {/* eyes */}
    <ellipse cx="172" cy="216" rx="16" ry="18" fill="#FFFFFF" />
    <ellipse cx="228" cy="216" rx="16" ry="18" fill="#FFFFFF" />
    <circle cx="174" cy="218" r="8" fill="#171717" />
    <circle cx="230" cy="218" r="8" fill="#171717" />
    {/* brows */}
    <path d="M153 191 Q172 181 191 190" stroke="#171717" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M209 190 Q228 181 247 191" stroke="#171717" strokeWidth="7" fill="none" strokeLinecap="round" />
    {/* nose */}
    <path d="M200 232 Q209 253 196 258" stroke="#3A7FB8" strokeWidth="6" fill="none" strokeLinecap="round" />
    {/* goatee */}
    <path d="M186 316 Q200 344 214 316 Q200 326 186 316 Z" fill="#171717" />
    {/* mouth — only part that ever changes */}
    {mouth === 'closed' && (
      <path d="M170 292 Q200 306 230 292" stroke="#1E4E7A" strokeWidth="7" fill="none" strokeLinecap="round" />
    )}
    {mouth === 'open' && <ellipse cx="200" cy="296" rx="22" ry="16" fill="#173A57" />}
    {mouth === 'grin' && (
      <path d="M160 288 Q200 324 240 288 Q200 300 160 288 Z" fill="#173A57" stroke="#1E4E7A" strokeWidth="4" />
    )}
  </g>
);

export const Carpet: React.FC<{ x: number; y: number; scale?: number; rot?: number }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
    <path d="M-240 -66 L240 -66 L264 0 L240 66 L-240 66 L-264 0 Z" fill="#B33A3F" />
    <path d="M-240 -66 L240 -66 L264 0 L240 66 L-240 66 L-264 0 Z" fill="none" stroke="#F5D76E" strokeWidth="9" />
    <path d="M-206 -44 L206 -44 L226 0 L206 44 L-206 44 L-226 0 Z" fill="none" stroke="#F5D76E" strokeWidth="4" opacity="0.85" />
    {[-150, -75, 0, 75, 150].map((cx) => (
      <path key={cx} d={`M${cx} -20 L${cx + 17} 0 L${cx} 20 L${cx - 17} 0 Z`} fill="#F5D76E" opacity="0.95" />
    ))}
    <path d="M-264 0 l-26 -12 M-264 0 l-26 12 M264 0 l26 -12 M264 0 l26 12" stroke="#F5D76E" strokeWidth="6" strokeLinecap="round" />
  </g>
);
