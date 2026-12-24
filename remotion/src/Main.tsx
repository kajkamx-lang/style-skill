import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { SCENES } from './scenes';

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = SCENES.find((s) => frame >= s.start && frame < s.end) ?? SCENES[SCENES.length - 1];
  const local = frame - scene.start;
  const fade = interpolate(frame, [708, 720], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#101226' }}>
      <Audio src={staticFile('audio/aladdin_genie_30s.mp3')} />
      <scene.Comp f={local} />
      <AbsoluteFill style={{ backgroundColor: '#000', opacity: fade, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
