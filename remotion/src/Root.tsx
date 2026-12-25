import React from 'react';
import { Composition } from 'remotion';
import { Main } from './Main';
import { Thumbs } from './thumbs';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Aladdin30"
      component={Main}
      durationInFrames={720}
      fps={24}
      width={1920}
      height={1080}
    />
    <Composition
      id="Thumbs"
      component={Thumbs}
      durationInFrames={1}
      fps={24}
      width={1920}
      height={1080}
      defaultProps={{ variant: 1 }}
    />
  </>
);
