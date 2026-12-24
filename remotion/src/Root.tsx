import React from 'react';
import { Composition } from 'remotion';
import { Main } from './Main';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Aladdin30"
    component={Main}
    durationInFrames={720}
    fps={24}
    width={1920}
    height={1080}
  />
);
