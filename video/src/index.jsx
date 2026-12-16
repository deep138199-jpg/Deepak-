import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { DemoReel } from './DemoReel';
import { FPS, DURATION_S } from './script';

const Root = () => (
  <Composition
    id="DemoReel"
    component={DemoReel}
    durationInFrames={FPS * DURATION_S}
    fps={FPS}
    width={1080}
    height={1920}
  />
);

registerRoot(Root);
